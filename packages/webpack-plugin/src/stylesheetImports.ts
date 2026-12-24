import path from 'path';
import { normalizePath } from '@vanilla-extract/integration';
import type { Compilation, Module } from 'webpack';

interface StylesheetImport {
  resource: string;
  issuer: string | undefined;
}

const stylesheetFilter = /\.(css|pcss|postcss|sss|sass|scss|less|styl)$/i;

const getResourcePath = (mod: Module | null | undefined): string | undefined =>
  mod && 'resource' in mod && typeof mod.resource === 'string'
    ? mod.resource.split('?')[0]
    : undefined;

const isStylesheet = (
  resourcePath: string | undefined,
): resourcePath is string =>
  resourcePath !== undefined && stylesheetFilter.test(resourcePath);

export const isStylesheetModule = (mod: Module | null | undefined): boolean =>
  isStylesheet(getResourcePath(mod));

// Asset modules don't run any code when they're evaluated, so they can't be the cause of an error.
// Neither does webpack's native CSS, unless it's configured to insert `<style>` tags.
const canCauseError = (mod: Module) =>
  mod.type.startsWith('javascript/') ||
  ('exportType' in mod && mod.exportType === 'style');

export function getStylesheetImports(
  compilation: Compilation,
): Array<StylesheetImport> {
  const stylesheetImports = new Map<string, StylesheetImport>();

  for (const mod of compilation.modules) {
    const resource = getResourcePath(mod);
    const issuer = getResourcePath(compilation.moduleGraph.getIssuer(mod));

    if (isStylesheet(resource) && canCauseError(mod) && !isStylesheet(issuer)) {
      stylesheetImports.set(resource, { resource, issuer });
    }
  }

  return Array.from(stylesheetImports.values());
}

const hasMessage = (
  error: unknown,
): error is { message: string; stack?: string } =>
  typeof error === 'object' &&
  error !== null &&
  'message' in error &&
  typeof error.message === 'string';

export function addStylesheetImportHint(
  error: unknown,
  {
    rootContext,
    resourcePath,
    stylesheetImports,
  }: {
    rootContext: string;
    resourcePath: string;
    stylesheetImports: Array<StylesheetImport>;
  },
): void {
  if (stylesheetImports.length === 0 || !hasMessage(error)) {
    return;
  }

  const relative = (file: string) =>
    normalizePath(path.relative(rootContext, file));

  const hint = [
    '',
    '',
    `A stylesheet is imported in the dependency graph of ${relative(resourcePath)}, which may be the cause of this error:`,
    ...stylesheetImports.map(({ resource, issuer }) =>
      issuer
        ? `  ${relative(resource)} (imported by ${relative(issuer)})`
        : `  ${relative(resource)}`,
    ),
    'Stylesheets imported by .css.ts files and their dependencies go through your browser CSS loaders, which can fail when the .css.ts file is evaluated at build time.',
    'If the stylesheet comes from a library built with @vanilla-extract/rollup-plugin, see https://vanilla-extract.style/documentation/integrations/rollup/',
  ].join('\n');

  const { message, stack } = error;
  const messageWithHint = `${message}${hint}`;

  try {
    error.message = messageWithHint;
    // webpack reports a loader error's stack rather than its message
    if (typeof stack === 'string') {
      error.stack =
        message && stack.includes(message)
          ? stack.replace(message, () => messageWithHint)
          : `${stack}${hint}`;
    }
  } catch {
    // Some errors are read-only, e.g. `DOMException`. Reporting the original error is more
    // important than adding the hint.
  }
}
