# CLAUDE CODE HANDOVER — TWIN BRIDGE CITY: Reborn (v1.0 BETA)

## Mission Summary
Take this complete Three.js + Capacitor 6 survival RPG (`v1.0.0`), **officially integrate the user's rigged 3D character (`Clepto_V2_Rigged.glb`) as the default in-game player model**, push everything to `https://github.com/officialclepto/tbc-reborn.git`, and verify that GitHub Actions automatically publishes a **GitHub Release** with downloadable **Android `.apk`** and **iOS `.ipa`** binaries.

---

## 1. Repository & Build Targets
- **GitHub Repo:** `https://github.com/officialclepto/tbc-reborn.git`
- **Primary Branch:** `main`
- **Release Tag:** `v1.0.0`
- **Capacitor App ID:** `com.officialclepto.tbcreborn`
- **App Name:** `Twin Bridge City Reborn`
- **Web Entry Point:** `www/index.html` (complete v1.0 BETA self-contained Three.js engine)

---

## 2. CRITICAL REQUIREMENT #1 — Official 3D Character Integration (`Clepto_V2_Rigged.glb`)
The user's original `Clepto_V2_Rigged.glb` is >45 MB (too large for raw mobile packaging). **Do NOT leave the procedural fallback active by default—make `Clepto_V2_Rigged.glb` the official bundled character:**

1. **Locate `Clepto_V2_Rigged.glb`** on the user's machine (ask the user for the path if it's not in the current directory).
2. **Optimize for Mobile (Target < 8–12 MB so it fits cleanly in GitHub, APK, and IPA):**
   ```bash
   npx @gltf-transform/cli optimize "/path/to/Clepto_V2_Rigged.glb" www/models/Clepto_V2_Rigged.glb \
     --texture-compress webp \
     --texture-size 1024 \
     --simplify false
   ```
   *(Verify the file size with `ls -lh www/models/Clepto_V2_Rigged.glb`. If it is still >40 MB, re-run with `--texture-size 512` or Draco compression and ensure `DRACOLoader` is wired into `GLTFLoader` in `www/index.html`.)*
3. **Verify Auto-Load & Animation Mapping in `www/index.html`:**
   - `www/index.html` already calls `fetch('models/Clepto_V2_Rigged.glb', { method: 'HEAD' })` on startup and passes it to `loadCharacterGLB(...)`, which auto-scales the rig to `1.85m` tall, grounds its feet to `y = 0`, hides `proceduralChar`, and binds `idle` / `walk` / `attack` clips via `THREE.AnimationMixer`.
   - **Inspect the actual clip names & bone names** inside `Clepto_V2_Rigged.glb` and update `loadCharacterGLB` in `www/index.html` so:
     - Idle vs. Walk/Run animations cross-fade smoothly based on movement speed (`mLen > 0.05`).
     - If a right-hand bone exists (e.g., `mixamorigRightHand` or `RightHand`), attach the active 3D weapon mesh directly to that bone!
   - Test locally via `npx serve www` and confirm zero console errors and that `Clepto_V2_Rigged.glb` renders immediately on load.

---

## 3. CRITICAL REQUIREMENT #2 — Push to GitHub & Publish APK + IPA Releases
1. **Commit and Push to `officialclepto/tbc-reborn`:**
   ```bash
   git init
   git branch -M main
   git remote remove origin 2>/dev/null || true
   git remote add origin https://github.com/officialclepto/tbc-reborn.git
   git add .
   git commit -m "Release v1.0.0: Twin Bridge City Reborn + official Clepto_V2_Rigged.glb + APK/IPA Release CI"
   git push -u origin main
   git tag -a v1.0.0 -m "Twin Bridge City: Reborn v1.0.0 Beta"
   git push origin v1.0.0
   ```
2. **Verify GitHub Actions & GitHub Releases:**
   - `.github/workflows/build-mobile.yml` has 3 jobs:
     1. `build-android-apk` (Ubuntu + Java 17 + Capacitor Android + `./gradlew assembleDebug`)
     2. `build-ios-ipa` (macOS-14 + Capacitor iOS + `xcodebuild archive` → unsigned `.ipa`)
     3. `publish-github-release` (automatically creates a **GitHub Release** at `https://github.com/officialclepto/tbc-reborn/releases` with `TwinBridgeCity-Reborn-v1.0.0-Android.apk` and `TwinBridgeCity-Reborn-v1.0.0-iOS-Unsigned.ipa` attached!)
   - Check run status with `gh run list --repo officialclepto/tbc-reborn` and fix any Gradle/Xcode/CocoaPods issues if a step fails (e.g., ensure `pod install` runs cleanly on `macos-14` if Capacitor iOS requires it).
   - Confirm the Release page shows both `.apk` and `.ipa` files ready for direct download.

---

## 4. What's Already Built in `www/index.html` (v1.0 BETA)
- **Graphics & Atmosphere:** Custom GLSL sky dome + Sun/Moon disc, starry night sky, PBR bump-mapped terrain, organic multi-branch trees with alpha-cutout foliage, 440 instanced 3D swaying grass tufts, cracked asphalt roads, reflective rain puddles, animated flowing river water shader, detailed multi-part ruined cars, sculpted zombies with contact shadows, additive bloom halos, lightning storms & rolling thunder, and 3 switchable cameras (Isometric / Over-the-Shoulder TPS / 360° Hero Showcase).
- **Gameplay & Progression:** 12 zones (Homestead, Pine Grove, Limestone Spires, Red Oak Deadzone, Northern Winter Ridge, Toxic Swamp, Multi-Room Bunker Alfa with CAC Door/Toxic Gas Valve/Laser Turret/Floor 2-3 Elevator, Bunker Bravo with *THE RAVAGER* boss & Acid Pools, Blackport PD Arena, Crooked Creek Farm, Rival Base Raids with Noise Meter & *THE BIG ONE*, Twin Bridge Outpost with 3D NPC Traders, Twin Bridge Watchtower Generator Defense, and Twin Bridge Extraction with 45s Flare & 3D Helicopter), drivable Chopper/ATV/Motorboat, 6 physical 3D Homestead Workstations + Garden Bed + Decoy Bait Chest, Frag Grenades & Landmines, Tactical i-Frame Dodge Roll, Firearm Magazines + Reloads, Riot-Shield Zombies & Exploding Bloaters, AI Raider Revenge Attacks, True Friend Dog Companion, 5-step Raider Quest Board, adaptive Web Audio combat soundtrack, and persistent `localStorage` autosave.
