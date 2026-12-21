import { afterEach, describe, expect, it } from 'vitest';
import * as fs from 'fs';
import * as path from 'path';
import { deserializeCss } from '@vanilla-extract/integration';
import turbopackVanillaExtractLoader, {
  type TurboLoaderContext,
  type TurboLoaderOptions,
  cleanupSharedCompiler,
} from './index';

const testDir = path.join(process.cwd(), 'fixtures/next-16-app-pages-router');

describe('CSS splitting', () => {
  afterEach(() => {
    cleanupSharedCompiler();
  });

  it('emits one CSS import per stylesheet when rule splitting is disabled', async () => {
    const context: TurboLoaderContext<TurboLoaderOptions> = {
      rootContext: testDir,
      resourcePath: path.join(testDir, 'src/app/duplication-test/a.css.ts'),
      getOptions: () => ({
        identifiers: 'short',
        outputCss: true,
        nextEnv: {},
        unstable_splitCssPerRule: false,
      }),
      getResolve: () => async (_context, request) => request,
      fs: { readFile: fs.readFile },
    };

    const source = await turbopackVanillaExtractLoader.call(context);
    const cssImports = Array.from(
      source.matchAll(
        /import '@vanilla-extract\/css\/vanilla\.virtual\.css\?ve-css=([^']+)';/g,
      ),
    );
    expect(cssImports).toHaveLength(1);

    const [, encodedCss] = cssImports[0];
    const css = await deserializeCss(decodeURIComponent(encodedCss));
    expect(css).toMatch(
      /^body {\n  background-color: #0cdbcd;\n}\n\.[\w-]+ {\n  border: 1px solid black;\n}$/,
    );
  });
});

// for CI testing, 10 iterations is fine
// for local testing, issues can be *very* rare since this is a race condition
// for most of my testing I used 1000 iterations
const iterations = 10;
const timeout = iterations * 250;

describe('turbopack-plugin stress test', () => {
  afterEach(() => {
    cleanupSharedCompiler();
  });

  it(
    'should handle rapid entry updates correctly',
    async () => {
      const mockContext: TurboLoaderContext<TurboLoaderOptions> = {
        rootContext: testDir,
        resourcePath: path.join(testDir, 'style.css.ts'),
        getOptions: () => ({
          identifiers: 'short',
          outputCss: true,
          nextEnv: {},
        }),
        getResolve: () => async (context: string, request: string) => {
          // Simplified resolver that just returns the request if it's relative,
          // or null if we can't handle it. For this test, we don't need much.
          if (request.startsWith('.')) {
            return path.resolve(context, request);
          }
          return request;
        },
        fs: {
          readFile: fs.readFile,
        },
      };

      for (let i = 0; i < iterations; i++) {
        const uniqueId = crypto.randomUUID();
        const fileContent = `
          import { style } from '@vanilla-extract/css';
          
          export const myStyle = style({
            content: "${uniqueId}"
          });
        `;

        fs.writeFileSync(mockContext.resourcePath, fileContent);

        const result = await turbopackVanillaExtractLoader.call(mockContext);

        expect(result).toContain(
          '@vanilla-extract/css/vanilla.virtual.css?ve-css=',
        );
        const match = result.match(
          /import '@vanilla-extract\/css\/vanilla\.virtual\.css\?ve-css=([^']+)';/,
        );
        expect(match).toBeTruthy();

        if (match) {
          const encodedCss = decodeURIComponent(match[1]);
          const decodedCss = await deserializeCss(encodedCss);
          expect(decodedCss).toContain(`content: "${uniqueId}"`);
        }
      }

      fs.rmSync(mockContext.resourcePath);
    },
    timeout,
  );

  it(
    'should handle rapid dependency updates correctly',
    async () => {
      const mockContext: TurboLoaderContext<TurboLoaderOptions> = {
        rootContext: testDir,
        resourcePath: path.join(testDir, 'style.css.ts'),
        getOptions: () => ({
          identifiers: 'short',
          outputCss: true,
          nextEnv: {},
        }),
        getResolve: () => async (context: string, request: string) => {
          // Simplified resolver that just returns the request if it's relative,
          // or null if we can't handle it. For this test, we don't need much.
          if (request.startsWith('.')) {
            return path.resolve(context, request);
          }
          return request;
        },
        fs: {
          readFile: fs.readFile,
        },
      };

      for (let i = 0; i < iterations; i++) {
        const uniqueId = crypto.randomUUID();
        const fileDependency = `
          export const randomId = "${uniqueId}";
        `;
        const fileContent = `
          import { style } from '@vanilla-extract/css';
          import { randomId } from './dependency.ts';
          
          export const myStyle = style({
            content: randomId
          });
        `;

        fs.writeFileSync(path.join(testDir, 'dependency.ts'), fileDependency);
        if (i === 0)
          fs.writeFileSync(path.join(testDir, 'style.css.ts'), fileContent);

        const result = await turbopackVanillaExtractLoader.call(mockContext);

        expect(result).toContain(
          '@vanilla-extract/css/vanilla.virtual.css?ve-css=',
        );
        const match = result.match(
          /import '@vanilla-extract\/css\/vanilla\.virtual\.css\?ve-css=([^']+)';/,
        );
        expect(match).toBeTruthy();

        if (match) {
          const encodedCss = decodeURIComponent(match[1]);
          const decodedCss = await deserializeCss(encodedCss);
          expect(decodedCss).toContain(`content: "${uniqueId}"`);
        }
      }

      fs.rmSync(path.join(testDir, 'dependency.ts'));
      fs.rmSync(mockContext.resourcePath);
    },
    timeout,
  );
});
