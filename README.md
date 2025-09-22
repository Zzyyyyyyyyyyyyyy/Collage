# Collage

Modern multi-page showcase for the Collage Studio collective.

## Structure
- `index.html`, `page-2.html`, `page-3.html` — published entry points
- `/styles` — shared (`common.css`) and page overrides following BEM naming
- `/scripts` — `common.js` utilities plus page-specific behaviour
- `/assets/images` — lightweight SVG artwork used across the galleries

## Development
1. Open `index.html` in a browser to preview locally (Tailwind, AOS, and GSAP load via CDN).
2. Update shared styling in `styles/common.css`; keep page-specific tweaks scoped to their files.
3. Extend interactivity in `scripts/page-*.js`, ensuring any shared logic lives in `scripts/common.js`.

## GitHub Pages
- Place the repository on the `main` branch and enable Pages with the `root` folder.
- Changes deploy automatically after pushing an updated commit.
- To undo a change locally use `git checkout -- <path>` before committing, or `git restore` on newer Git.
