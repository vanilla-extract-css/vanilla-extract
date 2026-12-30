import fs from 'fs';
import net from 'net';
import path from 'path';
import { createLogger } from 'vite';
import { afterAll, describe, expect, onTestFinished, test, vi } from 'vitest';
import { createCompiler } from '@vanilla-extract/compiler';
import { normalizePath } from '@vanilla-extract/integration';

expect.addSnapshotSerializer({
  test: (val) => typeof val === 'string',
  print: (val) =>
    (val as string).replaceAll(normalizePath(__dirname), '{{__dirname}}'),
});

function getLocalFiles(files: Set<string>) {
  const posixDirname = normalizePath(__dirname);

  return [...files]
    .map(normalizePath)
    .filter((file) => file.startsWith(posixDirname));
}

describe('compiler', () => {
  const compilers = {
    default: createCompiler({
      root: __dirname,
    }),
    cssImportSpecifier: createCompiler({
      root: __dirname,
      cssImportSpecifier: (filePath) => filePath + '.custom-extension.css',
    }),
    shortIdentifiers: createCompiler({
      root: __dirname,
      identifiers: 'short',
    }),
    viteResolve: createCompiler({
      root: __dirname,
      viteResolve: {
        alias: {
          '@util': path.resolve(__dirname, 'fixtures/vite-config/util'),
        },
      },
    }),
    vitePlugins: createCompiler({
      root: __dirname,
      vitePlugins: [
        {
          name: 'test-plugin',
          resolveId(id) {
            if (id === '~/vars') {
              return '\0resolved-vars';
            }
          },
          load: (id) => {
            if (id === '\0resolved-vars') {
              return `export const color = "green"`;
            }
          },
        },
      ],
    }),
    tsconfigPaths: createCompiler({
      root: __dirname,
      viteConfig: {
        resolve: { tsconfigPaths: true },
      },
    }),
    basePath: createCompiler({
      root: __dirname,
      viteConfig: {
        base: '/assets/',
      },
    }),
    getAllCss: createCompiler({
      root: __dirname,
    }),
    assetsInlineLimit: createCompiler({
      root: __dirname,
      viteConfig: {
        build: {
          assetsInlineLimit: 512,
        },
      },
    }),
    assetsNoInlineLimit: createCompiler({
      root: __dirname,
      viteConfig: {
        build: {
          assetsInlineLimit: 0,
        },
      },
    }),
    importerTree: createCompiler({
      root: __dirname,
    }),
  } as const;

  afterAll(async () => {
    await Promise.allSettled(
      Object.values(compilers).map((compiler) => compiler.close()),
    );
  });

  test('absolute paths', async () => {
    const compiler = compilers.default;

    const cssPath = path.join(
      __dirname,
      'fixtures/class-composition/styles.css.ts',
    );
    const sharedCssPath = path.join(
      __dirname,
      'fixtures/class-composition/shared.css.ts',
    );

    const output = await compiler.processVanillaFile(cssPath);
    expect(output.source).toMatchInlineSnapshot(`
      import '{{__dirname}}/fixtures/class-composition/shared.css.ts.vanilla.css';
      import '{{__dirname}}/fixtures/class-composition/styles.css.ts.vanilla.css';
      export var className = 'styles_className__q7x3ow0 shared_shared__16bmd920';
    `);

    const localWatchFiles = getLocalFiles(output.watchFiles);
    expect(localWatchFiles).toMatchInlineSnapshot(`
      [
        {{__dirname}}/fixtures/class-composition/shared.css.ts,
        {{__dirname}}/fixtures/class-composition/styles.css.ts,
      ]
    `);

    {
      const { css, filePath } = compiler.getCssForFile(cssPath);
      expect(css).toMatchInlineSnapshot(`
        .styles_className__q7x3ow0 {
          color: red;
        }
      `);
      expect(normalizePath(filePath)).toMatchInlineSnapshot(
        `{{__dirname}}/fixtures/class-composition/styles.css.ts`,
      );
    }

    {
      const { css, filePath } = compiler.getCssForFile(sharedCssPath);
      expect(css).toMatchInlineSnapshot(`
        .shared_shared__16bmd920 {
          background: blue;
        }
      `);
      expect(normalizePath(filePath)).toMatchInlineSnapshot(
        `{{__dirname}}/fixtures/class-composition/shared.css.ts`,
      );
    }
  });

  test('root relative paths', async () => {
    const compiler = compilers.default;

    const cssPath = 'fixtures/class-composition/styles.css.ts';
    const sharedCssPath = 'fixtures/class-composition/shared.css.ts';

    const output = await compiler.processVanillaFile(cssPath);
    expect(output.source).toMatchInlineSnapshot(`
      import '{{__dirname}}/fixtures/class-composition/shared.css.ts.vanilla.css';
      import '{{__dirname}}/fixtures/class-composition/styles.css.ts.vanilla.css';
      export var className = 'styles_className__q7x3ow0 shared_shared__16bmd920';
    `);

    const localWatchFiles = getLocalFiles(output.watchFiles);
    expect(localWatchFiles).toMatchInlineSnapshot(`
      [
        {{__dirname}}/fixtures/class-composition/shared.css.ts,
        {{__dirname}}/fixtures/class-composition/styles.css.ts,
      ]
    `);

    {
      const { css, filePath } = compiler.getCssForFile(cssPath);
      expect(css).toMatchInlineSnapshot(`
        .styles_className__q7x3ow0 {
          color: red;
        }
      `);
      expect(normalizePath(filePath)).toMatchInlineSnapshot(
        `{{__dirname}}/fixtures/class-composition/styles.css.ts`,
      );
    }

    {
      const { css, filePath } = compiler.getCssForFile(sharedCssPath);
      expect(css).toMatchInlineSnapshot(`
        .shared_shared__16bmd920 {
          background: blue;
        }
      `);
      expect(normalizePath(filePath)).toMatchInlineSnapshot(
        `{{__dirname}}/fixtures/class-composition/shared.css.ts`,
      );
    }
  });

  test('root relative paths starting with dot', async () => {
    const compiler = compilers.default;

    const cssPath = './fixtures/class-composition/styles.css.ts';
    const sharedCssPath = './fixtures/class-composition/shared.css.ts';

    const output = await compiler.processVanillaFile(cssPath);
    expect(output.source).toMatchInlineSnapshot(`
      import '{{__dirname}}/fixtures/class-composition/shared.css.ts.vanilla.css';
      import '{{__dirname}}/fixtures/class-composition/styles.css.ts.vanilla.css';
      export var className = 'styles_className__q7x3ow0 shared_shared__16bmd920';
    `);

    const localWatchFiles = getLocalFiles(output.watchFiles);
    expect(localWatchFiles).toMatchInlineSnapshot(`
      [
        {{__dirname}}/fixtures/class-composition/shared.css.ts,
        {{__dirname}}/fixtures/class-composition/styles.css.ts,
      ]
    `);

    {
      const { css, filePath } = compiler.getCssForFile(cssPath);
      expect(css).toMatchInlineSnapshot(`
        .styles_className__q7x3ow0 {
          color: red;
        }
      `);
      expect(normalizePath(filePath)).toMatchInlineSnapshot(
        `{{__dirname}}/fixtures/class-composition/styles.css.ts`,
      );
    }

    {
      const { css, filePath } = compiler.getCssForFile(sharedCssPath);
      expect(css).toMatchInlineSnapshot(`
        .shared_shared__16bmd920 {
          background: blue;
        }
      `);
      expect(normalizePath(filePath)).toMatchInlineSnapshot(
        `{{__dirname}}/fixtures/class-composition/shared.css.ts`,
      );
    }
  });

  test('throws on getCssForFile when file does not exist', async () => {
    const compiler = compilers.default;
    let error: Error;

    try {
      compiler.getCssForFile('does-not-exist.css.ts');
    } catch (_error) {
      error = _error as Error;
    }

    expect(
      // oxlint-disable-next-line typescript/no-non-null-assertion We know `error.message` is defined here
      normalizePath(error!.message),
    ).toMatchInlineSnapshot(
      `No CSS for file: {{__dirname}}/does-not-exist.css.ts`,
    );
  });

  test('short identifiers', async () => {
    const compiler = compilers.shortIdentifiers;

    const cssPath = path.join(
      __dirname,
      'fixtures/class-composition/styles.css.ts',
    );
    const output = await compiler.processVanillaFile(cssPath);
    expect(output.source).toMatchInlineSnapshot(`
      import '{{__dirname}}/fixtures/class-composition/shared.css.ts.vanilla.css';
      import '{{__dirname}}/fixtures/class-composition/styles.css.ts.vanilla.css';
      export var className = 'q7x3ow0 _16bmd920';
    `);
    const { css } = compiler.getCssForFile(cssPath);
    expect(css).toMatchInlineSnapshot(`
      .q7x3ow0 {
        color: red;
      }
    `);
  });

  test('custom cssImportSpecifier', async () => {
    const compiler = compilers.cssImportSpecifier;

    const cssPath = path.join(
      __dirname,
      'fixtures/class-composition/styles.css.ts',
    );
    const output = await compiler.processVanillaFile(cssPath);
    expect(output.source).toMatchInlineSnapshot(`
      import '{{__dirname}}/fixtures/class-composition/shared.css.ts.custom-extension.css';
      import '{{__dirname}}/fixtures/class-composition/styles.css.ts.custom-extension.css';
      export var className = 'styles_className__q7x3ow0 shared_shared__16bmd920';
    `);
  });

  test('should replace class compositions correctly', async () => {
    const compiler = compilers.default;

    const baseCssPath = './fixtures/class-composition/base.css.ts';
    const buttonCssPath = './fixtures/class-composition/button.css.ts';
    const stepperCssPath = './fixtures/class-composition/stepper.css.ts';

    const baseOutput = await compiler.processVanillaFile(baseCssPath);
    expect(baseOutput.source).toMatchInlineSnapshot(`
      import '{{__dirname}}/fixtures/class-composition/base.css.ts.vanilla.css';
      export var fontFamilyBase = 'base_fontFamilyBase__1xukjx0';
      export var base = 'base_base__1xukjx1 base_fontFamilyBase__1xukjx0';
    `);

    const buttonOutput = await compiler.processVanillaFile(buttonCssPath);
    expect(buttonOutput.source).toMatchInlineSnapshot(`
      import '{{__dirname}}/fixtures/class-composition/base.css.ts.vanilla.css';
      import '{{__dirname}}/fixtures/class-composition/button.css.ts.vanilla.css';
      export var button = 'button_button__59rihu0 base_base__1xukjx1 base_fontFamilyBase__1xukjx0';
    `);

    const stepperOutput = await compiler.processVanillaFile(stepperCssPath);
    expect(stepperOutput.source).toMatchInlineSnapshot(`
      import '{{__dirname}}/fixtures/class-composition/base.css.ts.vanilla.css';
      import '{{__dirname}}/fixtures/class-composition/button.css.ts.vanilla.css';
      import '{{__dirname}}/fixtures/class-composition/stepper.css.ts.vanilla.css';
      export var stepperContainer = 'stepper_stepperContainer__p034sj0 base_base__1xukjx1 base_fontFamilyBase__1xukjx0';
      export var stepperButton = 'stepper_stepperButton__p034sj1';
    `);

    {
      const { css, filePath } = compiler.getCssForFile(baseCssPath);
      expect(css).toMatchInlineSnapshot(`
        .base_fontFamilyBase__1xukjx0 {
          font-family: Arial, sans-serif;
        }
        .base_base__1xukjx1 {
          background: blue;
        }
      `);
      expect(normalizePath(filePath)).toMatchInlineSnapshot(
        `{{__dirname}}/fixtures/class-composition/base.css.ts`,
      );
    }

    {
      const { css, filePath } = compiler.getCssForFile(buttonCssPath);
      expect(css).toMatchInlineSnapshot(`
        .button_button__59rihu0 {
          color: red;
        }
      `);
      expect(normalizePath(filePath)).toMatchInlineSnapshot(
        `{{__dirname}}/fixtures/class-composition/button.css.ts`,
      );
    }

    {
      const { css, filePath } = compiler.getCssForFile(stepperCssPath);
      expect(css).toMatchInlineSnapshot(`
        .stepper_stepperContainer__p034sj0 {
          font-size: 32px;
        }
        .stepper_stepperContainer__p034sj0 .button_button__59rihu0.stepper_stepperButton__p034sj1 {
          border: 1px solid black;
        }
      `);
      expect(normalizePath(filePath)).toMatchInlineSnapshot(
        `{{__dirname}}/fixtures/class-composition/stepper.css.ts`,
      );
    }
  });

  test('does not remove unused composition classes', async () => {
    const compiler = compilers.default;

    const cssPathA = './fixtures/unused-compositions/styles_a.css.ts';
    const cssPathB = './fixtures/unused-compositions/styles_b.css.ts';
    const sharedCssPath = './fixtures/unused-compositions/shared.css.ts';

    // Process the file multiple times with different args to test caching
    await compiler.processVanillaFile(cssPathA, { outputCss: false });
    const outputA = await compiler.processVanillaFile(cssPathA);

    // The `root` className string should be a composition of multiple classes:
    expect(outputA.source).toMatchInlineSnapshot(`
      import '{{__dirname}}/fixtures/unused-compositions/shared.css.ts.vanilla.css';
      export var root = 'styles_a_root__mh4uy80 shared_shared__5i7sy00';
    `);

    // Process the file multiple times with different args to test caching
    await compiler.processVanillaFile(cssPathB, { outputCss: false });
    const outputB = await compiler.processVanillaFile(cssPathB);

    // The `root` className string should be a composition of multiple classes:
    expect(outputB.source).toMatchInlineSnapshot(`
      import '{{__dirname}}/fixtures/unused-compositions/shared.css.ts.vanilla.css';
      export var root = 'styles_b_root__1k6843p0 shared_shared__5i7sy00';
    `);

    const { css } = compiler.getCssForFile(sharedCssPath);
    expect(css).toMatchInlineSnapshot(`
      .shared_shared__5i7sy00 {
        padding: 20px;
        background: peachpuff;
      }
    `);
  });

  test('getter selector', async () => {
    const compiler = compilers.default;

    const cssPath = path.join(__dirname, 'fixtures/selectors/getter.css.ts');
    const output = await compiler.processVanillaFile(cssPath);
    const { css } = compiler.getCssForFile(cssPath);

    expect(output.source).toMatchInlineSnapshot(`
      import '{{__dirname}}/fixtures/selectors/getter.css.ts.vanilla.css';
      export var child = 'getter_child__ux95kn0';
      export var parent = 'getter_parent__ux95kn1';
    `);

    expect(css).toMatchInlineSnapshot(`
      .getter_child__ux95kn0 {
        background: blue;
      }
      .getter_parent__ux95kn1 .getter_child__ux95kn0 {
        color: red;
      }
      .getter_parent__ux95kn1 {
        background: yellow;
      }
      .getter_parent__ux95kn1:has(.getter_child__ux95kn0) {
        padding: 10px;
      }
    `);
  });

  test('recipes class names', async () => {
    const compiler = compilers.default;

    const cssPath = path.join(
      __dirname,
      'fixtures/recipes/recipeClassNames.css.ts',
    );
    const output = await compiler.processVanillaFile(cssPath);
    const { css } = compiler.getCssForFile(cssPath);

    expect(output.source).toMatchInlineSnapshot(`
      import '{{__dirname}}/fixtures/recipes/recipeClassNames.css.ts.vanilla.css';
      import { createRuntimeFn as _7a468 } from '@vanilla-extract/recipes/createRuntimeFn';
      export var recipeWithReferences = _7a468({defaultClassName:'recipeClassNames_recipeWithReferences__129pj258',variantClassNames:{first:{true:'recipeClassNames_recipeWithReferences_first_true__129pj259'}},defaultVariants:{},compoundVariants:[]});
    `);

    expect(css).toMatchInlineSnapshot(`
      .recipeClassNames_basic_rounded_true__129pj257 {
        border-radius: 999px;
      }
      .recipeClassNames_recipeWithReferences__129pj258 {
        color: red;
      }
      .recipeClassNames__129pj250 .recipeClassNames_recipeWithReferences__129pj258 {
        color: blue;
      }
      .recipeClassNames_basic_spaceWithDefault_large__129pj252 .recipeClassNames_recipeWithReferences__129pj258 {
        color: yellow;
      }
      .recipeClassNames_basic_spaceWithoutDefault_small__129pj253 .recipeClassNames_recipeWithReferences__129pj258 {
        color: green;
      }
      .recipeClassNames_basic_color_red__129pj255 .recipeClassNames_recipeWithReferences_first_true__129pj259 {
        color: black;
      }
      .recipeClassNames_basic_spaceWithDefault_large__129pj252.recipeClassNames_basic_rounded_true__129pj257 .recipeClassNames_recipeWithReferences_first_true__129pj259 {
        color: white;
      }
    `);
  });

  test('re-processing compiled recipe modules', async () => {
    const compiler = compilers.default;

    const cssPath = path.join(
      __dirname,
      'fixtures/recipes/recipeClassNames.css.ts',
    );
    const firstPass = await compiler.processVanillaFile(cssPath, {
      outputCss: false,
    });

    const tmpDir = fs.mkdtempSync(path.join(__dirname, '.tmp-recipe-'));
    const compiledPath = path.join(tmpDir, 'compiledRecipe.css.mjs');
    fs.writeFileSync(compiledPath, firstPass.source);
    onTestFinished(() => fs.rmSync(tmpDir, { recursive: true, force: true }));

    const secondPass = await compiler.processVanillaFile(compiledPath, {
      outputCss: false,
    });

    expect(secondPass.source).toBe(firstPass.source);
    expect(secondPass.source).toMatchInlineSnapshot(`
      import { createRuntimeFn as _7a468 } from '@vanilla-extract/recipes/createRuntimeFn';
      export var recipeWithReferences = _7a468({defaultClassName:'recipeClassNames_recipeWithReferences__129pj258',variantClassNames:{first:{true:'recipeClassNames_recipeWithReferences_first_true__129pj259'}},defaultVariants:{},compoundVariants:[]});
    `);
  });

  test('Vite resolve', async () => {
    const compiler = compilers.viteResolve;

    const cssPath = path.join(__dirname, 'fixtures/vite-config/alias.css.ts');
    const output = await compiler.processVanillaFile(cssPath);
    const { css } = compiler.getCssForFile(cssPath);

    expect(output.source).toMatchInlineSnapshot(`
      import '{{__dirname}}/fixtures/vite-config/alias.css.ts.vanilla.css';
      export var root = 'alias_root__ez4dr20';
    `);

    expect(css).toMatchInlineSnapshot(`
      .alias_root__ez4dr20 {
        --border__13z1r1g0: 1px solid black;
        border: var(--border__13z1r1g0);
      }
    `);
  });

  test('Vite plugins', async () => {
    const compiler = compilers.vitePlugins;

    const cssPath = path.join(__dirname, 'fixtures/vite-config/plugin.css.ts');
    const output = await compiler.processVanillaFile(cssPath);
    const { css } = compiler.getCssForFile(cssPath);

    expect(output.source).toMatchInlineSnapshot(`
      import '{{__dirname}}/fixtures/vite-config/plugin.css.ts.vanilla.css';
      export var root = 'plugin_root__1e902gk0';
    `);

    expect(css).toMatchInlineSnapshot(`
      .plugin_root__1e902gk0 {
        color: green;
      }
    `);
  });

  test('resolves imports using Vite tsconfig paths', async () => {
    const compiler = compilers.tsconfigPaths;

    const cssPath = path.join(
      __dirname,
      'fixtures/tsconfig-paths/src/main.css.ts',
    );
    const output = await compiler.processVanillaFile(cssPath);
    const { css } = compiler.getCssForFile(cssPath);

    expect(output.source).toMatchInlineSnapshot(`
      import '{{__dirname}}/fixtures/tsconfig-paths/src/main.css.ts.vanilla.css';
      export var box = 'main_box__1tm7bbb0';
    `);

    expect(css).toMatchInlineSnapshot(`
      .main_box__1tm7bbb0 {
        box-sizing: border-box;
        margin: 0;
        padding: 0;
      }
    `);
  });

  test('base path should be ignored', async () => {
    const compiler = compilers.basePath;

    const cssPath = path.join(__dirname, 'fixtures/vite-config/image.css.ts');
    const output = await compiler.processVanillaFile(cssPath);
    const { css } = compiler.getCssForFile(cssPath);

    expect(output.source).toMatchInlineSnapshot(`
      import '{{__dirname}}/fixtures/vite-config/image.css.ts.vanilla.css';
      export var imageStyle1 = 'image_imageStyle1__1lseqzh0';
      export var imageStyle2 = 'image_imageStyle2__1lseqzh1';
    `);

    expect(css).toMatchInlineSnapshot(`
      .image_imageStyle1__1lseqzh0 {
        background-image: url('/fixtures/vite-config/test.jpg');
      }
      .image_imageStyle2__1lseqzh1 {
        background-image: url('/fixtures/vite-config/test.jpg');
      }
    `);
  });

  test('getAllCss should return all CSS that has been processed', async () => {
    const compiler = compilers.getAllCss;

    const buttonCssPath = './fixtures/class-composition/button.css.ts';
    await compiler.processVanillaFile(buttonCssPath);
    const stepperCssPath = './fixtures/class-composition/stepper.css.ts';
    await compiler.processVanillaFile(stepperCssPath);

    expect(compiler.getAllCss()).toMatchInlineSnapshot(`
      .base_fontFamilyBase__1xukjx0 {
        font-family: Arial, sans-serif;
      }
      .base_base__1xukjx1 {
        background: blue;
      }
      .button_button__59rihu0 {
        color: red;
      }
      .stepper_stepperContainer__p034sj0 {
        font-size: 32px;
      }
      .stepper_stepperContainer__p034sj0 .button_button__59rihu0.stepper_stepperButton__p034sj1 {
        border: 1px solid black;
      }
    `);
  });

  test('setting build.assetsInlineLimit = 0 should disable inlining', async () => {
    const compiler = compilers.assetsNoInlineLimit;

    const cssPath = path.join(
      __dirname,
      'fixtures/assets-inline-limit/styles.css.ts',
    );
    const output = await compiler.processVanillaFile(cssPath);
    const { css } = compiler.getCssForFile(cssPath);

    expect(output.source).toMatchInlineSnapshot(`
      import '{{__dirname}}/fixtures/assets-inline-limit/styles.css.ts.vanilla.css';
      export var square = 'styles_square__upl4cj0';
    `);

    expect(css).toMatchInlineSnapshot(`
      .styles_square__upl4cj0 {
        width: 100px;
        height: 100px;
        background-image: url("/fixtures/assets-inline-limit/square.svg");
        background-size: cover;
      }
    `);
  });

  test('setting build.assetsInlineLimit = 512 should inline assets appropriately', async () => {
    const compiler = compilers.assetsInlineLimit;

    const cssPath = path.join(
      __dirname,
      'fixtures/assets-inline-limit/styles.css.ts',
    );
    const output = await compiler.processVanillaFile(cssPath);
    const { css } = compiler.getCssForFile(cssPath);

    expect(output.source).toMatchInlineSnapshot(`
      import '{{__dirname}}/fixtures/assets-inline-limit/styles.css.ts.vanilla.css';
      export var square = 'styles_square__upl4cj0';
    `);

    expect(css).toMatchInlineSnapshot(`
      .styles_square__upl4cj0 {
        width: 100px;
        height: 100px;
        background-image: url("data:image/svg+xml,%3c?xml%20version='1.0'%20encoding='UTF-8'?%3e%3c!--%20Uploaded%20to:%20SVG%20Repo,%20www.svgrepo.com,%20Generator:%20SVG%20Repo%20Mixer%20Tools%20--%3e%3csvg%20width='800px'%20height='800px'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3crect%20x='1'%20y='1'%20width='14'%20height='14'%20fill='%23000000'/%3e%3c/svg%3e");
        background-size: cover;
      }
    `);
  });

  test('should generate correct importer trees', async () => {
    const compiler = compilers.importerTree;

    const stylesPath = path.join(
      __dirname,
      'fixtures/importer-tree/styles.css.ts',
    );
    const moreStylesPath = path.join(
      __dirname,
      'fixtures/importer-tree/moreStyles.css.ts',
    );
    const evenMoreStylesPath = path.join(
      __dirname,
      'fixtures/importer-tree/evenMoreStyles.css.ts',
    );

    await Promise.all([
      compiler.processVanillaFile(stylesPath),
      compiler.processVanillaFile(moreStylesPath),
      compiler.processVanillaFile(evenMoreStylesPath),
    ]);

    const transformedVeModules = new Set([
      path.resolve(__dirname, stylesPath),
      path.resolve(__dirname, evenMoreStylesPath),
    ]);

    {
      const importerTree = await compiler.findImporterTree(
        path.resolve(stylesPath),
        transformedVeModules,
      );

      const res = Array.from(importerTree).map((importer) => importer.id);

      expect(res).toMatchInlineSnapshot(`
        [
          {{__dirname}}/fixtures/importer-tree/styles.css.ts,
        ]
      `);
    }

    {
      const importerTree = await compiler.findImporterTree(
        path.resolve(moreStylesPath),
        transformedVeModules,
      );

      const res = Array.from(importerTree).map((importer) => importer.id);

      expect(res).toMatchInlineSnapshot(`
        [
          {{__dirname}}/fixtures/importer-tree/moreStyles.css.ts,
        ]
      `);
    }

    {
      const importerTree = await compiler.findImporterTree(
        path.resolve(path.join(__dirname, 'fixtures/importer-tree/tokens.ts')),
        transformedVeModules,
      );

      const res = Array.from(importerTree).map((importer) => importer.id);

      expect(res).toMatchInlineSnapshot(`
        [
          {{__dirname}}/fixtures/importer-tree/tokens.ts,
          {{__dirname}}/fixtures/importer-tree/styles.css.ts,
        ]
      `);
    }

    {
      const importerTree = await compiler.findImporterTree(
        path.resolve(
          path.join(__dirname, 'fixtures/importer-tree/otherTokens.ts'),
        ),
        transformedVeModules,
      );

      const res = Array.from(importerTree).map((importer) => importer.id);

      expect(res).toMatchInlineSnapshot(`
        [
          {{__dirname}}/fixtures/importer-tree/otherTokens.ts,
          {{__dirname}}/fixtures/importer-tree/tokens.ts,
          {{__dirname}}/fixtures/importer-tree/styles.css.ts,
          {{__dirname}}/fixtures/importer-tree/moreStyles.css.ts,
        ]
      `);
    }

    {
      const importerTree = await compiler.findImporterTree(
        path.resolve(
          path.join(__dirname, 'fixtures/importer-tree/moreStyles2.css.ts'),
        ),
        transformedVeModules,
      );

      const res = Array.from(importerTree).map((importer) => importer.id);

      expect(res).toMatchInlineSnapshot(`
        [
          {{__dirname}}/fixtures/importer-tree/moreStyles2.css.ts,
          {{__dirname}}/fixtures/importer-tree/reExporter.ts,
          {{__dirname}}/fixtures/importer-tree/evenMoreStyles.css.ts,
        ]
      `);
    }
  });

  test('should stop traversal at all VE module boundaries when all are transformed', async () => {
    const compiler = compilers.importerTree;

    const stylesPath = path.join(
      __dirname,
      'fixtures/importer-tree/styles.css.ts',
    );
    const moreStylesPath = path.join(
      __dirname,
      'fixtures/importer-tree/moreStyles.css.ts',
    );
    const evenMoreStylesPath = path.join(
      __dirname,
      'fixtures/importer-tree/evenMoreStyles.css.ts',
    );

    await Promise.all([
      compiler.processVanillaFile(stylesPath),
      compiler.processVanillaFile(moreStylesPath),
      compiler.processVanillaFile(evenMoreStylesPath),
    ]);

    // All VE modules are in the transformed set (realistic scenario)
    const allTransformed = new Set([
      path.resolve(__dirname, stylesPath),
      path.resolve(__dirname, moreStylesPath),
      path.resolve(__dirname, evenMoreStylesPath),
    ]);

    {
      // otherTokens is imported by both tokens.ts (via styles.css.ts) and moreStyles.css.ts
      // With all VE modules transformed, traversal should stop at both boundaries
      const importerTree = await compiler.findImporterTree(
        path.resolve(
          path.join(__dirname, 'fixtures/importer-tree/otherTokens.ts'),
        ),
        allTransformed,
      );

      const res = Array.from(importerTree).map((importer) => importer.id);

      expect(res).toMatchInlineSnapshot(`
        [
          {{__dirname}}/fixtures/importer-tree/otherTokens.ts,
          {{__dirname}}/fixtures/importer-tree/tokens.ts,
          {{__dirname}}/fixtures/importer-tree/styles.css.ts,
          {{__dirname}}/fixtures/importer-tree/moreStyles.css.ts,
        ]
      `);
    }

    {
      // tokens.ts is only imported by styles.css.ts – should stop there
      const importerTree = await compiler.findImporterTree(
        path.resolve(path.join(__dirname, 'fixtures/importer-tree/tokens.ts')),
        allTransformed,
      );

      const res = Array.from(importerTree).map((importer) => importer.id);

      expect(res).toMatchInlineSnapshot(`
        [
          {{__dirname}}/fixtures/importer-tree/tokens.ts,
          {{__dirname}}/fixtures/importer-tree/styles.css.ts,
        ]
      `);
    }
  });

  test('should return empty set for files not in the compiler module graph', async () => {
    const compiler = compilers.importerTree;

    const importerTree = await compiler.findImporterTree(
      path.resolve(path.join(__dirname, 'fixtures/importer-tree/unknown.ts')),
      new Set(),
    );

    expect(importerTree.size).toBe(0);
  });

  test('should not emit CSS imports for dependencies that produce no CSS', async () => {
    const compiler = createCompiler({
      root: __dirname,
    });

    const cssPath = path.join(__dirname, 'fixtures/no-css-output/a.css.ts');
    const dependencyCssPath = path.join(
      __dirname,
      'fixtures/no-css-output/contract.css.ts',
    );

    const output = await compiler.processVanillaFile(cssPath);

    expect(output.source).not.toContain(
      normalizePath(`${dependencyCssPath}.vanilla.css`),
    );
    expect(output.source).toContain(normalizePath(`${cssPath}.vanilla.css`));

    const { css } = compiler.getCssForFile(cssPath);
    expect(css).toMatchInlineSnapshot(`
        .a_a__1mnazgr0 {
          --component-token: var(--global-token);
        }
      `);

    await compiler.close();
  });

  test('should not emit a CSS import when a module only composes existing classes', async () => {
    const compiler = createCompiler({
      root: __dirname,
    });

    const cssPath = path.join(
      __dirname,
      'fixtures/empty-recipe-css/recipe.css.ts',
    );
    const sprinklesCssPath = path.join(
      __dirname,
      'fixtures/empty-recipe-css/sprinkles.css.ts',
    );

    const output = await compiler.processVanillaFile(cssPath);

    expect(output.source).not.toContain(
      normalizePath(`${cssPath}.vanilla.css`),
    );
    expect(output.source).toContain(
      normalizePath(`${sprinklesCssPath}.vanilla.css`),
    );

    const { css } = compiler.getCssForFile(cssPath);
    expect(css).toBe('');

    const { css: sprinklesCss } = compiler.getCssForFile(sprinklesCssPath);
    expect(sprinklesCss).toContain('.sprinkles_padding_0');
    expect(sprinklesCss).toContain('padding: 16px');

    await compiler.close();
  });

  test('should not open a WebSocket server when the parent server is in middleware mode', async () => {
    const viteDefaultWsPort = 24678;
    const portBlocker = net.createServer();
    await new Promise<void>((resolve) => {
      // The port already being in use also counts as blocked
      portBlocker.once('error', () => resolve());
      portBlocker.listen(viteDefaultWsPort, () => resolve());
    });
    onTestFinished(() => {
      portBlocker.close();
    });

    const customLogger = createLogger('silent');
    const logError = vi.spyOn(customLogger, 'error');

    const compiler = createCompiler({
      root: __dirname,
      viteConfig: { customLogger, server: { middlewareMode: true } },
    });
    onTestFinished(() => compiler.close());

    await compiler.processVanillaFile(
      path.join(__dirname, 'fixtures/class-composition/styles.css.ts'),
    );

    expect(logError).not.toHaveBeenCalled();
  });
});
