---
'@vanilla-extract/css': patch
---

Fix nesting selectors (`&`) in `selectors` and `@scope` merging with adjacent text into a different local class name

For example, given local class names `a`, `b` and `ab`, the selector `a&` within the style for `b` previously produced `.ab` instead of `.a.b`. This is a rare edge case that can only happen with custom identifiers that aren't distinctive, such as very short ones.
