package com.augustcoding.airoadmapwidget;

import android.Manifest;
import android.app.Activity;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.widget.Button;
import android.widget.ProgressBar;
import android.widget.Switch;
import android.widget.TextView;
import android.widget.Toast;

/** Tiny companion screen: live progress, Refresh now, notification toggle, how-to notes. */
public class MainActivity extends Activity {
    private static final int REQ_NOTIFICATIONS = 41;

    private TextView percentView;
    private TextView doneView;
    private TextView updatedView;
    private ProgressBar progressBar;
    private Button refreshButton;
    private Switch notifySwitch;
    private boolean bindingSwitch = false;
    private boolean pendingEnable = false;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_main);

        percentView = findViewById(R.id.main_percent);
        doneView = findViewById(R.id.main_done);
        updatedView = findViewById(R.id.main_updated);
        progressBar = findViewById(R.id.main_progress);
        refreshButton = findViewById(R.id.btn_refresh);
        notifySwitch = findViewById(R.id.switch_notify);

        ProgressNotifier.ensureChannel(this);
        ProgressScheduler.schedule(this);

        refreshButton.setOnClickListener(v -> refreshNow(true));

        Button openButton = findViewById(R.id.btn_open);
        openButton.setOnClickListener(v -> {
            Intent i = new Intent(Intent.ACTION_VIEW, Uri.parse(getString(R.string.tracker_url)));
            startActivity(i);
        });

        notifySwitch.setOnCheckedChangeListener((buttonView, isChecked) -> {
            if (bindingSwitch) return;
            if (isChecked) {
                if (Build.VERSION.SDK_INT >= 33
                        && checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS)
                        != PackageManager.PERMISSION_GRANTED) {
                    pendingEnable = true;
                    requestPermissions(new String[]{Manifest.permission.POST_NOTIFICATIONS}, REQ_NOTIFICATIONS);
                    return;
                }
                enableNotification();
            } else {
                ProgressNotifier.setEnabled(this, false);
                ProgressNotifier.cancel(this);
                Toast.makeText(this, "Progress notification turned off", Toast.LENGTH_SHORT).show();
            }
        });

        render();
        refreshNow(false);
    }

    @Override
    protected void onResume() {
        super.onResume();
        render();
        if (ProgressNotifier.isEnabled(this)) ProgressNotifier.update(this);
    }

    private void enableNotification() {
        ProgressNotifier.setEnabled(this, true);
        ProgressNotifier.ensureChannel(this);
        ProgressNotifier.update(this);
        Toast.makeText(this, "Progress notification turned on", Toast.LENGTH_SHORT).show();
    }

    private void refreshNow(boolean userInitiated) {
        refreshButton.setEnabled(false);
        refreshButton.setText("Refreshing…");
        ProgressFetcher.refreshAsync(this, ok -> runOnUiThread(() -> {
            if (isFinishing() || isDestroyed()) return;
            refreshButton.setEnabled(true);
            refreshButton.setText("Refresh now");
            render();
            if (userInitiated) {
                ProgressData d = ProgressData.load(this);
                String msg = ok
                        ? "Updated · " + d.percentLabel() + " (" + d.done + " of " + d.total + ")"
                        : "Could not refresh (" + (d.lastError.isEmpty() ? "offline" : d.lastError) + ")";
                Toast.makeText(this, msg, Toast.LENGTH_SHORT).show();
            }
        }));
    }

    private void render() {
        ProgressData d = ProgressData.load(this);
        percentView.setText(d.percentLabel());
        doneView.setText(d.done + " of " + d.total + " topics complete");
        int progress = (int) Math.round(d.percent * 10.0);
        progressBar.setProgress(Math.max(0, Math.min(1000, progress)));
        updatedView.setText(d.updatedLabel());

        bindingSwitch = true;
        notifySwitch.setChecked(ProgressNotifier.isEnabled(this));
        bindingSwitch = false;
    }

    @Override
    public void onRequestPermissionsResult(int requestCode, String[] permissions, int[] grantResults) {
        super.onRequestPermissionsResult(requestCode, permissions, grantResults);
        if (requestCode != REQ_NOTIFICATIONS) return;
        boolean granted = grantResults.length > 0 && grantResults[0] == PackageManager.PERMISSION_GRANTED;
        if (granted) {
            if (pendingEnable) enableNotification();
        } else {
            Toast.makeText(this, "Notification permission is needed to show the progress bar in the shade", Toast.LENGTH_LONG).show();
        }
        pendingEnable = false;
        render();
    }
}
