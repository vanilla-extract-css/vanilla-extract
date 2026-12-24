import path from 'path';
import { expect, test } from 'vitest';
import { VanillaExtractPlugin } from '@vanilla-extract/webpack-plugin';
import { runWebpack } from './runWebpack';

const testOptionCases = [
  { name: 'default', options: {} },
  { name: 'custom regex', options: { test: /\.css\.ts$/ } },
];

test.each(testOptionCases)(
  "webpack's native CSS and TypeScript support stay enabled with the $name `test` option",
  async ({ options }) => {
    const { compilation } = await runWebpack({
      context: path.join(import.meta.dirname, 'fixtures/native-types'),
      entry: './src/index.ts',
      mode: 'development',
      devtool: false,
      resolve: { extensions: ['.ts', '.js'] },
      module: {
        rules: [{ test: /\.vanilla\.css$/i, parser: { url: false } }],
      },
      plugins: [new VanillaExtractPlugin(options)],
    });

    const css = compilation.getAsset('main.css')?.source.source().toString();

    expect(css).toContain('color: green');
    expect(css).toContain('color: red');
    expect(css).toContain('url(/image.png)');
  },
);
