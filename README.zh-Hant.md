# Xiaomi SU7 / SU7 Ultra / Vision GT 3D 網頁展廳（含警車塗裝）

[English](README.en.md) | [简体中文](README.md) | [**繁體中文**](README.zh-Hant.md) | [Русский](README.ru.md) | [Español](README.es.md) | [한국어](README.ko.md) | [日本語](README.ja.md)

以 Three.js 製作的純前端小米汽車 3D 展示頁面。最早基於 [Gamemcu](https://www.bilibili.com/video/BV18x4y1m7Km/?spm_id_from=333.1387.upload.video_card.click) 版 SU7 重構了一套中國公安警車塗裝，陸續新增了 **Xiaomi SU7 Ultra**（閃電黃 / 太空銀 / 警車版）、**Xiaomi Vision Gran Turismo** 概念超跑、城市點雲 3D 雷達場景、側邊三車型切換、第一視角（`V`）、拍照模式（`P`）與手機端手勢操作等功能。

**線上體驗**：https://su7-3d.pages.dev/

**Wallpaper Engine 動態桌布**：https://steamcommunity.com/sharedfiles/filedetails/?id=3852326714

---

## Xiaomi SU7 Ultra 2025 多配色展示

底部色盤在 SU7 Ultra 模式下提供三套外觀：**閃電黃**、**太空銀** 和 **警車塗裝**。

### 1. 閃電黃（Lightning Yellow）

保留了 Ultra 原型車經典的亮黃色車漆、前機蓋貫穿式拉花、側面 `Ultra` 標識、黃色剎車卡鉗以及固定式碳纖維大尾翼，首頁標題採用官方金色 `Ultra` 徽標並配合「巔峰性能 科技轎車」副標題。

| 左前 45° 外觀 | 尾部與碳纖維大尾翼 |
| :---: | :---: |
| ![SU7 Ultra 閃電黃左前視角](docs/screenshots/02_ultra_yellow_front.png) | ![SU7 Ultra 閃電黃車尾視角](docs/screenshots/03_ultra_yellow_rear.png) |

### 2. 太空銀（Space Silver）

量產版太空銀金屬漆面在不同角度的棚拍光影下反光質感比較細膩，銀灰底色搭配黑色下包圍與大尾翼，切回該塗裝時會自動收起警燈和警笛控制按鈕。

| 前側視角 | 正側身線條 | 車尾視角 |
| :---: | :---: | :---: |
| ![SU7 Ultra 太空銀前側](docs/screenshots/12_ultra_silver_front.png) | ![SU7 Ultra 太空銀正側](docs/screenshots/13_ultra_silver_side.png) | ![SU7 Ultra 太空銀車尾](docs/screenshots/14_ultra_silver_rear.png) |

### 3. SU7 Ultra 警車塗裝

以太空銀漆面為底重新繪製的整車貼圖：

- **機蓋**：`警察 POLICE` 字樣居中放在前機蓋下方平整區域，專門避開了 Ultra 前機蓋的雙風道開孔，不會文字變形或被切掉。
- **車身側面**：藏藍斜向腰線包覆前葉子板與側裙，車門放了警徽和 `公安` 字樣，後葉子板配藍黃雙色延伸條紋；左右兩側分別映射，不會出現鏡像反字。
- **車頂警燈與聲光控制**：復用了紅/白/藍三段透明燈罩與內部 LED 模組，切到警車塗裝後右下角會出現 `警燈` 和 `警笛` 兩個快捷按鈕。警燈打開時會把紅藍光斑即時投射到車身和地面上；警笛採用真實警笛音訊，支援淡入淡出和隨鏡頭遠近調節音量，進入各個動畫模式時會自動聯動開啟。

| 前 45° 與機蓋標識 | 正側面警徽與腰線 |
| :---: | :---: |
| ![SU7 Ultra 警車塗裝前側](docs/screenshots/04_ultra_police_front.png) | ![SU7 Ultra 警車塗裝側面](docs/screenshots/05_ultra_police_side.png) |

| 後 45° 與尾燈細節 | 高角度俯視頂燈與機蓋 |
| :---: | :---: |
| ![SU7 Ultra 警車塗裝車尾](docs/screenshots/06_ultra_police_rear.png) | ![SU7 Ultra 警車塗裝俯視](docs/screenshots/07_ultra_police_top.png) |

---

## Xiaomi Vision Gran Turismo（概念超跑）

在側邊欄點擊「**XIAOMI VISION GT 概念超跑**」即可切換至純電概念超跑模型，首頁採用專屬橫向雙拼字標與「風與智慧共同塑形的終極跑車」副標題，並依實車細節補齊四處高精度車身標識：
- **前機蓋 `mi` 立體徽標**：直接復用小米 SU7 車型的真實 3D 立體徽標（經 `Int16` 量化屬性還原為高精度 `Float32` 網格並貼合機蓋法向傾角），以恰當的雕塑厚度嵌入式立於前唇後方。
- **車頂鯊魚鰭 `VISION GT` 塗裝**：垂直碳纖維尾脊兩側精準貼合雙面銀灰 `VISION` 與紅白 `GT` 徽標，頂部沿脊線至後緣延伸紅色空氣動力學飾條。
- **低風阻輪轂橫樑 `xiaomi` 字標**：四只靜止式碳纖維空氣動力學輪蓋的中央橫樑右側均配有金屬拉絲質感 `xiaomi` 字標，隨行進動畫保持橫樑水平姿態。
- **車尾氣流涵道 `xiaomi` 字標**：鑲嵌於環形星環尾燈中央的垂直碳纖維涵道立面，與底部擴散器及尾燈輪廓融為一體。

| 實車外觀與首頁字標 | 前機蓋 `mi` 徽標與輪轂橫樑標識 | 尾部 `VISION GT` 鯊魚鰭與涵道字標 |
| :---: | :---: | :---: |
| ![Vision GT 總覽](docs/screenshots/19_vgt_overview.png) | ![Vision GT 前臉與輪轂標識](docs/screenshots/20_vgt_logos_front.png) | ![Vision GT 車尾與鯊魚鰭標識](docs/screenshots/21_vgt_logos_rear.png) |

### Vision GT 專屬文案與特效視圖

- **外觀設計 / 車身**：更換為「『由風塑形』的純電動智能概念超跑」介紹，並將 3D 尺寸標尺調整為實車參數（車長 `4734mm`、車寬 `2077mm`、車高 `1071mm`、車重 `1969kg`），掃描角標依低趴車身高度進行了貼合下移。
- **空氣動力學**：核心數據更新為 `4.1` 氣動效率評級（風阻係數 `Cd 0.29` / 下壓力 `-1.2`）與主動尾流控制系統介紹；進入動畫後車身材質漸隱並切換至全息線框流場輪廓，保留環形紅色尾燈軌跡，風線沿超跑輪廓順滑繞流。
- **概念架構 / 3D 城市雷達**：展示純電四驅 `2010HP`、主動尾流控制、光環尾燈風道、磁吸低風阻輪轂及 Sofa Racer 繭形環抱座艙與 Xiaomi MiMo 智能生態，並接入全車型統一的新版 3D 城市點雲雷達探測場景。

| 車身尺寸與參數標註 | 全息流線與氣動輪廓 | 概念架構 3D 城市點雲雷達 |
| :---: | :---: | :---: |
| ![Vision GT 車身尺寸](docs/screenshots/22_vgt_body_size.png) | ![Vision GT 空氣動力學](docs/screenshots/23_vgt_aero.png) | ![Vision GT 3D 城市雷達](docs/screenshots/24_vgt_radar_city.png) |

---

## 核心互動模式（SU7 Ultra 範例）

### 1. 車身尺寸標註（Body）

切到「車身」標籤後，點擊「查看車身」或長按畫面 / 按下空格鍵，鏡頭會拉到標準側視並順次打出光影掃描線和尺寸標尺：車長 `5115mm`（帶大尾翼參數）、車寬 `1970mm`、車高 `1465mm`、軸距 `3000mm`。動畫期間隨時能滾輪放大看輪轂或尾翼細節。

![SU7 Ultra 車身尺寸與特徵線](docs/screenshots/08_ultra_body_size.png)

### 2. 空氣動力學與風阻（Aerodynamics）

「風阻」板塊改成了 SU7 Ultra 對應的大前鏟 + U 型風刀介紹，核心數據換為 `285kg 最大下壓力`。進入動畫後車身材質會平滑半透隱去，突出車頭到車尾的藍色氣流線軌跡；警車塗裝模式下車頂警燈也會一起隱形，不遮擋流線。

![SU7 Ultra 空氣動力學流線](docs/screenshots/09_ultra_aero.png)

### 3. 3D 城市點雲雷達探測（3D LiDAR Radar）

「雷達」板塊展示 Xiaomi HAD 端到端全場景智駕（雙 Orin 508 TOPS、1 顆光達、11 顆攝影機、3 顆毫米波雷達、12 顆超聲波雷達；Vision GT 模式下對應展示 `2010HP` 與概念架構）。進入動畫後現已全面升級為 **3D 城市點雲雷達探測場景**：
- **立體粒子城市街景**：道路兩側分佈錯落有致的粒子高層建築、路燈桿、電線桿與綠植點雲，周圍穿插行駛與停泊的多台車輛模型。
- **雷達掃描波紋與建築爬升**：車頂向四周路面發射覆蓋全場景的雷射雷達網格波紋，脈衝波抵達建築物立面後會沿著樓體向上縱向蔓延爬升，並配以真實雷達探測脈衝音效。
- **全向自由拖拽視角**：全介面取消縱向角度限位與自動回正，支援滑鼠或觸控自由 360° 橫縱拖拽俯仰與滾輪無級縮放。

![SU7 Ultra 新版 3D 城市點雲雷達](docs/screenshots/10_ultra_radar_3d.png)

### 4. 拍照模式（Photo Mode，快捷鍵 `P`）

在側邊欄點擊「進入照相模式」或直接按下鍵盤 `P` 鍵後，頁面上的標題、右側導航、右下角按鈕以及底部色盤都會全部隱藏，此時可以自由旋轉構圖、雙指或滾輪變焦、按空格看動畫；下方只留下一個輕量控制條，點相機按鈕直接儲存目前 WebGL 畫面為本機圖片，點退出或再按 `P` 回到正常介面。

![拍照模式無遮擋構圖](docs/screenshots/11_photo_mode.png)

### 5. 第一人稱駕駛員視角（First-Person View，快捷鍵 `V`）

在側邊欄點擊「切換第一視角」或直接按下鍵盤 `V` 鍵，鏡頭會平滑切入主駕座椅方向盤正前方（支援 `SU7 2024` 與 `SU7 Ultra 2025` 兩款車型）。進入後自動隱藏螢幕中間標題正文、底部色盤與角標，只保留右側 `SU7 / 車身 / 風阻 / 雷達` 四個頁面切換按鈕與左上角選單按鈕；拖拽畫面可環顧方向盤、中控螢幕與車窗外景，滾輪或雙指捏合可調整駕駛艙視野（FOV），再次點擊按鈕或按 `V` 即可切回原視角。

| SU7 2024 主駕正前方 | SU7 2024 環顧中控與副駕 | SU7 Ultra 2025 碳纖維方向盤 |
| :---: | :---: | :---: |
| ![SU7 第一人稱主駕視角](docs/screenshots/15_fpv_su7_driver.png) | ![SU7 第一人稱環顧中控](docs/screenshots/16_fpv_su7_console.png) | ![SU7 Ultra 第一人稱駕駛位](docs/screenshots/17_fpv_ultra_driver.png) |

---

## 側邊欄與車型切換

點擊頁面左上角的圓形選單按鈕，會展開和底部色盤風格一致的半透明毛玻璃側邊欄。裡面放了 `SU7`、`SU7 Ultra` 與 `Vision GT` 三款車型的實車徽標卡片，點對應按鈕就能即時切換；下方提供「切換第一視角（`V`）」、「進入動畫（`空格/長按`）」以及「進入照相模式（`P`）」三個功能按鈕。

![左上角側邊欄與三車型切換](docs/screenshots/01_sidebar_menu.png)

## Xiaomi SU7 2024（標準版與白底警車版）

如果喜歡經典款 SU7 造型，可以在側邊欄切回 `XIAOMI SU7 2024`。裡面保留了原版全部車身配色和一套純白底漆版本的公安警車塗裝（藏藍+明黃腰線、無前蓋風道開孔的純白機蓋），同樣帶有車頂警燈、警笛音效和完整四套互動視角。

| 警車版總覽 | 車身尺寸光影 |
| :---: | :---: |
| ![SU7 2024 警車總覽](docs/screenshots/police-overview.png) | ![SU7 2024 車身動畫](docs/screenshots/police-body.png) |

| 隱身風阻流線 | 新版 3D 城市點雲雷達 |
| :---: | :---: |
| ![SU7 2024 風阻流線](docs/screenshots/police-aero.png) | ![SU7 2024 警車新版 3D 雷達](docs/screenshots/police-radar.png) |

---

## 鍵鼠與觸控操作

| 操作 | 桌面端（滑鼠 / 鍵盤） | 行動端（觸控螢幕） |
| :--- | :--- | :--- |
| **旋轉視角** | 左鍵全向自由拖拽（橫縱無死角） | 單指全向滑動 |
| **縮放鏡頭** | 滑鼠滾輪（所有模式含動畫均可） | 雙指捏合縮放 |
| **切換場景** | 右側導航欄 `SU7 / 車身 / 風阻 / 雷達` 或滾動滾輪 | 點擊右側導航欄或上下滑動 |
| **觸發 / 退出展示動畫** | 按 `Space`（空格鍵）、長按畫面或點擊側邊欄按鈕 | 長按螢幕或點擊右下角動作按鈕 |
| **切換車型 / 第一視角 / 拍照** | 左上角選單按鈕展開側邊欄（`V` 切換第一視角，`P` 拍照模式） | 點擊左上角選單按鈕（側邊欄支援上下滾動） |
| **第一視角內環顧 / 變焦** | 左鍵拖拽環顧座艙，滾輪調整視野 FOV | 單指拖拽環顧座艙，雙指捏合調整 FOV |
| **切換漆面 / 警車塗裝** | 底部色盤圖示（最右側警徽圖示為警車版） | 點擊底部色盤圖示 |

---

## 更新內容一覽

1. **三車型即時切換**：左上角毛玻璃側邊欄支援在 `XIAOMI SU7 2024`、`XIAOMI SU7 Ultra 2025` 與 `XIAOMI Vision GT` 之間隨時切換，不需要重新整理頁面，並整合第一視角（`V`）、動畫開關（`空格/長按`）與照相模式（`P`）快捷鍵。
2. **Xiaomi Vision GT 概念超跑實裝**：補齊前機蓋復用 SU7 的 3D 立體 `mi` 徽標、車頂鯊魚鰭雙面 `VISION GT` 與紅色氣動邊條、四輪橫樑 `xiaomi` 字標、車尾涵道 `xiaomi` 字標，以及配套的車身參數、全息風洞流線與概念架構展示。
3. **SU7 Ultra 三款配色/塗裝**：
   - **閃電黃**（原型車套件，帶碳纖維大尾翼、車門拉花與黃色卡鉗）
   - **太空銀**（量產版車身，單獨做了 GLB 輕量化壓縮以便靜態託管）
   - **警車塗裝**（基於太空銀漆面按實車比例手工對齊 UV，避開雙風道開孔，配可閃爍車頂警燈與警笛音訊）
4. **SU7 Ultra 專屬文案與參數**：首頁金色徽標、車身尺寸標尺（`1465mm / 3000mm / 5115mm / 1970mm`）、空氣動力學展示（`285kg 最大下壓力`）、Xiaomi HAD 智駕感測器介面均按 Ultra 參數單獨做了替換，原版 SU7 文案保持原樣。
5. **全新 3D 城市點雲雷達與全向拖拽**：重做了雷達演示場景，加入粒子高樓、路燈、電線桿、周邊車流與沿樓體縱向爬升的掃描波紋及脈衝音效；並解除全頁面視角縱向限位與回正鎖定，各模式均支援橫縱絲滑拖拽與滾輪縮放。
6. **拍照模式（`P`）與第一視角（`V`）**：照相模式一鍵隱藏全部干擾介面並匯出高畫質 PNG 原圖；第一視角直接切入主駕方向盤正前方（支援拖拽環顧與滾輪調整 FOV）。
7. **行動端觸控適配**：支援雙指捏合縮放、長按觸發動畫、側邊欄直向滑動與橫屏建議手勢提示。

---

## 本機執行與 Wallpaper Engine

專案是純靜態資源，入口在 `su7/index.html`，不需要額外安裝 Node 依賴或跑打包指令。

### 本機預覽

```bash
git clone https://github.com/Zihium/su7-3D.git
cd su7-3D
python -m http.server 8765
```

瀏覽器開啟 `http://127.0.0.1:8765/su7/index.html` 即可（注意需透過本機 HTTP 服務開啟，直接雙擊 `file://` 會受瀏覽器跨網域策略限制無法載入 `.glb` 模型）。

### 作為動態桌布使用（Wallpaper Engine）

專案已內建完整的 Wallpaper Engine 網頁桌布工程設定（[su7/project.json](su7/project.json) 與預覽圖 [su7/preview.jpg](su7/preview.jpg)），在 Wallpaper Engine 中選擇「開啟桌布」->「開啟離線桌布」並選中 `su7/project.json`（或填寫線上網址 `https://su7-3d.pages.dev/`）即可使用，支援在 Wallpaper Engine 右側屬性欄即時調節：
- 車型選擇（`SU7 2024` / `SU7 Ultra 2025`）與對應全部車漆/警車塗裝
- 展示視角（總覽 / 車身 / 風阻 / 雷達）與第一人稱駕駛員視角開關
- **純淨桌布模式**（隱藏全部介面按鈕與文字）、**待機自動緩慢環繞**與環繞速度
- 展示動畫開關、警車車頂警燈/警笛開關、自動隱藏網頁雙層圓點游標及全螢幕應用自動暫停靜音

![Wallpaper Engine 時間桌布模式效果](docs/screenshots/18_wallpaper_engine_clock.jpg)

---

## 一鍵部署

所有模型資源已經壓縮控制在單檔 25 MiB 以內，可直接部署到主流靜態託管平台：

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/Zihium/su7-3D)
[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/Zihium/su7-3D)
[![Deploy to Cloudflare Pages](https://img.shields.io/badge/Deploy%20to-Cloudflare%20Pages-F38020?style=for-the-badge&logo=cloudflarepages&logoColor=white)](https://dash.cloudflare.com/?to=/:account/pages/new/provider/github)

> 部署設定中如果要求填寫根目錄（Root Directory），填 `su7` 即可，建置命令留空。

---

## 模型來源與輕量化壓縮實作

- **模型壓縮與輕量化方案**：
  - 原始 GLB 資產中超過 21–23 MB 為未壓縮的 `Float32` 幾何頂點與拓撲緩衝資料。本專案在保留全部原有材質節點（含 `KHR_materials_clearcoat`、`KHR_materials_transmission`、`KHR_materials_specular`）及 `EXT_texture_webp` 紋理編碼的基礎上，對全部三角網格圖元（Primitive）實施了基於 **`KHR_draco_mesh_compression`** 的高精度有損量化編碼：
    - 頂點位置（`POSITION`）：**14-bit** 量化精度
    - 頂點法線（`NORMAL`）：**10-bit** 量化精度
    - 紋理座標（`TEXCOORD_0`）：**12-bit** 量化精度
  - 同時重構 GLB 二進位塊（Binary Chunk）與 `accessor` / `bufferView` 索引映射，剔除冗餘未壓縮幾何緩衝，使瀏覽器端透過 WebAssembly Draco 解碼器即時還原高精度曲面細節：
    - `sm_car_ultra.glb`：**23.64 MB → 3.68 MB**（體積縮減 **84.5%**）
    - `sm_car_ultra_silver.glb`：**24.85 MB → 3.15 MB**（體積縮減 **87.3%**）
    - `sm_vision_gt.glb`：經同等 Draco 高精度量化壓縮控制在 **2.61 MB**

---

## 專案參考與致謝

- 本專案源自 **Gamemcu** 團隊專案
- 原影片位址：[bilibili.com/video/BV18x4y1m7Km](https://www.bilibili.com/video/BV18x4y1m7Km/?spm_id_from=333.1387.upload.video_card.click)
- 原團隊網站：[www.gamemcu.com](https://www.gamemcu.com)
- **SU7 Ultra 3D 模型來源**：感謝 Sketchfab 創作者 **ddiaz-design** 提供的模型資產
- 主頁位址：[https://sketchfab.com/ddiaz-design](https://sketchfab.com/ddiaz-design)

---

## 版權聲明

本專案（含 Three.js 場景程式碼、互動邏輯與全部警車塗裝貼圖）版權歸作者所有。

- **使用時請註明來源**：轉載、引用、二次分發或修改後發布，請保留倉庫連結 [github.com/Zihium/su7-3D](https://github.com/Zihium/su7-3D) 與作者署名。
- **SU7 Ultra 警車塗裝為本人原創**：`docs/screenshots` 中展示的 Ultra 警車整車貼圖（機蓋 `警察 POLICE` 標識、藏藍斜向腰線、警徽與 `公安` 字樣、藍黃雙色延伸條紋、車頂警示燈燈罩配色）由本專案作者獨立繪製並手工對齊 UV，未使用任何第三方現成塗裝素材。
- **第三方資產**：SU7 Ultra 3D 模型來自 Sketchfab 創作者 **ddiaz-design**，版權歸原作者；SU7 原始專案源自 **Gamemcu** 團隊。本專案僅對模型做了幾何壓縮與材質重建，模型版權不隨本專案轉移。
- **商業使用**：商業展示、線下展覽或整合進付費產品前，請先聯繫作者取得書面授權。

### 贊助支持

如果這個專案對你有幫助，歡迎請作者喝杯咖啡，感謝每一份支持。

| 微信支付 | 支付寶 |
| :---: | :---: |
| <img src="docs/sponsor/wechat-pay.png" width="300" alt="微信收款碼"> | <img src="docs/sponsor/alipay.jpg" width="300" alt="支付寶收款碼"> |
