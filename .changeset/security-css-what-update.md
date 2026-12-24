---
'@vanilla-extract/css': patch
---

Security: Update `css-what` to v8.1.0 to address stack overflow vulnerabilities (CVE-2026-141400, SNYK-JS-CSSWHAT-24019615, CWE-674, CVSS 6.9). This fixes potential denial of service from deeply nested selectors in both parsing and stringification.
