import path from 'path';
import { normalizePath } from '@vanilla-extract/integration';
import type { Compilation } from 'webpack';

interface StylesheetImport {
  resource: string;
  issuer: string | undefined;
}

const stylesheetFilter = /\.(css|pcss|postcss|sss|sass|scss|less|styl)$/i;

const isStylesheet = (
  resourcePath: string | undefined,
): resourcePath is string =>
  resourcePath !== undefined && stylesheetFilter.test(resourcePath);

export function getStylesheetImports(
  compilation: Compilation,
): Array<StylesheetImport> {
  const { NormalModule } = compilation.compiler.webpack;
  const getResourcePath = (module: unknown) =>
    module instanceof NormalModule ? module.resource.split('?')[0] : undefined;

  const stylesheetImports = new Map<string, StylesheetImport>();

  for (const module of compilation.modules) {
    const resource = getResourcePath(module);
    const issuer = getResourcePath(compilation.moduleGraph.getIssuer(module));

    if (isStylesheet(resource) && !isStylesheet(issuer)) {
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
  typeof (error as { message?: unknown }).message === 'string';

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
    'Stylesheets imported by .css.ts files and their dependencies go through your browser CSS loaders, which usually fail when the .css.ts file is evaluated at build time.',
    'If the stylesheet comes from a library built with @vanilla-extract/rollup-plugin, see https://vanilla-extract.style/documentation/integrations/rollup/',
  ].join('\n');

  const { message, stack } = error;
  error.message += hint;
  // webpack reports a loader error's stack rather than its message
  if (typeof stack === 'string') {
    error.stack =
      message && stack.includes(message)
        ? stack.replace(message, error.message)
        : `${stack}${hint}`;
  }
}
