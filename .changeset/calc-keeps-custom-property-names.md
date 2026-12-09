---
'@vanilla-extract/css-utils': patch
---

Fix `calc` corrupting operands that contain the text "calc", such as `var(--calc-gap)`. Only nested `calc(` function wrappers are now unwrapped.
