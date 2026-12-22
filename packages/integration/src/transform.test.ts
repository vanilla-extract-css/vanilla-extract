import path from 'path';
import { expect, test } from 'vitest';
import { transformSync } from './transform';

test('transformSync adds debug IDs without stripping TypeScript', () => {
  const output = transformSync({
    source: `
      import { style } from '@vanilla-extract/css';
      import type { StyleRule } from '@vanilla-extract/css';

      const rule = { color: 'red' } satisfies StyleRule;
      export const box: string = style(rule);
    `,
    filePath: path.join(__dirname, 'styles.css.ts'),
    rootPath: __dirname,
    packageName: 'test-package',
    identOption: 'debug',
  });

  expect(output).toContain('satisfies StyleRule');
  expect(output).toContain('export const box: string = style(rule, "box");');
});
