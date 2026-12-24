import path from 'path';
import MiniCssExtractPlugin from 'mini-css-extract-plugin';
import { describe, expect, test } from 'vitest';
import webpack from 'webpack';
import { VanillaExtractPlugin } from '@vanilla-extract/webpack-plugin';
import { runWebpack } from './runWebpack';

const build = async (loader: string, color: string) => {
  const { compilation } = await runWebpack({
    context: path.join(import.meta.dirname, 'fixtures/vendors-chunk'),
    entry: './src/index.ts',
    mode: 'development',
    devtool: false,
    resolve: { extensions: ['.ts', '.js'] },
    module: {
      rules: [{ test: /\.vanilla\.css$/, use: [loader, 'css-loader'] }],
    },
    optimization: {
      splitChunks: {
        chunks: 'all',
        minSize: 0,
        cacheGroups: {
          defaultVendors: {
            idHint: 'vendors',
            // The plugin is symlinked in this repo, so it isn't in `node_modules` like it would
            // be for consumers
            test: /[\\/](node_modules|packages[\\/]webpack-plugin)[\\/]/,
          },
        },
      },
    },
    plugins: [
      new VanillaExtractPlugin(),
      new MiniCssExtractPlugin(),
      new webpack.DefinePlugin({
        'process.env.TEST_COLOR': JSON.stringify(color),
      }),
    ],
  });

  return {
    getAssetsContaining: (css: string) =>
      compilation
        .getAssets()
        .filter(({ source }) => source.source().toString().includes(css))
        .map(({ name }) => name),
  };
};

test('CSS from `node_modules` does not point to a file in the library', async () => {
  const context = path.join(import.meta.dirname, '../../fixtures/thirdparty');
  const { compilation } = await runWebpack({
    context,
    entry: './src/index.ts',
    mode: 'development',
    resolve: {
      extensions: ['.ts', '.js'],
      // Keeps the workspace dependency's path inside `node_modules`, like a published library
      symlinks: false,
    },
    module: {
      rules: [{ test: /\.vanilla\.css$/, type: 'asset/source' }],
    },
    plugins: [new VanillaExtractPlugin()],
  });

  const resources: Record<string, string> = {};
  for (const module of compilation.modules) {
    if (module instanceof webpack.NormalModule && module.matchResource) {
      resources[module.matchResource] = path.relative(context, module.resource);
    }
  }

  // Otherwise tools would use the library's configuration instead of the app's, e.g.
  // `browserslist` from the library's `package.json`
  const extractionFile = path.normalize(
    '../../packages/webpack-plugin/extracted.js',
  );
  expect(resources).toEqual({
    'src/styles.css.ts.vanilla.css': path.normalize('src/styles.css.ts'),
    'node_modules/@fixtures/thirdparty-dep/styles.css.mjs.vanilla.css':
      extractionFile,
    'node_modules/@fixtures/thirdparty-dep/node_modules/@fixtures/thirdparty-dep-dep/styles.css.mjs.vanilla.css':
      extractionFile,
  });
});

const cssLoaderCases = [
  { name: 'style-loader', loader: 'style-loader', extension: 'js' },
  {
    name: 'mini-css-extract-plugin',
    loader: MiniCssExtractPlugin.loader,
    extension: 'css',
  },
];

describe.each(cssLoaderCases)(
  'vendors chunk with $name',
  ({ loader, extension }) => {
    // https://github.com/vanilla-extract-css/vanilla-extract/issues/878
    // https://github.com/vanilla-extract-css/vanilla-extract/issues/905
    test("app CSS stays in the app's chunk when it changes", async () => {
      const before = await build(loader, 'red');
      const after = await build(loader, 'blue');

      expect(before.getAssetsContaining('color: red')).toEqual([
        `main.${extension}`,
      ]);
      expect(after.getAssetsContaining('color: blue')).toEqual([
        `main.${extension}`,
      ]);
    });

    test('precompiled library CSS is bundled when its source file does not exist', async () => {
      const { getAssetsContaining } = await build(loader, 'red');

      expect(getAssetsContaining('padding: 1px')).toEqual([
        expect.stringMatching(new RegExp(`^vendors-.*\\.${extension}$`)),
      ]);
    });
  },
);
