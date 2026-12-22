# AI Roadmap — Android widget & notification

A tiny Android app (no AndroidX, ~4 small Java classes) that shows your tracker progress as:

- a **home screen widget** (percent, topics done, progress bar), and
- an **ongoing notification** with a progress bar that also appears on the **lock screen**.

It reads `progress.json` from the `progress` branch of `augustcoding/ai-roadmap-tracker` (the file your tracker pushes to when GitHub sync is on) and refreshes every ~30 minutes in the background, when you tap **Refresh now**, or via the notification's **Refresh** action.

## Install

1. Open the [Releases page](https://github.com/augustcoding/ai-roadmap-tracker/releases) on your phone.
2. Download the latest `ai-roadmap-widget-v*.apk`.
3. Open the APK. Android will ask you to allow installing unknown apps for your browser or file manager — allow it, then tap **Install**. (The APK is debug-signed, which is fine for sideloading; Play Protect may ask you to confirm.)
4. Open **AI Roadmap** from your app drawer. It fetches your progress and shows a big percent + bar.
5. **Home screen widget:** long-press an empty spot on the home screen → **Widgets** → **AI Roadmap** → drag it out. Tap it any time to open the app.
6. **Notification bar:** in the app, turn on **Progress notification**. On Android 13+ allow notifications when asked. The ongoing notification shows your percent, done/total, and a progress bar; tap it to open the tracker, or use **Refresh**.

## Lock screen

Android does **not** let third-party apps publish widgets on the lock screen on most phones (Samsung, Pixel, Xiaomi, OnePlus, etc. — only system/OEM widgets are allowed there). The ongoing notification is visible on the lock screen instead: its progress bar, percent, and done/total appear when the notification is shown on the lock screen. Pull down the notification shade (or expand the notification on the lock screen) to see the full progress bar.

## How it stays up to date

- Fetches `https://raw.githubusercontent.com/augustcoding/ai-roadmap-tracker/progress/progress.json` with a cache-busting timestamp and `Cache-Control: no-cache`; no token is stored on the phone.
- `AlarmManager` inexact repeating alarm every 30 minutes (plus the widget's own 30-minute update period) and a boot receiver re-arm it.
- Last good values are cached in `SharedPreferences`, so the widget never goes blank when offline.
- Android may delay background refreshes (Doze / battery optimization); open the app and tap **Refresh now** for an immediate update.

## Build

APK is attached to the [Releases page](https://github.com/augustcoding/ai-roadmap-tracker/releases). To build it yourself you need JDK 17 and the Android SDK (`platforms;android-34`, `build-tools;34.0.0`):

```bash
cd android
gradle assembleDebug
```

APK output: `android/app/build/outputs/apk/debug/app-debug.apk`.

A CI workflow is included at `.github/workflows/android.yml` (Gradle 8.11.1 + AGP 8.7.3 + JDK 17) that builds on pushes touching `android/**` and publishes a release for tags `widget-v*`. It is not yet pushed because the GitHub CLI login used for this repo lacks the `workflow` scope; run `gh auth refresh -h github.com -s workflow`, then commit and push that file to enable it.
