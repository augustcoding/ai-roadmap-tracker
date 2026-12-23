# AI Engineering Roadmap - Study Tracker

A local-only study tracker for the 16-level AI Engineering Roadmap, with a checkbox for every topic and progress saved in your browser. No account, no server, and no GitHub sync.

## Use it

- **Web (local-only):** <https://augustcoding.github.io/ai-roadmap-tracker/> - works offline after loading, and also runs by double-clicking `index.html` (no server, build step, or install needed).
- **Android app (public, local-only):** install the latest APK from [Releases](https://github.com/augustcoding/ai-roadmap-tracker/releases) - the tracker is bundled inside the app, progress stays on the phone, and it adds a home-screen widget + progress notification. Updates install in place from **⋮ → Check for updates**.
- **Personal synced build (private):** the maintainer's GitHub-synced web page and Android app live in a separate private repository, with progress kept on a private `progress` branch. Nothing from that private tracker is published here.

## What it does

- **1,126 checkboxes** across all 16 levels, 151 modules, and 14 capstones - every topic is tickable.
- **Overall progress bar** in the sticky header and the hero, plus per-phase, per-level, per-module, and per-capstone progress bars.
- **Saved automatically on this device** in the browser (`localStorage`), so you can close the tab and come back later. Nothing is uploaded anywhere.
- **Export / Import progress** as JSON for backups or moving between browsers/devices manually.
- **Level map and phase cards** at the top for jumping straight to a level.
- **Search** topics, modules, or levels; **Hide completed topics** toggle.
- **Mark all topics** checkbox on every module and capstone.
- **Official notes ↗** link on every module and capstone, jumping straight to that section of the original roadmap. On desktop it opens in a full-screen in-page panel; on phones and tablets it opens the official page in the same tab.
- **Expand all / Collapse all** and **Reset** controls.
- **Android app** bundles this page inside the APK, works offline, and updates its home-screen widget + ongoing notification immediately from in-app ticks. See [`android/README.md`](android/README.md).

## Local-only web behaviour

The public page sets `window.AI_ROADMAP_LOCAL_ONLY = true` before the app starts. In that mode the Sync button and sync dialog are hidden, sync network calls are disabled, and the footer says progress is saved on this device only. The only optional external requests are the page's Google Fonts links (the bundled Android page strips those and uses system fonts).

Progress is stored under the browser key `ai-roadmap-tracker-v1`; exporting progress creates a JSON backup you can import on another browser.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page shell and static sections (local-only flag enabled) |
| `styles.css` | All styling (dark theme, responsive layout) |
| `data.js` | Roadmap data: phases, levels, modules, topics, capstones |
| `app.js` | Rendering, progress calculation, filters, local persistence, import/export (sync paths are disabled in local-only mode) |
| `android/` | Public local-only Android widget + notification app (built by GitHub Actions) |

## Notes

- This is an unofficial study tracker. The structure, module names, and topic titles follow the [CampusX AI Engineering Roadmap](https://ai-engineer-roadmap-2026.vercel.app/); level summaries and capstone outcome lines are original short summaries rather than copied prose.
- The 100-day accelerated companion track is not included; it is available on the original site.
- The public repository no longer hosts synced progress. The personal synced tracker and its `progress` branch live in the private `ai-roadmap-personal` repository.
