# Shuoqi Bao personal website

This replacement is a simple bilingual portfolio written with AI assistance
for CSI205TC Question 2. Its HTML, CSS and JavaScript were newly written for
this version. No downloaded website template, room framework, UI framework,
Three.js library or external CDN assets are included. Personal information and
the user's existing CV were retained. The former office website and its
third-party notices are preserved separately under `work/backups`.

## Files

- `index.html`: English content, Chinese translations, page structure and links.
- `styles.css`: responsive layout, light and dark colours, print styling.
- `script.js`: language and theme preferences, active section navigation.
- `assets/Shuoqi-Bao-CV.pdf`: the user's existing CV, unchanged.
- `.nojekyll`: static GitHub Pages publishing.

## Preview

From this folder, run `python -m http.server 8766 --bind 127.0.0.1` and open
`http://127.0.0.1:8766/`. The main English content and links also work without
JavaScript. No packages, build process, account keys or server are required
for the published static page.

## Publish and report

Publish these files at the root of `shuoqibao.github.io`. Replacing the old
deployment must also remove its obsolete `classic`, `css`, `js` and `vendor`
files from the publishing branch; uploading only the new files would leave
the old framework in that branch. The local backup retains the former site.

After deployment, save new screenshots of the actual public page, check the
navigation, language switch, theme switch and CV download, and capture a new
HTTPS visit. Update Q2's implementation description and code listings in the
report to describe this simple page instead of the former 3D office.

The teacher's latest clarification disallows using online website code and
allows AI-assisted coding. Record that assistance honestly in the coursework.
