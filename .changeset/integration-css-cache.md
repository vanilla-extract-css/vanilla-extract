---
'@vanilla-extract/integration': minor
---

Add a `cssCache` option to `processVanillaFile`, and export a `createCssCache` function

Pass the same cache to every `processVanillaFile` call in a build to avoid generating the CSS of a shared `.css.ts` file once for every file that imports it.
