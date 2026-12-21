---
'@vanilla-extract/turbopack-plugin': minor
---

Add the `unstable_splitCssPerRule` loader option. It defaults to `true`, which keeps one virtual CSS module per rule. Set it to `false` to emit one module per stylesheet, reducing the Turbopack module graph at the cost of less granular CSS deduplication.
