# Vendored browser dependencies

These files are unmodified upstream builds, copied here so Zdravo runs without
a CDN (and works offline):

| File | Source | Version | License |
| --- | --- | --- | --- |
| `react.production.min.js` | https://unpkg.com/react@18.3.1/umd/react.production.min.js | 18.3.1 | MIT |
| `react-dom.production.min.js` | https://unpkg.com/react-dom@18.3.1/umd/react-dom.production.min.js | 18.3.1 | MIT |
| `tailwind.js` | https://cdn.tailwindcss.com | Tailwind Play CDN, snapshot 2026-12-12 | MIT |

`tailwind.js` is the Play CDN build that compiles styles at runtime using
`js/tailwind.config.js`. To update any of them, download the new file over the
old one and update this table.

The Google Fonts stylesheet in `index.html` is still remote; without a network
connection the app falls back to the system font stack.
