import { createHash } from 'node:crypto';
import { serialize } from 'node:v8';

interface TransformResult {
  css: string;
  usedCompositions: Set<string>;
}

/**
 * Caches the latest CSS for each file scope. Pass the same cache to every `processVanillaFile` call
 * in a build to avoid transforming a shared file (e.g. sprinkles) once for every file that imports it.
 */
export type CssCache = Map<string, TransformResult & { key: string }>;

export const createCssCache = (): CssCache => new Map();

function getCacheKey(cssObjs: Array<unknown>): string | null {
  try {
    // Unlike JSON, this preserves values that affect the output, e.g. `undefined` and `NaN`
    return createHash('sha1').update(serialize(cssObjs)).digest('hex');
  } catch {
    // Some values can't be serialized, e.g. functions
    return null;
  }
}

/**
 * The transform also depends on every class name and composition registered by the file being
 * processed. These differ for each file, so including them in the key would prevent any reuse. Leaving
 * them out is safe because anything `cssObjs` references was registered by the file scope itself, or by
 * one of its dependencies. The compiler package's CSS cache makes the same assumption.
 */
export function cachedCssTransform(
  cache: CssCache | undefined,
  serialisedFileScope: string,
  cssObjs: Array<unknown>,
  transform: () => TransformResult,
): TransformResult {
  // The key must be created before transforming, as the transform can mutate `cssObjs`
  const key = cache ? getCacheKey(cssObjs) : null;

  if (!cache || key === null) {
    return transform();
  }

  const cached = cache.get(serialisedFileScope);

  if (cached?.key === key) {
    return cached;
  }

  const result = { key, ...transform() };
  cache.set(serialisedFileScope, result);

  return result;
}
