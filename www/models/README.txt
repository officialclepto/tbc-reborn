Clepto_V2_Rigged.glb in this folder is the bundled default player character.
It loads automatically on startup (browser, Android app and iOS app).

It is a mobile-optimized copy of the original 71 MB file:
  textures resized from 8192/4096 px to 2048 px and converted to WebP (2.6 MB total).
To regenerate it from the original:
  npx @gltf-transform/cli optimize Clepto_V2_Rigged.glb www/models/Clepto_V2_Rigged.glb --compress false --texture-compress webp --texture-size 2048 --simplify false --instance false --join false --flatten false

Animation clips used by the game (see GLB_CLIP_MAP in www/index.html):
  idle=Idle_3  walk=Walking  run=Running  sprint=RunFast
  attack=Punch_Combo  dodge=Roll_Dodge_1  reload=Running_Reload_inplace
The held weapon is attached to the mixamorigRightHand bone.
