# @vanilla-extract/css

## 1.21.4

### Patch Changes

- [#1839](https://github.com/vanilla-extract-css/vanilla-extract/pull/1839) [`ccee6dc`](https://github.com/vanilla-extract-css/vanilla-extract/commit/ccee6dc9f6ef7cf6ed11e8725ea2c6e2b4191798) Thanks [@rehaanajani](https://github.com/rehaanajani)! - Fix `content: 'revert-layer'` being wrapped in quotes
  
  The `revert-layer` CSS-wide keyword is now passed through as-is, like `inherit`, `initial`, `revert` and `unset`, instead of being turned into the literal string `"revert-layer"`.

- [#1835](https://github.com/vanilla-extract-css/vanilla-extract/pull/1835) [`1e176bf`](https://github.com/vanilla-extract-css/vanilla-extract/commit/1e176bf9d1639a12b382f15b251997a105bf4918) Thanks [@askoufis](https://github.com/askoufis)! - Fix nesting selectors (`&`) in `selectors` and `@scope` merging with adjacent text into a different local class name
  
  For example, given local class names `a`, `b` and `ab`, the selector `a&` within the style for `b` previously produced `.ab` instead of `.a.b`. This is a rare edge case that can only happen with custom identifiers that aren't distinctive, such as very short ones.

- [#1809](https://github.com/vanilla-extract-css/vanilla-extract/pull/1809) [`120d2f4`](https://github.com/vanilla-extract-css/vanilla-extract/commit/120d2f4256d74a6fee880ed2d27140e861a1dc1b) Thanks [@bardrop](https://github.com/bardrop)! - Add missing unitless properties `aspectRatio`, `fontSizeAdjust`, `hyphenateLimitChars` and `mathDepth`

## 1.21.3

### Patch Changes

- [#1793](https://github.com/vanilla-extract-css/vanilla-extract/pull/1793) [`6e37ee2`](https://github.com/vanilla-extract-css/vanilla-extract/commit/6e37ee2b16c6b1012dd9ffb6e1d72a67f2320443) Thanks [@askoufis](https://github.com/askoufis)! - Replace `deepmerge` dependency with `deepmerge-ts`

- [#1791](https://github.com/vanilla-extract-css/vanilla-extract/pull/1791) [`437578d`](https://github.com/vanilla-extract-css/vanilla-extract/commit/437578d4b90f9f019b0851100d27caa26807d6e8) Thanks [@tony-scio](https://github.com/tony-scio)! - perf: Only build the local class name search index when a stylesheet needs it, speeding up builds of stylesheets that use only plain class selectors

- [#1790](https://github.com/vanilla-extract-css/vanilla-extract/pull/1790) [`28767ea`](https://github.com/vanilla-extract-css/vanilla-extract/commit/28767ea1feb44a97168e3150877a68e3ea842ba0) Thanks [@sonofmagic](https://github.com/sonofmagic)! - Upgrade `modern-ahocorasick` dependency to `^3.3.0`

## 1.21.2

### Patch Changes

- [#1742](https://github.com/vanilla-extract-css/vanilla-extract/pull/1742) [`6d56091`](https://github.com/vanilla-extract-css/vanilla-extract/commit/6d5609120803dadc3a3ef36719a36a92ba3b26af) Thanks [@ATOM00blue](https://github.com/ATOM00blue)! - Replace dots with underscores in development mode identifiers

  Replace dots with underscores in `debug` identifiers

  `debug` identifiers are derived from the source file path. For file paths with additional dots beyond the `.css.ts` extension (e.g. `foo.vanilla.css.ts`), the resulting class names contained a literal `.`, which is a CSS selector metacharacter that requires escaping and is a source of instability. Dots in debug identifiers are now replaced with `_`. This only affects `debug` identifiers and not `short` identifiers.

## 1.21.1

### Patch Changes

- [#1756](https://github.com/vanilla-extract-css/vanilla-extract/pull/1756) [`b5ca20a`](https://github.com/vanilla-extract-css/vanilla-extract/commit/b5ca20aa22063eab32eb8f415870c25301821eb8) Thanks [@askoufis](https://github.com/askoufis)! - Fixed a style composition bug that caused incorrect selector substitution in some cases

- [#1758](https://github.com/vanilla-extract-css/vanilla-extract/pull/1758) [`46eb58c`](https://github.com/vanilla-extract-css/vanilla-extract/commit/46eb58c68729ee2090395506e0ee8b27342669b2) Thanks [@greymoth-jp](https://github.com/greymoth-jp)! - Add `boxOrdinalGroup` to the list of unitless properties so numeric values are no longer suffixed with `px`

## 1.21.0

### Minor Changes

- [#1749](https://github.com/vanilla-extract-css/vanilla-extract/pull/1749) [`caacf56`](https://github.com/vanilla-extract-css/vanilla-extract/commit/caacf56afcd99cee4a813d4a1a184f5a9715a489) Thanks [@bschlenk](https://github.com/bschlenk)! - Allow `createGlobalVar` to accept a name with a leading `--`

  Similar to `createGlobalThemeContract`, `createGlobalVar` now trims a leading `--` from the variable name. This can be useful if you want to keep the full variable name searchable in your codebase.

  **EXAMPLE USAGE**:

  ```ts
  import { createGlobalVar } from '@vanilla-extract/css';

  // Both produce `var(--my-global-var)`
  const a = createGlobalVar('my-global-var');
  const b = createGlobalVar('--my-global-var');
  ```

- [#1720](https://github.com/vanilla-extract-css/vanilla-extract/pull/1720) [`7bbe189`](https://github.com/vanilla-extract-css/vanilla-extract/commit/7bbe18993e4b2c71e5d8ba0c3d99c38658d410a3) Thanks [@cahnory](https://github.com/cahnory)! - `style, globalStyle`: Add support for `@scope` rules

  **EXAMPLE USAGE**:

  ```ts
  import { style, globalStyle } from '@vanilla-extact/css';

  export const styleWithScopeRule = style({
    '@scope': {
      '(body)': {
        ':after': { content: '"Scoped to body"' }
      }
    }
  });

  globalStyle('div', {
    '@scope': {
      '(body)': {
        ':after': { content: '"Scoped to body"' }
      }
    }
  });
  ```

### Patch Changes

- [#1731](https://github.com/vanilla-extract-css/vanilla-extract/pull/1731) [`aec0ab7`](https://github.com/vanilla-extract-css/vanilla-extract/commit/aec0ab71227df4834de93287fcf6a3b622d48aa1) Thanks [@sashank-gogula-glean](https://github.com/sashank-gogula-glean)! - Fix incorrect class name substitution when composed class lists contain regex metacharacters

  Class names containing characters such as `(`, `)`, `+`, or `.` were being interpreted as regex syntax when building the substitution pattern for composed class lists, causing malformed matches. The class list is now escaped before constructing the `RegExp`.

- [#1740](https://github.com/vanilla-extract-css/vanilla-extract/pull/1740) [`a4b120f`](https://github.com/vanilla-extract-css/vanilla-extract/commit/a4b120f43eeaf8a3545d8d69d3c70073435e0bf9) Thanks [@askoufis](https://github.com/askoufis)! - Fix a bug causing `fallbackVar` to discard an empty string passed as the fallback value

  An empty string fallback was silently dropped, producing `var(--myVar)` instead of the CSS empty-fallback form `var(--myVar, )`. `fallbackVar` now treats `''` like any other fallback value.

## 1.20.1

### Patch Changes

- [#1710](https://github.com/vanilla-extract-css/vanilla-extract/pull/1710) [`1677593`](https://github.com/vanilla-extract-css/vanilla-extract/commit/16775939763349513c527b2f33398a03d7d75057) Thanks [@askoufis](https://github.com/askoufis)! - Replace `cssesc` dependency with vendored version

## 1.20.0

### Minor Changes

- [#1702](https://github.com/vanilla-extract-css/vanilla-extract/pull/1702) [`48a9caf`](https://github.com/vanilla-extract-css/vanilla-extract/commit/48a9cafbbd4abfcc1bf0e72f01ad4f19f59e48cd) Thanks [@bschlenk](https://github.com/bschlenk)! - Allow `:where` and `:is` in `selectors` if all selectors target `&`

  EXAMPLE USAGE:

  ```ts
  const example = style({
    color: 'red',
    selectors: {
      // Valid: all selectors in the list target `example`
      ':is(h1 > &, h2 > &)': { color: 'blue' }
      // Invalid: the second selector in the list does not target `example`
      ':is(h1 > &, h2)': { color: 'blue' }
    }
  });
  ```

## 1.19.1

### Patch Changes

- [#1558](https://github.com/vanilla-extract-css/vanilla-extract/pull/1558) [`9b1bfd0`](https://github.com/vanilla-extract-css/vanilla-extract/commit/9b1bfd068a61a042ff0276a901edf4e44f6c8cea) Thanks [@andjsrk](https://github.com/andjsrk)! - `style`: Fixed a bug where nested arrays of classnames could cause missing or malformed CSS during [style composition](https://vanilla-extract.style/documentation/style-composition/) in certain situations.

  For example, the following style composition would not generate CSS for the `backgroundColor: 'orange'` style, and would also generate malformed CSS:

  ```ts
  const styleWithNestedComposition = style([
    [style1, style2],
    { backgroundColor: 'orange' },
    [style3]
  ]);
  ```

## 1.19.0

### Minor Changes

- [#1686](https://github.com/vanilla-extract-css/vanilla-extract/pull/1686) [`1a63a60`](https://github.com/vanilla-extract-css/vanilla-extract/commit/1a63a600b7a707f9317ce5f6607998eba4eb9c99) Thanks [@askoufis](https://github.com/askoufis)! - Add `./vanilla.virtual.css?*` entrypoint for Turbopack integration

## 1.18.0

### Minor Changes

- [#1566](https://github.com/vanilla-extract-css/vanilla-extract/pull/1566) [`8b49b35`](https://github.com/vanilla-extract-css/vanilla-extract/commit/8b49b354d4364ce6e0db5e8ba16c92ca3e6b9cea) Thanks [@lfantone](https://github.com/lfantone)! - `style`: Add support for `@starting-style` rules

  **EXAMPLE USAGE**:

  ```ts
  import { style } from '@vanilla-extact/css';
  export const styleWithStartingStyle = style({
    backgroundColor: 'black',
    '@starting-style': {
      backgroundColor: 'white'
    }
  });
  ```

### Patch Changes

- [#1646](https://github.com/vanilla-extract-css/vanilla-extract/pull/1646) [`0b2c09e`](https://github.com/vanilla-extract-css/vanilla-extract/commit/0b2c09e0fec1bee0e996f1920a106daab471178a) Thanks [@plesiecki](https://github.com/plesiecki)! - Swap the order of `createVar`'s overloads to enable inference of `VarDelcaration` type

- [#1666](https://github.com/vanilla-extract-css/vanilla-extract/pull/1666) [`c6047fb`](https://github.com/vanilla-extract-css/vanilla-extract/commit/c6047fbe3f5e55a45780aa3dffd478a7743b8b3a) Thanks [@askoufis](https://github.com/askoufis)! - Remove custom container properties type

  The [`csstype`] package used by Vanilla Extract now provides types for container properties, so the custom type definitions that were previously necessary have been removed.

  [`csstype`]: https://www.npmjs.com/package/csstype

## 1.17.5

### Patch Changes

- [#1655](https://github.com/vanilla-extract-css/vanilla-extract/pull/1655) [`11a7c66`](https://github.com/vanilla-extract-css/vanilla-extract/commit/11a7c668683d0c3e324d4337676e807680a895bd) Thanks [@askoufis](https://github.com/askoufis)! - Update `csstype` dependency to `^3.2.3`

## 1.17.4

### Patch Changes

- [#1610](https://github.com/vanilla-extract-css/vanilla-extract/pull/1610) [`2b0be1b`](https://github.com/vanilla-extract-css/vanilla-extract/commit/2b0be1be15dcdc3df3248305fe80e566cce794cd) Thanks [@askoufis](https://github.com/askoufis)! - Revert "Improve ESM package entrypoints (#1597)" to fix `Named export not found` error when importing ESM entrypoints

- Updated dependencies [[`2b0be1b`](https://github.com/vanilla-extract-css/vanilla-extract/commit/2b0be1be15dcdc3df3248305fe80e566cce794cd)]:
  - @vanilla-extract/private@1.0.9

## 1.17.3

### Patch Changes

- [#1596](https://github.com/vanilla-extract-css/vanilla-extract/pull/1596) [`f0533be`](https://github.com/vanilla-extract-css/vanilla-extract/commit/f0533be939e6835ae961e3dd10b764c0c052ee75) Thanks [@cqh963852](https://github.com/cqh963852)! - `addFunctionSerializer`: Fix `args` type to support arrays of primitive values

- [#1597](https://github.com/vanilla-extract-css/vanilla-extract/pull/1597) [`a7fccf8`](https://github.com/vanilla-extract-css/vanilla-extract/commit/a7fccf8a2626d610c060e095e0b9fb48a4ca5c9e) Thanks [@drwpow](https://github.com/drwpow)! - Fix ESM import path

- Updated dependencies [[`9d16de8`](https://github.com/vanilla-extract-css/vanilla-extract/commit/9d16de85b149b531f2e049e8d93bdb862667ff1f), [`a7fccf8`](https://github.com/vanilla-extract-css/vanilla-extract/commit/a7fccf8a2626d610c060e095e0b9fb48a4ca5c9e)]:
  - @vanilla-extract/private@1.0.8

## 1.17.2

### Patch Changes

- [#1557](https://github.com/vanilla-extract-css/vanilla-extract/pull/1557) [`134117d`](https://github.com/vanilla-extract-css/vanilla-extract/commit/134117d32e25d92edc24c8c863d757294d7b5df8) Thanks [@askoufis](https://github.com/askoufis)! - `css`: Improve type-checking performance of string literal types that include CSS variables

- [#1560](https://github.com/vanilla-extract-css/vanilla-extract/pull/1560) [`c66be53`](https://github.com/vanilla-extract-css/vanilla-extract/commit/c66be53d600802b2922da1d6034e2a5ff3fbbcae) Thanks [@andjsrk](https://github.com/andjsrk)! - Remove unnecessary intersections in a few types

- Updated dependencies [[`134117d`](https://github.com/vanilla-extract-css/vanilla-extract/commit/134117d32e25d92edc24c8c863d757294d7b5df8)]:
  - @vanilla-extract/private@1.0.7

## 1.17.1

### Patch Changes

- [#1533](https://github.com/vanilla-extract-css/vanilla-extract/pull/1533) [`c432ff3`](https://github.com/vanilla-extract-css/vanilla-extract/commit/c432ff33a8aead2c94fa6a4fcc9fcb1d7990427d) Thanks [@askoufis](https://github.com/askoufis)! - Fixes a bug where `@container` queries inside `selectors` were not being generated

## 1.17.0

### Minor Changes

- [#1092](https://github.com/vanilla-extract-css/vanilla-extract/pull/1092) [`fd673f6`](https://github.com/vanilla-extract-css/vanilla-extract/commit/fd673f658da3b0019d19a0c7d6d9208d1685ff5b) Thanks [@z4o4z](https://github.com/z4o4z)! - `keyframes`: Add support for a `vars` property to steps within `keyframes` declarations

  Example usage:

  ```ts
  import {
    createVar,
    keyframes
  } from '@vanilla-extract/css';

  const angle = createVar({
    syntax: '<angle>',
    inherits: false,
    initialValue: '0deg'
  });

  export const angleKeyframes = keyframes({
    '0%': {
      vars: {
        [angle]: '0deg'
      }
    },
    '100%': {
      vars: {
        [angle]: '360deg'
      }
    }
  });
  ```

- [#1512](https://github.com/vanilla-extract-css/vanilla-extract/pull/1512) [`4abfc0b`](https://github.com/vanilla-extract-css/vanilla-extract/commit/4abfc0b47c675f9a7bfdb4c3316b1c62d2b8e558) Thanks [@askoufis](https://github.com/askoufis)! - `createTheme`, `createGlobalTheme`: Add support for assigning themes to a layer

  Themes can now be assigned to a layer by name using the `@layer` key at the top-level of the theme definition.

  **EXAMPLE USAGE**:

  ```ts
  // themes.css.ts
  import {
    createTheme,
    createGlobalTheme,
    layer
  } from '@vanilla-extract/css';

  export const themeLayer = layer();

  export const [themeA, vars] = createTheme({
    '@layer': themeLayer,
    color: {
      brand: 'blue'
    },
    font: {
      body: 'arial'
    }
  });

  export const vars2 = createGlobalTheme(':root', {
    '@layer': themeLayer,
    space: {
      small: '10px',
      large: '20px'
    }
  });
  ```

  This will generate the following CSS:

  ```css
  @layer themes_themeLayer__1k6oxph0;
  @layer themes_themeLayer__1k6oxph0 {
    .themes_themeA__1k6oxph1 {
      --color-brand__1k6oxph2: blue;
      --font-body__1k6oxph3: arial;
    }

    :root {
      --space-small__z05zdf1: 10px;
      --space-large__z05zdf2: 20px;
    }
  }
  ```

- [#1092](https://github.com/vanilla-extract-css/vanilla-extract/pull/1092) [`fd673f6`](https://github.com/vanilla-extract-css/vanilla-extract/commit/fd673f658da3b0019d19a0c7d6d9208d1685ff5b) Thanks [@z4o4z](https://github.com/z4o4z)! - `createVar`: Add support for defining [`@property`] rules

  Example usage:

  ```ts
  import { createVar } from '@vanilla-extract/css';

  export const myVar = createVar({
    syntax: '<number>',
    inherits: false,
    initialValue: '0.5'
  });
  ```

  This will generate the following CSS:

  ```css
  @property --myVar__jteyb14 {
    syntax: '<number>';
    inherits: false;
    initial-value: 0.5;
  }
  ```

  [`@property`]: https://developer.mozilla.org/en-US/docs/Web/CSS/@property

## 1.16.1

### Patch Changes

- [#1505](https://github.com/vanilla-extract-css/vanilla-extract/pull/1505) [`103ce57`](https://github.com/vanilla-extract-css/vanilla-extract/commit/103ce57c98bf632a56fab1d71ae44039a77f5291) Thanks [@askoufis](https://github.com/askoufis)! - Fixes a bug that caused invalid selectors to be generated when adjacent classnames contained a substring equal to another local classname

## 1.16.0

### Minor Changes

- [#1475](https://github.com/vanilla-extract-css/vanilla-extract/pull/1475) [`cd9d8b2`](https://github.com/vanilla-extract-css/vanilla-extract/commit/cd9d8b231bbd7a7ac6674d2b28f77cff93e5be9e) Thanks [@corradopetrelli](https://github.com/corradopetrelli)! - Add `::-webkit-calendar-picker-indicator` as a valid pseudo-element

- [#1450](https://github.com/vanilla-extract-css/vanilla-extract/pull/1450) [`7b256d2`](https://github.com/vanilla-extract-css/vanilla-extract/commit/7b256d2a8ee815911ee96199abe78d6b7246c415) Thanks [@wuz](https://github.com/wuz)! - Add `createViewTransition` API

  `createViewTransition` creates a single scoped view transition name for use with CSS View Transitions. This avoids potential naming collisions with other view transitions.

  ```ts
  import {
    style,
    createViewTransition
  } from '@vanilla-extract/css';

  export const titleViewTransition = createViewTransition();

  export const pageTitle = style({
    viewTransitionName: titleViewTransition
  });
  ```

## 1.15.5

### Patch Changes

- [#1466](https://github.com/vanilla-extract-css/vanilla-extract/pull/1466) [`6432199fa0717f424fb3f45fbe36410b03b01c1c`](https://github.com/vanilla-extract-css/vanilla-extract/commit/6432199fa0717f424fb3f45fbe36410b03b01c1c) Thanks [@askoufis](https://github.com/askoufis)! - Speed up dev prefix generation for long file paths

## 1.15.4

### Patch Changes

- [#1463](https://github.com/vanilla-extract-css/vanilla-extract/pull/1463) [`61878f5fb21a33190ef242551c639e216ba4748a`](https://github.com/vanilla-extract-css/vanilla-extract/commit/61878f5fb21a33190ef242551c639e216ba4748a) Thanks [@askoufis](https://github.com/askoufis)! - Export types with `export { type T }` syntax

- Updated dependencies [[`61878f5fb21a33190ef242551c639e216ba4748a`](https://github.com/vanilla-extract-css/vanilla-extract/commit/61878f5fb21a33190ef242551c639e216ba4748a)]:
  - @vanilla-extract/private@1.0.6

## 1.15.3

### Patch Changes

- [#1425](https://github.com/vanilla-extract-css/vanilla-extract/pull/1425) [`b86f3f59c86420e12593996a14f8cdb5db2f7c25`](https://github.com/vanilla-extract-css/vanilla-extract/commit/b86f3f59c86420e12593996a14f8cdb5db2f7c25) Thanks [@askoufis](https://github.com/askoufis)! - Fixes a bug where declarations with identical selectors would not be merged correctly inside conditional rules

- [#1410](https://github.com/vanilla-extract-css/vanilla-extract/pull/1410) [`99e974b2ae56e1e851b376988216b7bd30813813`](https://github.com/vanilla-extract-css/vanilla-extract/commit/99e974b2ae56e1e851b376988216b7bd30813813) Thanks [@pengooseDev](https://github.com/pengooseDev)! - Fixes a bug causing incorrect type inference when calling `createTheme` with a theme contract

## 1.15.2

### Patch Changes

- [#1335](https://github.com/vanilla-extract-css/vanilla-extract/pull/1335) [`b8a99e4980710a34692034d5da43e584edbc3d17`](https://github.com/vanilla-extract-css/vanilla-extract/commit/b8a99e4980710a34692034d5da43e584edbc3d17) Thanks [@askoufis](https://github.com/askoufis)! - Add `types` field to `package.json`

- Updated dependencies [[`b8a99e4980710a34692034d5da43e584edbc3d17`](https://github.com/vanilla-extract-css/vanilla-extract/commit/b8a99e4980710a34692034d5da43e584edbc3d17)]:
  - @vanilla-extract/private@1.0.5

## 1.15.1

### Patch Changes

- [#1386](https://github.com/vanilla-extract-css/vanilla-extract/pull/1386) [`e58cf9013c6f6cdfacb2a7936b3354e71138e9fb`](https://github.com/vanilla-extract-css/vanilla-extract/commit/e58cf9013c6f6cdfacb2a7936b3354e71138e9fb) Thanks [@askoufis](https://github.com/askoufis)! - Replace `outdent` dependency with `dedent`

- [#1385](https://github.com/vanilla-extract-css/vanilla-extract/pull/1385) [`3df9b4ebc5ad7e03e5c908c10216447b7089132a`](https://github.com/vanilla-extract-css/vanilla-extract/commit/3df9b4ebc5ad7e03e5c908c10216447b7089132a) Thanks [@askoufis](https://github.com/askoufis)! - Replace `chalk` dependency with `picocolors`

## 1.15.0

### Minor Changes

- [#1379](https://github.com/vanilla-extract-css/vanilla-extract/pull/1379) [`df9fe3ee3fc0057bc14a2333a405f8229f80c214`](https://github.com/vanilla-extract-css/vanilla-extract/commit/df9fe3ee3fc0057bc14a2333a405f8229f80c214) Thanks [@ronci](https://github.com/ronci)! - Add support for passing multiple font face rules to `globalFontFace`

  **EXAMPLE USAGE:**

  ```ts
  const gentium = 'GlobalGentium';

  globalFontFace(gentium, [
    {
      src: 'local("Gentium")',
      fontWeight: 'normal'
    },
    {
      src: 'local("Gentium Bold")',
      fontWeight: 'bold'
    }
  ]);
  ```

## 1.14.2

### Patch Changes

- [#1368](https://github.com/vanilla-extract-css/vanilla-extract/pull/1368) [`90f0315`](https://github.com/vanilla-extract-css/vanilla-extract/commit/90f03153bb7c4a8d5b448eab228c46203e9cdaed) Thanks [@askoufis](https://github.com/askoufis)! - Update `@vanilla-extract/private` dependency

- Updated dependencies [[`90f0315`](https://github.com/vanilla-extract-css/vanilla-extract/commit/90f03153bb7c4a8d5b448eab228c46203e9cdaed)]:
  - @vanilla-extract/private@1.0.4

## 1.14.1

### Patch Changes

- [#1254](https://github.com/vanilla-extract-css/vanilla-extract/pull/1254) [`f373d7f`](https://github.com/vanilla-extract-css/vanilla-extract/commit/f373d7f6b59f43236dc713e1b421ef4631f392c0) Thanks [@EvgenNoskov](https://github.com/EvgenNoskov)! - Allow hyphens in class names when using a custom identifier

## 1.14.0

### Minor Changes

- [#1207](https://github.com/vanilla-extract-css/vanilla-extract/pull/1207) [`906d288`](https://github.com/vanilla-extract-css/vanilla-extract/commit/906d28881d2c3cc1f5a49f00b8b697df66a5baa4) Thanks [@CroModder](https://github.com/CroModder)! - Add some missing [simple pseudo selectors]

  [simple pseudo selectors]: https://vanilla-extract.style/documentation/styling/#simple-pseudo-selectors

### Patch Changes

- [#1215](https://github.com/vanilla-extract-css/vanilla-extract/pull/1215) [`911c8b7`](https://github.com/vanilla-extract-css/vanilla-extract/commit/911c8b7b95b1164d2ad5fbf555209df9e8b3ad99) Thanks [@mrm007](https://github.com/mrm007)! - Replace dependency `ahocorasick` with `modern-ahocorasick`

## 1.13.0

### Minor Changes

- [#1160](https://github.com/vanilla-extract-css/vanilla-extract/pull/1160) [`e391bae`](https://github.com/vanilla-extract-css/vanilla-extract/commit/e391baec32463c60503f631ace578a71952f8180) Thanks [@SombreroElGringo](https://github.com/SombreroElGringo)! - Users can now provide a custom identifier hashing function

## 1.12.0

### Minor Changes

- [#1114](https://github.com/vanilla-extract-css/vanilla-extract/pull/1114) [`001be83`](https://github.com/vanilla-extract-css/vanilla-extract/commit/001be8338a869f41acf19091707a2e097fd80de3) Thanks [@taylorfsteele](https://github.com/taylorfsteele)! - Supports passing multiple font face rules to `fontFace`

  **Example usage**

  ```ts
  import { fontFace, style } from '@vanilla-extract/css';

  const gentium = fontFace([
    {
      src: 'local("Gentium")',
      fontWeight: 'normal'
    },
    {
      src: 'local("Gentium Bold")',
      fontWeight: 'bold'
    }
  ]);

  export const font = style({
    fontFamily: gentium
  });
  ```

## 1.11.1

### Patch Changes

- [#1106](https://github.com/vanilla-extract-css/vanilla-extract/pull/1106) [`8b1c965`](https://github.com/vanilla-extract-css/vanilla-extract/commit/8b1c9651112edd9fa294e8ffbb8c873c6ab18cc7) Thanks [@mattcompiles](https://github.com/mattcompiles)! - Fix "Invalid selector" errors on pseudo-elements with params

## 1.11.0

### Minor Changes

- [#955](https://github.com/vanilla-extract-css/vanilla-extract/pull/955) [`ece5fc3`](https://github.com/vanilla-extract-css/vanilla-extract/commit/ece5fc3130020aa2fdde5b0075b17695bb082b01) Thanks [@mrm007](https://github.com/mrm007)! - Add support for [cascade layers, i.e. `@layer`][cascade layers].

  Create a scoped [layer] to avoid naming collisions, or with an explicit name using [globalLayer]. Styles can then be assigned to layers using the `@layer` key within your style definition.

  ```tsx
  // layers.css.ts
  import { layer } from '@vanilla-extract/css';

  export const reset = layer('reset');
  export const framework = layer('framework');
  export const typography = layer('typography');

  // typography.css.ts
  import { style } from '@vanilla-extract/css';
  import { typography } from './layers.css';

  export const standard = style({
    '@layer': {
      [typography]: {
        fontSize: '1rem'
      }
    }
  });
  ```

  [cascade layers]: https://developer.mozilla.org/en-US/docs/Web/CSS/@layer
  [layer]: https://vanilla-extract.style/documentation/api/layer
  [globallayer]: https://vanilla-extract.style/documentation/global-api/global-layer

## 1.10.0

### Minor Changes

- [#1030](https://github.com/vanilla-extract-css/vanilla-extract/pull/1030) [`49ff399`](https://github.com/vanilla-extract-css/vanilla-extract/commit/49ff399bf5bf23236b5574f37b4b79058678041d) Thanks [@markdalgleish](https://github.com/markdalgleish)! - Provide current file scope as an additional argument to the adapter methods `registerClassName` and `registerComposition`. This is to allow fine-grained caching of registered class names and class compositions per file.

### Patch Changes

- [#1030](https://github.com/vanilla-extract-css/vanilla-extract/pull/1030) [`49ff399`](https://github.com/vanilla-extract-css/vanilla-extract/commit/49ff399bf5bf23236b5574f37b4b79058678041d) Thanks [@markdalgleish](https://github.com/markdalgleish)! - Throw when `setAdapter` is called with a falsy value

## 1.9.5

### Patch Changes

- [#990](https://github.com/vanilla-extract-css/vanilla-extract/pull/990) [`3b724b9`](https://github.com/vanilla-extract-css/vanilla-extract/commit/3b724b973a79d85cd4b5ab3e34fe312610c5b2da) Thanks [@askoufis](https://github.com/askoufis)! - Align transformation of `@keyframes` rules with other rules

  This fixes a bug where invalid CSS could be generated inside `@keyframes` rules.

## 1.9.4

### Patch Changes

- [#938](https://github.com/vanilla-extract-css/vanilla-extract/pull/938) [`d02684e`](https://github.com/vanilla-extract-css/vanilla-extract/commit/d02684e1bf0e8b4f51ab2a273233ada9df57ebc9) Thanks [@adrianaferrugento](https://github.com/adrianaferrugento)! - Bump `deep-object-diff` to v1.1.9 in order to fix security vulnerability

## 1.9.3

### Patch Changes

- [#943](https://github.com/vanilla-extract-css/vanilla-extract/pull/943) [`4ecdcd7`](https://github.com/vanilla-extract-css/vanilla-extract/commit/4ecdcd727302a51d2428031e96bd48011d387c8b) Thanks [@AndrewLeedham](https://github.com/AndrewLeedham)! - Fix a `tsc` error caused by a dependency's type declarations being unnecessarily bundled

## 1.9.2

### Patch Changes

- [#900](https://github.com/vanilla-extract-css/vanilla-extract/pull/900) [`176c026`](https://github.com/vanilla-extract-css/vanilla-extract/commit/176c026fd72bda3fc969ba0d91494540f88488cb) Thanks [@wobsoriano](https://github.com/wobsoriano)! - Bump `@emotion/hash` to 0.9.0

* [#854](https://github.com/vanilla-extract-css/vanilla-extract/pull/854) [`98f8b03`](https://github.com/vanilla-extract-css/vanilla-extract/commit/98f8b0387d661b77705d2cd83ab3095434e1223e) Thanks [@mrm007](https://github.com/mrm007)! - Bundle TypeScript declaration files (`.d.ts`) when building packages

- [#893](https://github.com/vanilla-extract-css/vanilla-extract/pull/893) [`8ed77c2`](https://github.com/vanilla-extract-css/vanilla-extract/commit/8ed77c23ac004cd6e66b27f36100d5d5d014bc39) Thanks [@mattcompiles](https://github.com/mattcompiles)! - Fix issue where conditional styles (e.g. `@media`, `@supports`, etc) could be ordered incorrectly

## 1.9.1

### Patch Changes

- [#837](https://github.com/vanilla-extract-css/vanilla-extract/pull/837) [`9191d5a`](https://github.com/vanilla-extract-css/vanilla-extract/commit/9191d5adcdd4d129affdf5482659120e03a3d003) Thanks [@mattcompiles](https://github.com/mattcompiles)! - Improve performance of selector transforms

  This issue occured on M1 Macs due to performance issues with large regex patterns.

* [#833](https://github.com/vanilla-extract-css/vanilla-extract/pull/833) [`b53558a`](https://github.com/vanilla-extract-css/vanilla-extract/commit/b53558a3872987282b23d62b0063e4d789a379f9) Thanks [@mattcompiles](https://github.com/mattcompiles)! - Fix entrypoint resolving in Vitest

## 1.9.0

### Minor Changes

- [#810](https://github.com/vanilla-extract-css/vanilla-extract/pull/810) [`c38b152`](https://github.com/vanilla-extract-css/vanilla-extract/commit/c38b152ff6dbcf0f2b4226fc167d67314ecebabb) Thanks [@markdalgleish](https://github.com/markdalgleish)! - Support excluding file names from `generateIdentifier` output. This is available by passing a newly-added options object rather than a string.

  **Example usage**

  ```ts
  import { generateIdentifier } from '@vanilla-extract/css';

  const identifier = generateIdentifier({
    debugId,
    debugFileName: false
  });
  ```

### Patch Changes

- [#810](https://github.com/vanilla-extract-css/vanilla-extract/pull/810) [`c38b152`](https://github.com/vanilla-extract-css/vanilla-extract/commit/c38b152ff6dbcf0f2b4226fc167d67314ecebabb) Thanks [@markdalgleish](https://github.com/markdalgleish)! - Fix spaces in debug IDs for variable names.

* [#810](https://github.com/vanilla-extract-css/vanilla-extract/pull/810) [`c38b152`](https://github.com/vanilla-extract-css/vanilla-extract/commit/c38b152ff6dbcf0f2b4226fc167d67314ecebabb) Thanks [@markdalgleish](https://github.com/markdalgleish)! - Fix file name prefix in debug names when file extension is `.cjs` or `.mjs`.

## 1.8.0

### Minor Changes

- [#807](https://github.com/vanilla-extract-css/vanilla-extract/pull/807) [`b0b3662`](https://github.com/vanilla-extract-css/vanilla-extract/commit/b0b36626de328a8dcc5c0301d50099fbe77a5cba) Thanks [@mattcompiles](https://github.com/mattcompiles)! - Add `createContainer` API

  `createContainer` creates a single scoped container name for use with CSS Container Queries. This avoids potential naming collisions with other containers.

  ```ts
  import {
    style,
    createContainer
  } from '@vanilla-extract/css';

  export const sidebarContainer = createContainer();

  export const sidebar = style({
    containerName: sidebarContainer
  });

  export const navigation = style({
    '@container': {
      [`${sidebarContainer} (min-width: 400px)`]: {
        display: 'flex'
      }
    }
  });
  ```

* [#807](https://github.com/vanilla-extract-css/vanilla-extract/pull/807) [`b0b3662`](https://github.com/vanilla-extract-css/vanilla-extract/commit/b0b36626de328a8dcc5c0301d50099fbe77a5cba) Thanks [@mattcompiles](https://github.com/mattcompiles)! - Add support for container queries via the new `@container` key.

  ```ts
  import { style } from '@vanilla-extract/css';

  export const myStyle = style({
    '@container': {
      '(min-width: 400px)': {
        display: 'flex'
      }
    }
  });
  ```

## 1.7.4

### Patch Changes

- [#804](https://github.com/vanilla-extract-css/vanilla-extract/pull/804) [`412962f`](https://github.com/vanilla-extract-css/vanilla-extract/commit/412962fff737a6f7c80f26d347076c31cbd5905b) Thanks [@m7yue](https://github.com/m7yue)! - Fix `styleVariants` type when using the map data function

## 1.7.3

### Patch Changes

- [#788](https://github.com/vanilla-extract-css/vanilla-extract/pull/788) [`2e9d21c`](https://github.com/vanilla-extract-css/vanilla-extract/commit/2e9d21c718ba57daa83c5ee323871ffa6ced5d47) Thanks [@Dremora](https://github.com/Dremora)! - Add `scale` to the list of unitless properties.

## 1.7.2

### Patch Changes

- [#723](https://github.com/vanilla-extract-css/vanilla-extract/pull/723) [`8467fc2`](https://github.com/vanilla-extract-css/vanilla-extract/commit/8467fc28707372f30d8b6239580244c06859a605) Thanks [@mattcompiles](https://github.com/mattcompiles)! - Validate duplicate '@media' in media queries

## 1.7.1

### Patch Changes

- [#684](https://github.com/vanilla-extract-css/vanilla-extract/pull/684) [`e531251`](https://github.com/vanilla-extract-css/vanilla-extract/commit/e531251689b8795eebd316ae8385f1ecc5b9b8a0) Thanks [@mattcompiles](https://github.com/mattcompiles)! - Improve media query validation messaging

## 1.7.0

### Minor Changes

- [#651](https://github.com/vanilla-extract-css/vanilla-extract/pull/651) [`32f309f`](https://github.com/vanilla-extract-css/vanilla-extract/commit/32f309faad90e927efc7a277d4208480c8b5122c) Thanks [@amorriscode](https://github.com/amorriscode)! - Add CSS media query validation

## 1.6.8

### Patch Changes

- [#520](https://github.com/vanilla-extract-css/vanilla-extract/pull/520) [`b294764`](https://github.com/vanilla-extract-css/vanilla-extract/commit/b294764b7f3401cec88760894ff19c60ca1d4d1d) Thanks [@mattcompiles](https://github.com/mattcompiles)! - Transpile code to meet [esmodules target](https://babeljs.io/docs/en/babel-preset-env#targetsesmodules)

  This should allow code that runs in the browser to conform to most browser policies. If you need to support browsers prior to the esmodules target (e.g. IE 11) then you'll need to configure custom transpilation in your projects.

- Updated dependencies [[`b294764`](https://github.com/vanilla-extract-css/vanilla-extract/commit/b294764b7f3401cec88760894ff19c60ca1d4d1d)]:
  - @vanilla-extract/private@1.0.3

## 1.6.7

### Patch Changes

- [#514](https://github.com/vanilla-extract-css/vanilla-extract/pull/514) [`e3dfd4a`](https://github.com/vanilla-extract-css/vanilla-extract/commit/e3dfd4a54a66ebb3a3cacc0fcc94d2689f97bb40) Thanks [@benjervis](https://github.com/benjervis)! - Export the package.json for css/fileScope

  This is required to maintain backwards compatibility with older versions of webpack-plugin

## 1.6.6

### Patch Changes

- [#508](https://github.com/vanilla-extract-css/vanilla-extract/pull/508) [`d15e783`](https://github.com/vanilla-extract-css/vanilla-extract/commit/d15e783c960144e3b3ca74128cb2d04fbbc16df1) Thanks [@markdalgleish](https://github.com/markdalgleish)! - Add `exports` field to `package.json` so nested package paths can be imported in a Node.js ESM context

## 1.6.5

### Patch Changes

- [#504](https://github.com/vanilla-extract-css/vanilla-extract/pull/504) [`16c960f`](https://github.com/vanilla-extract-css/vanilla-extract/commit/16c960f32a011580eb6c4d0a45479fc28729e762) Thanks [@mattcompiles](https://github.com/mattcompiles)! - Ensure identifiers are escaped properly

## 1.6.4

### Patch Changes

- [#489](https://github.com/vanilla-extract-css/vanilla-extract/pull/489) [`0c1ec7d`](https://github.com/vanilla-extract-css/vanilla-extract/commit/0c1ec7d5bfa5c4e66b4655c4f417f2751af7b3e3) Thanks [@mattcompiles](https://github.com/mattcompiles)! - Fix theme contract types in TypeScript 4.5

- Updated dependencies [[`0c1ec7d`](https://github.com/vanilla-extract-css/vanilla-extract/commit/0c1ec7d5bfa5c4e66b4655c4f417f2751af7b3e3)]:
  - @vanilla-extract/private@1.0.2

## 1.6.3

### Patch Changes

- [#428](https://github.com/vanilla-extract-css/vanilla-extract/pull/428) [`e915f7f`](https://github.com/vanilla-extract-css/vanilla-extract/commit/e915f7f0c1176f8403118d867216cc19490ad13f) Thanks [@mattcompiles](https://github.com/mattcompiles)! - Ensure whitespace is stripped from debug Ids

## 1.6.2

### Patch Changes

- [#409](https://github.com/vanilla-extract-css/vanilla-extract/pull/409) [`a9c5cb7`](https://github.com/vanilla-extract-css/vanilla-extract/commit/a9c5cb768ad10bd25dd1a31041733fc96cd467a0) Thanks [@benjervis](https://github.com/benjervis)! - Improve the browser runtime dev experience.

  The vanilla browser runtime now creates style tags containing the CSS itself, rather than injecting it directly into the CSSOM.

  This helps with debugability, as the generated CSS can actually be seen in the devtools.
  There are also some new attributes set on the style tags, making it easier to identify the source of each style.

## 1.6.1

### Patch Changes

- [#381](https://github.com/vanilla-extract-css/vanilla-extract/pull/381) [`b1e5936`](https://github.com/vanilla-extract-css/vanilla-extract/commit/b1e5936db253d81cca60c31adeabd2dd0a240389) Thanks [@mattcompiles](https://github.com/mattcompiles)! - Fix identfiers not respecting `NODE_ENV` for SSR builds

## 1.6.0

### Minor Changes

- [#361](https://github.com/vanilla-extract-css/vanilla-extract/pull/361) [`531044b`](https://github.com/vanilla-extract-css/vanilla-extract/commit/531044b8c5c2d13c465ed77641d3cc6a11903ced) Thanks [@markdalgleish](https://github.com/markdalgleish)! - Automatically add quotes to `content` values when necessary

  For example `{ content: '' }` will now return CSS of `{ content: "" }`

## 1.5.1

### Patch Changes

- [#354](https://github.com/vanilla-extract-css/vanilla-extract/pull/354) [`cdad52d`](https://github.com/vanilla-extract-css/vanilla-extract/commit/cdad52d6e95422f4ce53b74456fd510880a4a32a) Thanks [@mattcompiles](https://github.com/mattcompiles)! - Fix function serialization with older versions of the `@vanilla-extract/integration` package

## 1.5.0

### Minor Changes

- [#348](https://github.com/vanilla-extract-css/vanilla-extract/pull/348) [`c6cd1f2`](https://github.com/vanilla-extract-css/vanilla-extract/commit/c6cd1f2eee982474c213f43fc23ee38b7a8c5e42) Thanks [@mattcompiles](https://github.com/mattcompiles)! - Add `addFunctionSerializer` function

  This also marks `addRecipe` as deprecated.

## 1.4.1

### Patch Changes

- [#343](https://github.com/vanilla-extract-css/vanilla-extract/pull/343) [`50bae14`](https://github.com/vanilla-extract-css/vanilla-extract/commit/50bae14bf38c8a971ad1727cb8e827c86da06772) Thanks [@mattcompiles](https://github.com/mattcompiles)! - Cleanup adapter after processing styles

## 1.4.0

### Minor Changes

- [#326](https://github.com/vanilla-extract-css/vanilla-extract/pull/326) [`2d9b4c3`](https://github.com/vanilla-extract-css/vanilla-extract/commit/2d9b4c3e711310e55dbefe4b3430a771d95d62fd) Thanks [@mattcompiles](https://github.com/mattcompiles)! - Support passing arrays of styles to `style` and `styleVariants`

  Multiple styles can now be composed into a single rule by providing an array of styles.

  ```ts
  import { style } from '@vanilla-extract/css';

  const base = style({ padding: 12 });

  export const primary = style([
    base,
    { background: 'blue' }
  ]);

  export const secondary = style([
    base,
    { background: 'aqua' }
  ]);
  ```

  When composed styles are used in selectors, they are assigned an additional class if required so they can be uniquely identified. When selectors are processed internally, the composed classes are removed, only leaving behind the unique identifier classes. This allows you to treat them as if they were a single class within vanilla-extract selectors.

  ```ts
  import { style, globalStyle } from '@vanilla-extract/css';

  const background = style({ background: 'mintcream' });
  const padding = style({ padding: 12 });

  export const container = style([background, padding]);

  globalStyle(`${container} *`, {
    boxSizing: 'border-box'
  });
  ```

  This feature is a replacement for the standalone `composeStyles` function which is now marked as deprecated. You can use `style` with an array as a drop-in replacement.

  ```diff
  -export const container = composeStyles(background, padding);
  +export const container = style([background, padding]);
  ```

## 1.3.0

### Minor Changes

- [#319](https://github.com/vanilla-extract-css/vanilla-extract/pull/319) [`26832f1`](https://github.com/vanilla-extract-css/vanilla-extract/commit/26832f162e75b72f83dba0c230295a5dfed683aa) Thanks [@nicksrandall](https://github.com/nicksrandall)! - Add `createGlobalThemeContract` function

  Creates a contract of globally scoped variable names for themes to implement.

  > 💡 This is useful if you want to make your theme contract available to non-JavaScript environments.

  ```ts
  // themes.css.ts
  import {
    createGlobalThemeContract,
    createGlobalTheme
  } from '@vanilla-extract/css';

  export const vars = createGlobalThemeContract({
    color: {
      brand: 'color-brand'
    },
    font: {
      body: 'font-body'
    }
  });

  createGlobalTheme(':root', vars, {
    color: {
      brand: 'blue'
    },
    font: {
      body: 'arial'
    }
  });
  ```

  You can also provide a map function as the second argument which has access to the value and the object path.

  For example, you can automatically prefix all variable names.

  ```ts
  // themes.css.ts
  import { createGlobalThemeContract } from '@vanilla-extract/css';

  export const vars = createGlobalThemeContract(
    {
      color: {
        brand: 'color-brand'
      },
      font: {
        body: 'font-body'
      }
    },
    (value) => `prefix-${value}`
  );
  ```

  You can also use the map function to automatically generate names from the object path, joining keys with a hyphen.

  ```ts
  // themes.css.ts
  import { createGlobalThemeContract } from '@vanilla-extract/css';

  export const vars = createGlobalThemeContract(
    {
      color: {
        brand: null
      },
      font: {
        body: null
      }
    },
    (_value, path) => `prefix-${path.join('-')}`
  );
  ```

* [#323](https://github.com/vanilla-extract-css/vanilla-extract/pull/323) [`1e7d647`](https://github.com/vanilla-extract-css/vanilla-extract/commit/1e7d6470398a0fbcbdef4118e678150932cd9275) Thanks [@mattcompiles](https://github.com/mattcompiles)! - Support configurable identifier types

## 1.2.3

### Patch Changes

- [#284](https://github.com/vanilla-extract-css/vanilla-extract/pull/284) [`e65c029`](https://github.com/vanilla-extract-css/vanilla-extract/commit/e65c0297a557f141cf84ca0836ee8ab4060c9d78) Thanks [@markdalgleish](https://github.com/markdalgleish)! - Fix multiple top-level conditional styles in runtime version

## 1.2.2

### Patch Changes

- [#274](https://github.com/vanilla-extract-css/vanilla-extract/pull/274) [`21e2197`](https://github.com/vanilla-extract-css/vanilla-extract/commit/21e2197363fdfbf4ba2cec54ab630cd343281816) Thanks [@markdalgleish](https://github.com/markdalgleish)! - Fix type errors with nested null values in theme contracts

## 1.2.1

### Patch Changes

- [#265](https://github.com/vanilla-extract-css/vanilla-extract/pull/265) [`385155f`](https://github.com/vanilla-extract-css/vanilla-extract/commit/385155faff4eeab0bba5137383fe948999c04b2c) Thanks [@mattcompiles](https://github.com/mattcompiles)! - Fix fileScope error if `composeStyles` is called at runtime

## 1.2.0

### Minor Changes

- [#259](https://github.com/vanilla-extract-css/vanilla-extract/pull/259) [`b8a6441`](https://github.com/vanilla-extract-css/vanilla-extract/commit/b8a6441e3400be388a520e3acf94f3bb6519cf0a) Thanks [@markdalgleish](https://github.com/markdalgleish)! - Allow the result of `composeStyles` to be used in selectors

  When style compositions are used in selectors, they are now assigned an additional class so they can be uniquely identified. When selectors are processed internally, the composed classes are removed, only leaving behind the unique identifier classes. This allows you to treat them as if they were a single class within vanilla-extract selectors.

  ```ts
  import {
    style,
    globalStyle,
    composeStyles
  } from '@vanilla-extract/css';

  const background = style({ background: 'mintcream' });
  const padding = style({ padding: 12 });

  export const container = composeStyles(
    background,
    padding
  );

  globalStyle(`${container} *`, {
    boxSizing: 'border-box'
  });
  ```

## 1.1.2

### Patch Changes

- [#238](https://github.com/vanilla-extract-css/vanilla-extract/pull/238) [`1ee9ba2`](https://github.com/vanilla-extract-css/vanilla-extract/commit/1ee9ba2c5e6598450b8bac10d244b7e375e71617) Thanks [@mattcompiles](https://github.com/mattcompiles)! - Allow passing of null contract tokens in `createThemeContract`

## 1.1.1

### Patch Changes

- [#235](https://github.com/vanilla-extract-css/vanilla-extract/pull/235) [`1e49dfc`](https://github.com/vanilla-extract-css/vanilla-extract/commit/1e49dfc4fc21ccb53870e297e5e4664b098cc22e) Thanks [@mattcompiles](https://github.com/mattcompiles)! - Fix `createGlobalTheme` types when accepting an existing contract

- Updated dependencies [[`1e49dfc`](https://github.com/vanilla-extract-css/vanilla-extract/commit/1e49dfc4fc21ccb53870e297e5e4664b098cc22e)]:
  - @vanilla-extract/private@1.0.1

## 1.1.0

### Minor Changes

- [#206](https://github.com/vanilla-extract-css/vanilla-extract/pull/206) [`64c18f9`](https://github.com/vanilla-extract-css/vanilla-extract/commit/64c18f976bdada1f99022e88065a8277d56b5592) Thanks [@mattcompiles](https://github.com/mattcompiles)! - Add `disableRuntimeStyles` entrypoint

  In testing environments (like `jsdom`) vanilla-extract will create and insert styles. While this is often desirable, it can be a major slowdown in your tests. If your tests don't require styles to be available, the `disableRuntimeStyles` import will disable all style creation.

  ```ts
  // setupTests.ts
  import '@vanilla-extract/css/disableRuntimeStyles';
  ```

## 1.0.1

### Patch Changes

- [#204](https://github.com/vanilla-extract-css/vanilla-extract/pull/204) [`16f77ef`](https://github.com/vanilla-extract-css/vanilla-extract/commit/16f77efba69a11fb37a43c83af8e39c1534dffea) Thanks [@markdalgleish](https://github.com/markdalgleish)! - Ensure `:where`/`:is` selectors are supported when validating scoped selectors

## 1.0.0

### Major Changes

- [#171](https://github.com/vanilla-extract-css/vanilla-extract/pull/171) [`84a8611`](https://github.com/vanilla-extract-css/vanilla-extract/commit/84a8611972f32a00a6cbd85267a01dd2d31be869) Thanks [@mattcompiles](https://github.com/mattcompiles)! - Release v1

### Patch Changes

- Updated dependencies [[`84a8611`](https://github.com/vanilla-extract-css/vanilla-extract/commit/84a8611972f32a00a6cbd85267a01dd2d31be869)]:
  - @vanilla-extract/private@1.0.0

## 0.5.3

### Patch Changes

- [#166](https://github.com/vanilla-extract-css/vanilla-extract/pull/166) [`156e585`](https://github.com/vanilla-extract-css/vanilla-extract/commit/156e585cb6e3fdaed9e02d6b443a3b67c2210c37) Thanks [@mattcompiles](https://github.com/mattcompiles)! - Improve missing filescope error

* [#168](https://github.com/vanilla-extract-css/vanilla-extract/pull/168) [`962d64f`](https://github.com/vanilla-extract-css/vanilla-extract/commit/962d64f82cb5afe154eeaef51689bb03baa0a7e3) Thanks [@mattcompiles](https://github.com/mattcompiles)! - Allow camel-case CSS var names instead of converting to snake-case

## 0.5.2

### Patch Changes

- [#154](https://github.com/vanilla-extract-css/vanilla-extract/pull/154) [`f5ab957`](https://github.com/vanilla-extract-css/vanilla-extract/commit/f5ab957b34586886ef428b58de1f2b55b4ab65e0) Thanks [@mattcompiles](https://github.com/mattcompiles)! - Improved conditional CSS rendering

  Previously all conditional CSS (@media and @supports) in a `.css.ts` file would merge together. This meant each unique query (e.g. `@media screen and (min-width: 700px)`) would only be rendered once. This output is ideal for file size but can lead to the conditions being rendered in the wrong order. The new strategy will still merge conditions together but only if it is considered safe to do so.

* [#152](https://github.com/vanilla-extract-css/vanilla-extract/pull/152) [`ae532f5`](https://github.com/vanilla-extract-css/vanilla-extract/commit/ae532f5a112c0e89a510fea224b43c6706ce6ac2) Thanks [@Saartje87](https://github.com/Saartje87)! - Added support for the following simple pseudo selectors
  - `::-webkit-resizer`
  - `::-webkit-scrollbar-button`
  - `::-webkit-scrollbar-corner`
  - `::-webkit-scrollbar-thumb`
  - `::-webkit-scrollbar-track-piece`
  - `::-webkit-scrollbar-track`
  - `::-webkit-scrollbar`

## 0.5.1

### Patch Changes

- [#146](https://github.com/vanilla-extract-css/vanilla-extract/pull/146) [`bf51ab5`](https://github.com/vanilla-extract-css/vanilla-extract/commit/bf51ab56f5b10474476ef61a00edaaf297a10218) Thanks [@markdalgleish](https://github.com/markdalgleish)! - Fix escaped characters in selectors

## 0.5.0

### Minor Changes

- [#132](https://github.com/vanilla-extract-css/vanilla-extract/pull/132) [`4f92126`](https://github.com/vanilla-extract-css/vanilla-extract/commit/4f92126c92d853f02e73ffadfed424b594e41166) Thanks [@markdalgleish](https://github.com/markdalgleish)! - Introduce `addRecipe` function, exposed via `@vanilla-extract/css/recipe` entrypoint

### Patch Changes

- [#128](https://github.com/vanilla-extract-css/vanilla-extract/pull/128) [`ed76e45`](https://github.com/vanilla-extract-css/vanilla-extract/commit/ed76e450038cb7cbaf12a511fda9e2a3a6d21b96) Thanks [@ntkoopman](https://github.com/ntkoopman)! - Fix --webkit-line-clamp unit

## 0.4.4

### Patch Changes

- [#121](https://github.com/vanilla-extract-css/vanilla-extract/pull/121) [`823478b`](https://github.com/vanilla-extract-css/vanilla-extract/commit/823478b942e91a7b371743651cf1dc35823be98a) Thanks [@Brendan-csel](https://github.com/Brendan-csel)! - Fix development identifiers for Windows paths

## 0.4.3

### Patch Changes

- [#95](https://github.com/vanilla-extract-css/vanilla-extract/pull/95) [`f9ca82b`](https://github.com/vanilla-extract-css/vanilla-extract/commit/f9ca82b908b720785df271ed18d7abe048191759) Thanks [@mattcompiles](https://github.com/mattcompiles)! - Fix fallbackVar type defintion

## 0.4.2

### Patch Changes

- [#84](https://github.com/vanilla-extract-css/vanilla-extract/pull/84) [`0bc4e0a`](https://github.com/vanilla-extract-css/vanilla-extract/commit/0bc4e0a164e9167e0356557f8feee42d7889d4b1) Thanks [@mattcompiles](https://github.com/mattcompiles)! - Validate tokens match corresponding theme contracts

- Updated dependencies [[`0bc4e0a`](https://github.com/vanilla-extract-css/vanilla-extract/commit/0bc4e0a164e9167e0356557f8feee42d7889d4b1)]:
  - @vanilla-extract/private@0.1.2

## 0.4.1

### Patch Changes

- [#63](https://github.com/vanilla-extract-css/vanilla-extract/pull/63) [`2cecc8a`](https://github.com/vanilla-extract-css/vanilla-extract/commit/2cecc8af8634b71f217d713c5a9faf989b46e353) Thanks [@fnky](https://github.com/fnky)! - Export CSSProperties type

## 0.4.0

### Minor Changes

- [#52](https://github.com/vanilla-extract-css/vanilla-extract/pull/52) [`2d98bcc`](https://github.com/vanilla-extract-css/vanilla-extract/commit/2d98bccb40603585cf9eab70ff0afc52c33f803d) Thanks [@markdalgleish](https://github.com/markdalgleish)! - Rename `createThemeVars` to `createThemeContract`

  **BREAKING CHANGE**

  ```diff
  import {
  -  createThemeVars,
  +  createThemeContract,
    createTheme
  } from '@vanilla-extract/css';

  -export const vars = createThemeVars({
  +export const vars = createThemeContract({
    color: {
      brand: null
    },
    font: {
      body: null
    }
  });
  ```

### Patch Changes

- [#50](https://github.com/vanilla-extract-css/vanilla-extract/pull/50) [`48c4a78`](https://github.com/vanilla-extract-css/vanilla-extract/commit/48c4a7866a8361de712b89b06abb380bf4709656) Thanks [@mattcompiles](https://github.com/mattcompiles)! - Allow vars to be passed as values to all style properties

## 0.3.2

### Patch Changes

- [#47](https://github.com/vanilla-extract-css/vanilla-extract/pull/47) [`a18bc03`](https://github.com/vanilla-extract-css/vanilla-extract/commit/a18bc034885a8b1cc1396b3890111067d4858626) Thanks [@mattcompiles](https://github.com/mattcompiles)! - Improve dev prefixes on generated class names
  - Add file name to class names even if no debug id is present
  - If file is the index file use directory name instead

* [#49](https://github.com/vanilla-extract-css/vanilla-extract/pull/49) [`2ae4db3`](https://github.com/vanilla-extract-css/vanilla-extract/commit/2ae4db3cd442fc493ccc00fd519841b72f1381bf) Thanks [@michaeltaranto](https://github.com/michaeltaranto)! - Update the unit-less property map

  The original list was borrowed from the [postcss-js parser](https://github.com/postcss/postcss-js/blob/d5127d4278c133f333f1c66f990f3552a907128e/parser.js#L5), but decided to reverse engineer an updated list from [csstype](https://github.com/frenic/csstype) for more thorough coverage.

## 0.3.1

### Patch Changes

- [#45](https://github.com/vanilla-extract-css/vanilla-extract/pull/45) [`e154028`](https://github.com/vanilla-extract-css/vanilla-extract/commit/e1540281d327fc0883f47255f710de3f9b342c64) Thanks [@mattcompiles](https://github.com/mattcompiles)! - Fix `createThemeVars` when using null values

- Updated dependencies [[`e154028`](https://github.com/vanilla-extract-css/vanilla-extract/commit/e1540281d327fc0883f47255f710de3f9b342c64)]:
  - @vanilla-extract/private@0.1.1

## 0.3.0

### Minor Changes

- [#38](https://github.com/vanilla-extract-css/vanilla-extract/pull/38) [`156b491`](https://github.com/vanilla-extract-css/vanilla-extract/commit/156b49182367bf233564eae7fd3ea9d3f50fd68a) Thanks [@markdalgleish](https://github.com/markdalgleish)! - Add `composeStyles` function

* [#37](https://github.com/vanilla-extract-css/vanilla-extract/pull/37) [`ae9864c`](https://github.com/vanilla-extract-css/vanilla-extract/commit/ae9864c727c2edd0d415b77f738a3c959c98fca6) Thanks [@markdalgleish](https://github.com/markdalgleish)! - Rename `mapToStyles` to `styleVariants`

  **BREAKING CHANGE**

  ```diff
  -import { mapToStyles } from '@vanilla-extract/css';
  +import { styleVariants } from '@vanilla-extract/css';

  -export const variant = mapToStyles({
  +export const variant = styleVariants({
    primary: { background: 'blue' },
    secondary: { background: 'aqua' },
  });
  ```

### Patch Changes

- [#34](https://github.com/vanilla-extract-css/vanilla-extract/pull/34) [`756d9b0`](https://github.com/vanilla-extract-css/vanilla-extract/commit/756d9b0d0305e8b8a63f0ca1ebe635ab320a5f5b) Thanks [@mattcompiles](https://github.com/mattcompiles)! - Reduce CSS var and identifier lengths

## 0.2.0

### Minor Changes

- [#20](https://github.com/vanilla-extract-css/vanilla-extract/pull/20) [`3311914`](https://github.com/vanilla-extract-css/vanilla-extract/commit/3311914d92406cda5d5bb71ee72075501f868bd5) Thanks [@mattcompiles](https://github.com/mattcompiles)! - Ensure generated hashes are scoped by package

  vanilla-extract uses file path to ensure unique identifier (e.g. class names, CSS Variables, keyframes, etc) hashes across your application. This information is added to your `*.css.ts` files at build time. The issue with this approach is it meant `*.css.ts` files couldn't be pre-compiled when being published to npm.

  This change adds support for pre-compilation of packages by adding package name information to identifier hashes.

* [#25](https://github.com/vanilla-extract-css/vanilla-extract/pull/25) [`c4bedd5`](https://github.com/vanilla-extract-css/vanilla-extract/commit/c4bedd571f0c21291b58e050589b4db9465c0460) Thanks [@markdalgleish](https://github.com/markdalgleish)! - The `createInlineTheme` function has now moved to the `@vanilla-extract/dynamic` package.

  ```diff
  -import { createInlineTheme } from '@vanilla-extract/css/createInlineTheme';
  +import { createInlineTheme } from '@vanilla-extract/dynamic';
  ```

## 0.1.0

### Minor Changes

- e83ad50: Initial release
