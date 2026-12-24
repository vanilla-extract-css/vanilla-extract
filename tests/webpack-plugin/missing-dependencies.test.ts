import fs from 'fs/promises';
import path from 'path';
import { afterEach, beforeEach, expect, test } from 'vitest';
import webpack, { type Compiler } from 'webpack';
import { VanillaExtractPlugin } from '@vanilla-extract/webpack-plugin';

const files = {
  'index.ts': `import './styles.css';`,
  'styles.css.ts': `
    import { style } from '@vanilla-extract/css';
    import { color } from './theme';
    export const className = style({ color });
  `,
  'theme/index.ts': `export const color = 'red';`,
};

let root: string;

beforeEach(async () => {
  // This must be inside the repo so that `@vanilla-extract/css` can be resolved
  root = await fs.mkdtemp(
    path.join(import.meta.dirname, 'fixtures/missing-dependencies-'),
  );

  // Webpack rebuilds modules with recently modified files, which would hide missing dependencies
  const oldDate = new Date(Date.now() - 60_000);

  for (const [name, contents] of Object.entries(files)) {
    const filePath = path.join(root, name);
    await fs.mkdir(path.dirname(filePath), { recursive: true });
    await fs.writeFile(filePath, contents);
    await fs.utimes(filePath, oldDate, oldDate);
  }
});

afterEach(async () => {
  await fs.rm(root, { recursive: true, force: true });
});

const build = (compiler: Compiler) =>
  new Promise<string>((resolve, reject) => {
    compiler.run((error, stats) => {
      if (error || !stats) {
        reject(error ?? new Error('Webpack did not return any stats'));
      } else if (stats.hasErrors()) {
        reject(new Error(stats.toString('errors-only')));
      } else {
        resolve(stats.compilation.assets['main.js'].source().toString());
      }
    });
  });

test('rebuilds styles when a new file changes what an import resolves to', async () => {
  // Building twice with the same compiler re-uses its cache, the same as watch mode
  const compiler = webpack({
    context: root,
    entry: './index.ts',
    mode: 'development',
    devtool: false,
    resolve: { extensions: ['.ts', '.js'] },
    module: {
      rules: [{ test: /\.vanilla\.css$/, type: 'asset/source' }],
    },
    plugins: [
      new VanillaExtractPlugin(),
      (compiler) => {
        compiler.hooks.shouldEmit.tap('test', () => false);
      },
    ],
  });

  expect(await build(compiler)).toContain('color: red');

  // `./theme` previously resolved to `theme/index.ts`, but files take priority over directories
  await fs.writeFile(
    path.join(root, 'theme.ts'),
    `export const color = 'blue';`,
  );

  expect(await build(compiler)).toContain('color: blue');
});
