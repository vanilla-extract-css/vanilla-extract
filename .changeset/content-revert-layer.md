---
'@vanilla-extract/css': patch
---

Fix `content: 'revert-layer'` being wrapped in quotes

The `revert-layer` CSS-wide keyword is now passed through as-is, like `inherit`, `initial`, `revert` and `unset`, instead of being turned into the literal string `"revert-layer"`.
