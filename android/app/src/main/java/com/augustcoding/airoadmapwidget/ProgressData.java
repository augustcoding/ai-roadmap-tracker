package com.augustcoding.airoadmapwidget;

import android.content.Context;
import android.content.SharedPreferences;

import java.util.Locale;

/** Cached snapshot of progress.json (done / total / percent). */
final class ProgressData {
    private static final String PREFS = "ai_roadmap_progress";
    private static final String KEY_DONE = "done";
    private static final String KEY_TOTAL = "total";
    private static final String KEY_PERCENT = "percent";
    private static final String KEY_UPDATED_AT = "updatedAt";
    private static final String KEY_FETCHED_AT = "fetchedAt";
    private static final String KEY_LAST_ERROR = "lastError";

    static final int DEFAULT_TOTAL = 1126;

    final int done;
    final int total;
    final double percent;
    final String updatedAt;
    final long fetchedAt;
    final String lastError;

    private ProgressData(int done, int total, double percent, String updatedAt, long fetchedAt, String lastError) {
        this.done = done;
        this.total = total;
        this.percent = percent;
        this.updatedAt = updatedAt == null ? "" : updatedAt;
        this.fetchedAt = fetchedAt;
        this.lastError = lastError == null ? "" : lastError;
    }

    static ProgressData load(Context context) {
        SharedPreferences p = context.getApplicationContext().getSharedPreferences(PREFS, Context.MODE_PRIVATE);
        int total = Math.max(1, p.getInt(KEY_TOTAL, DEFAULT_TOTAL));
        int done = Math.max(0, Math.min(total, p.getInt(KEY_DONE, 0)));
        double percent = p.getFloat(KEY_PERCENT, (float) (done * 100.0 / total));
        return new ProgressData(
                done,
                total,
                percent,
                p.getString(KEY_UPDATED_AT, ""),
                p.getLong(KEY_FETCHED_AT, 0L),
                p.getString(KEY_LAST_ERROR, ""));
    }

    static void save(Context context, int done, int total, double percent, String updatedAt) {
        SharedPreferences.Editor e = context.getApplicationContext()
                .getSharedPreferences(PREFS, Context.MODE_PRIVATE).edit();
        e.putInt(KEY_DONE, done);
        e.putInt(KEY_TOTAL, total);
        e.putFloat(KEY_PERCENT, (float) percent);
        e.putString(KEY_UPDATED_AT, updatedAt == null ? "" : updatedAt);
        e.putLong(KEY_FETCHED_AT, System.currentTimeMillis());
        e.putString(KEY_LAST_ERROR, "");
        e.apply();
    }

    static void saveError(Context context, String message) {
        context.getApplicationContext()
                .getSharedPreferences(PREFS, Context.MODE_PRIVATE).edit()
                .putString(KEY_LAST_ERROR, message == null ? "Could not refresh" : message)
                .apply();
    }

    String percentLabel() {
        return formatPercent(percent);
    }

    static String formatPercent(double percent) {
        if (percent <= 0) return "0%";
        if (percent >= 100) return "100%";
        return String.format(Locale.US, "%.1f%%", percent);
    }

    String updatedLabel() {
        if (fetchedAt <= 0) {
            return lastError.isEmpty() ? "Not fetched yet" : "Not fetched yet · " + lastError;
        }
        String base = "Updated " + relativeTime(System.currentTimeMillis() - fetchedAt);
        if (!lastError.isEmpty()) base += " · refresh failed";
        return base;
    }

    static String relativeTime(long deltaMs) {
        if (deltaMs < 60_000L) return "just now";
        long min = deltaMs / 60_000L;
        if (min < 60) return min + " min ago";
        long hr = min / 60;
        if (hr < 24) return hr + " hr ago";
        long days = hr / 24;
        return days + (days == 1 ? " day ago" : " days ago");
    }
}
