package com.augustcoding.airoadmapwidget;

import android.content.Context;
import android.util.Log;

import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

/**
 * Re-renders the widget and notification from the on-device progress cache. The public
 * local-only build never downloads progress or contacts GitHub here.
 */
final class ProgressFetcher {
    private static final String TAG = "AiRoadmapWidget";
    static final String ACTION_REFRESH = "com.augustcoding.airoadmapwidget.ACTION_REFRESH";

    interface Callback {
        void onDone(boolean ok);
    }

    private static final ExecutorService EXEC = Executors.newSingleThreadExecutor();

    private ProgressFetcher() {}

    static void refreshAsync(Context context, Callback callback) {
        final Context app = context.getApplicationContext();
        EXEC.execute(() -> {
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
            if (callback != null) callback.onDone(true);
        });
    }
}
