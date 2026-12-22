import { makeIdFiltersToMatchWithQuery } from '@rolldown/pluginutils';
import type {
  Plugin,
  ResolvedConfig,
  ConfigEnv,
  PluginOption,
  TransformResult,
  UserConfig,
  ModuleNode,
  ViteDevServer,
} from 'vite';
import { type Compiler, createCompiler } from '@vanilla-extract/compiler';
import {
  cssFileFilter,
  type IdentifierOption,
  getPackageInfo,
  transform,
  normalizePath,
} from '@vanilla-extract/integration';
import { getAbsoluteId } from './ids';

const PLUGIN_NAMESPACE = 'vite-plugin-vanilla-extract';
const virtualExtCss = '.vanilla.css';
const virtualCssQuery = 'vanilla-extract';
const virtualIdHookFilter = {
  id: makeIdFiltersToMatchWithQuery(/\.vanilla\.css$/),
};
const cssFileHookFilter = {
  id: makeIdFiltersToMatchWithQuery(cssFileFilter),
};

// Keep a filesystem path for CSS URL resolution, but require our own query
// marker so an on-disk stylesheet with the same suffix isn't treated as virtual.
const getVirtualCssPath = (id: string) => {
  const queryStart = id.indexOf('?');
  if (queryStart === -1) return;

  const filePath = id.slice(0, queryStart);
  if (!filePath.endsWith(virtualExtCss)) return;

  const query = new URLSearchParams(id.slice(queryStart));
  if (query.get(virtualCssQuery) === '') return filePath;
};

const fileIdToVirtualPath = (id: string) => `${id}${virtualExtCss}`;
const fileIdToVirtualId = (id: string) =>
  `${fileIdToVirtualPath(id)}?${virtualCssQuery}`;
const virtualPathToFileId = (virtualPath: string) =>
  virtualPath.slice(0, -virtualExtCss.length);

const isPluginObject = (plugin: PluginOption): plugin is Plugin =>
  typeof plugin === 'object' && plugin !== null && 'name' in plugin;

type PluginFilter = (filterProps: {
  /** The name of the plugin */
  name: string;
  /**
   * The `mode` vite is running in.
   * @see https://vite.dev/guide/env-and-mode.html#modes
   */
  mode: string;
}) => boolean;

interface Options {
  identifiers?: IdentifierOption;
  unstable_pluginFilter?: PluginFilter;
  unstable_mode?: 'transform' | 'emitCss' | 'inlineCssInDev';
}

// Plugins that we know are compatible with the `vite-node` compiler
// and don't need to be filtered out.
const COMPATIBLE_PLUGINS = ['vite-tsconfig-paths'];

const defaultPluginFilter: PluginFilter = ({ name }) =>
  COMPATIBLE_PLUGINS.includes(name);

const withUserPluginFilter =
  ({ mode, pluginFilter }: { mode: string; pluginFilter: PluginFilter }) =>
  (plugin: Plugin) =>
    pluginFilter({ name: plugin.name, mode });

