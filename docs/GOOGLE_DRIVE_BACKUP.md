# Google Drive backup

Open **Dashboard → Menu → Google Drive Backup** and choose **Sign in with Google**. The first connection asks for Drive app-data access. Backups are stored in the hidden app-data folder associated with the OAuth application. Desktop users can use the OAuth client bundled by the distributor without configuring Firebase.

## Build configuration

1. Enable the Google Drive API in the Google Cloud project used for the OAuth clients.
2. Configure the OAuth consent screen and add test users if the application is in testing mode.
3. Create an OAuth client with type **Desktop app**. For a desktop build, set
   `GOOGLE_DESKTOP_CLIENT_ID` and `GOOGLE_DESKTOP_CLIENT_SECRET` in the shell
   running the build. Tauri compiles these into the native application.
4. For a browser build, create a **Web application** OAuth client, set
   `VITE_GOOGLE_WEB_CLIENT_ID`, and register the browser's exact origin in
   its authorized JavaScript origins. The web client is separate from the
   desktop client.
5. Build again after changing build-time values. For Windows, follow
   [README-WINDOWS-BUILD.md](../README-WINDOWS-BUILD.md).

### Windows PowerShell example

Run these commands in the same PowerShell window. Enter your own desktop
client values when prompted. Never commit credentials or paste them into logs.

```powershell
cd D:\cojudge-main
npm ci
$env:GOOGLE_DESKTOP_CLIENT_ID = Read-Host "Desktop client ID"
$env:GOOGLE_DESKTOP_CLIENT_SECRET = [System.Net.NetworkCredential]::new("", (Read-Host "Desktop client secret" -AsSecureString)).Password
'{"bundle":{"createUpdaterArtifacts":false}}' | Set-Content -Encoding ascii tauri-local-build.json
npm run desktop:build -- --bundles nsis,msi --config tauri-local-build.json
Remove-Item Env:GOOGLE_DESKTOP_CLIENT_ID, Env:GOOGLE_DESKTOP_CLIENT_SECRET
```

The installers are in `src-tauri\target\release\bundle\nsis\` and
`src-tauri\target\release\bundle\msi\`. The JSON file avoids PowerShell
stripping quotes from inline configuration. This local build omits signed
updater artifacts. The native client ID can be used without Firebase; for
custom Cojudge Cloud builds, also set `VITE_GOOGLE_DESKTOP_CLIENT_ID` to the
same ID. Avoid putting a client secret in a `VITE_` variable for a Drive-only
build because Vite exposes those values to the browser bundle.

For the release workflow, configure the repository's Actions secrets described
in [DESKTOP.md](DESKTOP.md#github-release). Its Firebase and Google client
checks require the web and desktop IDs to belong to the same project.

The Drive scope is `https://www.googleapis.com/auth/drive.appdata`. The Drive connection is independent of Cojudge Cloud/Firestore.

## Behavior

- Automatic backup checks run every two minutes while connected. Offline edits remain local and are checked when the connection returns.
- On Windows, the OAuth refresh token is saved in Windows Credential Manager. The app reconnects on startup. Browser sessions and other desktop platforms may require reconnecting.
- If a passphrase is set, new backups use AES-GCM with a PBKDF2-derived key. Enter the passphrase again after restarting. Existing unencrypted versions remain unencrypted. Keep the passphrase somewhere safe.
- The latest ten versions are retained. Choose a version to restore everything or select a problem solution, project, or custom content folder.
- Select a version and choose **Preview backup** to search its saved solutions,
  project files and content. Preview is read-only. Add individual items to the
  restore list and confirm **Restore selected**, or choose **Restore full backup**.
- **Download backup** saves the original backup envelope. From the preview,
  **Download readable JSON** exports decrypted data after confirmation. Anyone
  with that JSON can read it. Desktop downloads go to the Downloads folder
  when available, otherwise the home folder. Browser builds use the browser
  download location.
- Conflicting changes require a choice. Restores save a local recovery copy first. The local recovery section also keeps up to three recent progress snapshots.
- Progress includes local code, projects, bookmarks, settings, test cases, whiteboards, and pasted images. Custom and modified problem/course files are included up to 30 MB. Restoring content writes matching files and leaves unrelated files in place.
- Content backup is unavailable in exam mode and demo deployments. Local periodic recovery covers browser progress; custom content is captured in the recovery copy before a Drive restore.

Google OAuth credentials and backup passphrases are never included in backup snapshots.
