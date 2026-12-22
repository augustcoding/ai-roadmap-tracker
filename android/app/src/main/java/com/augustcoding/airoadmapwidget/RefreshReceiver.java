package com.augustcoding.airoadmapwidget;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;

/** Triggered by AlarmManager (every ~30 min) and the notification's Refresh action. */
public class RefreshReceiver extends BroadcastReceiver {
    @Override
    public void onReceive(Context context, Intent intent) {
        final PendingResult result = goAsync();
        ProgressScheduler.schedule(context);
        ProgressFetcher.refreshAsync(context, ok -> {
            try {
                result.finish();
            } catch (Exception ignored) {
            }
        });
    }
}
