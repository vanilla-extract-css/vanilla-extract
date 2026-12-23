# @vanilla-extract/compiler

## 0.8.0

### Minor Changes

- [#1818](https://github.com/vanilla-extract-css/vanilla-extract/pull/1818) [`e6bc070`](https://github.com/vanilla-extract-css/vanilla-extract/commit/e6bc0706a2ed1db1eddacf58fd494c381d5eec92) Thanks [@askoufis](https://github.com/askoufis)! - Update `vite` dependency to `^8.0.0` and `vite-node` dependency to `^6.0.0`
  
  **BREAKING CHANGE**: The compiler now uses Vite 8 internally. Any Vite plugins or config passed via the `viteConfig`, `vitePlugins` or `viteResolve` options must be compatible with Vite 8.
  
  **MIGRATION GUIDE**: Ensure any Vite plugins and config passed to `createCompiler` are compatible with Vite 8.

### Patch Changes

- [#1797](https://github.com/vanilla-extract-css/vanilla-extract/pull/1797) [`cecb575`](https://github.com/vanilla-extract-css/vanilla-extract/commit/cecb575e41cc995abc0b65f097d58e7cbeeabe0d) Thanks [@merlinf14b](https://github.com/merlinf14b)! - Fix the compiler opening an unused WebSocket server on Vite's default HMR port (`24678`) when the parent Vite server runs in middleware mode
- Updated dependencies [[`ccee6dc`](https://github.com/vanilla-extract-css/vanilla-extract/commit/ccee6dc9f6ef7cf6ed11e8725ea2c6e2b4191798), [`1e176bf`](https://github.com/vanilla-extract-css/vanilla-extract/commit/1e176bf9d1639a12b382f15b251997a105bf4918), [`39e031b`](https://github.com/vanilla-extract-css/vanilla-extract/commit/39e031badc6037a7e8d63cdc15218732e30b676a), [`120d2f4`](https://github.com/vanilla-extract-css/vanilla-extract/commit/120d2f4256d74a6fee880ed2d27140e861a1dc1b)]:
  - @vanilla-extract/css@1.21.4
  - @vanilla-extract/integration@8.0.12

## 0.7.2

### Patch Changes

- [#1771](https://github.com/vanilla-extract-css/vanilla-extract/pull/1771) [`32d8d27`](https://github.com/vanilla-extract-css/vanilla-extract/commit/32d8d274cd6d569f93812cd3c463adfd7c88f68c) Thanks [@askoufis](https://github.com/askoufis)! - `processVanillaFile`: Don't serialize CSS imports for modules whose CSS objects transform to an empty string (e.g. files that only compose existing atomic classes from a recipe)

## 0.7.1

### Patch Changes

- [#1765](https://github.com/vanilla-extract-css/vanilla-extract/pull/1765) [`9c28671`](https://github.com/vanilla-extract-css/vanilla-extract/commit/9c28671701e9b5263ef92058deed8261da1416a0) Thanks [@askoufis](https://github.com/askoufis)! - `processVanillaFile`: Don't serialize import specifiers for module dependencies that emit no CSS

## 0.7.0

### Minor Changes

- [#1710](https://github.com/vanilla-extract-css/vanilla-extract/pull/1710) [`1677593`](https://github.com/vanilla-extract-css/vanilla-extract/commit/16775939763349513c527b2f33398a03d7d75057) Thanks [@askoufis](https://github.com/askoufis)! - Don't mark `cssesc` dependency as `external`

  `cssesc` has been vendored into the `@vanilla-extract/css` package due to its lack of ESM support

### Patch Changes

- Updated dependencies [[`1677593`](https://github.com/vanilla-extract-css/vanilla-extract/commit/16775939763349513c527b2f33398a03d7d75057)]:
  - @vanilla-extract/css@1.20.1

## 0.6.0

### Minor Changes

- [#1701](https://github.com/vanilla-extract-css/vanilla-extract/pull/1701) [`b066d1c`](https://github.com/vanilla-extract-css/vanilla-extract/commit/b066d1c253ee09f2967bfddd7b6762f5dfa2d7d7) Thanks [@askoufis](https://github.com/askoufis)! - Expose `compiler.findImporterTree` API

## 0.5.1

### Patch Changes

- [#1696](https://github.com/vanilla-extract-css/vanilla-extract/pull/1696) [`680097c`](https://github.com/vanilla-extract-css/vanilla-extract/commit/680097c49f79a562fdd88aba85ce0f655ed8fb5a) Thanks [@askoufis](https://github.com/askoufis)! - Set `appType: 'custom'` on compiler's Vite server to disable unused HTML middlewares

- [#1696](https://github.com/vanilla-extract-css/vanilla-extract/pull/1696) [`680097c`](https://github.com/vanilla-extract-css/vanilla-extract/commit/680097c49f79a562fdd88aba85ce0f655ed8fb5a) Thanks [@askoufis](https://github.com/askoufis)! - Propagate `server.middlewareMode` from parent server's Vite config

- [#1694](https://github.com/vanilla-extract-css/vanilla-extract/pull/1694) [`d1257c7`](https://github.com/vanilla-extract-css/vanilla-extract/commit/d1257c7e934865bd381941f601af5305cbcc2b90) Thanks [@askoufis](https://github.com/askoufis)! - Add `^5.0.0` and `^6.0.0` to `vite-node` dependency range

- Updated dependencies [[`9b1bfd0`](https://github.com/vanilla-extract-css/vanilla-extract/commit/9b1bfd068a61a042ff0276a901edf4e44f6c8cea), [`c34e69a`](https://github.com/vanilla-extract-css/vanilla-extract/commit/c34e69a918b55e02ce8106a193b10dcfce933437)]:
  - @vanilla-extract/css@1.19.1
  - @vanilla-extract/integration@8.0.9

## 0.5.0

### Minor Changes

- [#1687](https://github.com/vanilla-extract-css/vanilla-extract/pull/1687) [`e29f242`](https://github.com/vanilla-extract-css/vanilla-extract/commit/e29f242953fcb46315cebe5b3374a5a1f89d93af) Thanks [@askoufis](https://github.com/askoufis)! - Add support for Vite 8

## 0.4.0

### Minor Changes

- [#1639](https://github.com/vanilla-extract-css/vanilla-extract/pull/1639) [`c0e2812`](https://github.com/vanilla-extract-css/vanilla-extract/commit/c0e2812f532f934d52c4728a0a167327420ff6f1) Thanks [@RJWadley](https://github.com/RJWadley)! - Add `unstable_splitCssPerRule` option to generate one CSS import per rule instead of one per file

- [#1639](https://github.com/vanilla-extract-css/vanilla-extract/pull/1639) [`c0e2812`](https://github.com/vanilla-extract-css/vanilla-extract/commit/c0e2812f532f934d52c4728a0a167327420ff6f1) Thanks [@RJWadley](https://github.com/RJWadley)! - Add `unstable_invalidateAllModules` API to manually clear module cache

- [#1639](https://github.com/vanilla-extract-css/vanilla-extract/pull/1639) [`c0e2812`](https://github.com/vanilla-extract-css/vanilla-extract/commit/c0e2812f532f934d52c4728a0a167327420ff6f1) Thanks [@RJWadley](https://github.com/RJWadley)! - `createCompiler`: The `cssImportSpecifier` option now receives the CSS content in addition to the module id

### Patch Changes

- Updated dependencies [[`1a63a60`](https://github.com/vanilla-extract-css/vanilla-extract/commit/1a63a600b7a707f9317ce5f6607998eba4eb9c99)]:
  - @vanilla-extract/css@1.19.0
  - @vanilla-extract/integration@8.0.8

## 0.3.4

### Patch Changes

- [#1665](https://github.com/vanilla-extract-css/vanilla-extract/pull/1665) [`352fc19`](https://github.com/vanilla-extract-css/vanilla-extract/commit/352fc19169e5f0233f8135842857399ccd46727d) Thanks [@askoufis](https://github.com/askoufis)! - Pass through `viteConfig.build.assetsInlineLimit` to the compiler's `vite` server

- Updated dependencies [[`a440470`](https://github.com/vanilla-extract-css/vanilla-extract/commit/a440470b9912aab705ae32cd5248ff6479535704), [`0b2c09e`](https://github.com/vanilla-extract-css/vanilla-extract/commit/0b2c09e0fec1bee0e996f1920a106daab471178a), [`c6047fb`](https://github.com/vanilla-extract-css/vanilla-extract/commit/c6047fbe3f5e55a45780aa3dffd478a7743b8b3a), [`8b49b35`](https://github.com/vanilla-extract-css/vanilla-extract/commit/8b49b354d4364ce6e0db5e8ba16c92ca3e6b9cea)]:
  - @vanilla-extract/integration@8.0.7
  - @vanilla-extract/css@1.18.0

## 0.3.3

### Patch Changes

- Updated dependencies [[`11a7c66`](https://github.com/vanilla-extract-css/vanilla-extract/commit/11a7c668683d0c3e324d4337676e807680a895bd)]:
  - @vanilla-extract/css@1.17.5
  - @vanilla-extract/integration@8.0.6

## 0.3.2

### Patch Changes

- [#1638](https://github.com/vanilla-extract-css/vanilla-extract/pull/1638) [`46ef1db`](https://github.com/vanilla-extract-css/vanilla-extract/commit/46ef1db201ad83d50c4620e331ec53f9affe1d84) Thanks [@PsychoLlama](https://github.com/PsychoLlama)! - Inherit parent vite `server.watch` options

- Updated dependencies [[`ad5a08b`](https://github.com/vanilla-extract-css/vanilla-extract/commit/ad5a08b1a8117ccf7f7778895c193943918124e1)]:
  - @vanilla-extract/integration@8.0.5

## 0.3.1

### Patch Changes

- [#1624](https://github.com/vanilla-extract-css/vanilla-extract/pull/1624) [`50f1234`](https://github.com/vanilla-extract-css/vanilla-extract/commit/50f12348894a9e77a36ec269fcdf2ad159e5211d) Thanks [@BPScott](https://github.com/BPScott)! - Include `^7.0.0` in `vite` dependency range

## 0.3.0

### Minor Changes

- [#1614](https://github.com/vanilla-extract-css/vanilla-extract/pull/1614) [`4e92cce`](https://github.com/vanilla-extract-css/vanilla-extract/commit/4e92ccee6d7b0c2ee16163446e5938c7365224b3) Thanks [@askoufis](https://github.com/askoufis)! - Add new `getAllCss` API

  The `Compiler` class now provides a `getAllCss` method that returns all the CSS currently stored by the compiler.

  **EXAMPLE USAGE**:

  ```ts
  import { createCompiler } from '@vanilla-extract/compiler';

  const compiler = createCompiler({
    root: process.cwd()
  });

  await compiler.processVanillaFile('foo.css.ts');
  await compiler.processVanillaFile('bar.css.ts');

  // Contains all CSS created by `foo.css.ts` and `bar.css.ts`
  const allCss = compiler.getAllCss();
  ```

## 0.2.3

### Patch Changes

- [#1610](https://github.com/vanilla-extract-css/vanilla-extract/pull/1610) [`2b0be1b`](https://github.com/vanilla-extract-css/vanilla-extract/commit/2b0be1be15dcdc3df3248305fe80e566cce794cd) Thanks [@askoufis](https://github.com/askoufis)! - Revert "Improve ESM package entrypoints (#1597)" to fix `Named export not found` error when importing ESM entrypoints

- Updated dependencies [[`2b0be1b`](https://github.com/vanilla-extract-css/vanilla-extract/commit/2b0be1be15dcdc3df3248305fe80e566cce794cd)]:
  - @vanilla-extract/css@1.17.4
  - @vanilla-extract/integration@8.0.4

## 0.2.2

### Patch Changes

- [#1605](https://github.com/vanilla-extract-css/vanilla-extract/pull/1605) [`9bf58ee`](https://github.com/vanilla-extract-css/vanilla-extract/commit/9bf58ee1e9a8371f4ddc245b0a96afcfcf5eac29) Thanks [@sapphi-red](https://github.com/sapphi-red)! - Update `vite-node` dependency to `^3.2.2`

## 0.2.1

### Patch Changes

- [#1597](https://github.com/vanilla-extract-css/vanilla-extract/pull/1597) [`a7fccf8`](https://github.com/vanilla-extract-css/vanilla-extract/commit/a7fccf8a2626d610c060e095e0b9fb48a4ca5c9e) Thanks [@drwpow](https://github.com/drwpow)! - Fix ESM import path

- Updated dependencies [[`f0533be`](https://github.com/vanilla-extract-css/vanilla-extract/commit/f0533be939e6835ae961e3dd10b764c0c052ee75), [`a7fccf8`](https://github.com/vanilla-extract-css/vanilla-extract/commit/a7fccf8a2626d610c060e095e0b9fb48a4ca5c9e)]:
  - @vanilla-extract/css@1.17.3
  - @vanilla-extract/integration@8.0.3

## 0.2.0

### Minor Changes

- [#1592](https://github.com/vanilla-extract-css/vanilla-extract/pull/1592) [`35d6b3f`](https://github.com/vanilla-extract-css/vanilla-extract/commit/35d6b3fe5d297dc76f1629a9f54f21d0f97e7c9f) Thanks [@askoufis](https://github.com/askoufis)! - `createCompiler`: Add `enableFileWatcher` option

  By default, the compiler sets up its own file watcher.
  This option allows you to disable it if necessary, such as during a production build.

  **EXAMPLE USAGE**:

  ```ts
  const compiler = createCompiler({
    root: process.cwd(),
    enableFileWatcher: false
  });
  ```

## 0.1.3

### Patch Changes

- [#1583](https://github.com/vanilla-extract-css/vanilla-extract/pull/1583) [`6488e28`](https://github.com/vanilla-extract-css/vanilla-extract/commit/6488e28337106582231b418778c884f26e393219) Thanks [@askoufis](https://github.com/askoufis)! - Ignore Vite `base` config

  Fixes a bug where imported asset URLs would be transformed by the compiler when setting the `base` option in Vite, resulting in incorrect resolution and bundling of these assets during the build process.

- Updated dependencies [[`134117d`](https://github.com/vanilla-extract-css/vanilla-extract/commit/134117d32e25d92edc24c8c863d757294d7b5df8), [`c66be53`](https://github.com/vanilla-extract-css/vanilla-extract/commit/c66be53d600802b2922da1d6034e2a5ff3fbbcae)]:
  - @vanilla-extract/css@1.17.2
  - @vanilla-extract/integration@8.0.2

## 0.1.2

### Patch Changes

- Updated dependencies [[`965fd03`](https://github.com/vanilla-extract-css/vanilla-extract/commit/965fd03ff26dd324ec24734aa7700f1fe89bd483)]:
  - @vanilla-extract/integration@8.0.1

## 0.1.1

### Patch Changes

- [#1529](https://github.com/vanilla-extract-css/vanilla-extract/pull/1529) [`d5b6e70`](https://github.com/vanilla-extract-css/vanilla-extract/commit/d5b6e70f44a3d4f03e113fe78e0605b358e9c0d7) Thanks [@askoufis](https://github.com/askoufis)! - Update `vite-node` dependency

- [#1529](https://github.com/vanilla-extract-css/vanilla-extract/pull/1529) [`d5b6e70`](https://github.com/vanilla-extract-css/vanilla-extract/commit/d5b6e70f44a3d4f03e113fe78e0605b358e9c0d7) Thanks [@askoufis](https://github.com/askoufis)! - Include `^6.0.0` in `vite` dependency range

## 0.1.0

### Minor Changes

- [#1536](https://github.com/vanilla-extract-css/vanilla-extract/pull/1536) [`a8248be`](https://github.com/vanilla-extract-css/vanilla-extract/commit/a8248befac51aa51d771b9b22a46209b1fd1e3b3) Thanks [@askoufis](https://github.com/askoufis)! - Initial release

### Patch Changes

- Updated dependencies [[`5f66abb`](https://github.com/vanilla-extract-css/vanilla-extract/commit/5f66abbd607e76d491bbb7b9bfe9c64c882a53e8), [`a8248be`](https://github.com/vanilla-extract-css/vanilla-extract/commit/a8248befac51aa51d771b9b22a46209b1fd1e3b3), [`c432ff3`](https://github.com/vanilla-extract-css/vanilla-extract/commit/c432ff33a8aead2c94fa6a4fcc9fcb1d7990427d), [`ec0b024`](https://github.com/vanilla-extract-css/vanilla-extract/commit/ec0b024fd19c133c233445f9e860626d104f9d97), [`a8248be`](https://github.com/vanilla-extract-css/vanilla-extract/commit/a8248befac51aa51d771b9b22a46209b1fd1e3b3)]:
  - @vanilla-extract/integration@8.0.0
  - @vanilla-extract/css@1.17.1
