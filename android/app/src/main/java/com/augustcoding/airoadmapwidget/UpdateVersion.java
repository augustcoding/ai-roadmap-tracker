package com.augustcoding.airoadmapwidget;

/** Pure version helpers for the in-app updater (unit-testable on the JVM). */
final class UpdateVersion {
    private UpdateVersion() {}

    /** "widget-v1.2.0" / "local-v1.0.0" / "v1.2.0" -> "1.2.0". */
    static String normalizeTag(String tag) {
        if (tag == null) return "";
        String t = tag.trim();
        if (t.startsWith("widget-")) t = t.substring("widget-".length());
        else if (t.startsWith("local-")) t = t.substring("local-".length());
        if (t.startsWith("v") || t.startsWith("V")) t = t.substring(1);
        return t.trim();
    }

    static int[] versionParts(String version) {
        String s = version == null ? "" : version.trim();
        if (s.startsWith("v") || s.startsWith("V")) s = s.substring(1);
        String[] segments = s.isEmpty() ? new String[0] : s.split("\\.");
        int[] out = new int[segments.length];
        for (int i = 0; i < segments.length; i++) {
            int n = 0;
            String seg = segments[i];
            for (int j = 0; j < seg.length() && Character.isDigit(seg.charAt(j)); j++) {
                n = n * 10 + (seg.charAt(j) - '0');
            }
            out[i] = n;
        }
        return out;
    }

    /** Returns -1, 0 or 1 comparing dot-separated numeric versions. Missing parts count as 0. */
    static int compare(String a, String b) {
        int[] pa = versionParts(a);
        int[] pb = versionParts(b);
        int n = Math.max(pa.length, pb.length);
        for (int i = 0; i < n; i++) {
            int x = i < pa.length ? pa[i] : 0;
            int y = i < pb.length ? pb[i] : 0;
            if (x != y) return x < y ? -1 : 1;
        }
        return 0;
    }
}
