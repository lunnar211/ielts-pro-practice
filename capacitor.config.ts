import type { CapacitorConfig } from '@capacitor/cli';

// Capacitor wrapper around the SAME live website — no duplicated code,
// no rewrite. The native apps load https://ielts-pro-practice.vercel.app
// and get every feature the site has (mock tests, AI marking, speaking
// rooms, dictionary, calculator). `webDir: public` only supplies the
// local fallback assets copied into the native projects by `cap sync`.
//
// BUILD LIMITS (honest):
// - iOS App Store build: needs a Mac with Xcode. It CANNOT be built on
//   this Linux VM. On a Mac: `npx cap open ios`, pick a team in Signing
//   & Capabilities, Product > Archive, then Distribute App.
// - Android APK/AAB: needs JDK 17 + Android SDK 34. On a machine with
//   them: `npx cap sync android && cd android && ./gradlew
//   assembleDebug` (APK) or `./gradlew bundleRelease` (AAB for Play).
const config: CapacitorConfig = {
  appId: 'com.dipeshkarki.ieltspropractice',
  appName: 'IELTS Pro Practice',
  webDir: 'public',
  backgroundColor: '#FDFBF7',
  server: {
    // Live site: the app stays connected to the website.
    url: 'https://ielts-pro-practice.vercel.app',
    // HTTPS only, so cleartext is not needed.
    cleartext: false,
  },
  ios: {
    // iOS PWA-style behaviour inside the wrapper.
    contentInset: 'always',
  },
  android: {
    // Android system bars follow the warm-classroom theme.
    backgroundColor: '#FDFBF7',
  },
};

export default config;
