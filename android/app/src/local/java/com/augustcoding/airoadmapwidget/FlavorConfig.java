package com.augustcoding.airoadmapwidget;

/** Per-flavor configuration: public local-only build with the tracker bundled offline. */
final class FlavorConfig {
    static final boolean LOCAL_ONLY = true;
    static final String TRACKER_URL = "https://appassets.androidplatform.net/www/index.html";
    static final String UPDATE_ASSET_PREFIX = "ai-roadmap-local-";

    private FlavorConfig() {}
}
