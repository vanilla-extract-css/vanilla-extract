---
'@vanilla-extract/webpack-plugin': major
---

Keep CSS generated from your `.css.ts` files out of webpack's vendors chunk

Previously, generated CSS pointed to a file inside `@vanilla-extract/webpack-plugin`, so `optimization.splitChunks` could move it to a vendors chunk. This broke HMR when using `style-loader`, and could cause your styles to load before other CSS that they were meant to override. Generated CSS now points to the `.css.ts` file that it came from, so it stays with the code that imports it. CSS generated from files in `node_modules` is unaffected.

**BREAKING CHANGE**:

CSS generated from your own `.css.ts` files may move from a vendors chunk to the chunk of the code that imports it. CSS loaders also now receive the path of the `.css.ts` file as their `resourcePath`.

**MIGRATION GUIDE**:

- If you worked around this issue with custom `splitChunks.cacheGroups`, they can likely be removed. Keep them if you use `style-loader` and rebuild precompiled packages while your dev server is running, as their CSS can still end up in a vendors chunk. Cache groups that match the path of `@vanilla-extract/webpack-plugin` will no longer match CSS generated from your own `.css.ts` files.
- `postcss-loader` and tools that use `browserslist` now search for their configuration starting from the directory of the `.css.ts` file, the same as they do for regular CSS files. In a monorepo, this may result in a different configuration being used. To use the same PostCSS config for all files, set [`postcssOptions.config`](https://github.com/webpack/postcss-loader#config) to its path.
