import { expect, test } from 'vitest';
import { resolveConfig } from 'vite';
import { vanillaExtractPlugin } from '@vanilla-extract/vite-plugin';

const resolveSsrExternal = async (
  options?: Parameters<typeof vanillaExtractPlugin>[0],
) => {
  const config = await resolveConfig(
    {
      root: import.meta.dirname,
      configFile: false,
      plugins: [vanillaExtractPlugin(options)],
      logLevel: 'silent',
    },
    'serve',
  );

  return config.environments.ssr.resolve.external;
};

test.each([undefined, 'emitCss', 'inlineCssInDev'] as const)(
  'does not externalize any packages in SSR when `unstable_mode` is %s',
  async (unstable_mode) => {
    expect(await resolveSsrExternal({ unstable_mode })).toEqual([]);
  },
);

test('externalizes runtime packages in SSR when `unstable_mode` is transform', async () => {
  expect(await resolveSsrExternal({ unstable_mode: 'transform' })).toEqual([
    '@vanilla-extract/css',
    '@vanilla-extract/css/fileScope',
    '@vanilla-extract/css/adapter',
  ]);
});
