# AI Roadmap - public local-only Android app, widget & notification

A small Android app (plain Java, no AndroidX) for the public **local-only** build:

- **Package:** `com.augustcoding.airoadmapwidget.local` (installs alongside any other build without sharing progress or settings).
- **Tracker bundled inside the APK:** works offline. No account, no GitHub sync, and no progress downloads; progress stays on the device only.
- **Home-screen widget + ongoing progress notification:** update immediately from ticks/unticks in the app.
- **In-app updates:** **⋮ → Check for updates** downloads and installs the latest public release of this build in place, keeping progress and settings.
- **Published as:** `ai-roadmap-local-v*.apk` on the [Releases page](https://github.com/augustcoding/ai-roadmap-tracker/releases).

The maintainer's private, GitHub-synced personal build lives in a separate private repository and is never attached to a public release or built here.

## Install (public local-only app)

1. Open the [Releases page](https://github.com/augustcoding/ai-roadmap-tracker/releases) on your phone.
2. Download the latest `ai-roadmap-local-v*.apk` (currently **v1.0.0**). This manual step is only needed once.
3. Open the APK. Allow **install unknown apps** for your browser/file manager when asked, then tap **Install**. It is debug-signed, which is fine for sideloading; Play Protect may ask you to confirm.
4. Open **AI Roadmap** from your app drawer. The roadmap is already inside the app and works offline.
5. After that, update from inside the app: **⋮ → Check for updates**. It checks the latest public release, downloads the newer APK, and opens Android's installer. Your progress and settings are kept.

## How progress reaches the widget and notification

- All ticks live in the WebView's `localStorage` and are mirrored into the app's private `SharedPreferences` through the JS bridge (`WebAppBridge.updateProgress`). The snapshot never leaves the phone.
- Ticking/unchecking a topic (or importing/resetting) updates the widget and notification immediately, even without network.
- Launching the app reports the saved local marks to the native side again, so a fresh install or reopened app keeps the widget/notification in sync with what is on screen.
- The sync button and sync network paths are disabled in the bundled page (`AI_ROADMAP_LOCAL_ONLY`); the app never fetches `progress.json` or any progress from the network.
- The bundled page drops the external Google Fonts links and uses system fonts, so opening the tracker makes no third-party requests; GitHub is contacted only when you tap **⋮ → Check for updates**.
- **Export/Import progress** still works for manual backups (**Export** saves to `Downloads/AI Roadmap/`).

## Home screen widget

Long-press an empty spot on your home screen → **Widgets** → find **AI Roadmap** (some launchers show a search box in the widget picker) → drag it to the home screen. On Samsung: long-press home screen → **Widgets** at the bottom → search "AI Roadmap".

The widget shows a big percent, topics done, a rounded gradient progress bar, and DONE / TO GO tiles.

## Notification bar & lock screen

In the app: **⋮ → Widget & notification → Progress notification** (allow notifications on Android 13+). The silent ongoing notification shows your percent, done/total and a progress bar; tap it to open the tracker, or use **Refresh**.

Android does **not** let third-party apps publish widgets on the lock screen on most phones (Samsung, Pixel, Xiaomi, etc. only allow system widgets there). The ongoing notification is set to show on the lock screen instead.

## Permissions & data

- `INTERNET` - only for **Check for updates**; the bundled tracker itself makes no external requests.
- `REQUEST_INSTALL_PACKAGES` - lets Android's package installer apply an update you approve from **⋮ → Check for updates**.
- `RECEIVE_BOOT_COMPLETED` - restores the widget/notification cache after reboot.
- `POST_NOTIFICATIONS` - only asked when you turn on **Progress notification**.

The app stores progress only on the device. No token, account, or progress file is stored in the source tree or APK.

## How it works

- `MainActivity` - full-screen `WebView`. Serves the bundled `assets/www/` files from a virtual HTTPS origin (`appassets.androidplatform.net`) via `shouldInterceptRequest`; links to other sites open in the normal browser. Import uses the system file picker; Export is handed to `WebAppBridge`, which saves to `Downloads/AI Roadmap/`.
- `FlavorConfig` - public local-only constants (`LOCAL_ONLY`, bundled asset host/prefix, tracker URL, release asset prefix).
- `WebAppBridge` - JS bridge: `updateProgress(json)` sends per-topic marks to the native cache immediately; `saveFile(name, content)` writes exports to Downloads.
- `WidgetActivity` - cached progress, **Refresh now**, notification toggle, widget help.
- `ProgressWidgetProvider` + `res/layout/widget_progress.xml` - home screen widget.
- `ProgressNotifier` - ongoing notification with a progress bar (`VISIBILITY_PUBLIC`); tapping it opens `MainActivity`.
- `ProgressFetcher` + `ProgressData` + `ProgressMath` - local flavor never fetches; `refreshAsync` just re-renders the widget/notification from the on-device cache.
- `ProgressScheduler` / `RefreshReceiver` / `BootReceiver` - no periodic network alarm in the local-only flavor; the refresh action re-renders.
- `AppUpdater` + `UpdateVersion` - reads `releases/latest`, accepts only the public `ai-roadmap-local-` asset, downloads the APK over HTTPS, verifies package/version, and opens Android's installer.
- `UpdateFileProvider` - tiny non-exported, read-only `content://` provider (`<package>.updates`) granting the installer temporary access.

## Build

The APK is built by [`.github/workflows/android.yml`](../.github/workflows/android.yml) (Gradle 8.11.1 + AGP 8.7.3 + JDK 17). On `main` it compiles the public local-only APK and uploads it as a workflow artifact. Pushing a tag `local-v*` creates a GitHub Release with the public APK as `ai-roadmap-local-<version>.apk`. Personal synced builds live in a separate private repository and are never attached to a release.

CI signs with the stable upload key stored in GitHub Actions secrets (`ANDROID_KEYSTORE_BASE64`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS`, `ANDROID_KEY_PASSWORD`) so each version installs over the previous one. A local copy of the keystore and its password is in this folder (`release-key.p12`, `release-key-credentials.txt`, both gitignored) - back them up; if the key is lost, future updates can't install over the app without uninstalling first.

Locally you need JDK 17 and the Android SDK (`platforms;android-34`, `build-tools;34.0.0`):

```bash
cd android
gradle assembleLocalDebug     # public local-only -> app/build/outputs/apk/local/debug/app-local-debug.apk
```

The web files are copied from the repo root (`index.html`, `app.js`, `styles.css`, `data.js`) into the APK at build time by the `prepareLocalWebAssets` Gradle task; the bundled `index.html` sets `window.AI_ROADMAP_LOCAL_ONLY = true` and the task drops Google Fonts links. Edit the root site files, not generated copies.
