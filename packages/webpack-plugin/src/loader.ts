import path from 'path';
import {
  getPackageInfo,
  type IdentifierOption,
  processVanillaFile,
  serializeCss,
  type CssCache,
} from '@vanilla-extract/integration';

import type { LoaderContext } from './types';
import { debug, formatResourcePath } from './logger';
import { ChildCompiler } from './compiler';
import { cachedSourceTransform, type SourceCache } from './sourceCache';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);

const virtualFileLoader = require.resolve(
  path.join(
    path.dirname(require.resolve('../../package.json')),
    'virtualFileLoader',
  ),
);

const virtualFileLoaderExtractionFile = path.join(
  path.dirname(require.resolve('../../package.json')),
  'extracted.js',
);

const virtualNextFileLoaderExtractionFile = path.join(
  path.dirname(require.resolve('../../package.json')),
  'vanilla.virtual.css',
);

const nodeModulesPathRegex = /[\\/]node_modules[\\/]/;

interface LoaderOptions {
  outputCss: boolean;
  identifiers?: IdentifierOption;
}

interface InternalLoaderOptions extends LoaderOptions {
  childCompiler: ChildCompiler;
  cssCache: CssCache;
  sourceCache: SourceCache;
  virtualLoader: 'virtualFileLoader' | 'virtualNextFileLoader';
}

const stringifyRequest = (loaderContext: LoaderContext, request: string) =>
  JSON.stringify(
    loaderContext.utils.contextify(
      loaderContext.context || loaderContext.rootContext,
      request,
    ),
  );

const defaultIdentifierOption = (
  mode: LoaderContext['mode'],
  identifiers?: IdentifierOption,
): IdentifierOption =>
  identifiers ?? (mode === 'production' ? 'short' : 'debug');

export default function (
  this: LoaderContext<InternalLoaderOptions>,
  source: string,
): void {
  const { identifiers, sourceCache } = this.getOptions();

  const { name } = getPackageInfo(this.rootContext);

  const callback = this.async();

  cachedSourceTransform(sourceCache, {
    source,
    filePath: this.resourcePath,
    rootPath: this.rootContext,
    packageName: name,
    identOption: defaultIdentifierOption(this.mode, identifiers),
  })
    .then((code) => {
      callback(null, code);
    })
    .catch((e) => {
      callback(e);
    });
}

export function pitch(this: LoaderContext<InternalLoaderOptions>): void {
  const { childCompiler, cssCache, outputCss, identifiers, virtualLoader } =
    this.getOptions();

  const log = debug(
    `vanilla-extract:loader:${formatResourcePath(this.resourcePath)}`,
  );

  const compiler = this._compiler;

  const isChildCompiler = childCompiler.isChildCompiler(compiler.name);

  if (isChildCompiler) {
    log(
      'Skip vanilla-extract loader as we are already within a child compiler for %s',
      compiler.options.output.filename,
    );
    return;
  }

  log('Loading file');

  const callback = this.async();

  childCompiler
    .getCompiledSource(this)
    .then(async ({ source, dependencies, explainError }) => {
      const { name: packageName } = getPackageInfo(this.rootContext);
      const compiledFiles = new Set(dependencies);

      const result = await processVanillaFile({
        source,
        outputCss,
        cssCache,
        filePath: this.resourcePath,
        identOption: defaultIdentifierOption(this.mode, identifiers),
        serializeVirtualCssPath: async ({ fileName, fileScope, source }) => {
          const serializedCss = await serializeCss(source);

          if (virtualLoader === 'virtualFileLoader') {
            const virtualResourceLoader = `${virtualFileLoader}?${JSON.stringify(
              {
                fileName,
                source: serializedCss,
              },
            )}`;
            // `fileName` is relative to the root context, but webpack resolves `../` paths
            // against the importing module's directory. Without an absolute path, the same
            // file can have multiple virtual paths, causing unstable module IDs that break HMR.
            // Other paths are used by webpack as-is, so they're already stable. Making them
            // absolute would change which of the consumer's webpack rules they match.
            // https://github.com/vanilla-extract-css/vanilla-extract/issues/746
            const virtualFilePath = fileName.startsWith('../')
              ? path.resolve(this.rootContext, fileName)
              : fileName;

            // `virtualFileLoader` ignores the content of its resource, but webpack uses the
            // resource's path to decide which chunk the CSS belongs to. Pointing to the source
            // file keeps the CSS with the code that owns it, rather than in a vendors chunk
            // because this plugin is in `node_modules`.
            const sourceFilePath = path.resolve(
              this.rootContext,
              fileScope.filePath,
            );
            const canUseSourceFile =
              // The file scopes of precompiled libraries are relative to the library's root, so
              // their source file can't be located and may not exist
              fileScope.packageName === packageName &&
              compiledFiles.has(sourceFilePath) &&
              // CSS from `node_modules` already belongs in a vendors chunk. Using its source file
              // would only cause tools to use the library's configuration instead of the app's, e.g.
              // `browserslist` from the library's `package.json`.
              !nodeModulesPathRegex.test(sourceFilePath);
            const virtualResource = canUseSourceFile
              ? sourceFilePath
              : virtualFileLoaderExtractionFile;

            const request = stringifyRequest(
              this,
              `${virtualFilePath}!=!${virtualResourceLoader}!${virtualResource}`,
            );
            return `import ${request}`;
          } else {
            // https://github.com/SukkaW/style9-webpack/blob/f51c46bbcd95ea3b988d3559c3b35cc056874366/src/next-appdir/style9-next-loader.ts#L64-L72
            const request = stringifyRequest(
              this,
              // Next.js RSC CSS extraction will discard any loaders in the request.
              // So we need to pass virtual css information through resourceQuery.
              // https://github.com/vercel/next.js/blob/3a9bfe60d228fc2fd8fe65b76d49a0d21df4ecc7/packages/next/src/build/webpack/plugins/flight-client-entry-plugin.ts#L425-L429
              // The compressed serialized CSS of vanilla-extract will add compressionFlag.
              // Causing the resourceQuery to be abnormally split, so uri encoding is required.
              // https://github.com/vanilla-extract-css/vanilla-extract/blob/58005eb5e7456cf2b3c04ea7aef29677db37cc3c/packages/integration/src/serialize.ts#L15
              `${virtualNextFileLoaderExtractionFile}?${encodeURIComponent(
                JSON.stringify({ fileName, source: serializedCss }),
              )}`,
            );
            return `import ${request}`;
          }
        },
      }).catch((e) => {
        explainError(e);
        throw e;
      });

      log('Completed successfully');

      callback(null, result);
    })
    .catch((e) => {
      callback(e);
    });
}
