# DemoFoundry Pro — Static Preview Gallery

Compiled, read-only front-end preview gallery for **DemoFoundry Pro** (32 industries, 153 standalone web demos).

- **Compiled static preview assets only**: contains minified production builds (`previews/`), 720×450 WebP catalog thumbnails (`catalog-cards/`), and display metadata (`data/catalog.json`).
- **Zero source code & zero archive bundles**: contains no TypeScript/React source trees, no engineering documents, and no downloadable ZIP archives.
- **Embed-ready**: all paths are relative (`./`) and compatible with GitHub Pages and `sites.google.com` (*Insert → Embed → By URL*). Append `?embed=1` for a compact hero header inside embedded iframes, or `#demo=<domain>/<id>` to deep-link directly into a demo's Preview Studio.
