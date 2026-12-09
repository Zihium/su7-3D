# Xiaomi SU7 / SU7 Ultra 3D Web Showroom (with Police Livery)

[**English**](README.en.md) | [简体中文](README.md) | [繁體中文](README.zh-Hant.md) | [Русский](README.ru.md) | [Español](README.es.md) | [한국어](README.ko.md) | [日本語](README.ja.md)

A pure front-end 3D showcase of Xiaomi cars built with Three.js. It began as a rebuild of the [Gamemcu](https://www.bilibili.com/video/BV18x4y1m7Km/?spm_id_from=333.1387.upload.video_card.click) SU7 demo with a Chinese public-security police livery, and has since added the full **Xiaomi SU7 Ultra** model, three body liveries (Lightning Yellow / Space Silver / Police), a side-panel model switcher, a photo mode and mobile gesture controls.

**Live demo**: https://su7-3d.pages.dev/

**Wallpaper Engine dynamic wallpaper**: https://steamcommunity.com/sharedfiles/filedetails/?id=3852326714

---

## Xiaomi SU7 Ultra 2025 — Multi-Livery Showcase

The color wheel at the bottom offers three finishes in SU7 Ultra mode: **Lightning Yellow**, **Space Silver** and the **Police livery**.

### 1. Lightning Yellow

Keeps the prototype's signature bright-yellow paint, the full-length hood stripe, the `Ultra` badge on the side, yellow brake calipers and the fixed carbon-fiber rear wing. The homepage title uses the official gold `Ultra` badge with the "Peak Performance, Tech Sedan" subtitle.

| Front-left 45° | Rear with carbon-fiber wing |
| :---: | :---: |
| ![SU7 Ultra Lightning Yellow, front-left view](docs/screenshots/02_ultra_yellow_front.png) | ![SU7 Ultra Lightning Yellow, rear view](docs/screenshots/03_ultra_yellow_rear.png) |

### 2. Space Silver

The production-spec Space Silver metallic paint reads with fine grain under studio lighting at different angles; the silver-grey base pairs with the black lower skirt and the large rear wing. Switching back to this finish automatically stows the roof light bar and the siren control buttons.

| Front-side view | Full side profile | Rear view |
| :---: | :---: | :---: |
| ![SU7 Ultra Space Silver, front-side](docs/screenshots/12_ultra_silver_front.png) | ![SU7 Ultra Space Silver, side](docs/screenshots/13_ultra_silver_side.png) | ![SU7 Ultra Space Silver, rear](docs/screenshots/14_ultra_silver_rear.png) |

### 3. SU7 Ultra Police Livery

A full-body texture repainted on top of the Space Silver paint:

- **Hood**: the `警察 POLICE` lettering sits centered on the flat area below the front hood, deliberately avoiding the Ultra's dual hood vents so the text is never distorted or clipped.
- **Body sides**: a navy diagonal waistline covers the front fender and side skirt; the doors carry the police emblem and the `公安` (public security) lettering; the rear fenders get blue-and-yellow twin stripes. Left and right sides are mapped independently, so no mirrored or reversed text appears.
- **Roof light bar and sound/light control**: reuses the red/white/blue three-segment transparent lens with its internal LED modules. Switching to the police livery reveals two shortcut buttons in the bottom-right corner, `警灯` (light bar) and `警笛` (siren). With the light bar on, red and blue light patches are projected onto the body and the ground in real time; the siren uses a real siren recording with fade-in/fade-out and distance-based volume, and engages automatically when entering each animation mode.

| Front 45° with hood marking | Side profile with emblem and waistline |
| :---: | :---: |
| ![SU7 Ultra police livery, front](docs/screenshots/04_ultra_police_front.png) | ![SU7 Ultra police livery, side](docs/screenshots/05_ultra_police_side.png) |

| Rear 45° with taillight detail | High-angle top view of light bar and hood |
| :---: | :---: |
| ![SU7 Ultra police livery, rear](docs/screenshots/06_ultra_police_rear.png) | ![SU7 Ultra police livery, top view](docs/screenshots/07_ultra_police_top.png) |

---

## Core Interaction Modes (SU7 Ultra examples)

### 1. Body Dimensions (Body)

Switch to the `Body` tab, then click "View body" or long-press the canvas / press the space bar. The camera pulls out to a standard side view and plays a light-scan line with dimension rulers in sequence: length `5115 mm` (with the large rear wing), width `1970 mm`, height `1465 mm`, wheelbase `3000 mm`. During the animation you can zoom with the scroll wheel at any time to inspect the wheels or the rear wing.

![SU7 Ultra body dimensions and feature lines](docs/screenshots/08_ultra_body_size.png)

### 2. Aerodynamics and Drag (Aerodynamics)

The `Aero` section now covers the SU7 Ultra's large front splitter and U-shaped air blades, with the headline figure changed to `285 kg maximum downforce`. Entering the animation smoothly fades the body material to semi-transparent, emphasizing the blue airflow streamlines from nose to tail; in police livery mode the roof light bar becomes invisible too, so it never blocks the streamlines.

![SU7 Ultra aerodynamics streamlines](docs/screenshots/09_ultra_aero.png)

### 3. 3D Radar Detection (3D Radar)

The `Radar` section showcases Xiaomi HAD end-to-end full-scenario intelligent driving (dual Orin at 508 TOPS, 1 lidar, 11 cameras, 3 millimeter-wave radars, 12 ultrasonic radars). Once the demo animation starts you can drag with the mouse to adjust the 3D pitch angle, and scroll to zoom in on road markings, surrounding vehicle models and the scanning ripples spreading across the ground.

![SU7 Ultra 3D radar detection view](docs/screenshots/10_ultra_radar_3d.png)

### 4. Photo Mode

Click "Enter photo mode" in the sidebar and the page's title, right-side navigation, bottom-right buttons and bottom color wheel all hide. You can then rotate the composition freely, zoom with two fingers or the scroll wheel, and press space to play animations. Only a lightweight control bar remains at the bottom: the camera button saves the current WebGL frame as a local image, and the exit button returns to the normal interface.

![Photo mode, unobstructed composition](docs/screenshots/11_photo_mode.png)

### 5. First-Person Driver View (shortcut `V`)

Click "Switch to first-person view" in the sidebar, or press `V` directly. The camera moves smoothly to directly in front of the steering wheel on the driver's seat (supported on both `SU7 2024` and `SU7 Ultra 2025`). Once inside, the center-screen title text, bottom color wheel and corner badges hide automatically, leaving only the four page-switch buttons `SU7 / Body / Aero / Radar` on the right and the menu button in the top-left corner. Drag to look around the steering wheel, the center console and the view outside the windows; the scroll wheel or a two-finger pinch adjusts the cockpit field of view (FOV). Click the button again or press `V` to return.

| SU7 2024, driver's view forward | SU7 2024, looking at console and passenger side | SU7 Ultra 2025, carbon-fiber steering wheel |
| :---: | :---: | :---: |
| ![SU7 first-person driver view](docs/screenshots/15_fpv_su7_driver.png) | ![SU7 first-person console view](docs/screenshots/16_fpv_su7_console.png) | ![SU7 Ultra first-person driver seat](docs/screenshots/17_fpv_ultra_driver.png) |

---

## Sidebar and Model Switching

Click the round menu button in the top-left corner to expand a translucent frosted-glass sidebar styled to match the bottom color wheel. It holds real-car badge cards for the SU7 and the SU7 Ultra — click either to switch models — with the photo mode entry below.

![Top-left sidebar with two-model switching](docs/screenshots/01_sidebar_menu.png)

## Xiaomi SU7 2024 (Standard and White-Base Police Version)

If you prefer the classic SU7 shape, switch back to `XIAOMI SU7 2024` in the sidebar. It keeps every original body color plus a pure white base-coat version of the public-security police livery (navy + bright yellow waistline, pure white hood with no vent cutouts), and likewise includes the roof light bar, siren audio and all four interaction views.

| Police version overview | Body dimensions with lighting |
| :---: | :---: |
| ![SU7 2024 police overview](docs/screenshots/police-overview.png) | ![SU7 2024 body animation](docs/screenshots/police-body.png) |

| Ghosted aero streamlines | Radar 3D drag view |
| :---: | :---: |
| ![SU7 2024 aero streamlines](docs/screenshots/police-aero.png) | ![SU7 2024 radar view](docs/screenshots/police-radar.png) |

---

## Mouse, Keyboard and Touch Controls

| Action | Desktop (mouse / keyboard) | Mobile (touchscreen) |
| :--- | :--- | :--- |
| **Rotate view** | Left-button drag | One-finger swipe |
| **Zoom camera** | Scroll wheel (in every mode, including during animations) | Two-finger pinch |
| **Switch scene** | Right-side nav `SU7 / Body / Aero / Radar`, or scroll the wheel | Tap the right-side nav, or swipe up/down |
| **Trigger / exit a showcase animation** | Press `Space` or long-press the canvas | Long-press the screen or tap the action button in the bottom-right corner |
| **Switch model / photo mode / first-person view** | Top-left menu button to expand the sidebar (press `V` to toggle first-person view) | Tap the top-left menu button |
| **Look around / zoom inside first-person view** | Left-button drag to look around the cockpit, scroll wheel to adjust FOV | One-finger drag to look around, two-finger pinch to adjust FOV |
| **Switch paint / police skin** | Color wheel icons at the bottom (the rightmost police-emblem icon is the police version) | Tap the color wheel icons at the bottom |

---

## Change Log at a Glance

1. **Instant dual-model switching**: the frosted-glass sidebar in the top-left corner switches between `XIAOMI SU7 2024` and `XIAOMI SU7 Ultra 2025` without a page reload.
2. **Three SU7 Ultra liveries**:
   - **Lightning Yellow** (prototype package with carbon-fiber rear wing, door decals and yellow calipers)
   - **Space Silver** (production body; compressed as a separate lightweight GLB for static hosting)
   - **Police livery** (hand-aligned UVs based on the Space Silver paint, scaled to the real car proportions, avoiding the dual hood vents; comes with a flashing roof light bar and siren audio)
3. **SU7 Ultra-specific copy and specs**: the gold homepage badge, the body dimension rulers (`1465 mm / 3000 mm / 5115 mm / 1970 mm`), the aerodynamics display (`285 kg maximum downforce`) and the Xiaomi HAD sensor interface are all replaced with Ultra figures, while the original SU7 copy stays as is.
4. **Photo mode**: one click in the sidebar hides all UI, titles and navigation, leaving only a clean frame plus the bottom shutter/exit bar; one tap exports a full-resolution PNG.
5. **Radar 3D view and scroll zoom**: the original radar screen was locked to a rigid top-down angle; it is now a 3D view you can drag to rotate and zoom with the wheel. The body and aero animations likewise support scroll zoom at any time.
6. **Mobile touch adaptation**: two-finger pinch zoom and long-press animation triggers are fully implemented, so the car displays correctly in portrait, landscape and on foldables.
7. **First-person driver view (shortcut `V`)**: a new "Switch to first-person view" button in the sidebar (also toggleable with `V`) puts the camera directly in front of the steering wheel, hides the center-screen text, keeps only the four page-switch buttons on the right, and supports dragging to look around the cockpit plus wheel/pinch FOV adjustment.

---

## Running Locally and Wallpaper Engine

The project is purely static: the entry point is `su7/index.html`, and no Node dependencies or build step are required.

### Local preview

```bash
git clone https://github.com/Zihium/su7-3D.git
cd su7-3D
python -m http.server 8765
```

Open `http://127.0.0.1:8765/su7/index.html` in a browser. It must be served over local HTTP — opening it directly via `file://` hits browser cross-origin restrictions and the `.glb` models fail to load.

### Using it as a dynamic wallpaper (Wallpaper Engine)

The project ships with a complete Wallpaper Engine web wallpaper project (`su7/project.json` and the preview image `su7/preview.jpg`). In Wallpaper Engine choose "Open Wallpaper" -> "Open offline wallpaper", select `su7/project.json` (or enter the online URL `https://su7-3d.pages.dev/`), and it is ready to use.

Everything below can be adjusted live in the properties panel on the right side of Wallpaper Engine:

| Property | Type | Description |
| :--- | :--- | :--- |
| Car model | Dropdown | Switch instantly between `XIAOMI SU7 2024` and `XIAOMI SU7 Ultra 2025` |
| SU7 2024 paint | Dropdown | Bay Blue / Elegant Grey / Cambrian Rock Grey / Twilight Purple / Lava Orange / Lemon Yellow / Police livery / Classic White / Cat livery (shown only when the model is SU7 2024) |
| SU7 Ultra paint | Dropdown | Lightning Yellow / Space Silver / Police livery (shown only when the model is SU7 Ultra 2025) |
| Showcase view | Dropdown | Home overview / Body dimensions / Aerodynamics (drag) / Intelligent driving (3D radar) |
| First-person driver view (`V`) | Toggle | Puts the camera directly in front of the steering wheel |
| Clean wallpaper mode | Toggle | Hides every button and text element, leaving only the car |
| Idle slow auto-orbit | Toggle | The camera orbits the car slowly while idle |
| Orbit speed | Slider | `0.10` – `2.00`, adjustable only while auto-orbit is on |
| Play showcase animation | Toggle | Same effect as pressing Space / long-pressing the canvas |
| Police roof light bar | Toggle | Applies only with the police livery |
| Police siren audio | Toggle | Applies only with the police livery |
| Show web dot cursor | Toggle | Off by default, which hides the page's two-layer dot cursor automatically |

The wallpaper does not take over web audio processing; when another application runs fullscreen, Wallpaper Engine pauses and mutes the wallpaper automatically, then resumes it on returning to the desktop.

---

## One-Click Deploy

All model assets are compressed to under 25 MiB per file, so the project can be deployed directly to mainstream static hosting platforms:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/Zihium/su7-3D)
[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/Zihium/su7-3D)
[![Deploy to Cloudflare Pages](https://img.shields.io/badge/Deploy%20to-Cloudflare%20Pages-F38020?style=for-the-badge&logo=cloudflarepages&logoColor=white)](https://dash.cloudflare.com/?to=/:account/pages/new/provider/github)

> If the deploy configuration asks for a root directory, set it to `su7` and leave the build command empty.

---

## Model Source and Lightweight Compression

- **Compression and lightweighting approach**:
  - More than 21–23 MB of the original GLB assets consisted of uncompressed `Float32` geometry vertex and topology buffers. While retaining every original material node (including `KHR_materials_clearcoat`, `KHR_materials_transmission` and `KHR_materials_specular`) and the `EXT_texture_webp` texture encoding, the project applies high-precision lossy quantization based on **`KHR_draco_mesh_compression`** to all triangle mesh primitives:
    - Vertex positions (`POSITION`): **14-bit** quantization
    - Vertex normals (`NORMAL`): **10-bit** quantization
    - Texture coordinates (`TEXCOORD_0`): **12-bit** quantization
  - The GLB binary chunk and the `accessor` / `bufferView` index mapping were rebuilt at the same time, removing redundant uncompressed geometry buffers, so the browser can restore high-precision surface detail in real time through the WebAssembly Draco decoder:
    - `sm_car_ultra.glb`: **23.64 MB → 3.68 MB** (a **84.5%** reduction)
    - `sm_car_ultra_silver.glb`: **24.85 MB → 3.15 MB** (a **87.3%** reduction)

---

## Credits and References

- This project is derived from the **Gamemcu** team's project
- Original video: [bilibili.com/video/BV18x4y1m7Km](https://www.bilibili.com/video/BV18x4y1m7Km/?spm_id_from=333.1387.upload.video_card.click)
- Original team site: [www.gamemcu.com](https://www.gamemcu.com)
- **SU7 Ultra 3D model source**: thanks to Sketchfab creator **ddiaz-design** for the model assets
- Profile: [https://sketchfab.com/ddiaz-design](https://sketchfab.com/ddiaz-design)

---

## Copyright Notice

Copyright in this project — the Three.js scene code, the interaction logic and all police livery textures — belongs to its author.

- **Attribution required**: if you repost, quote, redistribute or publish a modified version, keep the repository link [github.com/Zihium/su7-3D](https://github.com/Zihium/su7-3D) and credit the author.
- **The SU7 Ultra police skin is the author's original work**: the full-body Ultra police texture shown in `docs/screenshots` (the `警察 POLICE` hood marking, navy diagonal waistline, police emblem and `公安` lettering, blue-and-yellow rear stripes, roof light-bar lens colours) was drawn and UV-aligned by hand by this project's author, with no third-party livery assets involved.
- **Third-party assets**: the SU7 Ultra 3D model comes from Sketchfab creator **ddiaz-design**, and its copyright stays with the original author; the original SU7 project comes from the **Gamemcu** team. This project only recompresses geometry and rebuilds materials — model copyright does not transfer with it.
- **Commercial use**: for commercial display, offline exhibitions or integration into paid products, contact the author for written permission first.

### Sponsorship

If this project has been useful to you, you are welcome to buy the author a coffee. Every bit of support is appreciated.

| WeChat Pay | Alipay |
| :---: | :---: |
| <img src="docs/sponsor/wechat-pay.png" width="300" alt="WeChat Pay QR code"> | <img src="docs/sponsor/alipay.jpg" width="300" alt="Alipay QR code"> |
