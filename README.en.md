# Xiaomi SU7 / SU7 Ultra / Vision GT 3D Web Showroom (with Police Livery)

[**English**](README.en.md) | [简体中文](README.md) | [繁體中文](README.zh-Hant.md) | [Русский](README.ru.md) | [Español](README.es.md) | [한국어](README.ko.md) | [日本語](README.ja.md)

A pure front-end 3D showcase of Xiaomi cars built with Three.js. It began as a rebuild of the [Gamemcu](https://www.bilibili.com/video/BV18x4y1m7Km/?spm_id_from=333.1387.upload.video_card.click) SU7 demo with a Chinese public-security police livery, and has since grown to include **Xiaomi SU7 Ultra** (Lightning Yellow / Space Silver / Police), the **Xiaomi Vision Gran Turismo** concept hypercar, a 3D city point-cloud radar scene, a three-model sidebar switcher, first-person view (`V`), photo mode (`P`), and mobile gesture controls.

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

## Xiaomi Vision Gran Turismo (Concept Hypercar)

Click **XIAOMI VISION GT** in the sidebar to switch to the electric concept hypercar. The landing title features its wide dual emblem and subtitle alongside four precision exterior badges reconstructed directly onto the 3D bodywork:
- **Front hood `mi` 3D emblem**: directly reuses the volumetric 3D `Logo001` mesh from Xiaomi SU7 (decoded cleanly from quantized `Int16` attributes to `Float32`, rotated to match the VGT nose pitch, and mounted with sculpted relief above the hood).
- **Dorsal shark fin `VISION GT` decals**: bilateral brushed metallic `VISION` + red/silver `GT` badges aligned cleanly below a crimson aerodynamic spine strip running along the carbon fin crest and trailing edge.
- **Aero wheel cover `xiaomi` wordmarks**: placed along the right half of the stationary center crossbar on all four low-drag carbon aero wheel covers.
- **Rear carbon duct `xiaomi` wordmark**: mounted flush on the central rear vertical carbon bridge inside the red halo taillight outlet.

| Exterior overview & homepage wordmark | Front hood `mi` & wheel crossbar logos | Rear `VISION GT` fin & halo duct wordmark |
| :---: | :---: | :---: |
| ![Vision GT overview](docs/screenshots/19_vgt_overview.png) | ![Vision GT front and wheel logos](docs/screenshots/20_vgt_logos_front.png) | ![Vision GT rear and fin logos](docs/screenshots/21_vgt_logos_rear.png) |

### Vision GT Copy & Mode Effects

- **Body / Design**: replaces the copy with the wind-sculpted electric hypercar intro and real Vision GT specs (`4734 mm` length, `2077 mm` width, `1071 mm` height, `1969 kg` weight), with lowered scan angle markers matched to the low-slung roofline.
- **Aerodynamics**: highlights `4.1` aerodynamic efficiency (`Cd 0.29` / `-1.2` downforce) and the Active Wake Control System. Entering the animation fades out the solid shell into a wireframe airflow silhouette while keeping the red halo taillight trace.
- **Concept Architecture / 3D City Radar**: showcases `2010 HP` quad-motor power, active wake control, halo tail duct, magnetic aero covers, and Sofa Racer cockpit with Xiaomi MiMo, integrated with the upgraded 3D city point-cloud radar scene.

| Body specs & dimension rulers | Holographic airflow wireframe | Concept Architecture 3D city radar |
| :---: | :---: | :---: |
| ![Vision GT body specs](docs/screenshots/22_vgt_body_size.png) | ![Vision GT aerodynamics](docs/screenshots/23_vgt_aero.png) | ![Vision GT 3D city radar](docs/screenshots/24_vgt_radar_city.png) |

---

## Core Interaction Modes (SU7 Ultra examples)

### 1. Body Dimensions (Body)

Switch to the `Body` tab, then click "View body" or long-press the canvas / press the space bar. The camera pulls out to a standard side view and plays a light-scan line with dimension rulers in sequence: length `5115 mm` (with the large rear wing), width `1970 mm`, height `1465 mm`, wheelbase `3000 mm`. During the animation you can zoom with the scroll wheel at any time to inspect the wheels or the rear wing.

![SU7 Ultra body dimensions and feature lines](docs/screenshots/08_ultra_body_size.png)

### 2. Aerodynamics and Drag (Aerodynamics)

The `Aero` section now covers the SU7 Ultra's large front splitter and U-shaped air blades, with the headline figure changed to `285 kg maximum downforce`. Entering the animation smoothly fades the body material to semi-transparent, emphasizing the blue airflow streamlines from nose to tail; in police livery mode the roof light bar becomes invisible too, so it never blocks the streamlines.

![SU7 Ultra aerodynamics streamlines](docs/screenshots/09_ultra_aero.png)

### 3. 3D City Point-Cloud Radar (3D LiDAR Radar)

The `Radar` section presents Xiaomi HAD end-to-end full-scenario intelligent driving (dual Orin at 508 TOPS, 1 lidar, 11 cameras, 3 millimeter-wave radars, 12 ultrasonic radars; in Vision GT mode it highlights `2010 HP` and the concept architecture). Triggering the animation enters a **3D city point-cloud radar environment**:
- **3D city point cloud**: multi-story buildings, streetlights, utility poles, trees, and moving/parked vehicles flank the multi-lane road.
- **Facade-climbing laser pulses & audio**: radial LiDAR scan waves cover the road and climb vertically up building facades upon impact, accompanied by radar pulse sound effects.
- **Free 360° XY camera drag**: vertical tilt limits and forced auto-centering have been removed across all pages, allowing smooth horizontal/vertical orbiting and scroll zoom anytime.

![SU7 Ultra upgraded 3D city point-cloud radar](docs/screenshots/10_ultra_radar_3d.png)

### 4. Photo Mode (shortcut `P`)

Click "Enter photo mode" in the sidebar or press `P` directly to hide all titles, navigation, action buttons, and the color wheel. You can compose freely, zoom with scroll/pinch, and toggle animations with Space; click the camera shutter button to export a PNG or press `P` again to exit.

![Photo mode, unobstructed composition](docs/screenshots/11_photo_mode.png)

### 5. First-Person Driver View (shortcut `V`)

Click "Switch to first-person view" in the sidebar, or press `V` directly. The camera moves smoothly to directly in front of the steering wheel on the driver's seat (supported on both `SU7 2024` and `SU7 Ultra 2025`). Once inside, the center-screen title text, bottom color wheel and corner badges hide automatically, leaving only the four page-switch buttons `SU7 / Body / Aero / Radar` on the right and the menu button in the top-left corner. Drag to look around the steering wheel, the center console and the view outside the windows; the scroll wheel or a two-finger pinch adjusts the cockpit field of view (FOV). Click the button again or press `V` to return.

| SU7 2024, driver's view forward | SU7 2024, looking at console and passenger side | SU7 Ultra 2025, carbon-fiber steering wheel |
| :---: | :---: | :---: |
| ![SU7 first-person driver view](docs/screenshots/15_fpv_su7_driver.png) | ![SU7 first-person console view](docs/screenshots/16_fpv_su7_console.png) | ![SU7 Ultra first-person driver seat](docs/screenshots/17_fpv_ultra_driver.png) |

---

## Sidebar and Model Switching

Click the round menu button in the top-left corner to expand a translucent frosted-glass sidebar styled to match the bottom color wheel. It holds real-car badge cards for `SU7`, `SU7 Ultra`, and `Vision GT`, followed below by quick toggles for First-Person View (`V`), Enter Animation (`Space / Long-press`), and Photo Mode (`P`).

![Top-left sidebar with three-model switching](docs/screenshots/01_sidebar_menu.png)

## Xiaomi SU7 2024 (Standard and White-Base Police Version)

If you prefer the classic SU7 shape, switch back to `XIAOMI SU7 2024` in the sidebar. It keeps every original body color plus a pure white base-coat version of the public-security police livery (navy + bright yellow waistline, pure white hood with no vent cutouts), and likewise includes the roof light bar, siren audio and all four interaction views.

| Police version overview | Body dimensions with lighting |
| :---: | :---: |
| ![SU7 2024 police overview](docs/screenshots/police-overview.png) | ![SU7 2024 body animation](docs/screenshots/police-body.png) |

| Ghosted aero streamlines | Upgraded 3D city point-cloud radar |
| :---: | :---: |
| ![SU7 2024 aero streamlines](docs/screenshots/police-aero.png) | ![SU7 2024 police 3D radar](docs/screenshots/police-radar.png) |

---

## Mouse, Keyboard and Touch Controls

| Action | Desktop (mouse / keyboard) | Mobile (touchscreen) |
| :--- | :--- | :--- |
| **Rotate view** | Left-button free horizontal & vertical drag | One-finger free drag |
| **Zoom camera** | Scroll wheel (in every mode, including during animations) | Two-finger pinch |
| **Switch scene** | Right-side nav `SU7 / Body / Aero / Radar`, or scroll the wheel | Tap the right-side nav, or swipe up/down |
| **Trigger / exit showcase animation** | Press `Space`, long-press canvas, or click the sidebar button | Long-press the screen or tap the action button |
| **Switch model / FPV / photo mode** | Open top-left sidebar (`V` for first-person view, `P` for photo mode) | Tap top-left menu button (sidebar scrolls vertically) |
| **Look around / zoom inside first-person view** | Left-button drag to look around the cockpit, scroll wheel to adjust FOV | One-finger drag to look around, two-finger pinch to adjust FOV |
| **Switch paint / police skin** | Color wheel icons at the bottom (the rightmost police-emblem icon is the police version) | Tap the color wheel icons at the bottom |

---

## Change Log at a Glance

1. **Instant three-model switching**: the frosted-glass sidebar switches smoothly between `XIAOMI SU7 2024`, `XIAOMI SU7 Ultra 2025`, and `XIAOMI Vision GT` without reloading, with shortcuts for First-Person (`V`), Animation (`Space / Long-press`), and Photo Mode (`P`).
2. **Xiaomi Vision GT concept hypercar**: features four precision exterior badges (SU7-reused 3D `mi` hood emblem, bilateral dorsal fin `VISION GT` decals + crimson aero crest strip, `xiaomi` aero wheel crossbars, and `xiaomi` rear halo duct wordmark), dedicated specs (`4734 mm / 2077 mm / 1071 mm / 1969 kg`), holographic airflow wireframe (`4.1` aero efficiency), and concept architecture (`2010 HP`).
3. **Three SU7 Ultra liveries**:
   - **Lightning Yellow** (prototype package with carbon-fiber rear wing, door decals and yellow calipers)
   - **Space Silver** (production body; compressed as a separate lightweight GLB for static hosting)
   - **Police livery** (hand-aligned UVs based on the Space Silver paint, scaled to the real car proportions, avoiding the dual hood vents; comes with a flashing roof light bar and siren audio)
4. **SU7 Ultra-specific copy and specs**: the gold homepage badge, body dimension rulers (`1465 mm / 3000 mm / 5115 mm / 1970 mm`), aerodynamics display (`285 kg maximum downforce`), and Xiaomi HAD interface are replaced with Ultra specs while keeping original SU7 copy untouched.
5. **Upgraded 3D city point-cloud radar & free XY orbit**: rebuilt the radar animation with particle skyscrapers, utility poles, streetlights, scattered vehicles, facade-climbing scan pulses, and sonar audio; unlocked free horizontal/vertical camera drag and zoom across all pages.
6. **Photo mode (`P`) & First-person driver view (`V`)**: hide all UI for lossless PNG captures (`P`), or enter the driver cockpit (`V`) with drag look-around and scroll/pinch FOV control.
7. **Mobile touch adaptation**: two-finger pinch zoom, long-press animation trigger, vertical sidebar scrolling, and landscape gesture guidance on load.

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

The project ships with a complete Wallpaper Engine web wallpaper project ([su7/project.json](su7/project.json) and the preview image [su7/preview.jpg](su7/preview.jpg)). In Wallpaper Engine choose "Open Wallpaper" -> "Open offline wallpaper" and select `su7/project.json` (or enter the online URL `https://su7-3d.pages.dev/`). The properties panel on the right side of Wallpaper Engine then adjusts the following live:
- Car model (`SU7 2024` / `SU7 Ultra 2025`) together with every matching paint and police livery
- Showcase view (overview / body / aero / radar) and the first-person driver view toggle
- **Clean wallpaper mode** (hides every button and text element), **idle slow auto-orbit** and its orbit speed
- Showcase animation toggle, police roof light bar and siren toggles, automatic hiding of the page's two-layer dot cursor, plus auto pause and mute while a fullscreen application is active

![Wallpaper Engine time wallpaper mode](docs/screenshots/18_wallpaper_engine_clock.jpg)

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
    - `sm_vision_gt.glb`: compressed to **2.61 MB** using the same high-precision Draco quantization pipeline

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
