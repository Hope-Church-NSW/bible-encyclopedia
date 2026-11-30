const fs = require('fs');
const path = require('path');

const required = [
  'BIBLE_RELEASE_STORE_FILE',
  'BIBLE_RELEASE_STORE_PASSWORD',
  'BIBLE_RELEASE_KEY_ALIAS',
  'BIBLE_RELEASE_KEY_PASSWORD',
  'BIBLE_VERSION_CODE',
  'BIBLE_VERSION_NAME'
];
const missing = required.filter((name) => !process.env[name]);

if (missing.length) {
  console.error(`Missing release configuration values: ${missing.join(', ')}`);
  process.exit(1);
}

if (!/^\d+$/.test(process.env.BIBLE_VERSION_CODE)) {
  console.error('BIBLE_VERSION_CODE must be an integer.');
  process.exit(1);
}
const versionCode = Number(process.env.BIBLE_VERSION_CODE);
if (!Number.isSafeInteger(versionCode) || versionCode < 1 || versionCode > 2100000000) {
  console.error('BIBLE_VERSION_CODE must be between 1 and 2100000000.');
  process.exit(1);
}

let releaseVersions;
try {
  releaseVersions = JSON.parse(fs.readFileSync(path.resolve(__dirname, 'release-versions.json'), 'utf8'));
} catch {
  console.error('Release version configuration is missing or invalid.');
  process.exit(1);
}
if (!releaseVersions || releaseVersions.storeVersionsVerified !== true) {
  console.error('Confirm the latest store build numbers in release-versions.json before building.');
  process.exit(1);
}
const latestAndroidVersionCode = releaseVersions.latestKnownBuilds &&
  releaseVersions.latestKnownBuilds.androidVersionCode;
if (!Number.isSafeInteger(latestAndroidVersionCode) ||
    latestAndroidVersionCode < 1 ||
    versionCode <= latestAndroidVersionCode) {
  console.error('BIBLE_VERSION_CODE must exceed the latest verified Android versionCode in release-versions.json.');
  process.exit(1);
}
if (!releaseVersions.android ||
    String(releaseVersions.android.versionCode) !== process.env.BIBLE_VERSION_CODE ||
    releaseVersions.android.versionName !== process.env.BIBLE_VERSION_NAME) {
  console.error('Android version environment values do not match release-versions.json.');
  process.exit(1);
}

const keystore = path.resolve(process.env.BIBLE_RELEASE_STORE_FILE);
if (!fs.existsSync(keystore)) {
  console.error('Configured release keystore file was not found.');
  process.exit(1);
}

console.log('Release signing configuration and version code are present.');