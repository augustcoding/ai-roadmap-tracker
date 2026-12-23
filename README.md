# AI Engineering Roadmap — Study Tracker

A study tracker for the 16-level AI Engineering Roadmap, with a checkbox for every topic and GitHub sync so your progress follows you between laptop and phone.

## Use it

- **Online (phone + laptop):** <https://augustcoding.github.io/ai-roadmap-tracker/>
- **Android app (public, local-only):** install the latest APK from [Releases](https://github.com/augustcoding/ai-roadmap-tracker/releases) — the tracker is bundled inside the app, progress stays on the phone, and it adds a home-screen widget + progress notification.
- **Personal Android build:** the maintainer's GitHub-synced build (`personal` flavor) is built locally and is not uploaded to public releases; it keeps loading this site and syncing with the `progress` branch.
- **Offline on a computer:** double-click `index.html` — no server, build step, or install is needed.

## What it does

- **1,126 checkboxes** across all 16 levels, 151 modules, and 14 capstones — every topic is tickable.
- **Overall progress bar** in the sticky header and the hero, plus per-phase, per-level, per-module, and per-capstone progress bars.
- **Saved automatically** in the browser (`localStorage`), so you can close the tab and come back later.
- **GitHub sync** — saves your progress to `progress.json` on the `progress` branch of this repo and syncs it across every device you connect (see below).
- **Level map and phase cards** at the top for jumping straight to a level.
- **Search** topics, modules, or levels; **Hide completed topics** toggle.
- **Mark all topics** checkbox on every module and capstone.
- **Official notes ↗** link on every module and capstone, jumping straight to that section of the original roadmap. On desktop it opens in a full-screen in-page panel; on phones and tablets it opens the official page in the same tab.
- **Expand all / Collapse all** and **Reset** controls.
- **Export / Import progress** as JSON (useful for backups or moving between browsers).
- **Android app** — two flavors share the code: the public **local-only** build bundles the tracker (works offline, no account or GitHub sync, progress saved only on the phone) and updates its widget + ongoing notification immediately from in-app ticks; the private **personal** build loads this site and also pulls/syncs with the `progress` branch. Both include in-app updates (**⋮ → Check for updates**), a home-screen progress widget, and an ongoing notification with a progress bar. See [`android/README.md`](android/README.md).

## GitHub sync setup (one minute per device)

1. Open the tracker and click **Sync** in the top-right corner.
2. On GitHub, create a **fine-grained personal access token**:
   - Repository access → **Only select repositories** → `ai-roadmap-tracker`
   - Repository permissions → **Contents: Read and write**
   - Pick an expiration you like (for example 1 year)
3. Paste the token into the Sync dialog and press **Connect & sync**.
4. Repeat on your phone (and any other browser) with a token of its own.

That's it. After that, ticking a topic saves to GitHub about a second later, and the other devices pick it up on load, when you switch back to the tab, and every 45 seconds while the page is open.

### How it works

- Progress lives in [`progress.json`](https://github.com/augustcoding/ai-roadmap-tracker/blob/progress/progress.json) on the `progress` branch (separate from `main` so saving ticks never triggers a Pages rebuild).
- Every topic has a timestamp, so two devices that tick different topics while offline are **merged** rather than overwriting each other. Unchecking a topic is synced too.
- The token is stored only in that browser's `localStorage` and is sent only to `api.github.com`. It is scoped to this single repository and can be revoked on GitHub at any time. Disconnecting removes it from the browser.
- `progress.json` is readable by anyone with the repo URL; it contains only topic IDs and timestamps, no personal data.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page shell and static sections |
| `styles.css` | All styling (dark theme, responsive layout) |
| `data.js` | Roadmap data: phases, levels, modules, topics, capstones |
| `app.js` | Rendering, progress calculation, filters, persistence, GitHub sync, import/export |
| `android/` | Android widget + notification app (built by GitHub Actions) |

## Notes

- This is an unofficial study tracker. The structure, module names, and topic titles follow the [CampusX AI Engineering Roadmap](https://ai-engineer-roadmap-2026.vercel.app/); level summaries and capstone outcome lines are original short summaries rather than copied prose.
- The 100-day accelerated companion track is not included; it is available on the original site.
- Local progress is stored under `ai-roadmap-tracker-v1`; the sync token under `ai-roadmap-sync-v1`.
