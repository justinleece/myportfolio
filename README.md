# justinylee.dev

Personal engineering portfolio for Justin Lee — electrical engineering at the University
of Virginia. Static HTML/CSS/JS, no build step.

## Structure

| File | Purpose |
|------|---------|
| `index.html` | Main page — hero, experience, five selected projects, education, skills, contact |
| `archive.html` | Past projects — ML, CAD, and first-year design work |
| `schematic.html` | Annotated schematic for the analog distortion pedal |
| `style.css` | Shared stylesheet (minimal theme, light and dark) |
| `script.js` | Mobile nav toggle + scroll-based nav highlighting |
| `theme.js` | Light/dark theme and its toggle; follows the system setting until a visitor picks |
| `img/` | Web-sized project photos (JPEG, max 1600 px) |
| `JustinLee-Resume.pdf` | Résumé, linked from the hero and footer |

## Local preview

```sh
python3 -m http.server 8000
# open http://localhost:8000
```

## Adding a project

Copy an existing `<article class="project">` block in `index.html` and fill in:

- `.project-head` — index number, title, and date range
- `.stack` — the one-line tools/skills summary
- `.summary` — a short paragraph on what the system does
- `<h4>` + `<ul>` — one group per design area, with concrete numbers where possible
- `.specs` — key/value chips for headline figures
- `.tags` — skill tags
- `.figs` — optional `<figure>` images

## Images

Project photos are resized and recompressed before committing so the page stays fast:

```sh
sips -s format jpeg -s formatOptions 75 -Z 1600 source.png --out img/name.jpg
```
