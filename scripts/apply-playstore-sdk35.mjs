import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const androidDir = path.join(root, 'android');

if (!fs.existsSync(androidDir)) {
  console.log('android/ folder not generated yet; run "npx cap add android" first.');
  process.exit(0);
}

const varsPath = path.join(androidDir, 'variables.gradle');
if (fs.existsSync(varsPath)) {
  let vars = fs.readFileSync(varsPath, 'utf8');
  vars = vars
    .replace(/compileSdkVersion\s*=\s*\d+/g, 'compileSdkVersion = 35')
    .replace(/targetSdkVersion\s*=\s*\d+/g, 'targetSdkVersion = 35');
  if (!/compileSdkVersion\s*=/.test(vars)) {
    vars += '\next.compileSdkVersion = 35\n';
  }
  if (!/targetSdkVersion\s*=/.test(vars)) {
    vars += 'ext.targetSdkVersion = 35\n';
  }
  fs.writeFileSync(varsPath, vars, 'utf8');
  console.log('Updated android/variables.gradle to compileSdkVersion=35, targetSdkVersion=35');
}

const appGradlePath = path.join(androidDir, 'app', 'build.gradle');
if (fs.existsSync(appGradlePath)) {
  let gradle = fs.readFileSync(appGradlePath, 'utf8');
  if (!gradle.includes('INDIAGRAM_RELEASE_SIGNING')) {
    const signingBlock = `
    // INDIAGRAM_RELEASE_SIGNING
    signingConfigs {
        release {
            def ksPath = System.getenv("RELEASE_KEYSTORE_PATH")
            if (ksPath) {
                storeFile file(ksPath)
                storePassword System.getenv("RELEASE_KEYSTORE_PASSWORD")
                keyAlias System.getenv("RELEASE_KEY_ALIAS")
                keyPassword System.getenv("RELEASE_KEY_PASSWORD")
            }
        }
    }`;
    gradle = gradle.replace(/(android\s*\{)/, `$1\n${signingBlock}`);
    gradle = gradle.replace(
      /(buildTypes\s*\{[\s\S]*?release\s*\{)/,
      `$1\n            if (System.getenv("RELEASE_KEYSTORE_PATH")) { signingConfig signingConfigs.release }`
    );
    fs.writeFileSync(appGradlePath, gradle, 'utf8');
    console.log('Configured release signing in android/app/build.gradle');
  }
}

const rootManifest = path.join(root, 'AndroidManifest.xml');
const appManifest = path.join(androidDir, 'app', 'src', 'main', 'AndroidManifest.xml');
if (fs.existsSync(rootManifest) && fs.existsSync(appManifest)) {
  fs.copyFileSync(rootManifest, appManifest);
  console.log('Synced hardened AndroidManifest.xml');
}
