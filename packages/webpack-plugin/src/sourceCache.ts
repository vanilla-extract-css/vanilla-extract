import { transform } from '@vanilla-extract/integration';

type TransformParams = Parameters<typeof transform>[0];

/**
 * Caches the latest transformed source of each file. Every `.css.ts` file has its own child compiler,
 * and webpack doesn't share built modules between them, so without this a shared file is transformed
 * once for every file that imports it.
 */
export type SourceCache = Map<
  string,
  { params: TransformParams; result: Promise<string> }
>;

export const createSourceCache = (): SourceCache => new Map();

export function cachedSourceTransform(
  cache: SourceCache,
  params: TransformParams,
): Promise<string> {
  const cached = cache.get(params.filePath);

  if (
    cached &&
    cached.params.source === params.source &&
    cached.params.rootPath === params.rootPath &&
    cached.params.packageName === params.packageName &&
    cached.params.identOption === params.identOption
  ) {
    return cached.result;
  }

  // Child compilers run concurrently, so cache the promise to also share transforms in progress
  const result = transform(params);
  cache.set(params.filePath, { params, result });

  return result;
}
