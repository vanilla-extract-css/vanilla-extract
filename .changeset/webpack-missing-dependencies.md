---
'@vanilla-extract/webpack-plugin': patch
---

Fix stale styles when creating a file changes what an import in a `.css.ts` file resolves to

For example, creating `theme.ts` when `./theme` previously resolved to `theme/index.ts`. The new file is now picked up in watch mode, and when restoring from webpack's persistent cache.
