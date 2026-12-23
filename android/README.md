# AI Roadmap — Android app, widget & notification

One small Android app (~40 KB, plain Java, no AndroidX) that gives you:

- **The tracker inside the app** — opens straight onto the roadmap (in-app browser view of the GitHub Pages tracker), so you don't need to switch to Chrome. Checkboxes, search, Sync, notes links and export all work.
- **A home screen widget** — percent, topics done, and a progress bar.
- **An ongoing notification** — percent, done/total and a progress bar, shown in the notification shade and on the lock screen.
- **A "Widget & notification" screen** — cached progress, **Refresh now**, and the notification on/off switch. Open it from the tracker screen's **⋮** menu or the notification.

Tapping the widget opens the tracker in the app.

## Install

1. Open the [Releases page](https://github.com/augustcoding/ai-roadmap-tracker/releases) on your phone.
2. Download the latest `ai-roadmap-widget-v*.apk` (currently **v1.1.0**).
3. Open the APK. Allow **install unknown apps** for your browser/file manager when asked, then tap **Install**. It is debug-signed, which is fine for sideloading; Play Protect may ask you to confirm.
4. Open **AI Roadmap** from your app drawer. The roadmap loads directly inside the app.

## Important: where progress lives

The widget and notification read `progress.json` from the `progress` branch of `augustcoding/ai-roadmap-tracker` — the file your tracker pushes to **when GitHub sync is connected**.

- The in-app tracker has its **own** browser storage (separate from Chrome). Ticking topics inside the app saves locally right away, but the widget only sees them after **Sync** is connected on the tracker screen: tap **Sync** (top-right of the tracker) → paste your fine-grained token → **Connect & sync**.
- A tick made in Chrome before connecting sync is only in Chrome. Either connect Sync in Chrome too so it reaches GitHub, or tick it again in the app.
- After ticking in the app, the widget/notification refresh on their own ~3.5 s after you leave the app, or immediately via **⋮ → Widget & notification → Refresh now**.
- Background refresh runs about every 30 minutes (AlarmManager) and after reboot.

## Home screen widget

Long-press an empty spot on your home screen → **Widgets** → find **AI Roadmap** (some launchers show a search box in the widget picker) → drag it to the home screen. On Samsung: long-press home screen → **Widgets** at the bottom → search "AI Roadmap".

## Notification bar & lock screen

In the app: **⋮ → Widget & notification → Progress notification** (allow notifications on Android 13+). The silent ongoing notification shows your percent, done/total and a progress bar; tap it to open the tracker, or use **Refresh**.

Android does **not** let third-party apps publish widgets on the lock screen on most phones (Samsung, Pixel, Xiaomi, etc. only allow system widgets there). The ongoing notification is set to show on the lock screen instead.

## Permissions & data

- `INTERNET` — load the tracker page and `progress.json`.
- `RECEIVE_BOOT_COMPLETED` — re-arm the 30-minute refresh after reboot.
- `POST_NOTIFICATIONS` — only asked when you turn on **Progress notification**.

No token is stored by the native app itself. If you connect Sync inside the in-app tracker, the token is stored in the WebView's local storage on that phone, the same way it is in a browser, and is only sent to `api.github.com`.

## How it works

- `MainActivity` — full-screen `WebView` loading `https://augustcoding.github.io/ai-roadmap-tracker/`. Links to other sites (official notes, GitHub) open in the normal browser. Import uses the system file picker; Export is handed to a tiny JS bridge (`WebAppBridge`) that saves `ai-roadmap-progress.json` to `Downloads/AI Roadmap/`.
- `WidgetActivity` — the progress / Refresh now / notification toggle / widget-help screen.
- `ProgressWidgetProvider` + `res/layout/widget_progress.xml` — home screen widget.
- `ProgressNotifier` — ongoing notification with a progress bar (`VISIBILITY_PUBLIC`).
- `ProgressFetcher` + `ProgressData` — downloads `https://raw.githubusercontent.com/augustcoding/ai-roadmap-tracker/progress/progress.json` (cache-busted, no auth) and caches the numbers in `SharedPreferences`.
- `ProgressScheduler` / `RefreshReceiver` / `BootReceiver` — inexact 30-minute alarm, refresh action, boot re-arm.

## Build

The APK is built automatically by [`.github/workflows/android.yml`](../.github/workflows/android.yml) (Gradle 8.11.1 + AGP 8.7.3 + JDK 17) whenever files under `android/` change, and pushing a tag `widget-v*` builds the APK and attaches it to a GitHub Release as `ai-roadmap-widget-<version>.apk`.

CI signs the APK with a stable upload key stored in GitHub Actions secrets (`ANDROID_KEYSTORE_BASE64`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS`, `ANDROID_KEY_PASSWORD`) so each new version installs over the previous one. A local copy of the keystore and its password is in this folder (`release-key.p12`, `release-key-credentials.txt`, both gitignored) — back them up; if the key is lost, future updates can't install over the app without uninstalling first.

Locally you need JDK 17 and the Android SDK (`platforms;android-34`, `build-tools;34.0.0`):

```bash
cd android
gradle assembleDebug   # -> app/build/outputs/apk/debug/app-debug.apk
```
