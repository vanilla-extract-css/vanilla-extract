---
'@vanilla-extract/webpack-plugin': patch
---

perf: Only generate the CSS of a shared `.css.ts` file once, instead of once for every `.css.ts` file that imports it

This improves development and production build performance, including in Next.js when using webpack. Projects with a large `sprinkles` config, or many shared `.css.ts` files (e.g. a design system), will see the biggest improvement.
