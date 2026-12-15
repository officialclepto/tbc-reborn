Drop your Clepto_V2_Rigged.glb file into this folder as:
  www/models/Clepto_V2_Rigged.glb

The game automatically loads `models/Clepto_V2_Rigged.glb` on startup when served over HTTP/HTTPS or Capacitor!

Tip for mobile APK/IPA performance:
Since Clepto_V2_Rigged.glb is over 45 MB, compress its textures/mesh before bundling into mobile builds:
  npx @gltf-transform/cli optimize Clepto_V2_Rigged.glb www/models/Clepto_V2_Rigged.glb --texture-compress webp --texture-size 1024
