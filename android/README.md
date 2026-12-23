# AI Roadmap — Android app, widget & notification

One small Android app (~40 KB, plain Java, no AndroidX) that gives you:

- **The tracker inside the app** — opens straight onto the roadmap (in-app browser view of the GitHub Pages tracker), so you don't need to switch to Chrome. Checkboxes, search, Sync, notes links and export all work.
- **A home screen widget** — a card with a big percent, topics done, a gradient progress bar, and DONE / TO GO tiles.
- **An ongoing notification** — percent, done/total and a progress bar, shown in the notification shade and on the lock screen.
- **In-app updates** — **⋮ → Check for updates** checks the latest GitHub Release, downloads the APK inside the app, and hands it to Android's package installer. No need to re-download APKs from the browser; the first update asks you to allow installs from AI Roadmap in Android Settings.
- **A "Widget & notification" screen** — cached progress, **Refresh now**, and the notification on/off switch. Open it from the tracker screen's **⋮** menu or the notification.

Tapping the widget opens the tracker in the app.

## Install

1. Open the [Releases page](https://github.com/augustcoding/ai-roadmap-tracker/releases) on your phone.
2. Download the latest `ai-roadmap-widget-v*.apk` (currently **v1.2.1**). This manual step is only needed once.
3. Open the APK. Allow **install unknown apps** for your browser/file manager when asked, then tap **Install**. It is debug-signed, which is fine for sideloading; Play Protect may ask you to confirm.
4. Open **AI Roadmap** from your app drawer. The roadmap loads directly inside the app.
5. After that, update from inside the app: **⋮ → Check for updates**. It checks GitHub Releases, downloads the newer APK, and opens Android's installer (approve the install prompt; the first time Android asks you to allow installs from AI Roadmap). Your progress and settings are kept. If Android restarts the app after you grant that permission, it resumes the installer automatically.

## How progress reaches the widget and notification

- **Ticks made in the app update the widget and notification immediately** (through a small JS bridge, `WebAppBridge.updateProgress`), with or without GitHub sync. The native side keeps a merged per-topic snapshot so a background refresh of an older `progress.json` never wipes a local tick.
- **GitHub sync is for moving progress between devices.** Connect it on the tracker screen: tap **Sync** (top-right) → paste your fine-grained token → **Connect & sync**. Push/merge works the same as in the browser (ticks are pushed ~1.5 s after a change).
- Each browser and the in-app WebView have their **own** local storage. A tick made in Chrome is not visible in the app until you connect Sync in Chrome (so it reaches GitHub) or tick it again in the app.
- The tracker's own sync still merges with remote on open, visibility change, and every 45 seconds while open. The native background refresh of `progress.json` runs about every 30 minutes (AlarmManager), after reboot, and via **⋮ → Widget & notification → Refresh now**.
- `progress.json` on the `progress` branch stays the cross-device hub; the widget merges it with the marks reported by the app (newest per-topic timestamp wins, unchecked marks included).

## Home screen widget

Long-press an empty spot on your home screen → **Widgets** → find **AI Roadmap** (some launchers show a search box in the widget picker) → drag it to the home screen. On Samsung: long-press home screen → **Widgets** at the bottom → search "AI Roadmap".

## Notification bar & lock screen

In the app: **⋮ → Widget & notification → Progress notification** (allow notifications on Android 13+). The silent ongoing notification shows your percent, done/total and a progress bar; tap it to open the tracker, or use **Refresh**.

Android does **not** let third-party apps publish widgets on the lock screen on most phones (Samsung, Pixel, Xiaomi, etc. only allow system widgets there). The ongoing notification is set to show on the lock screen instead.

## Permissions & data

- `INTERNET` — load the tracker page, `progress.json`, and check for app updates.
- `REQUEST_INSTALL_PACKAGES` — lets Android's package installer apply an update you approve from **⋮ → Check for updates**.
- `RECEIVE_BOOT_COMPLETED` — re-arm the 30-minute refresh after reboot.
- `POST_NOTIFICATIONS` — only asked when you turn on **Progress notification**.

No token is stored by the native app itself. If you connect Sync inside the in-app tracker, the token is stored in the WebView's local storage on that phone, the same way it is in a browser, and is only sent to `api.github.com`.

## How it works

- `MainActivity` — full-screen `WebView` loading `https://augustcoding.github.io/ai-roadmap-tracker/` (with `?app=<version>` so a new APK install bypasses the 10-minute Pages cache; `index.html` loads `app.js?v=2`). Links to other sites (official notes, GitHub) open in the normal browser. Import uses the system file picker; Export is handed to a tiny JS bridge (`WebAppBridge`) that saves `ai-roadmap-progress.json` to `Downloads/AI Roadmap/`.
- `WebAppBridge` — JS bridge: `updateProgress(json)` sends the tracker's per-topic marks to the native cache (immediately updating widget + notification); `saveFile(name, content)` writes exports to Downloads.
- `WidgetActivity` — the progress / Refresh now / notification toggle / widget-help screen.
- `ProgressWidgetProvider` + `res/layout/widget_progress.xml` — home screen widget.
- `ProgressNotifier` — ongoing notification with a progress bar (`VISIBILITY_PUBLIC`).
- `ProgressFetcher` + `ProgressData` + `ProgressMath` — downloads `https://raw.githubusercontent.com/augustcoding/ai-roadmap-tracker/progress/progress.json` (cache-busted, no auth), merges it per-topic with app ticks (same last-write-wins rule as `app.js`), and caches the snapshot in `SharedPreferences`.
- `ProgressScheduler` / `RefreshReceiver` / `BootReceiver` — inexact 30-minute alarm, refresh action, boot re-arm.
- `AppUpdater` + `UpdateVersion` — reads `releases/latest` from the GitHub API, downloads the APK over HTTPS, checks that it is the same app, newer version, and matches the release version, then opens Android's installer.
- `UpdateFileProvider` — tiny non-exported, read-only `content://` provider (`<package>.updates`) that grants the installer temporary access to the downloaded APK.
- `MainActivity` adds **⋮ → Check for updates**; it handles the "install unknown apps" permission on Android 8+ and resumes the install when you return from Settings.

## Build

The APK is built automatically by [`.github/workflows/android.yml`](../.github/workflows/android.yml) (Gradle 8.11.1 + AGP 8.7.3 + JDK 17) whenever files under `android/` change, and pushing a tag `widget-v*` builds the APK and attaches it to a GitHub Release as `ai-roadmap-widget-<version>.apk`.

CI signs the APK with a stable upload key stored in GitHub Actions secrets (`ANDROID_KEYSTORE_BASE64`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS`, `ANDROID_KEY_PASSWORD`) so each new version installs over the previous one. A local copy of the keystore and its password is in this folder (`release-key.p12`, `release-key-credentials.txt`, both gitignored) — back them up; if the key is lost, future updates can't install over the app without uninstalling first.

Locally you need JDK 17 and the Android SDK (`platforms;android-34`, `build-tools;34.0.0`):

```bash
cd android
gradle assembleDebug   # -> app/build/outputs/apk/debug/app-debug.apk
```
