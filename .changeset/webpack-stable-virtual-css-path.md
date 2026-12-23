---
'@vanilla-extract/webpack-plugin': patch
---

Fix styles disappearing during HMR when a `.css.ts` file outside of the webpack `context` (e.g. in another package of a monorepo) is imported from multiple directories