export function vanillaExtractPlugin({
  identifiers,
  unstable_pluginFilter: pluginFilter = defaultPluginFilter,
  unstable_mode = 'emitCss',
}: Options = {}): Plugin[] {
  let config: ResolvedConfig;
  let configEnv: ConfigEnv;
  let server: ViteDevServer;
  let packageName: string;
  let compiler: Compiler | undefined;
  let compilerReady: Promise<void> | undefined;
  let isBuild: boolean;
  const vitePromise = import('vite');

  const transformedModules = new Set<string>();

  const getIdentOption = () =>
    identifiers ?? (config.mode === 'production' ? 'short' : 'debug');

  /**
   * Custom invalidation function that takes a chain of importers to invalidate. If an importer is a
   * VE module, its virtual CSS is invalidated instead. Otherwise, the module is invalidated
   * normally.
   */
  const invalidateImporterChain = ({
    importerChain,
    server,
    timestamp,
  }: {
    importerChain: Set<ModuleNode>;
    server: ViteDevServer;
    timestamp: number;
  }) => {
    const { moduleGraph } = server;

    const seen = new Set<ModuleNode>();

    for (const mod of importerChain) {
      if (mod.id && cssFileFilter.test(mod.id)) {
        // Vite indexes modules by file path without query parameters.
        const virtualModules = moduleGraph.getModulesByFile(
          fileIdToVirtualPath(mod.id),
        );

        for (const virtualModule of virtualModules ?? []) {
          if (virtualModule.id && getVirtualCssPath(virtualModule.id)) {
            moduleGraph.invalidateModule(virtualModule, seen, timestamp, true);
          }
        }
      } else if (mod.id) {
        // `mod` is from the compiler's internal Vite server, so look up the
        // corresponding module in the consuming server's graph by ID
        const serverMod = moduleGraph.getModuleById(mod.id);
        if (serverMod) {
          moduleGraph.invalidateModule(serverMod, seen, timestamp, true);
        }
      }
    }
  };

  const initializeCompiler = async () => {
    const { loadConfigFromFile } = await vitePromise;

    let configForViteCompiler: UserConfig | undefined;

    // The user has a vite config file
    if (config.configFile) {
      const configFile = await loadConfigFromFile(
        {
          command: config.command,
          mode: config.mode,
          isSsrBuild: configEnv.isSsrBuild,
        },
        config.configFile,
      );

      configForViteCompiler = configFile?.config;
    }
    // The user is using a vite-based framework that has a custom config file
    else {
      configForViteCompiler = config.inlineConfig;
    }

    const viteConfig = {
      ...configForViteCompiler,
      plugins: configForViteCompiler?.plugins
        ?.flat()
        .filter(isPluginObject)
        .filter(withUserPluginFilter({ mode: config.mode, pluginFilter })),
    };

    compiler = createCompiler({
      root: config.root,
      identifiers: getIdentOption(),
      cssImportSpecifier: fileIdToVirtualId,
      viteConfig,
      enableFileWatcher: !isBuild,
    });
  };

  /**
   * Lazily creates the compiler, memoizing the initialization promise.
   *
   * `buildStart` kicks this off eagerly, but `transform` also awaits it. This
   * matters because `transform` can run before `buildStart` has finished
   * creating the compiler when another plugin emits an additional entry whose
   * module graph is transformed concurrently (e.g. a module federation plugin
   * exposing a module as its own chunk). Without awaiting, `transform` would
   * bail and leave the `.css.ts` untransformed, producing runtime `style()`
   * calls that throw "Styles were unable to be assigned to a file".
   */
  const ensureCompiler = () => {
    if (unstable_mode === 'transform') {
      return Promise.resolve();
    }

    compilerReady ??= initializeCompiler();
    return compilerReady;
  };

  /**
   * Virtual `*.vanilla.css` modules are only populated after the parent
   * `.css.ts` has been `processVanillaFile`'d. That normally happens in
   * `transform`, but Vite can serve the parent without re-running `transform`
   * (notably 304 Not Modified after a server restart with a warm browser
   * cache), leaving the compiler CSS cache empty when the virtual module is
   * requested. On miss, process the parent so virtual CSS is self-sufficient.
   *
   * A future (likely breaking) refactor should consider a soft-read/ensure API
   * in the compiler so plugins don't have to catch thrown cache misses or call
   * `processVanillaFile` themselves.
   */
  const ensureCssForVirtualPath = async (absoluteVirtualPath: string) => {
    await ensureCompiler();

    if (!compiler) {
      return null;
    }

    const fileId = virtualPathToFileId(absoluteVirtualPath);

    // Always process first (cheap: the compiler short-circuits on its own
    // invalidation timestamp check) so we never serve stale CSS. Reading the
    // cache first returns stale CSS in SSR, where `addWatchFile` isn't used
    // and nothing else refreshes the stored CSS after a dependency changes.
    await compiler.processVanillaFile(fileId, { outputCss: true });

    try {
      return compiler.getCssForFile(fileId).css;
    } catch {
      return null;
    }
  };

  return [
    {
      name: `${PLUGIN_NAMESPACE}-inline-dev-css`,
      apply: (_, { command }) =>
        command === 'serve' && unstable_mode === 'inlineCssInDev',
      transformIndexHtml: async () => {
        const allCss = compiler?.getAllCss();

        if (!allCss) {
          return [];
        }

        return [
          {
            tag: 'style',
            children: allCss,
            attrs: {
              type: 'text/css',
              'data-vanilla-extract-inline-dev-css': true,
            },
            injectTo: 'head-prepend',
          },
        ];
      },
    },
    {
      name: PLUGIN_NAMESPACE,
      configureServer(_server) {
        server = _server;

        server.watcher.on('unlink', (file) => {
          transformedModules.delete(normalizePath(file));
        });
      },
      config(_userConfig, _configEnv) {
        configEnv = _configEnv;

        return {
          ssr: {
            external: [
              '@vanilla-extract/css',
              '@vanilla-extract/css/fileScope',
              '@vanilla-extract/css/adapter',
            ],
          },
        };
      },
      configResolved(_resolvedConfig) {
        config = _resolvedConfig;
        isBuild = config.command === 'build' && !config.build.watch;
        packageName = getPackageInfo(config.root).name;
      },
      async buildStart() {
        // Ensure we re-use the compiler instance between builds, e.g. in watch mode
        await ensureCompiler();
      },
      buildEnd() {
        // When using the rollup watcher, we don't want to close the compiler after every build.
        // Instead, we close it when the watcher is closed via the closeWatcher hook.
        if (!config.build.watch) {
          compiler?.close();
        }
      },
      closeWatcher() {
        return compiler?.close();
      },
      transform: {
        filter: cssFileHookFilter,
        async handler(code, id, options) {
          const [validId] = id.split('?');

          if (!cssFileFilter.test(validId)) {
            return null;
          }

          const identOption = getIdentOption();
          const normalizedId = normalizePath(validId);

          if (unstable_mode === 'transform') {
            transformedModules.add(normalizedId);

            return transform({
              source: code,
              filePath: normalizedId,
              rootPath: config.root,
              packageName,
              identOption,
            });
          }

          // `transform` can run before `buildStart` has finished creating the
          // compiler (e.g. when another plugin emits an additional entry whose
          // module graph is transformed concurrently). Await the memoized
          // initialization rather than bailing, which would leave this `.css.ts`
          // untransformed. `ensureCompiler` is memoized, so this is a no-op once
          // the compiler exists.
          await ensureCompiler();

          if (!compiler) {
            return null;
          }

          const absoluteId = getAbsoluteId({
            filePath: validId,
            root: config.root,
          });

          const { source, watchFiles } = await compiler.processVanillaFile(
            absoluteId,
            { outputCss: true },
          );

          transformedModules.add(normalizedId);

          const result: TransformResult = {
            code: source,
            map: { mappings: '' },
          };

          // We don't need to watch files or invalidate modules in build mode or during SSR
          if (isBuild || options?.ssr) {
            return result;
          }

          for (const file of watchFiles) {
            if (
              !file.includes('node_modules') &&
              normalizePath(file) !== absoluteId
            ) {
              this.addWatchFile(file);
            }
          }

          return result;
        },
      },
      // The compiler's module graph is always a subset of the consuming Vite dev server's module
      // graph, so this early exit will be hit for any modules that aren't related to VE modules.
      async handleHotUpdate({ file, server, timestamp }) {
        if (!compiler) {
          return;
        }

        const importerChain = await compiler.findImporterTree(
          normalizePath(file),
          transformedModules,
        );

        if (importerChain.size === 0) {
          return;
        }

        invalidateImporterChain({
          importerChain,
          server,
          timestamp,
        });
      },
      resolveId: {
        filter: virtualIdHookFilter,
        async handler(source) {
          const virtualPath = getVirtualCssPath(source);
          if (!virtualPath) return;

          const absolutePath = getAbsoluteId({
            filePath: virtualPath,
            root: config.root,
          });

          const css = await ensureCssForVirtualPath(absolutePath);

          if (css) {
            // Preserve the marker along with any Vite query parameters.
            return absolutePath + source.slice(virtualPath.length);
          }
        },
      },
      load: {
        filter: virtualIdHookFilter,
        async handler(id) {
          const virtualPath = getVirtualCssPath(id);
          if (!virtualPath) return;

          const absolutePath = getAbsoluteId({
            filePath: virtualPath,
            root: config.root,
          });

          const css = await ensureCssForVirtualPath(absolutePath);

          if (css) {
            return css;
          }
        },
      },
    },
  ];
}
