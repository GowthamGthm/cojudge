# Google Drive backup

Open **Dashboard → Menu → Google Drive Backup** and choose **Sign in with Google**. The first connection asks for Drive app-data access. Backups are stored in the hidden app-data folder associated with the OAuth application. Desktop users can use the OAuth client bundled by the distributor without configuring Firebase.

## Setup

1. Enable the Google Drive API in the Google Cloud project used for the OAuth clients.
2. Configure the OAuth consent screen and add test users if the application is in testing mode.
3. For desktop releases, set `GOOGLE_DESKTOP_CLIENT_ID` and `GOOGLE_DESKTOP_CLIENT_SECRET` in the build environment before running the Tauri build. These are compiled into the native application. For a browser build, set `VITE_GOOGLE_WEB_CLIENT_ID` and configure authorized JavaScript origins for the web client.
4. Build the desktop app again after changing build-time environment variables. See [DESKTOP.md](DESKTOP.md).

The Drive scope is `https://www.googleapis.com/auth/drive.appdata`. The Drive connection is independent of Cojudge Cloud/Firestore.

## Behavior

- Automatic backup checks run every two minutes while connected. Offline edits remain local and are checked when the connection returns.
- On Windows, the OAuth refresh token is saved in Windows Credential Manager. The app reconnects on startup. Browser sessions and other desktop platforms may require reconnecting.
- If a passphrase is set, new backups use AES-GCM with a PBKDF2-derived key. Enter the passphrase again after restarting. Existing unencrypted versions remain unencrypted. Keep the passphrase somewhere safe.
- The latest ten versions are retained. Choose a version to restore everything or select a problem solution, project, or custom content folder.
- Conflicting changes require a choice. Restores save a local recovery copy first. The local recovery section also keeps up to three recent progress snapshots.
- Progress includes local code, projects, bookmarks, settings, test cases, whiteboards, and pasted images. Custom and modified problem/course files are included up to 30 MB. Restoring content writes matching files and leaves unrelated files in place.
- Content backup is unavailable in exam mode and demo deployments. Local periodic recovery covers browser progress; custom content is captured in the recovery copy before a Drive restore.

Google OAuth credentials and backup passphrases are never included in backup snapshots.
