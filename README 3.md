# Arcadia — Three.js Game Hub

A static, GitHub Pages-ready browser game collection. No backend, API keys, build tools, or package installation are required.

## Publish on GitHub Pages
1. Create a GitHub repository and upload this folder's contents (keep the `css/` and `js/` folders).
2. Open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
4. Open the published Pages URL. The first load needs an internet connection to retrieve the pinned Three.js module from jsDelivr.

## Games and controls
- **Skybound** — 3D platform jumping and coin collection. Move with A/D or left/right; jump with Space, W, or Up.
- **Neon Circuit** — 3D time-trial driving. Steer with A/D or arrows; accelerate with W/Up; brake with S/Down.
- **Ember Dungeon** — 3D room exploration and guardian encounters. Move with WASD/arrows; interact/attack with Space or J.
- **Arcade Mix** — Whack-a-mole, skeeball, reaction-time, and memory-pattern challenges.
- **Metro Rush** — 3D endless runner. Change lanes with left/right; jump with Space, W, or Up; slide with Down or S.
- **The Lighthouse** — branching text adventure with clues, inventory, and multiple endings.

Touch buttons are displayed on touch-enabled devices. Settings, favorites, recent games, achievements, and best scores are stored locally in the browser. Data does not sync between devices.

## Notes
- The project uses native ES modules and relative project paths, so it works from a repository subpath.
- Three.js is pinned to version 0.160.0 on jsDelivr.
- For the best experience, use a current Safari, Chrome, or Firefox browser with WebGL enabled.
