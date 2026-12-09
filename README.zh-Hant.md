# Xiaomi SU7 / SU7 Ultra 3D 網頁展廳（含警車塗裝）

[English](README.en.md) | [简体中文](README.md) | [**繁體中文**](README.zh-Hant.md) | [Русский](README.ru.md) | [Español](README.es.md) | [한국어](README.ko.md) | [日本語](README.ja.md)

以 Three.js 製作的純前端小米汽車 3D 展示頁面。最早基於 [Gamemcu](https://www.bilibili.com/video/BV18x4y1m7Km/?spm_id_from=333.1387.upload.video_card.click) 版 SU7 重構了一套中國公安警車塗裝，陸續新增了 **Xiaomi SU7 Ultra** 整車模型、三種車身塗裝（閃電黃 / 太空銀 / 警車版）、側邊車型切換、拍照模式和手機端手勢操作等功能。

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

## 核心互動模式（SU7 Ultra 範例）

### 1. 車身尺寸標註（Body）

切到「車身」標籤後，點擊「查看車身」或長按畫面 / 按下空格鍵，鏡頭會拉到標準側視並順次打出光影掃描線和尺寸標尺：車長 `5115mm`（帶大尾翼參數）、車寬 `1970mm`、車高 `1465mm`、軸距 `3000mm`。動畫期間隨時能滾輪放大看輪轂或尾翼細節。

![SU7 Ultra 車身尺寸與特徵線](docs/screenshots/08_ultra_body_size.png)

### 2. 空氣動力學與風阻（Aerodynamics）

「風阻」板塊改成了 SU7 Ultra 對應的大前鏟 + U 型風刀介紹，核心數據換為 `285kg 最大下壓力`。進入動畫後車身材質會平滑半透隱去，突出車頭到車尾的藍色氣流線軌跡；警車塗裝模式下車頂警燈也會一起隱形，不遮擋流線。

![SU7 Ultra 空氣動力學流線](docs/screenshots/09_ultra_aero.png)

### 3. 3D 雷達探測（3D Radar）

「雷達」板塊展示 Xiaomi HAD 端到端全場景智駕（雙 Orin 508 TOPS、1 顆光達、11 顆攝影機、3 顆毫米波雷達、12 顆超聲波雷達）。進入演示動畫後，可以用滑鼠直接拖拽調整 3D 俯仰角度，也能滾輪縮放查看路面標線、周圍車輛模型和地面擴散的掃描波紋。

![SU7 Ultra 雷達 3D 探測視角](docs/screenshots/10_ultra_radar_3d.png)

### 4. 拍照模式（Photo Mode）

在側邊欄點擊「進入照相模式」後，頁面上的標題、右側導航、右下角按鈕以及底部色盤都會全部隱藏，此時可以自由旋轉構圖、雙指或滾輪變焦、按空格看動畫；下方只留下一個輕量控制條，點相機按鈕直接儲存目前 WebGL 畫面為本機圖片，點退出回到正常介面。

![拍照模式無遮擋構圖](docs/screenshots/11_photo_mode.png)

### 5. 第一人稱駕駛員視角（First-Person View，快捷鍵 `V`）

在側邊欄點擊「切換第一視角」或直接按下鍵盤 `V` 鍵，鏡頭會平滑切入主駕座椅方向盤正前方（支援 `SU7 2024` 與 `SU7 Ultra 2025` 兩款車型）。進入後自動隱藏螢幕中間標題正文、底部色盤與角標，只保留右側 `SU7 / 車身 / 風阻 / 雷達` 四個頁面切換按鈕與左上角選單按鈕；拖拽畫面可環顧方向盤、中控螢幕與車窗外景，滾輪或雙指捏合可調整駕駛艙視野（FOV），再次點擊按鈕或按 `V` 即可切回原視角。

| SU7 2024 主駕正前方 | SU7 2024 環顧中控與副駕 | SU7 Ultra 2025 碳纖維方向盤 |
| :---: | :---: | :---: |
| ![SU7 第一人稱主駕視角](docs/screenshots/15_fpv_su7_driver.png) | ![SU7 第一人稱環顧中控](docs/screenshots/16_fpv_su7_console.png) | ![SU7 Ultra 第一人稱駕駛位](docs/screenshots/17_fpv_ultra_driver.png) |

---

## 側邊欄與車型切換

點擊頁面左上角的圓形選單按鈕，會展開和底部色盤風格一致的半透明毛玻璃側邊欄。裡面放了 SU7 與 SU7 Ultra 的實車徽標卡片，點對應按鈕就能切換模型，下方是拍照模式入口。

![左上角側邊欄與雙車型切換](docs/screenshots/01_sidebar_menu.png)

## Xiaomi SU7 2024（標準版與白底警車版）

如果喜歡經典款 SU7 造型，可以在側邊欄切回 `XIAOMI SU7 2024`。裡面保留了原版全部車身配色和一套純白底漆版本的公安警車塗裝（藏藍+明黃腰線、無前蓋風道開孔的純白機蓋），同樣帶有車頂警燈、警笛音效和完整四套互動視角。

| 警車版總覽 | 車身尺寸光影 |
| :---: | :---: |
| ![SU7 2024 警車總覽](docs/screenshots/police-overview.png) | ![SU7 2024 車身動畫](docs/screenshots/police-body.png) |

| 隱身風阻流線 | 雷達 3D 拖拽視角 |
| :---: | :---: |
| ![SU7 2024 風阻流線](docs/screenshots/police-aero.png) | ![SU7 2024 雷達視角](docs/screenshots/police-radar.png) |

---

## 鍵鼠與觸控操作

| 操作 | 桌面端（滑鼠 / 鍵盤） | 行動端（觸控螢幕） |
| :--- | :--- | :--- |
| **旋轉視角** | 左鍵拖拽 | 單指滑動 |
| **縮放鏡頭** | 滑鼠滾輪（所有模式含動畫均可） | 雙指捏合縮放 |
| **切換場景** | 右側導航欄 `SU7 / 車身 / 風阻 / 雷達` 或滾動滾輪 | 點擊右側導航欄或上下滑動 |
| **觸發 / 退出展示動畫** | 按 `Space`（空格鍵）或長按畫面 | 長按螢幕或點擊右下角動作按鈕 |
| **切換車型 / 拍照 / 第一視角** | 左上角選單按鈕展開側邊欄（按 `V` 快捷切換第一視角） | 點擊左上角選單按鈕 |
| **第一視角內環顧 / 變焦** | 左鍵拖拽環顧座艙，滾輪調整視野 FOV | 單指拖拽環顧座艙，雙指捏合調整 FOV |
| **切換漆面 / 警車塗裝** | 底部色盤圖示（最右側警徽圖示為警車版） | 點擊底部色盤圖示 |

---

## 更新內容一覽

1. **雙車型即時切換**：左上角毛玻璃側邊欄支援在 `XIAOMI SU7 2024` 與 `XIAOMI SU7 Ultra 2025` 之間來回切換，不需要重新整理頁面。
2. **SU7 Ultra 三款配色/塗裝**：
   - **閃電黃**（原型車套件，帶碳纖維大尾翼、車門拉花與黃色卡鉗）
   - **太空銀**（量產版車身，單獨做了 GLB 輕量化壓縮以便靜態託管）
   - **警車塗裝**（基於太空銀漆面按實車比例手工對齊 UV，避開雙風道開孔，配可閃爍車頂警燈與警笛音訊）
3. **SU7 Ultra 專屬文案與參數**：首頁金色徽標、車身尺寸標尺（`1465mm / 3000mm / 5115mm / 1970mm`）、空氣動力學展示（`285kg 最大下壓力`）、Xiaomi HAD 智駕感測器介面均按 Ultra 參數單獨做了替換，原版 SU7 文案保持原樣。
4. **拍照模式**：側邊欄一鍵隱藏所有 UI、標題和導航欄，只保留乾淨畫面和底部快門/退出欄，點一下直接匯出 PNG 原圖。
5. **雷達 3D 視角 & 滾輪縮放**：原版雷達介面只能死板俯視，改成了可拖拽旋轉、可滾輪縮放的 3D 視角；車身和風阻動畫裡同樣支援隨時滾輪縮放。
6. **行動端觸控適配**：補全了雙指捏合縮放與長按觸發動畫邏輯，手機直向/橫向或折疊螢幕也能正常看車。
7. **第一人稱駕駛員視角（快捷鍵 `V`）**：側邊欄新增「切換第一視角」按鈕（也支援按 `V` 一鍵切換），鏡頭直接切入主駕方向盤正前方，隱藏螢幕中間文字，僅保留右側四個頁面切換按鈕，支援拖拽環顧駕駛艙與滾輪/雙指調整視野。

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

專案已內建完整的 Wallpaper Engine 網頁桌布工程設定（`su7/project.json` 與預覽圖 `su7/preview.jpg`）。在 Wallpaper Engine 中選擇「開啟桌布」->「開啟離線桌布」並選中 `su7/project.json`（或填寫線上網址 `https://su7-3d.pages.dev/`）即可使用。

在 Wallpaper Engine 右側屬性欄可即時調節：

| 屬性 | 類型 | 說明 |
| :--- | :--- | :--- |
| 車型選擇 | 下拉 | `XIAOMI SU7 2024` 與 `XIAOMI SU7 Ultra 2025` 即時切換 |
| SU7 2024 塗裝 | 下拉 | 海灣藍 / 雅灰 / 寒武岩灰 / 霞光紫 / 熔岩橙 / 檸檬黃 / 警車塗裝 / 經典白 / Cat 塗裝（僅車型為 SU7 2024 時顯示） |
| SU7 Ultra 塗裝 | 下拉 | 閃電黃 / 太空銀 / 警車塗裝（僅車型為 SU7 Ultra 2025 時顯示） |
| 展示視角 | 下拉 | 首頁總覽 / 車身尺寸 / 空氣動力學（風阻）/ 智慧駕駛（3D 雷達） |
| 第一人稱駕駛員視角（`V`） | 開關 | 鏡頭直接切入主駕方向盤正前方 |
| 純淨桌布模式 | 開關 | 隱藏全部介面按鈕與文字，只留車輛畫面 |
| 待機自動緩慢環繞 | 開關 | 無操作時鏡頭自動緩慢環繞車身 |
| 環繞速度 | 滑桿 | `0.10` – `2.00`，僅在開啟自動環繞後可調 |
| 開啟展示動畫 | 開關 | 等同於頁面上按空白鍵 / 長按畫面 |
| 警車車頂警燈 | 開關 | 僅警車塗裝生效 |
| 警車警笛音效 | 開關 | 僅警車塗裝生效 |
| 顯示網頁圓點游標 | 開關 | 預設關閉，即自動隱藏網頁的雙層圓點游標 |

桌布不接管網頁音訊處理；當有其他應用程式全螢幕執行時，Wallpaper Engine 會自動暫停桌布並靜音，切回桌面後自動恢復。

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
