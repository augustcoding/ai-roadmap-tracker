# AI Roadmap — Android app, widget & notification

A small Android app (plain Java, no AndroidX) built in two flavors from the same code:

- **`local` — public build** (`com.augustcoding.airoadmapwidget.local`): tracker bundled inside the app, works offline, **local-only** progress (no account, no GitHub sync, no progress downloads). Its home-screen widget and notification update immediately from ticks made in the app. Published as `ai-roadmap-local-v*.apk` on the [Releases page](https://github.com/augustcoding/ai-roadmap-tracker/releases).
- **`personal` — private build** (`com.augustcoding.airoadmapwidget`): the maintainer's build, kept out of public releases. Loads the online tracker with GitHub sync and merges `progress.json` from the `progress` branch into the widget/notification. Build it locally and install over the previous personal APK (same signing key keeps progress/settings).

Both flavors provide the tracker inside the app, the home-screen widget, the ongoing progress notification, and **⋮ → Check for updates** (downloads and installs a newer release of the same flavor in place).

## Install (public local-only app)

1. Open the [Releases page](https://github.com/augustcoding/ai-roadmap-tracker/releases) on your phone.
2. Download the latest `ai-roadmap-local-v*.apk` (currently **v1.0.0**). This manual step is only needed once.
3. Open the APK. Allow **install unknown apps** for your browser/file manager when asked, then tap **Install**. It is debug-signed, which is fine for sideloading; Play Protect may ask you to confirm.
4. Open **AI Roadmap** from your app drawer. The roadmap is already inside the app and works offline.
5. After that, update from inside the app: **⋮ → Check for updates**. It checks the latest public release, downloads the newer APK, and opens Android's installer. Your progress and settings are kept.

> The public app uses a different package name from the private personal build, so they can be installed side by side without touching each other's progress.

## How progress reaches the widget and notification

### Public local-only flavor
- All ticks live in the WebView's `localStorage` and are mirrored into the app's private `SharedPreferences` through the JS bridge (`WebAppBridge.updateProgress`). The snapshot never leaves the phone.
- Ticking/unchecking a topic (or importing/resetting) updates the widget and notification immediately, even without network.
- Launching the app reports the saved local marks to the native side again, so a fresh install or reopened app keeps the widget/notification in sync with what is on screen.
- The GitHub sync button and sync network paths are disabled in the bundled page (`AI_ROADMAP_LOCAL_ONLY`); the public app never fetches `progress.json`.
- The bundled page also drops the external Google Fonts links and uses system fonts, so opening the tracker makes no third-party requests; GitHub is contacted only when you tap **⋮ → Check for updates**.
- **Export/Import progress** still works for manual backups (`Export` saves to `Downloads/AI Roadmap/`).

### Private personal flavor
- Loads `https://augustcoding.github.io/ai-roadmap-tracker/` with the GitHub sync UI. Connect Sync with a fine-grained token (Contents: Read and write) to move progress between the laptop and phone.
- The native side merges the app's ticks with `progress.json` from the `progress` branch using per-topic last-write-wins, so an older remote file never wipes a newer local tick.
- Background refresh runs about every 30 minutes (AlarmManager), after reboot, and via **⋮ → Widget & notification → Refresh now**.

Each browser and the in-app WebView have their own local storage. In the personal build, a tick made in Chrome reaches the app after connecting Sync in Chrome (so it reaches GitHub) or ticking again in the app.

## Home screen widget

Long-press an empty spot on your home screen → **Widgets** → find **AI Roadmap** (some launchers show a search box in the widget picker) → drag it to the home screen. On Samsung: long-press home screen → **Widgets** at the bottom → search "AI Roadmap".

The widget shows a big percent, topics done, a rounded gradient progress bar, and DONE / TO GO tiles.

## Notification bar & lock screen

In the app: **⋮ → Widget & notification → Progress notification** (allow notifications on Android 13+). The silent ongoing notification shows your percent, done/total and a progress bar; tap it to open the tracker, or use **Refresh**.

Android does **not** let third-party apps publish widgets on the lock screen on most phones (Samsung, Pixel, Xiaomi, etc. only allow system widgets there). The ongoing notification is set to show on the lock screen instead.

## Permissions & data

- `INTERNET` — local-only flavor: check for app updates when you tap **Check for updates** (the bundled tracker itself makes no external requests). Personal flavor: also load the online tracker page, Google Fonts, and `progress.json`.
- `REQUEST_INSTALL_PACKAGES` — lets Android's package installer apply an update you approve from **⋮ → Check for updates**.
- `RECEIVE_BOOT_COMPLETED` — re-arm refresh after reboot (personal flavor's background pull; local flavor just restores its widget/notification cache).
- `POST_NOTIFICATIONS` — only asked when you turn on **Progress notification**.

The public local-only flavor stores progress only on the device. The personal flavor stores its sync token in the WebView's local storage, same as in a browser, and sends it only to `api.github.com`; nothing is stored in the source tree or APK.

## How it works

- `MainActivity` — full-screen `WebView`. Personal flavor loads `https://augustcoding.github.io/ai-roadmap-tracker/?app=<version>`. Local flavor serves the bundled `assets/www/` files from a virtual HTTPS origin (`appassets.androidplatform.net`) via `shouldInterceptRequest`; links to other sites open in the normal browser. Import uses the system file picker; Export is handed to `WebAppBridge` that saves to `Downloads/AI Roadmap/`.
- `FlavorConfig` — per-flavor constants (`LOCAL_ONLY`, tracker URL, release asset prefix).
- `WebAppBridge` — JS bridge: `updateProgress(json)` sends per-topic marks to the native cache immediately; `saveFile(name, content)` writes exports to Downloads.
- `WidgetActivity` — cached progress, **Refresh now**, notification toggle, widget help. Flavor-specific help text comes from `src/local/res/values/strings.xml`.
- `ProgressWidgetProvider` + `res/layout/widget_progress.xml` — home screen widget.
- `ProgressNotifier` — ongoing notification with a progress bar (`VISIBILITY_PUBLIC`); tapping it opens `MainActivity`.
- `ProgressFetcher` + `ProgressData` + `ProgressMath` — personal flavor downloads `progress.json` and merges marks; local flavor skips the network and simply re-renders from the on-device cache.
- `ProgressScheduler` / `RefreshReceiver` / `BootReceiver` — 30-minute alarm only in the personal flavor; refresh action/boot re-render.
- `AppUpdater` + `UpdateVersion` — reads `releases/latest`, downloads the APK over HTTPS, verifies package/version, opens Android's installer. Public local flavor accepts the `ai-roadmap-local-` asset; personal flavor accepts `ai-roadmap-widget-`.
- `UpdateFileProvider` — tiny non-exported, read-only `content://` provider (`<package>.updates`) granting the installer temporary access.

## Build

The APK is built by [`.github/workflows/android.yml`](../.github/workflows/android.yml) (Gradle 8.11.1 + AGP 8.7.3 + JDK 17). On `main` it compiles both flavors and uploads only the public local-only APK. Pushing a tag `local-v*` creates a GitHub Release with the public APK as `ai-roadmap-local-<version>.apk`. The personal APK is never attached to a release.

CI signs with the stable upload key stored in GitHub Actions secrets (`ANDROID_KEYSTORE_BASE64`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS`, `ANDROID_KEY_PASSWORD`) so each version installs over the previous one. A local copy of the keystore and its password is in this folder (`release-key.p12`, `release-key-credentials.txt`, both gitignored) — back them up; if the key is lost, future updates can't install over the app without uninstalling first.

Locally you need JDK 17 and the Android SDK (`platforms;android-34`, `build-tools;34.0.0`):

```bash
cd android
gradle assembleLocalDebug     # public local-only -> app/build/outputs/apk/local/debug/app-local-debug.apk
gradle assemblePersonalDebug  # private personal   -> app/build/outputs/apk/personal/debug/app-personal-debug.apk
```

The public flavor's web files are copied from the repo root (`index.html`, `app.js`, `styles.css`, `data.js`) into the APK at build time by the `prepareLocalWebAssets` Gradle task; the generated `index.html` sets `window.AI_ROADMAP_LOCAL_ONLY = true` before `app.js` runs. Edit the root site files, not generated copies.
