package com.augustcoding.airoadmapwidget;

import android.app.AlarmManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;

/** Schedules a periodic background refresh (AlarmManager, ~30 min, inexact to save battery). */
final class ProgressScheduler {
    private static final long INTERVAL_MS = 30L * 60L * 1000L;

    private ProgressScheduler() {}

    static void schedule(Context context) {
        // Local-only progress is updated immediately from the app; no periodic network job needed.
        if (FlavorConfig.LOCAL_ONLY) return;
        AlarmManager am = context.getSystemService(AlarmManager.class);
        if (am == null) return;
        PendingIntent pi = pendingIntent(context);
        am.setInexactRepeating(
                AlarmManager.RTC_WAKEUP,
                System.currentTimeMillis() + 60_000L,
                INTERVAL_MS,
                pi);
    }

    static void cancel(Context context) {
        if (FlavorConfig.LOCAL_ONLY) return;
        AlarmManager am = context.getSystemService(AlarmManager.class);
        if (am != null) am.cancel(pendingIntent(context));
    }

    private static PendingIntent pendingIntent(Context context) {
        Intent i = new Intent(context, RefreshReceiver.class).setAction(ProgressFetcher.ACTION_REFRESH);
        return PendingIntent.getBroadcast(context, 0, i,
                PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }
}
