package com.augustcoding.airoadmapwidget;

/** Configuration for the public local-only build: bundled tracker, no network sync. */
final class FlavorConfig {
    static final boolean LOCAL_ONLY = true;
    static final boolean BUNDLED_WEB = true;
    static final String TRACKER_URL = "https://appassets.androidplatform.net/www/index.html";
    static final String ASSET_HOST = "appassets.androidplatform.net";
    static final String ASSET_PATH_PREFIX = "/www/";
    static final String UPDATE_ASSET_PREFIX = "ai-roadmap-local-";

    private FlavorConfig() {}
}
