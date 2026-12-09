import { readFileSync } from 'fs';
import path from 'path';
import type { Page } from '@playwright/test';

const fixturesDir = path.resolve(__dirname, '../../fixtures');

const themedFonts = {
  'anton-latin-400-normal.woff2': 'Anton-Regular.woff2',
  'comic-neue-latin-400-normal.woff2': 'ComicNeue-Regular.woff2',
};

const defaultFont = readFileSync(
  path.join(
    fixturesDir,
    'next-16-app-pages-router/src/styles/fonts/Inter-Regular.woff2',
  ),
  'base64',
);

// `:where` has no specificity, so any style set by a fixture takes precedence
const platformAgnosticStyles = `
  @font-face {
    font-family: PlaywrightDefault;
    src: url(data:font/woff2;base64,${defaultFont}) format('woff2');
  }
  :where(html) { font-family: PlaywrightDefault; }
  :where(button, input, code, pre) { font-family: inherit; }
  :where(button) { border: 2px outset black; }
`;

/** Makes text render the same on macOS and Linux, so they can share screenshots */
export const usePlatformAgnosticFonts = async (page: Page) => {
  for (const [remoteFile, localFile] of Object.entries(themedFonts)) {
    await page.route(`https://cdn.jsdelivr.net/**/${remoteFile}`, (route) =>
      route.fulfill({
        path: path.join(fixturesDir, 'themed/src/fonts', localFile),
        contentType: 'font/woff2',
        headers: { 'access-control-allow-origin': '*' },
      }),
    );
  }

  await page.addInitScript((css) => {
    const sheet = new CSSStyleSheet();
    sheet.replaceSync(css);
    document.adoptedStyleSheets.push(sheet);
  }, platformAgnosticStyles);
};
