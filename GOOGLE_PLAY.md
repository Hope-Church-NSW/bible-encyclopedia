# Google Play release

The Android application ID is `com.hopenations.bibleencyclopedia`. Google Play
treats this ID as permanent after the first release.

## Prerequisites

Install Android Studio with Android SDK 36 and a Java 21 JDK. Open the `android`
directory once in Android Studio so Gradle can install any missing SDK packages.

## Build a signed bundle locally on Windows

Keep the Play upload keystore outside this repository and maintain a secure
backup. The Windows release script currently expects
`$HOME\bible-encyclopedia-upload-reset-2026-11-v2.jks` and the alias
`bible-upload-2026-11-v2`. Use this key only after confirming that Play Console
has activated it as the app's upload key.

Run the interactive release script:

```powershell
npm.cmd run android:release
```

The script reads Android's `versionName` and `versionCode` from
`release-versions.json`, then prompts for the keystore and key passwords using
secure input. The saved version values are candidates based on the project
settings. Release builds are blocked until `storeVersionsVerified` is set to
`true` after checking that the numbers exceed the latest builds in both
consoles. If you change the candidate values, update the file and verify them
again. Do not put passwords in shell commands, source files, chat, or logs. The
script clears its temporary password environment values when it finishes.

The same file records the iOS marketing version and build number.
`storeVersionsVerified` is `true` for the candidates checked above. Both
workflows validate that selected values match this file and exceed the latest
builds recorded in `latestKnownBuilds`; set the flag back to `false` whenever
those values need to be rechecked.

The signed bundle is created at
`android/app/build/outputs/bundle/release/app-release.aab`.

The latest observed Play production versionCode is 20 (checked 28 December 2026),
and the latest App Store Connect TestFlight build is 33 (checked 28 December
2026). The candidates Android versionCode 21 and iOS version 1.9.4/build 34 are
recorded in `release-versions.json`; release checks require each candidate to
exceed its corresponding recorded store build. Recheck both consoles and update
`latestKnownBuilds` and `storeVersionsCheckedAt` before preparing a later
release.

## If the upload-key password is lost

The keystore password cannot be recovered. Generate a replacement upload key,
export its public certificate as a PEM file, then request an upload-key reset
from **Protected with Play > Play Store protection > Manage Play app signing**.
Choose the applicable reason and upload the PEM certificate. Wait until Play
Console confirms the replacement key is active before signing or uploading new
releases with it. Keep the replacement keystore and its passwords backed up
securely; never commit them or share them in chat.

## GitHub Actions upload

The `Google Play Upload` workflow builds, signs, and uploads an AAB to a selected
Play track. Configure these GitHub Actions secrets before running it:

- `ANDROID_UPLOAD_KEYSTORE_BASE64`: the upload keystore encoded as base64
- `ANDROID_UPLOAD_STORE_PASSWORD`: the upload keystore password
- `ANDROID_UPLOAD_KEY_ALIAS`: the alias belonging to the configured upload keystore
- `ANDROID_UPLOAD_KEY_PASSWORD`: the upload key password
- `GOOGLE_PLAY_SERVICE_ACCOUNT_JSON`: the complete Play Console service-account JSON

In Play Console, grant the service account release access to this app. Run the
workflow manually and use the `internal` track before promoting the release.
The version code and version name default to the candidates in
`release-versions.json`. Confirm they exceed the latest Play Console build;
update the file and verify the values again if they do not.

## Play Console

1. Create the app in Google Play Console using the package ID above.
2. Complete App access, Ads, Content rating, Target audience, Data safety, and the privacy-policy URL.
3. Upload the AAB to Internal testing first and enable Play App Signing.
4. Add the Arabic and English store listings, the 512 px store icon, feature graphic, phone screenshots, and support contact details.
5. Test installation and offline reading from the internal-testing link before promoting the release to production.

This app requests only the Internet permission. Its Bible and encyclopedia data
are bundled for offline use; document any remote links or future analytics in
the Data safety form if those behaviors change.