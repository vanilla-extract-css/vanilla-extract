---
'@vanilla-extract/webpack-plugin': major
---

Drop support for webpack 4. The `peerDependencies` range for `webpack` is now `^5.78.0`, as the plugin now uses the native `this.getOptions()` and `this.utils.contextify()` loader context APIs instead of the `loader-utils` dependency, which has been removed. Webpack `5.78.0` also [fixes a bug](https://github.com/webpack/webpack/pull/16477) that would otherwise break `style-loader` when styles are written in ES module `.css.js` or `.css.mjs` files.

**BREAKING CHANGE**: Projects using `@vanilla-extract/webpack-plugin` must upgrade to webpack `5.78.0` or later.
