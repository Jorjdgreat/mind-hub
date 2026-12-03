const fs = require('fs');
const path = require('path');

// Replace with your real AdMob Android App ID when ready for production
const ADMOB_APP_ID = process.env.ADMOB_APP_ID || 'ca-app-pub-3940256099942544~3347511713';
const manifestPath = path.join(__dirname, '..', 'android', 'app', 'src', 'main', 'AndroidManifest.xml');

if (fs.existsSync(manifestPath)) {
  let manifest = fs.readFileSync(manifestPath, 'utf8');
  const metaTag = `<meta-data android:name="com.google.android.gms.ads.APPLICATION_ID" android:value="${ADMOB_APP_ID}"/>`;

  if (!manifest.includes('com.google.android.gms.ads.APPLICATION_ID')) {
    manifest = manifest.replace(
      '</application>',
      `    ${metaTag}\n  </application>`
    );
    fs.writeFileSync(manifestPath, manifest, 'utf8');
    console.log('Injected AdMob App ID into AndroidManifest.xml');
  }
}
