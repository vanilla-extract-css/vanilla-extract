---
'@vanilla-extract/webpack-plugin': patch
---

Add a hint to errors from `.css.ts` files that import a stylesheet in their dependency graph

These errors are usually unrelated messages such as `ReferenceError: document is not defined` or `No template for dependency: CssDependency`, e.g. when a `.css.ts` file in a Next.js app imports a library whose built output imports its own CSS. The hint lists the stylesheets and the files that import them.
