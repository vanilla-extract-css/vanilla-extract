---
'@vanilla-extract/next-plugin': minor
---

Add `unstable_turbopack.splitCssPerRule` to `@vanilla-extract/next-plugin`.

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
