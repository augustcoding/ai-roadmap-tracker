package com.augustcoding.airoadmapwidget;

import android.content.Context;
import android.content.pm.PackageInfo;
import android.content.pm.PackageManager;
import android.os.Build;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.BufferedReader;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.InputStreamReader;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;

/**
 * Checks GitHub Releases for a newer APK and downloads it into app-private storage.
 * Network methods run on a background thread (see MainActivity); the APK is handed to
 * Android's package installer through UpdateFileProvider, so the user still confirms.
 */
final class AppUpdater {
    static final String LATEST_API =
            "https://api.github.com/repos/augustcoding/ai-roadmap-tracker/releases/latest";
    private static final String PREFS = "ai_roadmap_update";
    private static final String KEY_READY = "ready";

    private AppUpdater() {}

    /**
     * Remembers that an update APK was downloaded and is waiting for Android's installer.
     * Persisted because granting "install unknown apps" makes Android kill and restart the
     * app process, so the pending install has to survive that restart.
     */
    static void markReady(Context context) {
        context.getApplicationContext().getSharedPreferences(PREFS, Context.MODE_PRIVATE)
                .edit().putBoolean(KEY_READY, true).commit();
    }

    static boolean isReady(Context context) {
        return context.getApplicationContext().getSharedPreferences(PREFS, Context.MODE_PRIVATE)
                .getBoolean(KEY_READY, false);
    }

    static void clearReady(Context context) {
        context.getApplicationContext().getSharedPreferences(PREFS, Context.MODE_PRIVATE)
                .edit().putBoolean(KEY_READY, false).commit();
    }

    static final class UpdateInfo {
        final String version;
        final String downloadUrl;
        final long size;

        UpdateInfo(String version, String downloadUrl, long size) {
            this.version = version;
            this.downloadUrl = downloadUrl;
            this.size = size;
        }
    }

    static String currentVersion(Context context) {
        try {
            PackageInfo pi = context.getPackageManager().getPackageInfo(context.getPackageName(), 0);
            return pi.versionName == null ? "" : pi.versionName;
        } catch (Exception e) {
            return "";
        }
    }

    static UpdateInfo fetchLatest(Context context) throws IOException {
        HttpURLConnection conn = null;
        try {
            URL url = new URL(LATEST_API);
            conn = (HttpURLConnection) url.openConnection();
            conn.setConnectTimeout(10_000);
            conn.setReadTimeout(15_000);
            conn.setRequestMethod("GET");
            conn.setUseCaches(false);
            conn.setRequestProperty("Accept", "application/vnd.github+json");
            conn.setRequestProperty("User-Agent", "AiRoadmapAndroid/" + currentVersion(context));
            int code = conn.getResponseCode();
            if (code == HttpURLConnection.HTTP_FORBIDDEN) {
                throw new IOException("GitHub refused the update check (403) — try again in a few minutes");
            }
            if (code != HttpURLConnection.HTTP_OK) {
                throw new IOException("GitHub returned " + code);
            }
            String body = readAll(conn.getInputStream());
            JSONObject root = new JSONObject(body);
            String version = UpdateVersion.normalizeTag(root.optString("tag_name", ""));
            if (version.isEmpty()) throw new IOException("Release has no version tag");
            if (UpdateVersion.compare(version, currentVersion(context)) <= 0) {
                // Nothing newer for this build; no need to look for a matching APK.
                return new UpdateInfo(version, null, 0);
            }

            // Only accept this flavor's own APK name. Never fall back to the other flavor's APK.
            String downloadUrl = null;
            long size = 0;
            JSONArray assets = root.optJSONArray("assets");
            if (assets != null) {
                for (int i = 0; i < assets.length(); i++) {
                    JSONObject asset = assets.getJSONObject(i);
                    String name = asset.optString("name", "");
                    String candidate = asset.optString("browser_download_url", "");
                    if (!name.startsWith(FlavorConfig.UPDATE_ASSET_PREFIX)
                            || !name.toLowerCase().endsWith(".apk")
                            || !candidate.startsWith("https://")) continue;
                    downloadUrl = candidate;
                    size = asset.optLong("size", 0);
                    break;
                }
            }
            if (downloadUrl == null) {
                throw new IOException("The latest release has no update for this app build");
            }
            return new UpdateInfo(version, downloadUrl, size);
        } catch (IOException e) {
            throw e;
        } catch (Exception e) {
            throw new IOException(e.getMessage() == null ? "Invalid release response" : e.getMessage());
        } finally {
            if (conn != null) conn.disconnect();
        }
    }

