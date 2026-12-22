import fs from 'fs/promises';
import path from 'path';
import { afterAll, beforeAll, expect, test } from 'vitest';
import { createServer, type ViteDevServer } from 'vite';
import { vanillaExtractPlugin } from '@vanilla-extract/vite-plugin';
import { normalizePath } from '@vanilla-extract/integration';

const fixtureRoot = path.join(import.meta.dirname, 'fixtures/ssr-stale-css');
const varsPath = path.join(fixtureRoot, 'src/vars.css.ts');

let server: ViteDevServer;
let originalVars: string;

beforeAll(async () => {
  originalVars = await fs.readFile(varsPath, 'utf-8');

  server = await createServer({
    root: fixtureRoot,
    configFile: false,
    plugins: [vanillaExtractPlugin()],
    server: { middlewareMode: true, watch: { usePolling: true, interval: 20 } },
    appType: 'custom',
    logLevel: 'silent',
  });
});

afterAll(async () => {
  await server?.close();
  // The test edits a fixture file in place, so always restore it
  if (originalVars !== undefined) {
    await fs.writeFile(varsPath, originalVars);
  }
});

test('serves fresh virtual CSS after a CSS-less dependency changes (SSR)', async () => {
  const parent = normalizePath(path.join(fixtureRoot, 'src/styles.css.ts'));
  const virtualId = `${parent}.vanilla.css?vanilla-extract`;

  await server.ssrLoadModule(parent);
  const first = await server.transformRequest(virtualId);
  expect(first?.code).toMatch(/color:\s*red/);

  await fs.writeFile(varsPath, `export const color = 'blue';\n`);

  await expect
    .poll(async () => (await server.transformRequest(virtualId))?.code, {
      timeout: 5000,
    })
    .toMatch(/color:\s*blue/);
});
