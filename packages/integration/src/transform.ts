import * as babel from '@babel/core';
import vanillaBabelPlugin from '@vanilla-extract/babel-plugin-debug-ids';

import { addFileScope } from './addFileScope';
import type { IdentifierOption } from './types';

interface TransformParams {
  source: string;
  filePath: string;
  rootPath: string;
  packageName: string;
  identOption: IdentifierOption;
  globalAdapterIdentifier?: string;
}

const getBabelOptions = (
  filePath: string,
  rootPath: string,
): babel.TransformOptions => ({
  filename: filePath,
  cwd: rootPath,
  plugins: [vanillaBabelPlugin],
  parserOpts: { plugins: ['typescript'] },
  configFile: false,
  babelrc: false,
});

export const transformSync = ({
  source,
  filePath,
  rootPath,
  packageName,
  identOption,
}: TransformParams): string => {
  let code = source;

  if (identOption === 'debug') {
    const result = babel.transformSync(
      source,
      getBabelOptions(filePath, rootPath),
    );

    if (!result || result.code == null) {
      throw new Error('Error adding debug IDs');
    }

    code = result.code;
  }

  return addFileScope({
    source: code,
    filePath,
    rootPath,
    packageName,
  });
};

export const transform = async ({
  source,
  filePath,
  rootPath,
  packageName,
  identOption,
  globalAdapterIdentifier,
}: TransformParams): Promise<string> => {
  let code = source;

  if (identOption === 'debug') {
    const result = await babel.transformAsync(
      source,
      getBabelOptions(filePath, rootPath),
    );

    if (!result || result.code == null) {
      throw new Error('Error adding debug IDs');
    }

    code = result.code;
  }

  return addFileScope({
    source: code,
    filePath,
    rootPath,
    packageName,
    globalAdapterIdentifier,
  });
};