    /** Downloads the APK to filesDir/updates/ai-roadmap-update.apk and checks it is our app. */
    static File download(Context context, UpdateInfo info) throws IOException {
        File dir = new File(context.getFilesDir(), "updates");
        if (!dir.exists() && !dir.mkdirs()) throw new IOException("Could not create updates folder");
        File tmp = new File(dir, UpdateFileProvider.APK_NAME + ".part");
        File out = new File(dir, UpdateFileProvider.APK_NAME);

        HttpURLConnection conn = null;
        try {
            URL current = new URL(info.downloadUrl);
            if (!"https".equalsIgnoreCase(current.getProtocol())) {
                throw new IOException("Update URL is not HTTPS");
            }
            for (int hop = 0; hop < 5; hop++) {
                conn = (HttpURLConnection) current.openConnection();
                conn.setInstanceFollowRedirects(false);
                conn.setConnectTimeout(10_000);
                conn.setReadTimeout(30_000);
                conn.setUseCaches(false);
                conn.setRequestProperty("User-Agent", "AiRoadmapAndroid/" + currentVersion(context));
                conn.setRequestProperty("Accept", "application/octet-stream");
                int code = conn.getResponseCode();
                if (code == 301 || code == 302 || code == 303 || code == 307 || code == 308) {
                    String location = conn.getHeaderField("Location");
                    conn.disconnect();
                    conn = null;
                    if (location == null) throw new IOException("Redirect had no location");
                    URL next = new URL(current, location);
                    if (!"https".equalsIgnoreCase(next.getProtocol())) {
                        throw new IOException("Update redirect was not HTTPS");
                    }
                    current = next;
                    continue;
                }
                if (code != HttpURLConnection.HTTP_OK) {
                    throw new IOException("Download returned " + code);
                }

                long total = 0;
                try (InputStream in = conn.getInputStream(); FileOutputStream fos = new FileOutputStream(tmp)) {
                    byte[] buf = new byte[8192];
                    int n;
                    while ((n = in.read(buf)) != -1) {
                        total += n;
                        if (total > 20L * 1024 * 1024) throw new IOException("Update file is too large");
                        fos.write(buf, 0, n);
                    }
                }
                if (total < 1000) throw new IOException("Update file is too small");
                if (info.size > 0 && total != info.size) throw new IOException("Update size did not match");
                byte[] head = new byte[2];
                try (FileInputStream fis = new FileInputStream(tmp)) {
                    if (fis.read(head) != 2 || head[0] != 'P' || head[1] != 'K') {
                        throw new IOException("Downloaded file is not an APK");
                    }
                }

                PackageInfo archive = context.getPackageManager().getPackageArchiveInfo(tmp.getAbsolutePath(), 0);
                if (archive == null || !context.getPackageName().equals(archive.packageName)) {
                    throw new IOException("Downloaded APK is not AI Roadmap");
                }
                String archiveVersion = archive.versionName == null ? "" : archive.versionName;
                if (!info.version.equals(UpdateVersion.normalizeTag(archiveVersion))) {
                    throw new IOException("Downloaded APK version (" + archiveVersion
                            + ") does not match release " + info.version);
                }
                PackageInfo installed;
                try {
                    installed = context.getPackageManager()
                            .getPackageInfo(context.getPackageName(), 0);
                } catch (PackageManager.NameNotFoundException e) {
                    throw new IOException("Could not read the installed app version");
                }
                long installedCode = Build.VERSION.SDK_INT >= 28
                        ? installed.getLongVersionCode() : installed.versionCode;
                long archiveCode = Build.VERSION.SDK_INT >= 28
                        ? archive.getLongVersionCode() : archive.versionCode;
                if (archiveCode <= installedCode) {
                    throw new IOException("Downloaded APK is not newer than the installed app");
                }

                if (out.exists() && !out.delete()) throw new IOException("Could not replace old update file");
                if (!tmp.renameTo(out)) throw new IOException("Could not save update file");
                return out;
            }
            throw new IOException("Too many redirects");
        } finally {
            if (conn != null) conn.disconnect();
            if (tmp.exists()) tmp.delete();
        }
    }

    private static String readAll(InputStream in) throws IOException {
        StringBuilder sb = new StringBuilder();
        try (BufferedReader r = new BufferedReader(new InputStreamReader(in, StandardCharsets.UTF_8))) {
            char[] buf = new char[4096];
            int n;
            while ((n = r.read(buf)) != -1) sb.append(buf, 0, n);
        }
        return sb.toString();
    }
}
