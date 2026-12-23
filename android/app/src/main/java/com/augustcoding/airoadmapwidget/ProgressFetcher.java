package com.augustcoding.airoadmapwidget;

import android.content.Context;
import android.util.Log;

import org.json.JSONObject;

import java.io.BufferedReader;
import java.io.InputStream;
import java.io.InputStreamReader;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

/**
 * Refreshes cached progress. The personal flavor downloads progress.json from the "progress"
 * branch of the tracker repo (raw.githubusercontent.com, no auth needed because the repo is
 * public); the public local-only flavor never fetches anything and just re-renders the widget
 * and notification from the on-device cache.
 */
final class ProgressFetcher {
    private static final String TAG = "AiRoadmapWidget";
    static final String ACTION_REFRESH = "com.augustcoding.airoadmapwidget.ACTION_REFRESH";
    private static final String URL_BASE =
            "https://raw.githubusercontent.com/augustcoding/ai-roadmap-tracker/progress/progress.json";

    interface Callback {
        void onDone(boolean ok);
    }

    private static final ExecutorService EXEC = Executors.newSingleThreadExecutor();

    private ProgressFetcher() {}

    static void refreshAsync(Context context, Callback callback) {
        final Context app = context.getApplicationContext();
        EXEC.execute(() -> {
            boolean ok = FlavorConfig.LOCAL_ONLY || fetchAndStore(app);
            try {
                ProgressWidgetProvider.updateAll(app);
            } catch (Exception e) {
                Log.w(TAG, "widget update failed", e);
            }
            try {
                ProgressNotifier.update(app);
            } catch (Exception e) {
                Log.w(TAG, "notification update failed", e);
            }
            if (callback != null) callback.onDone(ok);
        });
    }

    private static boolean fetchAndStore(Context app) {
        HttpURLConnection conn = null;
        try {
            URL url = new URL(URL_BASE + "?t=" + System.currentTimeMillis());
            conn = (HttpURLConnection) url.openConnection();
            conn.setConnectTimeout(10_000);
            conn.setReadTimeout(10_000);
            conn.setRequestMethod("GET");
            conn.setUseCaches(false);
            conn.setRequestProperty("Cache-Control", "no-cache");
            conn.setRequestProperty("Accept", "application/json");
            conn.setRequestProperty("User-Agent", "AiRoadmapWidget/1.0 (Android)");
            int code = conn.getResponseCode();
            if (code != HttpURLConnection.HTTP_OK) {
                ProgressData.saveError(app, "server returned " + code);
                return false;
            }
            String body = readAll(conn.getInputStream());
            JSONObject root = new JSONObject(body);

            int total = root.optInt("total", ProgressData.DEFAULT_TOTAL);
            if (total <= 0) total = ProgressData.DEFAULT_TOTAL;

            int done = Math.max(0, root.optInt("done", 0));
            double percent = root.optDouble("percent", -1.0);
            if (Double.isNaN(percent)) percent = -1.0;
            String updatedAt = root.optString("updatedAt", "");
            JSONObject items = root.optJSONObject("items");

            // Merge per-topic marks so local in-app ticks survive an older remote file.
            ProgressData.mergeRemote(app, done, total, percent, updatedAt, items);
            return true;
        } catch (Exception e) {
            Log.w(TAG, "fetch failed", e);
            ProgressData.saveError(app, "no connection");
            return false;
        } finally {
            if (conn != null) conn.disconnect();
        }
    }

    private static String readAll(InputStream in) throws Exception {
        StringBuilder sb = new StringBuilder();
        try (BufferedReader r = new BufferedReader(new InputStreamReader(in, StandardCharsets.UTF_8))) {
            char[] buf = new char[4096];
            int n;
            while ((n = r.read(buf)) != -1) sb.append(buf, 0, n);
        }
        return sb.toString();
    }
}
