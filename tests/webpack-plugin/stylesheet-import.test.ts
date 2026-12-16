import fs from 'fs/promises';
import os from 'os';
import path from 'path';
import { afterEach, describe, expect, test } from 'vitest';
import webpack, { type RuleSetRule } from 'webpack';
import MiniCssExtractPlugin from 'mini-css-extract-plugin';
import { VanillaExtractPlugin } from '@vanilla-extract/webpack-plugin';

const fixtureRoot = path.join(__dirname, 'fixtures/stylesheet-import');
const outDirs: string[] = [];

const miniCssExtractRule: RuleSetRule = {
  use: [MiniCssExtractPlugin.loader, require.resolve('css-loader')],
};
const styleLoaderRule: RuleSetRule = {
  use: [require.resolve('style-loader'), require.resolve('css-loader')],
};
const assetSourceRule: RuleSetRule = { type: 'asset/source' };

const build = async ({
  entry,
  cssRule,
  mode = 'development',
}: {
  entry: string;
  cssRule: RuleSetRule;
  mode?: 'development' | 'production';
}) => {
  const outDir = await fs.mkdtemp(path.join(os.tmpdir(), 've-webpack-'));
  outDirs.push(outDir);

  const compiler = webpack({
    context: fixtureRoot,
    entry,
    mode,
    output: { path: outDir },
    infrastructureLogging: { level: 'none' },
    module: {
      rules: [
        { test: /\.vanilla\.css$/i, ...miniCssExtractRule },
        { test: /\.css$/i, exclude: /\.vanilla\.css$/i, ...cssRule },
      ],
    },
    plugins: [new VanillaExtractPlugin(), new MiniCssExtractPlugin()],
  });

  return new Promise<webpack.Stats>((resolve, reject) =>
    compiler.run((err, stats) => {
      compiler.close(() => {
        if (err || !stats) return reject(err);
        resolve(stats);
      });
    }),
  );
};

// Drops the "Module build failed (from <loader path>)" line and stack frames,
// which depend on the machine and checkout layout
const errorMessages = (stats: webpack.Stats) =>
  (stats.toJson({ errors: true }).errors ?? []).map(({ message }) =>
    message
      .split('\n')
      .slice(1)
      .filter((line) => !/^\s+at /.test(line))
      .join('\n'),
  );

afterEach(async () => {
  await Promise.all(
    outDirs
      .splice(0)
      .map((dir) => fs.rm(dir, { recursive: true, force: true })),
  );
});

describe('webpack-plugin stylesheet imports in .css.ts dependencies', () => {
  test('mini-css-extract-plugin in development mode', async () => {
    const stats = await build({
      entry: './src/app.css.js',
      cssRule: miniCssExtractRule,
    });

    expect(errorMessages(stats)).toMatchInlineSnapshot(`
      [
        "CodeGenerationError: No template for dependency: CssDependency

      A stylesheet is imported in the dependency graph of src/app.css.js, which may be the cause of this error:
        src/lib/styles.css (imported by src/lib/index.js)
      Stylesheets imported by .css.ts files and their dependencies go through your browser CSS loaders, which usually fail when the .css.ts file is evaluated at build time.
      If the stylesheet comes from a library built with @vanilla-extract/rollup-plugin, see https://vanilla-extract.style/documentation/integrations/rollup/",
      ]
    `);
  });

  test('mini-css-extract-plugin in production mode drops the stylesheet without an error', async () => {
    const stats = await build({
      entry: './src/app.css.js',
      cssRule: miniCssExtractRule,
      mode: 'production',
    });

    expect(errorMessages(stats)).toEqual([]);
  });

  test('style-loader', async () => {
    const stats = await build({
      entry: './src/app.css.js',
      cssRule: styleLoaderRule,
    });

    expect(errorMessages(stats)).toMatchInlineSnapshot(`
      [
        "NonErrorEmittedError: (Emitted value instead of an instance of Error) ReferenceError: document is not defined

      A stylesheet is imported in the dependency graph of src/app.css.js, which may be the cause of this error:
        src/lib/styles.css (imported by src/lib/index.js)
      Stylesheets imported by .css.ts files and their dependencies go through your browser CSS loaders, which usually fail when the .css.ts file is evaluated at build time.
      If the stylesheet comes from a library built with @vanilla-extract/rollup-plugin, see https://vanilla-extract.style/documentation/integrations/rollup/",
      ]
    `);
  });

  test('stylesheet that can be evaluated', async () => {
    const stats = await build({
      entry: './src/app.css.js',
      cssRule: assetSourceRule,
    });

    expect(errorMessages(stats)).toEqual([]);
  });

  test('unrelated error with a stylesheet that can be evaluated', async () => {
    const stats = await build({
      entry: './src/unrelatedError.css.js',
      cssRule: assetSourceRule,
    });

    expect(errorMessages(stats)).toMatchInlineSnapshot(`
      [
        "NonErrorEmittedError: (Emitted value instead of an instance of Error) Error: Unrelated failure

      A stylesheet is imported in the dependency graph of src/unrelatedError.css.js, which may be the cause of this error:
        src/lib/styles.css (imported by src/lib/index.js)
      Stylesheets imported by .css.ts files and their dependencies go through your browser CSS loaders, which usually fail when the .css.ts file is evaluated at build time.
      If the stylesheet comes from a library built with @vanilla-extract/rollup-plugin, see https://vanilla-extract.style/documentation/integrations/rollup/",
      ]
    `);
  });

  test('error without a stylesheet', async () => {
    const stats = await build({
      entry: './src/noStylesheetError.css.js',
      cssRule: styleLoaderRule,
    });

    expect(errorMessages(stats)).toMatchInlineSnapshot(`
      [
        "NonErrorEmittedError: (Emitted value instead of an instance of Error) Error: Unrelated failure",
      ]
    `);
  });
});
