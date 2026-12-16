import path from 'path';
import { describe, expect, test } from 'vitest';
import type { RuleSetRule, Stats } from 'webpack';
import MiniCssExtractPlugin from 'mini-css-extract-plugin';
import { VanillaExtractPlugin } from '@vanilla-extract/webpack-plugin';
import { runWebpack } from './runWebpack';

const miniCssExtractRule: RuleSetRule = {
  use: [MiniCssExtractPlugin.loader, 'css-loader'],
};
// `style-loader` `3.3.2` and later don't throw when there's no `document`
const styleLoaderRule: RuleSetRule = { use: ['style-loader', 'css-loader'] };
const nativeCssRule: RuleSetRule = { type: 'css/auto' };
const nativeCssStyleRule: RuleSetRule = {
  type: 'css/auto',
  parser: { exportType: 'style' },
};
const assetSourceRule: RuleSetRule = { type: 'asset/source' };

const build = ({
  entry,
  cssRule,
  mode = 'development',
}: {
  entry: string;
  cssRule: RuleSetRule;
  mode?: 'development' | 'production';
}) => {
  const isNativeCss = cssRule.type === 'css/auto';

  return runWebpack(
    {
      context: path.join(import.meta.dirname, 'fixtures/stylesheet-import'),
      entry,
      mode,
      experiments: { css: isNativeCss },
      module: {
        rules: [
          {
            test: /\.vanilla\.css$/i,
            ...(isNativeCss ? nativeCssRule : miniCssExtractRule),
          },
          { test: /\.css$/i, exclude: /\.vanilla\.css$/i, ...cssRule },
        ],
      },
      plugins: [new VanillaExtractPlugin(), new MiniCssExtractPlugin()],
    },
    { allowErrors: true },
  );
};

// Drops the "Module build failed (from <loader path>)" line and stack frames,
// which depend on the machine and checkout layout
const errorMessages = (stats: Stats) =>
  (stats.toJson({ errors: true }).errors ?? []).map(({ message }) =>
    message
      .split('\n')
      .slice(1)
      .filter((line) => !/^\s+at /.test(line))
      .join('\n'),
  );

const evaluatedStylesheetCases = [
  { name: 'native CSS', cssRule: nativeCssRule },
  { name: 'asset/source', cssRule: assetSourceRule },
];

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
      Stylesheets imported by .css.ts files and their dependencies go through your browser CSS loaders, which can fail when the .css.ts file is evaluated at build time.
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
      Stylesheets imported by .css.ts files and their dependencies go through your browser CSS loaders, which can fail when the .css.ts file is evaluated at build time.
      If the stylesheet comes from a library built with @vanilla-extract/rollup-plugin, see https://vanilla-extract.style/documentation/integrations/rollup/",
      ]
    `);
  });

  test('native CSS that inserts style tags', async () => {
    const stats = await build({
      entry: './src/app.css.js',
      cssRule: nativeCssStyleRule,
    });

    expect(errorMessages(stats)).toEqual([
      expect.stringContaining(
        'src/lib/styles.css (imported by src/lib/index.js)',
      ),
    ]);
  });

  describe.each(evaluatedStylesheetCases)(
    'stylesheet that cannot cause an error: $name',
    ({ cssRule }) => {
      test('builds', async () => {
        const stats = await build({ entry: './src/app.css.js', cssRule });

        expect(errorMessages(stats)).toEqual([]);
      });

      test('unrelated errors do not have a hint', async () => {
        const stats = await build({
          entry: './src/unrelatedError.css.js',
          cssRule,
        });

        expect(errorMessages(stats)).toEqual([
          'NonErrorEmittedError: (Emitted value instead of an instance of Error) Error: Unrelated failure',
        ]);
      });
    },
  );

  test('compile errors from other modules do not have a hint', async () => {
    const stats = await build({
      entry: './src/missingImport.css.js',
      cssRule: miniCssExtractRule,
    });
    const messages = errorMessages(stats);

    expect(messages).toEqual([
      expect.stringContaining("Can't resolve './missing.js'"),
    ]);
    expect(messages[0]).not.toContain('A stylesheet is imported');
  });

  test('read-only errors are reported without a hint', async () => {
    const stats = await build({
      entry: './src/readOnlyError.css.js',
      cssRule: miniCssExtractRule,
      mode: 'production',
    });

    expect(errorMessages(stats)).toEqual([
      'NonErrorEmittedError: (Emitted value instead of an instance of Error) Error: Read-only failure',
    ]);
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
