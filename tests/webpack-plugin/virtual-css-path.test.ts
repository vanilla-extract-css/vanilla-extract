import path from 'path';
import { expect, test } from 'vitest';
import { VanillaExtractPlugin } from '@vanilla-extract/webpack-plugin';
import { runWebpack } from './runWebpack';

const fixtureRoot = path.join(import.meta.dirname, 'fixtures/monorepo');

// https://github.com/vanilla-extract-css/vanilla-extract/issues/746
test('virtual CSS paths do not depend on the importing file', async () => {
  const virtualCssPaths = new Set<string>();

  await runWebpack({
    context: path.join(fixtureRoot, 'app'),
    entry: './src/index.ts',
    mode: 'development',
    resolve: { extensions: ['.ts', '.js'] },
    module: {
      rules: [{ test: /\.vanilla\.css$/, type: 'asset/source' }],
    },
    plugins: [
      new VanillaExtractPlugin(),
      (compiler) => {
        // Webpack only keeps the first of any modules that share an identifier, which excludes
        // the virtual path. Record every path before that happens so the test isn't racy.
        compiler.hooks.normalModuleFactory.tap('test', (factory) => {
          factory.hooks.createModule.tap('test', (createData) => {
            if (
              'matchResource' in createData &&
              typeof createData.matchResource === 'string'
            ) {
              virtualCssPaths.add(createData.matchResource);
            }
          });
        });
      },
    ],
  });

  expect([...virtualCssPaths].sort()).toEqual(
    [
      // Files inside the webpack `context` keep their relative path
      'src/App.css.ts.vanilla.css',
      path.join(fixtureRoot, 'design-system/styles.css.ts.vanilla.css'),
    ].sort(),
  );
});
