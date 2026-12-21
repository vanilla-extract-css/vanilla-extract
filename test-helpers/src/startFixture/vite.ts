import path from 'path';

import type { InlineConfig } from 'vite';
import { vanillaExtractPlugin } from '@vanilla-extract/vite-plugin';
import inspect from 'vite-plugin-inspect';

import type { TestServer } from './types';
import { createOutputDir } from './outputDir';

export interface ViteFixtureOptions {
  type: 'vite';
  mode?: 'development' | 'production';
  port: number;
}
export const startViteFixture = async (
  fixtureName: string,
  { mode = 'development', port = 3000 }: ViteFixtureOptions,
): Promise<TestServer> => {
  const root = path.dirname(
    require.resolve(`@fixtures/${fixtureName}/package.json`),
  );

  const config: InlineConfig = {
    configFile: false,
    root,
    logLevel: 'error',
    plugins: [vanillaExtractPlugin(), mode === 'development' && inspect()],
    server: {
      port,
      strictPort: true,
    },
    build: {
      cssCodeSplit: false,
      minify: false,
    },
  };

  const { createServer, build, preview } = await import('vite');

  if (mode === 'development') {
    const server = await createServer(config);

    await server.listen();

    return {
      type: 'vite',
      url: `http://localhost:${port}`,
      close: () => {
        return server.close();
      },
    };
  }

  const { outputDir, removeOutputDir } = await createOutputDir(
    fixtureName,
    'vite-production',
  );

  try {
    const result = await build({
      ...config,
      build: { ...config.build, outDir: outputDir },
    });

    if (!('output' in result)) {
      throw new Error('Unexpected build output');
    }

    const stylesheet = result.output.find((asset) =>
      asset.name?.endsWith('.css'),
    )?.fileName;
    const server = await preview({
      configFile: false,
      root,
      logLevel: config.logLevel,
      appType: 'mpa',
      build: { outDir: outputDir },
      preview: { port, strictPort: true },
    });

    return {
      type: 'vite',
      url: `http://localhost:${port}`,
      stylesheet,
      close: async () => {
        await server.close();
        await removeOutputDir();
      },
    };
  } catch (error) {
    await removeOutputDir();
    throw error;
  }
};
