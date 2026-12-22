# AI Engineering Roadmap — Study Tracker

A local, offline-friendly study tracker for the 16-level AI Engineering Roadmap.

## Open it

Double-click `index.html` (or open it in any modern browser). No server, build step, or install is needed.

## What it does

- **1,126 checkboxes** across all 16 levels, 151 modules, and 14 capstones — every topic is tickable.
- **Overall progress bar** in the sticky header and the hero, plus per-phase, per-level, per-module, and per-capstone progress bars.
- **Saved automatically** in the browser (`localStorage`), so you can close the tab and come back later.
- **Level map and phase cards** at the top for jumping straight to a level.
- **Search** topics, modules, or levels; **Hide completed topics** toggle.
- **Mark all topics** checkbox on every module and capstone.
- **Official notes ↗** link on every module and capstone, jumping straight to that section of the original roadmap for the full topic descriptions. On a desktop browser it opens in a full-screen in-page panel (with "Open in new tab"); on phones and tablets it opens the official page in the same tab, so tapping always works.
- **Expand all / Collapse all** and **Reset** controls.
- **Export / Import progress** as JSON (useful for backups or moving between browsers).
- Level-up feedback: "Complete" badges, a completion banner, and confetti at 100%.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page shell and static sections |
| `styles.css` | All styling (dark theme, responsive layout) |
| `data.js` | Roadmap data: phases, levels, modules, topics, capstones |
| `app.js` | Rendering, progress calculation, filters, persistence, import/export |

## Notes

- This is an unofficial study tracker. The structure, module names, and topic titles follow the [CampusX AI Engineering Roadmap](https://ai-engineer-roadmap-2026.vercel.app/); level summaries and capstone outcome lines are original short summaries rather than copied prose.
- The 100-day accelerated companion track is not included; it is available on the original site.
- Progress is stored per browser under the key `ai-roadmap-tracker-v1`.
