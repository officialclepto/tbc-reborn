# TWIN BRIDGE CITY: Reborn

3D Post-Apocalyptic Isometric / Third-Person Survival, Base-Building & Extraction Action RPG built with Three.js and packaged with Capacitor for Android (`.apk`) and iOS (`.ipa`).

## 1. Add Your 3D Character
Copy `Clepto_V2_Rigged.glb` into `www/models/Clepto_V2_Rigged.glb`.
(Recommended for mobile: optimize to <10 MB with `npx @gltf-transform/cli optimize Clepto_V2_Rigged.glb www/models/Clepto_V2_Rigged.glb --texture-compress webp --texture-size 1024`.)

## 2. Push to Your GitHub Repo
```bash
git init
git branch -M main
git remote add origin https://github.com/officialclepto/tbc-reborn.git
git add .
git commit -m "Initial build: Twin Bridge City Reborn v0.1 + Capacitor APK/IPA CI"
git push -u origin main
```

## 3. Download Your APK & IPA Builds
Once pushed to `main`, open the **Actions** tab on `https://github.com/officialclepto/tbc-reborn` — the **Build Android APK & iOS IPA** workflow runs automatically and publishes:
- `TwinBridgeCity-Reborn-Debug-APK` (ready to sideload on Android)
- `TwinBridgeCity-Reborn-Unsigned-IPA` (ready to sign with AltStore/Sideloadly or your Apple Developer certificate in Xcode)

## Offline assets
All runtime files are bundled in `www/vendor/` (three.js r128, GLTFLoader, fonts, and a prebuilt Tailwind stylesheet), so the app needs no internet connection.
If you add or change Tailwind classes in `www/index.html`, rebuild the stylesheet with `npm run build:css` (CI does this automatically).
