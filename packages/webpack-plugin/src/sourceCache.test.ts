import { transform } from '@vanilla-extract/integration';
import { describe, expect, test } from 'vitest';
import { cachedSourceTransform, createSourceCache } from './sourceCache';

const params: Parameters<typeof transform>[0] = {
  source: `
    import { style } from '@vanilla-extract/css';
    export const red = style({ color: 'red' });
  `,
  filePath: '/app/src/shared.css.ts',
  rootPath: '/app',
  packageName: 'app',
  identOption: 'debug',
};

const changedParams: Array<Partial<typeof params>> = [
  { source: params.source.replaceAll('red', 'blue') },
  { rootPath: '/app/src' },
  { packageName: 'other-app' },
  { identOption: 'short' },
];

describe('cachedSourceTransform', () => {
  test('shares transforms of the same file, including those in progress', async () => {
    const cache = createSourceCache();

    const first = cachedSourceTransform(cache, params);
    const second = cachedSourceTransform(cache, { ...params });

    expect(second).toBe(first);
    expect(await first).toBe(await transform(params));
  });

  test.each(changedParams)('transforms again when given %o', async (change) => {
    const cache = createSourceCache();
    const newParams = { ...params, ...change };

    const before = await cachedSourceTransform(cache, params);
    const after = await cachedSourceTransform(cache, newParams);

    expect(after).not.toBe(before);
    expect(after).toBe(await transform(newParams));
  });
});
