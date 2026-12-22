import fs from 'fs/promises';
import path from 'path';
import { afterAll, beforeAll, describe, expect, test } from 'vitest';
import { build, createServer, type ViteDevServer } from 'vite';
import { vanillaExtractPlugin } from '@vanilla-extract/vite-plugin';
import { normalizePath } from '@vanilla-extract/integration';

describe('vite-plugin virtual CSS cache', () => {
  const fixtureRoot = path.join(
    import.meta.dirname,
    'fixtures/virtual-css-cache',
  );
  const parentPath = normalizePath(path.join(fixtureRoot, 'src/styles.css.ts'));
  const cssPath = `${parentPath}.vanilla.css`;
  const virtualId = `${cssPath}?vanilla-extract`;

  let server: ViteDevServer;

  beforeAll(async () => {
    server = await createServer({
      root: fixtureRoot,
      configFile: false,
      plugins: [vanillaExtractPlugin()],
      server: {
        // Ephemeral port — we only use transformRequest, not HTTP
        middlewareMode: true,
        watch: { usePolling: true, interval: 20 },
      },
      appType: 'custom',
      logLevel: 'silent',
    });
  });

  afterAll(async () => {
    await server?.close();
  });

  test('serves virtual CSS without a prior parent transform', async () => {
    // Intentionally skip transforming the parent `.css.ts` first — this is the
    // cache-miss path that used to throw "No CSS for file" (e.g. Vite 304
    // revalidation after a dev-server restart with a warm browser cache).
    const result = await server.transformRequest(virtualId);

    expect(result).not.toBeNull();
    expect(result?.code).toMatch(/color:\s*red/);
    expect(result?.code).toContain('data:image/svg+xml');
  });

  test('second request hits the warm cache path', async () => {
    const first = await server.transformRequest(virtualId);
    const second = await server.transformRequest(virtualId);

    expect(second?.code).toBe(first?.code);
    expect(second?.code).toMatch(/color:\s*red/);
  });

  test('serves the real stylesheet separately from generated CSS', async () => {
    const real = await server.transformRequest(
      `${cssPath}?inline&vanilla-extract-other`,
    );
    const generated = await server.transformRequest(
      `${cssPath}?inline&vanilla-extract&t=1234567890123`,
    );

    expect(real?.code).toMatch(/color:\s*blue/);
    expect(generated?.code).toMatch(/color:\s*red/);
  });

  test('builds both stylesheets and resolves URLs in generated CSS', async () => {
    const result = await build({
      root: fixtureRoot,
      configFile: false,
      plugins: [vanillaExtractPlugin()],
      build: {
        write: false,
        assetsInlineLimit: 0,
        cssMinify: false,
        rollupOptions: { input: path.join(fixtureRoot, 'src/main.ts') },
      },
      logLevel: 'silent',
    });

    const files = (Array.isArray(result) ? result : [result]).flatMap(
      (output) => ('output' in output ? output.output : []),
    );
    const css = files.flatMap((file) =>
      file.type === 'asset' && file.fileName.endsWith('.css')
        ? String(file.source)
        : [],
    );

    expect(css).toHaveLength(1);
    expect(css[0]).toMatch(/color:\s*red/);
    expect(css[0]).toMatch(/color:\s*blue/);
    const imagePath = files.find((file) => file.fileName.endsWith('.svg'));
    expect(imagePath).toBeDefined();
    expect(css[0]).toContain(`/${imagePath?.fileName}`);
  });

  test('invalidates only the generated stylesheet when its source changes', async () => {
    await server.transformRequest('/src/main.ts');
    await server.transformRequest(cssPath);
    await server.transformRequest(virtualId);

    const graph = server.environments.client.moduleGraph;
    const real = graph.getModuleById(cssPath);
    const generated = graph.getModuleById(virtualId);
    expect(real?.lastHMRTimestamp).toBe(0);
    expect(generated?.lastHMRTimestamp).toBe(0);

    const original = await fs.readFile(parentPath, 'utf8');
    try {
      await fs.writeFile(parentPath, original.replace("'red'", "'green'"));

      await expect.poll(() => generated?.lastHMRTimestamp).toBeGreaterThan(0);
      expect(real?.lastHMRTimestamp).toBe(0);
      expect((await server.transformRequest(virtualId))?.code).toMatch(
        /color:\s*green/,
      );
    } finally {
      await fs.writeFile(parentPath, original);
    }
  });
});
