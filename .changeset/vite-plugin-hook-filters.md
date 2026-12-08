---
'@vanilla-extract/vite-plugin': patch
---

Add hook filters to `transform`, `resolveId` and `load` so Vite (Rolldown) only calls the plugin for vanilla-extract modules

This mainly improves production build performance in projects with many modules. Dev server performance is largely unaffected.
