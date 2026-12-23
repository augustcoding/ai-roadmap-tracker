package com.augustcoding.airoadmapwidget;

import org.json.JSONObject;

import java.util.Iterator;

/**
 * Pure progress maths shared by progress.json downloads and ticks reported from the
 * in-app tracker. Per-topic last-write-wins, matching mergeMarks() in app.js.
 */
final class ProgressMath {
    static final int DEFAULT_TOTAL = 1126;

    private ProgressMath() {}

    /** Parses a JSON object of topic marks, keeping only finite non-zero numbers. */
    static JSONObject parse(String json) {
        try {
            return clean(new JSONObject(json == null ? "{}" : json));
        } catch (Exception e) {
            return new JSONObject();
        }
    }

    static JSONObject clean(JSONObject src) {
        JSONObject out = new JSONObject();
        if (src == null) return out;
        Iterator<String> keys = src.keys();
        while (keys.hasNext()) {
            String id = keys.next();
            double d = src.optDouble(id, Double.NaN);
            if (Double.isNaN(d) || Double.isInfinite(d) || d == 0.0 || Math.abs(d) > 9.0e15) continue;
            long v = d > 0 ? (long) Math.floor(d) : -(long) Math.floor(-d);
            if (v == 0L) continue;
            try {
                out.put(id, v);
            } catch (Exception ignored) {}
        }
        return out;
    }

    /** Bigger |timestamp| wins; equal timestamps favour a checked (positive) mark. */
    static JSONObject merge(JSONObject base, JSONObject incoming) {
        JSONObject out = clean(base);
        JSONObject add = clean(incoming);
        Iterator<String> keys = add.keys();
        while (keys.hasNext()) {
            String id = keys.next();
            long v = add.optLong(id, 0L);
            if (v == 0L) continue;
            long cur = out.optLong(id, 0L);
            long av = Math.abs(v);
            long ac = Math.abs(cur);
            if (cur == 0L || av > ac || (av == ac && v > 0 && cur < 0)) {
                try {
                    out.put(id, v);
                } catch (Exception ignored) {}
            }
        }
        return out;
    }

    static int countDone(JSONObject items) {
        int done = 0;
        if (items == null) return 0;
        Iterator<String> keys = items.keys();
        while (keys.hasNext()) {
            if (items.optLong(keys.next(), 0L) > 0L) done++;
        }
        return done;
    }

    static int clampDone(int done, int total) {
        if (done < 0) return 0;
        return Math.min(done, Math.max(0, total));
    }

    static double percent(int done, int total) {
        if (total <= 0) return 0.0;
        return Math.round((done * 1000.0) / total) / 10.0;
    }
}
