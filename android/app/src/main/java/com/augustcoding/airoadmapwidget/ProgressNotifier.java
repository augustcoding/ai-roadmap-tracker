package com.augustcoding.airoadmapwidget;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.net.Uri;

/** Ongoing (silent) notification with a progress bar, shown on the lock screen too. */
final class ProgressNotifier {
    private static final String CHANNEL_ID = "progress";
    private static final int NOTIF_ID = 1001;
    private static final String SETTINGS = "ai_roadmap_widget_settings";
    private static final String KEY_ENABLED = "notify_enabled";

    private ProgressNotifier() {}

    static boolean isEnabled(Context context) {
        return context.getApplicationContext()
                .getSharedPreferences(SETTINGS, Context.MODE_PRIVATE)
                .getBoolean(KEY_ENABLED, false);
    }

    static void setEnabled(Context context, boolean enabled) {
        context.getApplicationContext()
                .getSharedPreferences(SETTINGS, Context.MODE_PRIVATE)
                .edit()
                .putBoolean(KEY_ENABLED, enabled)
                .apply();
    }

    static void ensureChannel(Context context) {
        NotificationManager nm = context.getSystemService(NotificationManager.class);
        if (nm == null) return;
        if (nm.getNotificationChannel(CHANNEL_ID) != null) return;
        NotificationChannel ch = new NotificationChannel(
                CHANNEL_ID, "Roadmap progress", NotificationManager.IMPORTANCE_LOW);
        ch.setDescription("Ongoing progress bar for the AI Engineering Roadmap tracker");
        ch.setShowBadge(false);
        ch.enableVibration(false);
        ch.setSound(null, null);
        ch.setLockscreenVisibility(Notification.VISIBILITY_PUBLIC);
        nm.createNotificationChannel(ch);
    }

    static void update(Context context) {
        if (!isEnabled(context)) return;
        Context app = context.getApplicationContext();
        ensureChannel(app);

        ProgressData d = ProgressData.load(app);
        String percent = d.percentLabel();
        String text = percent + " · " + d.done + " of " + d.total + " topics";

        Intent open = new Intent(Intent.ACTION_VIEW, Uri.parse(app.getString(R.string.tracker_url)));
        open.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        PendingIntent openPi = PendingIntent.getActivity(app, 1, open,
                PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);

        Intent refresh = new Intent(app, RefreshReceiver.class).setAction(ProgressFetcher.ACTION_REFRESH);
        PendingIntent refreshPi = PendingIntent.getBroadcast(app, 2, refresh,
                PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);

        Notification.Builder b = new Notification.Builder(app, CHANNEL_ID)
                .setSmallIcon(R.drawable.ic_notification)
                .setColor(0xFF8B7CFF)
                .setContentTitle("AI Engineering Roadmap")
                .setContentText(text)
                .setSubText(d.updatedLabel())
                .setProgress(d.total, d.done, false)
                .setOngoing(true)
                .setOnlyAlertOnce(true)
                .setShowWhen(false)
                .setCategory(Notification.CATEGORY_PROGRESS)
                .setVisibility(Notification.VISIBILITY_PUBLIC)
                .setContentIntent(openPi)
                .addAction(android.R.drawable.ic_menu_rotate, "Refresh", refreshPi);

        NotificationManager nm = app.getSystemService(NotificationManager.class);
        if (nm != null) {
            try {
                nm.notify(NOTIF_ID, b.build());
            } catch (SecurityException ignored) {
                // POST_NOTIFICATIONS not granted (Android 13+); the toggle in the app asks for it.
            }
        }
    }

    static void cancel(Context context) {
        NotificationManager nm = context.getSystemService(NotificationManager.class);
        if (nm != null) nm.cancel(NOTIF_ID);
    }
}
