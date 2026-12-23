# @vanilla-extract/next-plugin

## 3.0.0

### Major Changes

- [#1815](https://github.com/vanilla-extract-css/vanilla-extract/pull/1815) [`cb1f150`](https://github.com/vanilla-extract-css/vanilla-extract/commit/cb1f150b823f9a321b6fb517862c94e0fcbf04d3) Thanks [@askoufis](https://github.com/askoufis)! - Drop support for Next.js versions below 16
  
  **BREAKING CHANGE**: The minimum supported version of `next` is now `^16.0.0`. The `semver` dependency has been removed, and `unstable_turbopack.mode` `'auto'` now always enables Turbopack config since Next.js version detection is no longer required. Please note that turbopack support is still experimental.
  
  **MIGRATION GUIDE**: Upgrade to Next.js 16 or later.

### Minor Changes

- [#1840](https://github.com/vanilla-extract-css/vanilla-extract/pull/1840) [`554f67f`](https://github.com/vanilla-extract-css/vanilla-extract/commit/554f67f0f0552eb8f16621a48b712b0737d109d2) Thanks [@askoufis](https://github.com/askoufis)! - Add `unstable_turbopack.splitCssPerRule` to `@vanilla-extract/next-plugin`.
  
  Omit it or set it to `true` to keep the previous behavior: one virtual CSS module per rule. Set it to `false` to emit one module per stylesheet, which can speed up compilation and reduce memory use but may [duplicate rules and change the cascade](https://vanilla-extract.style/documentation/integrations/next/#turbopack-css-splitting).
  
  ```ts
  // next.config.ts
  import { createVanillaExtractPlugin } from '@vanilla-extract/next-plugin';
  
  const withVanillaExtract = createVanillaExtractPlugin({
    unstable_turbopack: {
      mode: 'auto',
      splitCssPerRule: false
    }
  });
  
  export default withVanillaExtract({});
  ```

### Patch Changes

- Updated dependencies [[`cb1f150`](https://github.com/vanilla-extract-css/vanilla-extract/commit/cb1f150b823f9a321b6fb517862c94e0fcbf04d3), [`1d9ffc3`](https://github.com/vanilla-extract-css/vanilla-extract/commit/1d9ffc325752ef2d96dac4a377166b4f9881cdeb), [`e434526`](https://github.com/vanilla-extract-css/vanilla-extract/commit/e434526b1e932727a7eb49dea67fa2d90cd37989), [`e690192`](https://github.com/vanilla-extract-css/vanilla-extract/commit/e69019273a807f1c4a4656b7928536b62054598a), [`554f67f`](https://github.com/vanilla-extract-css/vanilla-extract/commit/554f67f0f0552eb8f16621a48b712b0737d109d2), [`93fb621`](https://github.com/vanilla-extract-css/vanilla-extract/commit/93fb6215de0f7402c3c9cd15af017312aa1e5ef0), [`38e5b8a`](https://github.com/vanilla-extract-css/vanilla-extract/commit/38e5b8a905c80d4e0ef7e8b6dff8cf36b23216d2), [`f8f6ea0`](https://github.com/vanilla-extract-css/vanilla-extract/commit/f8f6ea077d652798450cb3d5e2acfdf52a9e6ef0), [`995d1e8`](https://github.com/vanilla-extract-css/vanilla-extract/commit/995d1e8150e0d8ed73ca711751dcae7ab9939dce), [`e58425e`](https://github.com/vanilla-extract-css/vanilla-extract/commit/e58425e200a6111672e0149f0e93923971bb608d), [`7ddc353`](https://github.com/vanilla-extract-css/vanilla-extract/commit/7ddc353f2b79cfd60f153a442f2000d6922608df)]:
  - @vanilla-extract/turbopack-plugin@1.0.0
  - @vanilla-extract/webpack-plugin@3.0.0

## 2.5.2

### Patch Changes

- [#1722](https://github.com/vanilla-extract-css/vanilla-extract/pull/1722) [`99edac2`](https://github.com/vanilla-extract-css/vanilla-extract/commit/99edac2ee3ae8c6b37d70dd8e65f95fa34a0babc) Thanks [@askoufis](https://github.com/askoufis)! - Fixes a bug where the `externals` option was silently ignored

- Updated dependencies [[`99edac2`](https://github.com/vanilla-extract-css/vanilla-extract/commit/99edac2ee3ae8c6b37d70dd8e65f95fa34a0babc)]:
  - @vanilla-extract/webpack-plugin@2.3.27

## 2.5.1

### Patch Changes

- [#1692](https://github.com/vanilla-extract-css/vanilla-extract/pull/1692) [`495bc90`](https://github.com/vanilla-extract-css/vanilla-extract/commit/495bc902e19b69aa3ebd52ab94072e8535183708) Thanks [@askoufis](https://github.com/askoufis)! - Update turbopack plugin dep to fix bad release

## 2.5.0

### Minor Changes

- [#1639](https://github.com/vanilla-extract-css/vanilla-extract/pull/1639) [`c0e2812`](https://github.com/vanilla-extract-css/vanilla-extract/commit/c0e2812f532f934d52c4728a0a167327420ff6f1) Thanks [@RJWadley](https://github.com/RJWadley)! - Add experimental Turbopack support for Next.js >= 16.0.0

  See [the Next.js docs](https://vanilla-extract.style/documentation/integrations/next/#unstable_turbopack) for more info.
  Ensure you are on the latest version of `@vanilla-extract/css` before attempting to use Turbopack.

### Patch Changes

- Updated dependencies [[`1a63a60`](https://github.com/vanilla-extract-css/vanilla-extract/commit/1a63a600b7a707f9317ce5f6607998eba4eb9c99)]:
  - @vanilla-extract/turbopack-plugin@0.1.0
  - @vanilla-extract/webpack-plugin@2.3.26

## 2.4.17

### Patch Changes

- Updated dependencies []:
  - @vanilla-extract/webpack-plugin@2.3.25

## 2.4.16

### Patch Changes

- Updated dependencies []:
  - @vanilla-extract/webpack-plugin@2.3.24

## 2.4.15

### Patch Changes

- Updated dependencies []:
  - @vanilla-extract/webpack-plugin@2.3.23

## 2.4.14

### Patch Changes

- [#1610](https://github.com/vanilla-extract-css/vanilla-extract/pull/1610) [`2b0be1b`](https://github.com/vanilla-extract-css/vanilla-extract/commit/2b0be1be15dcdc3df3248305fe80e566cce794cd) Thanks [@askoufis](https://github.com/askoufis)! - Revert "Improve ESM package entrypoints (#1597)" to fix `Named export not found` error when importing ESM entrypoints

- Updated dependencies [[`2b0be1b`](https://github.com/vanilla-extract-css/vanilla-extract/commit/2b0be1be15dcdc3df3248305fe80e566cce794cd)]:
  - @vanilla-extract/webpack-plugin@2.3.22

## 2.4.13

### Patch Changes

- [#1602](https://github.com/vanilla-extract-css/vanilla-extract/pull/1602) [`7a78ebe`](https://github.com/vanilla-extract-css/vanilla-extract/commit/7a78ebeaad015d072664206cdbe59642399b405b) Thanks [@Pnlvfx](https://github.com/Pnlvfx)! - Fix `require is not defined` error in ESM bundles by calling `createRequire`

- Updated dependencies [[`7a78ebe`](https://github.com/vanilla-extract-css/vanilla-extract/commit/7a78ebeaad015d072664206cdbe59642399b405b)]:
  - @vanilla-extract/webpack-plugin@2.3.21

## 2.4.12

### Patch Changes

- [#1597](https://github.com/vanilla-extract-css/vanilla-extract/pull/1597) [`a7fccf8`](https://github.com/vanilla-extract-css/vanilla-extract/commit/a7fccf8a2626d610c060e095e0b9fb48a4ca5c9e) Thanks [@drwpow](https://github.com/drwpow)! - Fix ESM import path

- Updated dependencies [[`a7fccf8`](https://github.com/vanilla-extract-css/vanilla-extract/commit/a7fccf8a2626d610c060e095e0b9fb48a4ca5c9e)]:
  - @vanilla-extract/webpack-plugin@2.3.20

## 2.4.11

### Patch Changes

- Updated dependencies []:
  - @vanilla-extract/webpack-plugin@2.3.19

## 2.4.10

### Patch Changes

- Updated dependencies []:
  - @vanilla-extract/webpack-plugin@2.3.18

## 2.4.9

### Patch Changes

- Updated dependencies []:
  - @vanilla-extract/webpack-plugin@2.3.17

## 2.4.8

### Patch Changes

- Updated dependencies []:
  - @vanilla-extract/webpack-plugin@2.3.16

## 2.4.7

### Patch Changes

- Updated dependencies []:
  - @vanilla-extract/webpack-plugin@2.3.15

## 2.4.6

### Patch Changes

- Updated dependencies []:
  - @vanilla-extract/webpack-plugin@2.3.14

## 2.4.5

### Patch Changes

- Updated dependencies []:
  - @vanilla-extract/webpack-plugin@2.3.13

## 2.4.4

### Patch Changes

- Updated dependencies []:
  - @vanilla-extract/webpack-plugin@2.3.12

## 2.4.3

### Patch Changes

- Updated dependencies []:
  - @vanilla-extract/webpack-plugin@2.3.11

## 2.4.2

### Patch Changes

- Updated dependencies []:
  - @vanilla-extract/webpack-plugin@2.3.10

## 2.4.1

### Patch Changes

- [#1335](https://github.com/vanilla-extract-css/vanilla-extract/pull/1335) [`b8a99e4980710a34692034d5da43e584edbc3d17`](https://github.com/vanilla-extract-css/vanilla-extract/commit/b8a99e4980710a34692034d5da43e584edbc3d17) Thanks [@askoufis](https://github.com/askoufis)! - Add `types` field to `package.json`

- Updated dependencies [[`b8a99e4980710a34692034d5da43e584edbc3d17`](https://github.com/vanilla-extract-css/vanilla-extract/commit/b8a99e4980710a34692034d5da43e584edbc3d17)]:
  - @vanilla-extract/webpack-plugin@2.3.9

## 2.4.0

### Minor Changes

- [#1365](https://github.com/vanilla-extract-css/vanilla-extract/pull/1365) [`ed67731`](https://github.com/vanilla-extract-css/vanilla-extract/commit/ed67731efe19c319a4ed5015e00b8a19a4116dd1) Thanks [@renrizzolo](https://github.com/renrizzolo)! - Pages router: use next-style-loader in dev, output css in ssr

## 2.3.7

### Patch Changes

- [#1333](https://github.com/vanilla-extract-css/vanilla-extract/pull/1333) [`6ac9f66`](https://github.com/vanilla-extract-css/vanilla-extract/commit/6ac9f667cdfde0050e40cf5eaf8ae03078f5d26d) Thanks [@askoufis](https://github.com/askoufis)! - Use a more accurate regex for detecting [webpack template strings] in paths

  We now use a modified version of the regex from the webpack source code to detect template strings in paths.
  As long as the path isn't already escaped, we should detect it.

  [webpack template strings]: https://webpack.js.org/configuration/output/#template-strings

- Updated dependencies [[`6ac9f66`](https://github.com/vanilla-extract-css/vanilla-extract/commit/6ac9f667cdfde0050e40cf5eaf8ae03078f5d26d)]:
  - @vanilla-extract/webpack-plugin@2.3.7

## 2.3.6

### Patch Changes

- [#1247](https://github.com/vanilla-extract-css/vanilla-extract/pull/1247) [`f0c3be9`](https://github.com/vanilla-extract-css/vanilla-extract/commit/f0c3be99ca437fb1f61ecde58fdf58cccc3256bb) Thanks [@askoufis](https://github.com/askoufis)! - Fixes a bug that was causing style compilation to fail on paths containing [webpack template strings] such as `[id]` or [Next.js dynamic routes] such as `[slug]`.

  [webpack template strings]: https://webpack.js.org/configuration/output/#template-strings
  [next.js dynamic routes]: https://nextjs.org/docs/app/building-your-application/routing/dynamic-routes

- Updated dependencies [[`f0c3be9`](https://github.com/vanilla-extract-css/vanilla-extract/commit/f0c3be99ca437fb1f61ecde58fdf58cccc3256bb)]:
  - @vanilla-extract/webpack-plugin@2.3.5

## 2.3.5

### Patch Changes

- [#1264](https://github.com/vanilla-extract-css/vanilla-extract/pull/1264) [`e531c41`](https://github.com/vanilla-extract-css/vanilla-extract/commit/e531c4170da11ba6446e256b3af04a288841491a) Thanks [@mrm007](https://github.com/mrm007)! - Update dependencies

- Updated dependencies [[`e531c41`](https://github.com/vanilla-extract-css/vanilla-extract/commit/e531c4170da11ba6446e256b3af04a288841491a)]:
  - @vanilla-extract/webpack-plugin@2.3.4

## 2.3.4

### Patch Changes

- [#1291](https://github.com/vanilla-extract-css/vanilla-extract/pull/1291) [`00af971`](https://github.com/vanilla-extract-css/vanilla-extract/commit/00af9715e522d9caf6e90cb138dee13580b8dea1) Thanks [@mrm007](https://github.com/mrm007)! - Update dependency `@vanilla-extract/integration`

- [#1254](https://github.com/vanilla-extract-css/vanilla-extract/pull/1254) [`f373d7f`](https://github.com/vanilla-extract-css/vanilla-extract/commit/f373d7f6b59f43236dc713e1b421ef4631f392c0) Thanks [@EvgenNoskov](https://github.com/EvgenNoskov)! - Allow hyphens in class names when using a custom identifier

- Updated dependencies [[`00af971`](https://github.com/vanilla-extract-css/vanilla-extract/commit/00af9715e522d9caf6e90cb138dee13580b8dea1), [`f373d7f`](https://github.com/vanilla-extract-css/vanilla-extract/commit/f373d7f6b59f43236dc713e1b421ef4631f392c0)]:
  - @vanilla-extract/webpack-plugin@2.3.3

## 2.3.3

### Patch Changes

- [#1262](https://github.com/vanilla-extract-css/vanilla-extract/pull/1262) [`610c50b`](https://github.com/vanilla-extract-css/vanilla-extract/commit/610c50b0012ece0d06530faab3f5e442a55fc39e) Thanks [@mrm007](https://github.com/mrm007)! - Update Babel config to target Node.js 14

- Updated dependencies [[`610c50b`](https://github.com/vanilla-extract-css/vanilla-extract/commit/610c50b0012ece0d06530faab3f5e442a55fc39e)]:
  - @vanilla-extract/webpack-plugin@2.3.2

## 2.3.2

### Patch Changes

- [#1193](https://github.com/vanilla-extract-css/vanilla-extract/pull/1193) [`a22dd4d`](https://github.com/vanilla-extract-css/vanilla-extract/commit/a22dd4da82e4338b8f13fdf66827f6e061ff2038) Thanks [@syfxlin](https://github.com/syfxlin)! - Fixes Next.js 13.5.x CSS output on Windows when using React Server Components

## 2.3.1

### Patch Changes

- [#1180](https://github.com/vanilla-extract-css/vanilla-extract/pull/1180) [`89224fe`](https://github.com/vanilla-extract-css/vanilla-extract/commit/89224fe9d68d984f818ec3d4496952e4e919a241) Thanks [@syfxlin](https://github.com/syfxlin)! - Fixes Next.js 13 CSS output on Windows when using React Server Components

- Updated dependencies [[`89224fe`](https://github.com/vanilla-extract-css/vanilla-extract/commit/89224fe9d68d984f818ec3d4496952e4e919a241)]:
  - @vanilla-extract/webpack-plugin@2.3.1

## 2.3.0

### Minor Changes

- [#1160](https://github.com/vanilla-extract-css/vanilla-extract/pull/1160) [`e391bae`](https://github.com/vanilla-extract-css/vanilla-extract/commit/e391baec32463c60503f631ace578a71952f8180) Thanks [@SombreroElGringo](https://github.com/SombreroElGringo)! - Users can now provide a custom identifier hashing function

### Patch Changes

- Updated dependencies [[`e391bae`](https://github.com/vanilla-extract-css/vanilla-extract/commit/e391baec32463c60503f631ace578a71952f8180)]:
  - @vanilla-extract/webpack-plugin@2.3.0

## 2.2.2

### Patch Changes

- [#1155](https://github.com/vanilla-extract-css/vanilla-extract/pull/1155) [`1cb537b`](https://github.com/vanilla-extract-css/vanilla-extract/commit/1cb537b04b5733d5d3a697c6f355c44465c9c468) Thanks [@GeeWizWow](https://github.com/GeeWizWow)! - Fix URL statements not not respecting Next's setup for resolving assets

## 2.2.1

### Patch Changes

- [#1148](https://github.com/vanilla-extract-css/vanilla-extract/pull/1148) [`b279bb5`](https://github.com/vanilla-extract-css/vanilla-extract/commit/b279bb5fc4902abb68319f44948e0f66d60125b6) Thanks [@mattcompiles](https://github.com/mattcompiles)! - Fix error when intializing plugin

## 2.2.0

### Minor Changes

- [#1105](https://github.com/vanilla-extract-css/vanilla-extract/pull/1105) [`9541d79`](https://github.com/vanilla-extract-css/vanilla-extract/commit/9541d79722b9e0488422ee116a31567c0ac192d6) Thanks [@SukkaW](https://github.com/SukkaW)! - Fix #1101. Correctly handle Next.js configuration.

## 2.1.3

### Patch Changes

- [#1099](https://github.com/vanilla-extract-css/vanilla-extract/pull/1099) [`0d1c17a`](https://github.com/vanilla-extract-css/vanilla-extract/commit/0d1c17a3ffa0212466370a9c0840774e73793f3a) Thanks [@shuding](https://github.com/shuding)! - Use the resolved Next.js config in `next-plugin`

## 2.1.2

### Patch Changes

- [#1060](https://github.com/vanilla-extract-css/vanilla-extract/pull/1060) [`71f1dc5`](https://github.com/vanilla-extract-css/vanilla-extract/commit/71f1dc50d01fab62087f86d1ed1ee9025913f328) Thanks [@SuttonJack](https://github.com/SuttonJack)! - Prepare next-plugin for Next 13 App Dir support

* [#912](https://github.com/vanilla-extract-css/vanilla-extract/pull/912) [`9cefba8`](https://github.com/vanilla-extract-css/vanilla-extract/commit/9cefba8aff8321b85f3349ab622fec6e344d8f0a) Thanks [@nix6839](https://github.com/nix6839)! - Add types to Nextjs plugin configuration

## 2.1.1

### Patch Changes

- [#852](https://github.com/vanilla-extract-css/vanilla-extract/pull/852) [`dfc6405`](https://github.com/vanilla-extract-css/vanilla-extract/commit/dfc640593b5c627364c5423c3110b048f51844e4) Thanks [@mattcompiles](https://github.com/mattcompiles)! - Fix `Cannot find module *.css.ts.vanilla.css` issue

  Previously, CSS was being output on both the client and server builds. This fix ensure CSS is only output on the client build.

## 2.1.0

### Minor Changes

- [#827](https://github.com/vanilla-extract-css/vanilla-extract/pull/827) [`9cfb9a1`](https://github.com/vanilla-extract-css/vanilla-extract/commit/9cfb9a196fb84bd9d7984c1370488fd68e7ea1d0) Thanks [@mattcompiles](https://github.com/mattcompiles)! - Remove requirement for `@vanilla-extract/babel-plugin`

  Previously, to get automatic debug IDs you needed to use Babel with the `@vanilla-extract/babel-plugin` in your config. As this is no longer the case, the `@vanilla-extract/babel-plugin` should be removed completely from your project.

### Patch Changes

- Updated dependencies [[`9cfb9a1`](https://github.com/vanilla-extract-css/vanilla-extract/commit/9cfb9a196fb84bd9d7984c1370488fd68e7ea1d0)]:
  - @vanilla-extract/webpack-plugin@2.2.0

## 2.0.2

### Patch Changes

- [#645](https://github.com/vanilla-extract-css/vanilla-extract/pull/645) [`5ebca75`](https://github.com/vanilla-extract-css/vanilla-extract/commit/5ebca758d18e7d55d0c079c00178cb14e936ac2e) Thanks [@mattcompiles](https://github.com/mattcompiles)! - Bump `@vanilla-extract/integration` dep

- Updated dependencies [[`5ebca75`](https://github.com/vanilla-extract-css/vanilla-extract/commit/5ebca758d18e7d55d0c079c00178cb14e936ac2e)]:
  - @vanilla-extract/webpack-plugin@2.1.7

## 2.0.1

### Patch Changes

- [#543](https://github.com/vanilla-extract-css/vanilla-extract/pull/543) [`2c7abb1`](https://github.com/vanilla-extract-css/vanilla-extract/commit/2c7abb1f981fc030decf01e460e2478ff84c4013) Thanks [@mattcompiles](https://github.com/mattcompiles)! - Ensure code is compatible with node 12

- Updated dependencies [[`2c7abb1`](https://github.com/vanilla-extract-css/vanilla-extract/commit/2c7abb1f981fc030decf01e460e2478ff84c4013)]:
  - @vanilla-extract/webpack-plugin@2.1.5

## 2.0.0

### Major Changes

- [#537](https://github.com/vanilla-extract-css/vanilla-extract/pull/537) [`014f551`](https://github.com/vanilla-extract-css/vanilla-extract/commit/014f551a16a5a42fbe46d2489f4157249d9cab1d) Thanks [@mattcompiles](https://github.com/mattcompiles)! - Bump minimum version of Next to 12.0.5.

## 1.0.1

### Patch Changes

- [#443](https://github.com/vanilla-extract-css/vanilla-extract/pull/443) [`18363ee`](https://github.com/vanilla-extract-css/vanilla-extract/commit/18363ee319bf498ed97b068414f13f5383c41405) Thanks [@swudged](https://github.com/swudged)! - Support Next.js v12
