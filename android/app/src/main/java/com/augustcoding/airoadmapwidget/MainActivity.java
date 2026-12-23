package com.augustcoding.airoadmapwidget;

import android.app.Activity;
import android.app.AlertDialog;
import android.content.ActivityNotFoundException;
import android.content.ClipData;
import android.content.Context;
import android.content.Intent;
import android.graphics.Bitmap;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.provider.Settings;
import android.view.Menu;
import android.view.MenuItem;
import android.view.View;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.widget.ProgressBar;
import android.widget.Toast;

import java.io.ByteArrayInputStream;
import java.io.File;
import java.io.IOException;
import java.io.InputStream;
import java.util.HashMap;
import java.util.Locale;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

/**
 * The tracker itself, opened directly inside the app in a WebView.
 * External links (official notes, GitHub token page, ...) open in the normal browser.
 */
public class MainActivity extends Activity {
    private static final int MENU_RELOAD = 1;
    private static final int MENU_WIDGET = 2;
    private static final int MENU_UPDATE = 3;
    private static final int REQ_FILE = 51;
    private static final String LOCAL_ASSET_HOST = "appassets.androidplatform.net";
    private static final ExecutorService UPDATE_IO = Executors.newSingleThreadExecutor();

    private WebView web;
    private ProgressBar webProgress;
    private ValueCallback<Uri[]> filePathCallback;
    private boolean updateBusy;
    private boolean waitingForInstallPermission;
    private AlertDialog updateProgressDialog;
    private AlertDialog installPermissionDialog;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_web);

        web = findViewById(R.id.webview);
        webProgress = findViewById(R.id.web_progress);

        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setLoadWithOverviewMode(true);
        s.setUseWideViewPort(false);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(true);
        s.setMediaPlaybackRequiresUserGesture(true);
        web.setBackgroundColor(0xFF0B0C14);
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);

        // Lets the page's "Export progress" save a JSON backup into Downloads.
        web.addJavascriptInterface(new WebAppBridge(this), "AndroidRoadmap");

        web.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                if (FlavorConfig.LOCAL_ONLY) return localAssetResponse(request.getUrl());
                return null;
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                return handleUrl(request.getUrl());
            }

            @Override
            public void onPageStarted(WebView view, String url, Bitmap favicon) {
                webProgress.setVisibility(View.VISIBLE);
            }

            @Override
            public void onPageFinished(WebView view, String url) {
                webProgress.setVisibility(View.GONE);
            }

            @Override
            public void onReceivedError(WebView view, WebResourceRequest request, WebResourceError error) {
                if (request.isForMainFrame()) {
                    Toast.makeText(MainActivity.this,
                            FlavorConfig.LOCAL_ONLY
                                    ? "Couldn't open the tracker. Tap Reload in the ⋮ menu."
                                    : "Couldn't reach the tracker. Check your internet connection and tap Reload (⋮).",
                            Toast.LENGTH_LONG).show();
                }
            }
        });

        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public void onProgressChanged(WebView view, int newProgress) {
                webProgress.setProgress(newProgress);
                webProgress.setVisibility(newProgress >= 100 ? View.GONE : View.VISIBLE);
            }

            @Override
            public boolean onShowFileChooser(WebView view,
                                             ValueCallback<Uri[]> callback,
                                             FileChooserParams params) {
                if (filePathCallback != null) {
                    filePathCallback.onReceiveValue(null);
                }
                filePathCallback = callback;
                try {
                    Intent intent = params.createIntent();
                    startActivityForResult(intent, REQ_FILE);
                    return true;
                } catch (ActivityNotFoundException e) {
                    filePathCallback = null;
                    Toast.makeText(MainActivity.this, "No file picker found", Toast.LENGTH_SHORT).show();
                    return false;
                }
            }
        });

        if (savedInstanceState == null) {
            web.loadUrl(trackerUrl());
        } else if (web.restoreState(savedInstanceState) == null) {
            web.loadUrl(trackerUrl());
        }

        // Keep the widget's background refresh/notification wired up while the app is used.
        ProgressScheduler.schedule(this);
        ProgressNotifier.ensureChannel(this);
        ProgressFetcher.refreshAsync(this, null);
    }

    /**
     * Adds the app version to the URL so a freshly installed APK bypasses GitHub Pages'
     * 10-minute HTTP cache and gets the page + app.js with the progress bridge.
     */
    private String trackerUrl() {
        String base = FlavorConfig.TRACKER_URL;
        try {
            String v = getPackageManager().getPackageInfo(getPackageName(), 0).versionName;
            if (v != null && !v.isEmpty()) return base + "?app=" + Uri.encode(v);
        } catch (Exception ignored) {}
        return base;
    }

    /** Serves the bundled tracker files for the local-only flavor from app assets. */
    private WebResourceResponse localAssetResponse(Uri uri) {
        if (uri == null || !LOCAL_ASSET_HOST.equalsIgnoreCase(uri.getHost())) return null;
        String path = uri.getPath();
        if (path == null) return null;
        String prefix = "/www/";
        if (path.equals("/www") || path.equals("/www/")) path = prefix + "index.html";
        if (!path.startsWith(prefix)) return null;

        String rel = path.substring(prefix.length());
        if (rel.isEmpty() || rel.contains("..") || rel.startsWith("/")) return null;
        String mime = mimeTypeFor(rel);
        boolean text = mime.startsWith("text/") || mime.contains("javascript") || mime.contains("json");
        try {
            InputStream in = getAssets().open("www/" + rel);
            return new WebResourceResponse(mime, text ? "utf-8" : null, in);
        } catch (IOException e) {
            return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found",
                    new HashMap<String, String>(),
                    new ByteArrayInputStream("Not found".getBytes()));
        }
    }

    private static String mimeTypeFor(String path) {
        String p = path.toLowerCase(Locale.US);
        if (p.endsWith(".html")) return "text/html";
        if (p.endsWith(".js")) return "application/javascript";
        if (p.endsWith(".css")) return "text/css";
        if (p.endsWith(".json")) return "application/json";
        if (p.endsWith(".svg")) return "image/svg+xml";
        if (p.endsWith(".png")) return "image/png";
        if (p.endsWith(".ico")) return "image/x-icon";
        if (p.endsWith(".woff2")) return "font/woff2";
        return "application/octet-stream";
    }

    /** Keep the tracker itself inside the app; send everything else to the browser. */
    private boolean handleUrl(Uri uri) {
        String scheme = uri.getScheme() == null ? "" : uri.getScheme();
        String host = uri.getHost() == null ? "" : uri.getHost();
        String path = uri.getPath() == null ? "" : uri.getPath();
        boolean isTracker;
        if (FlavorConfig.LOCAL_ONLY) {
            isTracker = "https".equals(scheme)
                    && LOCAL_ASSET_HOST.equalsIgnoreCase(host)
                    && path.startsWith("/www/");
        } else {
            isTracker = ("https".equals(scheme) || "http".equals(scheme))
                    && "augustcoding.github.io".equalsIgnoreCase(host)
                    && path.startsWith("/ai-roadmap-tracker");
        }
        if (isTracker) return false;
        try {
            startActivity(new Intent(Intent.ACTION_VIEW, uri));
        } catch (ActivityNotFoundException ignored) {
            // No browser available; stay on the current page.
        }
        return true;
    }

    @Override
    protected void onSaveInstanceState(Bundle outState) {
        super.onSaveInstanceState(outState);
        if (web != null) web.saveState(outState);
    }

    @Override
    public boolean onCreateOptionsMenu(Menu menu) {
        menu.add(Menu.NONE, MENU_RELOAD, Menu.NONE, "Reload tracker");
        menu.add(Menu.NONE, MENU_WIDGET, Menu.NONE, "Widget & notification");
        menu.add(Menu.NONE, MENU_UPDATE, Menu.NONE, "Check for updates");
        return true;
    }

    @Override
    public boolean onOptionsItemSelected(MenuItem item) {
        int id = item.getItemId();
        if (id == MENU_RELOAD) {
            web.reload();
            return true;
        }
        if (id == MENU_WIDGET) {
            startActivity(new Intent(this, WidgetActivity.class));
            return true;
        }
        if (id == MENU_UPDATE) {
            checkForUpdates();
            return true;
        }
        return super.onOptionsItemSelected(item);
    }

    /** Looks up the latest GitHub Release and offers to download/install it if it is newer. */
    private void checkForUpdates() {
        if (updateBusy) return;
        updateBusy = true;
        final Context app = getApplicationContext();
        final String current = AppUpdater.currentVersion(app);
        Toast.makeText(this, "Checking for updates…", Toast.LENGTH_SHORT).show();
        UPDATE_IO.execute(() -> {
            AppUpdater.UpdateInfo info = null;
            String error = null;
            try {
                info = AppUpdater.fetchLatest(app);
            } catch (IOException e) {
                error = e.getMessage() == null ? "No connection" : e.getMessage();
            }
            final AppUpdater.UpdateInfo found = info;
            final String failure = error;
            runOnUiThread(() -> {
                updateBusy = false;
                if (isFinishing() || isDestroyed()) return;
                if (failure != null) {
                    showMessage("Couldn't check for updates",
                            failure + "\n\nCheck your internet connection and try again.");
                    return;
                }
                if (UpdateVersion.compare(found.version, current) <= 0) {
                    showMessage("You're up to date",
                            "AI Roadmap " + current + " is the latest version.");
                    return;
                }
                new AlertDialog.Builder(MainActivity.this)
                        .setTitle("Update available")
                        .setMessage("AI Roadmap " + found.version + " is available. You have "
                                + current + ".\n\nDownload and install it now? Android will ask you to confirm.")
                        .setNegativeButton("Later", null)
                        .setPositiveButton("Update", (d, w) -> downloadUpdate(found))
                        .show();
            });
        });
    }

    private void downloadUpdate(AppUpdater.UpdateInfo info) {
        if (updateBusy) return;
        updateBusy = true;
        ProgressBar bar = new ProgressBar(this, null, android.R.attr.progressBarStyleHorizontal);
        bar.setIndeterminate(true);
        int pad = Math.round(20 * getResources().getDisplayMetrics().density);
        FrameLayout box = new FrameLayout(this);
        box.setPadding(pad, pad / 2, pad, 0);
        box.addView(bar, new FrameLayout.LayoutParams(
                FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.WRAP_CONTENT));
        updateProgressDialog = new AlertDialog.Builder(this)
                .setTitle("Downloading update")
                .setMessage("AI Roadmap " + info.version + "…")
                .setView(box)
                .setCancelable(false)
                .show();

        final Context app = getApplicationContext();
        UPDATE_IO.execute(() -> {
            File apk = null;
            String error = null;
            try {
                apk = AppUpdater.download(app, info);
            } catch (IOException e) {
                error = e.getMessage() == null ? "Download failed" : e.getMessage();
            }
            final String failure = error;
            runOnUiThread(() -> {
                if (updateProgressDialog != null && updateProgressDialog.isShowing()) {
                    updateProgressDialog.dismiss();
                }
                updateProgressDialog = null;
                updateBusy = false;
                if (isFinishing() || isDestroyed()) return;
                if (failure != null) {
                    showMessage("Couldn't download update", failure);
                    return;
                }
                AppUpdater.markReady(MainActivity.this);
                installUpdate();
            });
        });
    }

    private boolean canInstallPackages() {
        return Build.VERSION.SDK_INT < Build.VERSION_CODES.O
                || getPackageManager().canRequestPackageInstalls();
    }

    /** Starts Android's package installer, asking for "install unknown apps" permission first if needed. */
    private void installUpdate() {
        File apk = UpdateFileProvider.apkFile(this);
        if (!apk.exists()) {
            AppUpdater.clearReady(this);
            showMessage("Couldn't install update",
                    "The downloaded update file is missing. Please check for updates again.");
            return;
        }
        if (!canInstallPackages()) {
            waitingForInstallPermission = true;
            installPermissionDialog = new AlertDialog.Builder(this)
                    .setTitle("Allow app installs")
                    .setMessage("Android needs your permission for AI Roadmap to install its updates. "
                            + "Tap Open settings, turn on \"Allow from this source\", then come back — "
                            + "the update will continue.")
                    .setNegativeButton("Cancel", (d, w) -> {
                        waitingForInstallPermission = false;
                        AppUpdater.clearReady(MainActivity.this);
                    })
                    .setOnCancelListener(d -> {
                        waitingForInstallPermission = false;
                        AppUpdater.clearReady(MainActivity.this);
                    })
                    .setPositiveButton("Open settings", (d, w) -> openInstallPermissionSettings())
                    .show();
            return;
        }
        finishPendingInstall();
    }

    private void openInstallPermissionSettings() {
        try {
            Intent intent = new Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES,
                    Uri.parse("package:" + getPackageName()));
            startActivity(intent);
        } catch (ActivityNotFoundException e) {
            waitingForInstallPermission = false;
            AppUpdater.clearReady(this);
            showMessage("Couldn't open settings",
                    "Allow \"Install unknown apps\" for AI Roadmap in Android Settings, then check for updates again.");
        }
    }

    /** Consumes the ready flag and hands the downloaded APK to the system package installer. */
    private void finishPendingInstall() {
        AppUpdater.clearReady(this);
        File apk = UpdateFileProvider.apkFile(this);
        if (!apk.exists()) {
            showMessage("Couldn't install update",
                    "The downloaded update file is missing. Please check for updates again.");
            return;
        }
        launchInstaller();
    }

    private void launchInstaller() {
        Uri uri = UpdateFileProvider.apkUri(this);
        Intent intent = new Intent(Intent.ACTION_VIEW);
        intent.setDataAndType(uri, "application/vnd.android.package-archive");
        intent.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
        intent.setClipData(ClipData.newRawUri("ai-roadmap-update.apk", uri));
        try {
            startActivity(intent);
        } catch (ActivityNotFoundException | SecurityException e) {
            showMessage("Couldn't open installer",
                    "Android's package installer is not available on this device.");
        }
    }

    private void showMessage(String title, String message) {
        if (isFinishing() || isDestroyed()) return;
        new AlertDialog.Builder(this)
                .setTitle(title)
                .setMessage(message)
                .setPositiveButton("OK", null)
                .show();
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (waitingForInstallPermission) {
            if (canInstallPackages()) {
                waitingForInstallPermission = false;
                finishPendingInstall();
            } else if (installPermissionDialog == null || !installPermissionDialog.isShowing()) {
                // Back from Settings without granting: the update stays downloaded but needs a retry.
                waitingForInstallPermission = false;
                AppUpdater.clearReady(this);
                Toast.makeText(this,
                        "Install permission is still off. Allow it in Settings, then check for updates again.",
                        Toast.LENGTH_LONG).show();
            }
            return;
        }
        // Granting "install unknown apps" kills and restarts the app while Settings is open.
        // Pick the pending install back up after that restart.
        if (AppUpdater.isReady(this)) {
            if (canInstallPackages()) {
                finishPendingInstall();
            } else {
                AppUpdater.clearReady(this);
                Toast.makeText(this,
                        "The update needs install permission. Tap ⋮ → Check for updates to finish.",
                        Toast.LENGTH_LONG).show();
            }
        }
    }

    @Override
    protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        if (requestCode == REQ_FILE) {
            if (filePathCallback != null) {
                Uri[] result = WebChromeClient.FileChooserParams.parseResult(resultCode, data);
                filePathCallback.onReceiveValue(result);
                filePathCallback = null;
            }
            return;
        }
        super.onActivityResult(requestCode, resultCode, data);
    }

    @Override
    public void onBackPressed() {
        if (web != null && web.canGoBack()) {
            web.goBack();
        } else {
            super.onBackPressed();
        }
    }

    @Override
    protected void onStop() {
        super.onStop();
        // Updates the widget/notification from cached progress. In the personal flavor this
        // also pulls the latest progress.json from GitHub; in local-only it never uses the network.
        final Context app = getApplicationContext();
        new Handler(Looper.getMainLooper()).postDelayed(
                () -> ProgressFetcher.refreshAsync(app, null), 3500L);
    }

    @Override
    protected void onDestroy() {
        if (updateProgressDialog != null && updateProgressDialog.isShowing()) {
            updateProgressDialog.dismiss();
        }
        updateProgressDialog = null;
        if (installPermissionDialog != null && installPermissionDialog.isShowing()) {
            installPermissionDialog.dismiss();
        }
        installPermissionDialog = null;
        if (web != null) {
            web.setWebChromeClient(null);
            web.setWebViewClient(null);
            web.destroy();
        }
        super.onDestroy();
    }
}
