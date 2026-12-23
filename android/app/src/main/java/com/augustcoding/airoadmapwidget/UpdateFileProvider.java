package com.augustcoding.airoadmapwidget;

import android.content.ContentProvider;
import android.content.ContentValues;
import android.content.Context;
import android.database.Cursor;
import android.database.MatrixCursor;
import android.net.Uri;
import android.os.ParcelFileDescriptor;
import android.provider.OpenableColumns;

import java.io.File;
import java.io.FileNotFoundException;

/**
 * Read-only content:// access to the downloaded update APK, granted temporarily to
 * Android's package installer. Not exported and only serves ai-roadmap-update.apk.
 */
public class UpdateFileProvider extends ContentProvider {
    static final String APK_NAME = "ai-roadmap-update.apk";
    private static final String MIME_APK = "application/vnd.android.package-archive";

    static File apkFile(Context context) {
        return new File(new File(context.getApplicationContext().getFilesDir(), "updates"), APK_NAME);
    }

    static Uri apkUri(Context context) {
        return new Uri.Builder()
                .scheme("content")
                .authority(context.getPackageName() + ".updates")
                .appendPath(APK_NAME)
                .build();
    }

    private boolean isApkUri(Uri uri) {
        Context ctx = getContext();
        return ctx != null && uri != null
                && (ctx.getPackageName() + ".updates").equals(uri.getAuthority())
                && APK_NAME.equals(uri.getLastPathSegment());
    }

    @Override
    public boolean onCreate() {
        return true;
    }

    @Override
    public String getType(Uri uri) {
        return MIME_APK;
    }

    @Override
    public ParcelFileDescriptor openFile(Uri uri, String mode) throws FileNotFoundException {
        if (!"r".equals(mode)) throw new SecurityException("Update files are read-only");
        if (!isApkUri(uri)) throw new FileNotFoundException("Unknown update file");
        File file = apkFile(getContext());
        if (!file.exists()) throw new FileNotFoundException("Update has not been downloaded");
        return ParcelFileDescriptor.open(file, ParcelFileDescriptor.MODE_READ_ONLY);
    }

    @Override
    public Cursor query(Uri uri, String[] projection, String selection, String[] selectionArgs, String sortOrder) {
        if (!isApkUri(uri)) return null;
        if (projection == null) {
            projection = new String[]{OpenableColumns.DISPLAY_NAME, OpenableColumns.SIZE};
        }
        File file = apkFile(getContext());
        MatrixCursor cursor = new MatrixCursor(projection, 1);
        Object[] row = new Object[projection.length];
        for (int i = 0; i < projection.length; i++) {
            if (OpenableColumns.DISPLAY_NAME.equals(projection[i])) row[i] = APK_NAME;
            else if (OpenableColumns.SIZE.equals(projection[i])) row[i] = file.length();
            else row[i] = null;
        }
        cursor.addRow(row);
        return cursor;
    }

    @Override
    public Uri insert(Uri uri, ContentValues values) {
        return null;
    }

    @Override
    public int delete(Uri uri, String selection, String[] selectionArgs) {
        return 0;
    }

    @Override
    public int update(Uri uri, ContentValues values, String selection, String[] selectionArgs) {
        return 0;
    }
}
