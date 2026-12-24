---
'@vanilla-extract/webpack-plugin': patch
---

perf: Only add debug IDs to a shared `.css.ts` file once, instead of once for every `.css.ts` file that imports it

This improves the performance of cold development builds in projects with many shared `.css.ts` files. Production builds are unaffected, as they don't use debug IDs by default.
