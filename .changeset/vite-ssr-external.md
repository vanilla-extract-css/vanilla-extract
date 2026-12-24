---
'@vanilla-extract/vite-plugin': patch
---

Fix incompatibility with `@cloudflare/vite-plugin`

The plugin no longer adds `@vanilla-extract/css` to `ssr.external`, unless `unstable_mode` is set to `transform`.
