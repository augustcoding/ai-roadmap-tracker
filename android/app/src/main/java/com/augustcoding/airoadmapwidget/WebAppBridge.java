package com.augustcoding.airoadmapwidget;

import android.content.ContentValues;
import android.content.Context;
import android.net.Uri;
import android.os.Build;
import android.os.Environment;
import android.os.Handler;
import android.os.Looper;
import android.provider.MediaStore;
import android.webkit.JavascriptInterface;

import java.io.File;
import java.io.FileOutputStream;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;

/**
 * Small JS bridge exposed to the tracker page loaded in the in-app WebView:
 * progress updates for the widget/notification, and file export into Downloads
 * (Android WebView cannot download blob: URLs).
 */
public class WebAppBridge {
    private final Context context;

    WebAppBridge(Context context) {
        this.context = context.getApplicationContext();
    }

    /**
     * Called by the tracker whenever progress changes (tick, uncheck, import, reset or sync).
     * Updates the widget and notification straight away, without waiting for GitHub sync.
     */
    @JavascriptInterface
    public boolean updateProgress(String payloadJson) {
        boolean ok = ProgressData.applyLocal(context, payloadJson);
        if (ok) {
            new Handler(Looper.getMainLooper()).post(() -> {
                try {
                    ProgressWidgetProvider.updateAll(context);
                } catch (Exception ignored) {}
                try {
                    ProgressNotifier.update(context);
                } catch (Exception ignored) {}
            });
        }
        return ok;
    }

    @JavascriptInterface
    public boolean saveFile(String name, String content) {
        try {
            String safe = (name == null || name.isEmpty()) ? "ai-roadmap-progress.json" : name;
            safe = safe.replaceAll("[^A-Za-z0-9._-]", "_");
            if (content == null) content = "";
            byte[] bytes = content.getBytes(StandardCharsets.UTF_8);

            if (Build.VERSION.SDK_INT >= 29) {
                ContentValues values = new ContentValues();
                values.put(MediaStore.MediaColumns.DISPLAY_NAME, safe);
                values.put(MediaStore.MediaColumns.MIME_TYPE, "application/json");
                values.put(MediaStore.MediaColumns.RELATIVE_PATH,
                        Environment.DIRECTORY_DOWNLOADS + "/AI Roadmap");
                Uri uri = context.getContentResolver()
                        .insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, values);
                if (uri == null) return false;
                try (OutputStream os = context.getContentResolver().openOutputStream(uri)) {
                    if (os == null) return false;
                    os.write(bytes);
                }
                return true;
            }

            File dir = context.getExternalFilesDir(Environment.DIRECTORY_DOWNLOADS);
            if (dir == null) dir = context.getFilesDir();
            if (dir == null) return false;
            if (!dir.exists() && !dir.mkdirs()) return false;
            File out = new File(dir, safe);
            try (FileOutputStream fos = new FileOutputStream(out)) {
                fos.write(bytes);
            }
            return true;
        } catch (Exception e) {
            return false;
        }
    }
}
