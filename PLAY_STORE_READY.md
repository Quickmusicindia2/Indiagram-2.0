# IndiaGram — Google Play Store Release Guide

All in-app code, manifest security, and privacy compliance fixes have been applied in the repository:
- **In-App & Web Account Deletion**: Added `Delete Account Permanently` inside **Settings and privacy** (`index.html` + `app.js`) and standalone [`delete-account.html`](./delete-account.html) linked from [`privacy-policy.html`](./privacy-policy.html).
- **Play Store Payments Policy Compliance**: Creator verification badge flow uses free team review & Play Billing readiness (no external UPI payment links inside Play builds).
- **AndroidManifest & Permissions Hardening**: `android:usesCleartextTraffic="false"` (HTTPS-only) and removed unused `READ_CONTACTS` and `READ_MEDIA_AUDIO` permissions.
- **Target SDK 35 Helper**: Added `npm run playstore:sdk35` (`scripts/apply-playstore-sdk35.mjs`) to enforce `compileSdkVersion = 35`, `targetSdkVersion = 35`, and release keystore signing during `npx cap add android` builds.

---

## Remaining 2 Manual Steps (Security & GitHub OAuth Reasons)

### Step 1: Generate Your Private Upload Keystore & Add GitHub Secrets
Run this on your PC/Termux (keep the `.jks` file and passwords private!):
```bash
keytool -genkey -v -keystore indiagram-upload-key.jks -keyalg RSA -keysize 2048 -validity 10000 -alias indiagram
base64 -w 0 indiagram-upload-key.jks > keystore_b64.txt
```
In GitHub Repository **Settings → Secrets and variables → Actions**, add:
- `RELEASE_KEYSTORE_BASE64` (contents of `keystore_b64.txt`)
- `RELEASE_KEYSTORE_PASSWORD`
- `RELEASE_KEY_ALIAS` (`indiagram`)
- `RELEASE_KEY_PASSWORD`

### Step 2: Add the Play Store `.aab` Workflow in GitHub Web UI
*(GitHub OAuth tokens without `workflow` scope cannot push `.github/workflows/*.yml`, so create `.github/workflows/build-playstore-aab.yml` directly on GitHub via **Add file → Create new file**.)*

```yaml
name: Build IndiaGram Play Store AAB

on:
  workflow_dispatch:

jobs:
  build-aab:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - uses: actions/setup-node@v4
        with:
          node-version: "20"

      - uses: actions/setup-java@v4
        with:
          distribution: "temurin"
          java-version: "17"

      - name: Install & Build Web Assets
        run: |
          npm install
          npm run build

      - name: Add Android & Apply Target SDK 35 + Manifest
        run: |
          npx cap add android
          cp -r res/* android/app/src/main/res/
          cp MainActivity.java android/app/src/main/java/com/quickmusicindia/quickgram/MainActivity.java
          npx cap sync android
          npm run playstore:sdk35

      - name: Decode Release Keystore & Build Signed AAB
        env:
          RELEASE_KEYSTORE_BASE64: ${{ secrets.RELEASE_KEYSTORE_BASE64 }}
          RELEASE_KEYSTORE_PASSWORD: ${{ secrets.RELEASE_KEYSTORE_PASSWORD }}
          RELEASE_KEY_ALIAS: ${{ secrets.RELEASE_KEY_ALIAS }}
          RELEASE_KEY_PASSWORD: ${{ secrets.RELEASE_KEY_PASSWORD }}
        run: |
          echo "$RELEASE_KEYSTORE_BASE64" | base64 -d > android/app/indiagram-upload-key.jks
          export RELEASE_KEYSTORE_PATH="$(pwd)/android/app/indiagram-upload-key.jks"
          cd android
          chmod +x gradlew
          ./gradlew bundleRelease

      - name: Upload Signed Play Store AAB
        uses: actions/upload-artifact@v4
        with:
          name: IndiaGram-playstore-aab
          path: android/app/build/outputs/bundle/release/app-release.aab
```

### Play Console Form Checklist
- **App Access / Login**: Provide a test email & password (or Google test account) in Play Console **App Content → App access** so reviewers can log in.
- **Privacy Policy URL**: `https://quickmusicindia2.github.io/Quickgram-2.0/privacy-policy.html`
- **Delete Account URL**: `https://quickmusicindia2.github.io/Quickgram-2.0/delete-account.html`
- **Data Safety**: Declare Email/Name/User ID (Account), Photos/Videos/Audio (User content & messages), and Crash/Auth diagnostics via Firebase (Encrypted in transit, users can delete data in-app).
