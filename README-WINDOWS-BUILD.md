# Build Cojudge for Windows

This guide shows how to build the Windows installer and set up Google Drive backup. Run the commands in **PowerShell**.

## 1. Install the tools

Install these tools on your build computer:

- [Node.js](https://nodejs.org/) with npm
- [Rust](https://www.rust-lang.org/tools/install) with the Windows MSVC toolchain
- [Visual Studio Build Tools](https://visualstudio.microsoft.com/visual-cpp-build-tools/) with **Desktop development with C++**
- Microsoft Edge WebView2 Runtime, usually already installed on Windows

Open a new PowerShell window after installing them. Check that these commands work:

```powershell
node --version
npm --version
rustc --version
cargo --version
```

Docker Desktop is needed for code execution features that use Docker. You do not need it to build the installer.

## 2. Prepare the project

```powershell
cd D:\cojudge-main
npm ci
```

Use your own project folder if it is in a different location.

## 3. Set up Google Drive backup

Do this once as the app developer. Each user signs in with their own Google account. Backups go to that user's private Drive app-data folder.

1. Open the [Google Cloud Console](https://console.cloud.google.com/) and select or create a project.
2. Open the [Google Drive API page](https://console.cloud.google.com/apis/library/drive.googleapis.com) and click **Enable**.
3. Open [Google Auth Platform](https://console.cloud.google.com/auth/overview). Set the app name to **Cojudge**, add your support and contact emails, and choose **External** if people outside your organization will use it.
4. If the app is in testing mode, add the Google accounts you will test with under **Audience → Test users**.
5. Open [Clients](https://console.cloud.google.com/auth/clients). Choose **Create Client → Desktop app**, name it **Cojudge Desktop**, and create it.
6. Keep the Client ID and Client Secret for the build. If a secret has been shared accidentally, reset it or create a new client before building.

For public distribution, review the app's publishing status and any verification Google requires. Testing mode limits who can sign in.

## 4. Enter the build credentials

In the same PowerShell window, run:

```powershell
$env:GOOGLE_DESKTOP_CLIENT_ID = Read-Host "Enter Client ID"
$env:GOOGLE_DESKTOP_CLIENT_SECRET = [System.Net.NetworkCredential]::new("", (Read-Host "Enter Client Secret" -AsSecureString)).Password
```

Paste the values only when PowerShell asks. Keep them out of Git and do not paste the secret into chat. The app uses the configured client for Google sign-in. Each user still chooses their own account and grants permission.

The two `GOOGLE_DESKTOP_*` variables are read by the native build. Drive
backup does not require a Firebase project. For a custom build that also uses
CoJudge Cloud, configure the Firebase and Google web client values described
in [DESKTOP.md](docs/DESKTOP.md#firebase-and-cojudge-cloud), and set
`VITE_GOOGLE_DESKTOP_CLIENT_ID` to the same desktop client ID before building.
Avoid placing the client secret in a `VITE_` variable for Drive-only builds.

## 5. Build the installers

For a local build without updater signatures, create a small config file:

```powershell
'{"bundle":{"createUpdaterArtifacts":false}}' | Set-Content -Encoding ascii tauri-local-build.json
npm run desktop:build -- --bundles nsis,msi --config tauri-local-build.json
```

The first build can take several minutes. Wait for the build to finish before starting another one.

Installers are written to:

- EXE: `D:\cojudge-main\src-tauri\target\release\bundle\nsis\`
- MSI: `D:\cojudge-main\src-tauri\target\release\bundle\msi\`

After building, you can clear the credentials from this PowerShell session:

```powershell
Remove-Item Env:GOOGLE_DESKTOP_CLIENT_ID
Remove-Item Env:GOOGLE_DESKTOP_CLIENT_SECRET
```

This local build does not produce signed updater artifacts. Use the release workflow and its signing setup for official releases.

## 6. Test Google Drive backup

1. Install the new EXE and open Cojudge.
2. Open **Dashboard → Menu → Google Drive Backup**.
3. Click **Sign in with Google**.
4. Your default browser opens. Choose your Google account and grant access.
5. Return to Cojudge. Check the backup status and history.

Cojudge can restore a backup when the local workspace is empty or unchanged. If both copies changed, it asks you which copy to keep. An optional backup passphrase encrypts new backups. Keep it safe because Cojudge cannot recover it.

Select a backup version to **Preview backup**, **Download backup**, or restore
selected items. Readable JSON exports are unencrypted. See
[Google Drive backup](docs/GOOGLE_DRIVE_BACKUP.md) for details.

## Common problems

**Google sign-in says the client is unavailable**

Check that both environment variables were set in the PowerShell window used to build. Rebuild and install the new version. Check that you created a **Desktop app** client.

**Google says access is blocked**

Check the OAuth audience and add your account as a test user while the app is in testing mode. Confirm that the Drive API is enabled in the same project.

**Windows says the file is in use**

Close Cojudge and wait for any other build to finish. Then run the build again. Do not run two builds at once.

**PowerShell reports invalid JSON for `--config`**

Use the config file shown in step 5. Passing JSON directly through npm on Windows can strip its quotes.

**Only the EXE is needed**

```powershell
npm run desktop:build -- --bundles nsis --config tauri-local-build.json
```

## More information

- [Desktop and release guide](docs/DESKTOP.md)
- [Google Drive backup details](docs/GOOGLE_DRIVE_BACKUP.md)
