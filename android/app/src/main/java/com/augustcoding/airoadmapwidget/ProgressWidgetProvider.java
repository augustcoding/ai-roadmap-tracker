package com.augustcoding.airoadmapwidget;

import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.widget.RemoteViews;

import java.util.Locale;

/** Home screen widget: shows cached progress immediately, then refreshes from GitHub. */
public class ProgressWidgetProvider extends AppWidgetProvider {

    @Override
    public void onUpdate(Context context, AppWidgetManager appWidgetManager, int[] appWidgetIds) {
        for (int id : appWidgetIds) {
            updateWidget(context, appWidgetManager, id);
        }
        ProgressScheduler.schedule(context);
        ProgressFetcher.refreshAsync(context, null);
    }

    @Override
    public void onEnabled(Context context) {
        super.onEnabled(context);
        ProgressScheduler.schedule(context);
        ProgressFetcher.refreshAsync(context, null);
    }

    @Override
    public void onDisabled(Context context) {
        super.onDisabled(context);
        ProgressScheduler.cancel(context);
    }

    static void updateAll(Context context) {
        AppWidgetManager mgr = AppWidgetManager.getInstance(context);
        if (mgr == null) return;
        int[] ids = mgr.getAppWidgetIds(new ComponentName(context, ProgressWidgetProvider.class));
        if (ids == null || ids.length == 0) return;
        for (int id : ids) updateWidget(context, mgr, id);
    }

    static void updateWidget(Context context, AppWidgetManager mgr, int widgetId) {
        Context app = context.getApplicationContext();
        ProgressData d = ProgressData.load(app);

        RemoteViews rv = new RemoteViews(app.getPackageName(), R.layout.widget_progress);
        rv.setTextViewText(R.id.widget_percent, d.percentLabel());
        rv.setTextViewText(R.id.widget_done,
                formatCount(d.done) + " of " + formatCount(d.total) + " topics");
        rv.setTextViewText(R.id.widget_done_value, formatCount(d.done));
        rv.setTextViewText(R.id.widget_left_value, formatCount(Math.max(0, d.total - d.done)));
        int progress = (int) Math.round(d.percent * 10.0);
        if (progress < 0) progress = 0;
        if (progress > 1000) progress = 1000;
        rv.setProgressBar(R.id.widget_progress, 1000, progress, false);
        rv.setTextViewText(R.id.widget_updated, d.updatedLabel());

        Intent open = new Intent(app, MainActivity.class);
        open.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        PendingIntent pi = PendingIntent.getActivity(app, 0, open,
                PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        rv.setOnClickPendingIntent(R.id.widget_root, pi);

        mgr.updateAppWidget(widgetId, rv);
    }

    private static String formatCount(int value) {
        return String.format(Locale.US, "%,d", value);
    }
}
