# Xiaomi SU7 / SU7 Ultra / Vision GT 3D 网页展厅（含警车涂装）

[English](README.en.md) | [**简体中文**](README.md) | [繁體中文](README.zh-Hant.md) | [Русский](README.ru.md) | [Español](README.es.md) | [한국어](README.ko.md) | [日本語](README.ja.md)

基于 Three.js 做的纯前端小米汽车 3D 展示页面。最早是在 [Gamemcu](https://www.bilibili.com/video/BV18x4y1m7Km/?spm_id_from=333.1387.upload.video_card.click) 版 SU7 基础上重构了一套中国公安警车涂装，后来陆续把 **Xiaomi SU7 Ultra**（闪电黄 / 太空银 / 警车版）、**Xiaomi Vision Gran Turismo** 概念超跑、城市点云 3D 雷达场景、侧边三车型切换、第一视角（`V`）、拍照模式（`P`）和手机端手势操作都加了进来。

**在线体验**：https://su7-3d.pages.dev/

**Wallpaper Engine 动态壁纸**：https://steamcommunity.com/sharedfiles/filedetails/?id=3852326714

---

## Xiaomi SU7 Ultra 2025 多配色展示

底部色盘在 SU7 Ultra 模式下提供三套外观：**闪电黄**、**太空银** 和 **警车涂装**。

### 1. 闪电黄（Lightning Yellow）

保留了 Ultra 原型车经典的亮黄色车漆、前机盖贯穿式拉花、侧面 `Ultra` 标识、黄色刹车卡钳以及固定式碳纤维大尾翼，首页标题采用官方金色 `Ultra` 徽标并配合「巅峰性能 科技轿车」副标题。

| 左前 45° 外观 | 尾部与碳纤维大尾翼 |
| :---: | :---: |
| ![SU7 Ultra 闪电黄左前视角](docs/screenshots/02_ultra_yellow_front.png) | ![SU7 Ultra 闪电黄车尾视角](docs/screenshots/03_ultra_yellow_rear.png) |

### 2. 太空银（Space Silver）

量产版太空银金属漆面在不同角度的棚拍光影下反光质感比较细腻，银灰底色搭配黑色下包围与大尾翼，切回该涂装时会自动收起警灯和警笛控制按钮。

| 前侧视角 | 正侧身线条 | 车尾视角 |
| :---: | :---: | :---: |
| ![SU7 Ultra 太空银前侧](docs/screenshots/12_ultra_silver_front.png) | ![SU7 Ultra 太空银正侧](docs/screenshots/13_ultra_silver_side.png) | ![SU7 Ultra 太空银车尾](docs/screenshots/14_ultra_silver_rear.png) |

### 3. SU7 Ultra 警车涂装

以太空银漆面为底重新绘制的整车贴图：
- **机盖**：`警察 POLICE` 字样居中放在前机盖下方平整区域，专门避开了 Ultra 前机盖的双风道开孔，不会文字变形或被切掉。
- **车身侧面**：藏蓝斜向腰线包覆前翼子板与侧裙，车门放了警徽和 `公安` 字样，后翼子板配蓝黄双色延伸条纹；左右两侧分别映射，不会出现镜像反字。
- **车顶警灯与声光控制**：复用了红/白/蓝三段透明灯罩与内部 LED 模组，切到警车涂装后右下角会出现 `警灯` 和 `警笛` 两个快捷按钮。警灯打开时会把红蓝光斑实时投射到车身和地面上；警笛采用真实警笛音频，支持淡入淡出和随镜头远近调节音量，进各个动画模式时会自动联动开启。

| 前 45° 与机盖标识 | 正侧面警徽与腰线 |
| :---: | :---: |
| ![SU7 Ultra 警车涂装前侧](docs/screenshots/04_ultra_police_front.png) | ![SU7 Ultra 警车涂装侧面](docs/screenshots/05_ultra_police_side.png) |

| 后 45° 与尾灯细节 | 高角度俯视顶灯与机盖 |
| :---: | :---: |
| ![SU7 Ultra 警车涂装车尾](docs/screenshots/06_ultra_police_rear.png) | ![SU7 Ultra 警车涂装俯视](docs/screenshots/07_ultra_police_top.png) |

---

## Xiaomi Vision Gran Turismo（概念超跑）

在侧边栏点击「**XIAOMI VISION GT 概念超跑**」即可切换至纯电概念超跑模型，首页采用专属横向双拼字标与「风与智慧共同塑形的终极跑车」副标题，并按实车细节补全了四处高精度车身标识：
- **前机盖 `mi` 立体徽标**：直接复用小米 SU7 车型的真实 3D 立体徽标（经 `Int16` 量化属性还原为高精度 `Float32` 网格并贴合机盖法向倾角），以恰当的雕塑厚度嵌入式立于前唇后方。
- **车顶鲨鱼鳍 `VISION GT` 涂装**：垂直碳纤维尾脊两侧精准贴合双面银灰 `VISION` 与红白 `GT` 徽标，顶部沿脊线至后缘延伸红色空气动力学饰条。
- **低风阻轮毂横梁 `xiaomi` 字标**：四只静止式碳纤维空气动力学轮盖的中央横梁右侧均配有金属拉丝质感 `xiaomi` 字标，随行进动画保持横梁水平姿态。
- **车尾气流涵道 `xiaomi` 字标**：镶嵌于环形星环尾灯中央的垂直碳纤维涵道立面，与底部扩散器及尾灯轮廓融为一体。

| 实车外观与首页字标 | 前机盖 `mi` 徽标与轮毂横梁标识 | 尾部 `VISION GT` 鲨鱼鳍与涵道字标 |
| :---: | :---: | :---: |
| ![Vision GT 总览](docs/screenshots/19_vgt_overview.png) | ![Vision GT 前脸与轮毂标识](docs/screenshots/20_vgt_logos_front.png) | ![Vision GT 车尾与鲨鱼鳍标识](docs/screenshots/21_vgt_logos_rear.png) |

### Vision GT 专属文案与特效视图

- **外观设计 / 车身**：更换为「“由风塑形”的纯电动智能概念超跑」介绍，并将 3D 尺寸标尺调整为实车参数（车长 `4734mm`、车宽 `2077mm`、车高 `1071mm`、车重 `1969kg`），扫描角标按低趴车身高度做了贴合下移。
- **空气动力学**：核心数据更新为 `4.1` 气动效率评级（风阻系数 `Cd 0.29` / 下压力 `-1.2`）与主动尾流控制系统介绍；进入动画后车身材质渐隐并切换至全息线框流场轮廓，保留环形红色尾灯轨迹，风线沿超跑轮廓顺滑绕流。
- **概念架构 / 3D 城市雷达**：展示纯电四驱 `2010HP`、主动尾流控制、光环尾灯风道、磁吸低风阻轮毂及 Sofa Racer 茧形环抱座舱与 Xiaomi MiMo 智能生态，并接入全车型统一的新版 3D 城市点云雷达探测场景。

| 车身尺寸与参数标注 | 全息流线与气动轮廓 | 概念架构 3D 城市点云雷达 |
| :---: | :---: | :---: |
| ![Vision GT 车身尺寸](docs/screenshots/22_vgt_body_size.png) | ![Vision GT 空气动力学](docs/screenshots/23_vgt_aero.png) | ![Vision GT 3D 城市雷达](docs/screenshots/24_vgt_radar_city.png) |

---

## 核心交互模式（SU7 Ultra 示例）

### 1. 车身尺寸标注（Body）

切到「车身」标签后，点击「查看车身」或长按画面 / 按下空格键，镜头会拉到标准侧视并顺次打出光影扫描线和尺寸标尺：车长 `5115mm`（带大尾翼参数）、车宽 `1970mm`、车高 `1465mm`、轴距 `3000mm`。动画期间随时能滚轮放大看轮毂或尾翼细节。

![SU7 Ultra 车身尺寸与特征线](docs/screenshots/08_ultra_body_size.png)

### 2. 空气动力学与风阻（Aerodynamics）

「风阻」板块改成了 SU7 Ultra 对应的大前铲 + U 型风刀介绍，核心数据换为 `285kg 最大下压力`。进入动画后车身材质会平滑半透隐去，突出车头到车尾的蓝色气流线轨迹；警车涂装模式下车顶警灯也会一起隐形，不遮挡流线。

![SU7 Ultra 空气动力学流线](docs/screenshots/09_ultra_aero.png)

### 3. 3D 城市点云雷达探测（3D LiDAR Radar）

「雷达」板块展示 Xiaomi HAD 端到端全场景智驾（双 Orin 508 TOPS、1 颗激光雷达、11 颗摄像头、3 颗毫米波雷达、12 颗超声波雷达；Vision GT 模式下对应展示 `2010HP` 与概念架构）。进入动画后现已全面升级为 **3D 城市点云雷达探测场景**：
- **立体粒子城市街景**：道路两侧分布错落有致的粒子高层建筑、路灯杆、电线杆与绿植点云，周围穿插行驶与停泊的多台车辆模型。
- **雷达扫描波纹与建筑爬升**：车顶向四周路面发射覆盖全场景的激光雷达网格波纹，脉冲波抵达建筑物立面后会沿着楼体向上纵向蔓延爬升，并配以真实激光雷达探测脉冲音效。
- **全向自由拖拽视角**：全界面取消纵向角度限位与自动回正，支持鼠标或触控自由 360° 横纵拖拽俯仰以及滚轮无级缩放。

![SU7 Ultra 新版 3D 城市点云雷达](docs/screenshots/10_ultra_radar_3d.png)

### 4. 拍照模式（Photo Mode，快捷键 `P`）

在侧边栏点击「进入照相模式」或直接按下键盘 `P` 键后，页面上的标题、右侧导航、右下角按钮以及底部色盘都会全部隐藏，此时可以自由旋转构图、双指或滚轮变焦、按空格看动画；下方只留下一个轻量控制条，点相机按钮直接保存当前 WebGL 画面为本地图片，点退出或再按 `P` 回到正常界面。

![拍照模式无遮挡构图](docs/screenshots/11_photo_mode.png)

### 5. 第一人称驾驶员视角（First-Person View，快捷键 `V`）

在侧边栏点击「切换第一视角」或直接按下键盘 `V` 键，镜头会平滑切入主驾座椅方向盘正前方（支持 `SU7 2024` 与 `SU7 Ultra 2025` 两款车型）。进入后自动隐藏屏幕中间标题正文、底部色盘与角标，只保留右侧 `SU7 / 车身 / 风阻 / 雷达` 四个页面切换按钮与左上角菜单按钮；拖拽画面可环顾方向盘、中控屏与车窗外景，滚轮或双指捏合可调整驾驶舱视野（FOV），再次点击按钮或按 `V` 即可切回原视角。

| SU7 2024 主驾正前方 | SU7 2024 环顾中控与副驾 | SU7 Ultra 2025 碳纤维方向盘 |
| :---: | :---: | :---: |
| ![SU7 第一人称主驾视角](docs/screenshots/15_fpv_su7_driver.png) | ![SU7 第一人称环顾中控](docs/screenshots/16_fpv_su7_console.png) | ![SU7 Ultra 第一人称驾驶位](docs/screenshots/17_fpv_ultra_driver.png) |

---

## 侧边栏与车型切换

点击页面左上角的圆形菜单按钮，会展开和底部色盘风格一致的半透明毛玻璃侧边栏。里面放了 `SU7`、`SU7 Ultra` 与 `Vision GT` 三款车型的实车徽标卡片，点对应按钮就能即时切换；下方提供「切换第一视角（`V`）」、「进入动画（`空格/长按`）」以及「进入照相模式（`P`）」三个功能按钮。

![左上角侧边栏与三车型切换](docs/screenshots/01_sidebar_menu.png)
## Xiaomi SU7 2024（标准版与白底警车版）

如果喜欢经典款 SU7 造型，可以在侧边栏切回 `XIAOMI SU7 2024`。里面保留了原版全部车身配色和一套纯白底漆版本的公安警车涂装（藏蓝+明黄腰线、无前盖风道开孔的纯白机盖），同样带有车顶警灯、警笛音效和完整四套交互视角。

| 警车版总览 | 车身尺寸光影 |
| :---: | :---: |
| ![SU7 2024 警车总览](docs/screenshots/police-overview.png) | ![SU7 2024 车身动画](docs/screenshots/police-body.png) |

| 隐身风阻流线 | 新版 3D 城市点云雷达 |
| :---: | :---: |
| ![SU7 2024 风阻流线](docs/screenshots/police-aero.png) | ![SU7 2024 警车新版 3D 雷达](docs/screenshots/police-radar.png) |

---

## 键鼠与触控操作

| 操作 | 桌面端（鼠标 / 键盘） | 移动端（触摸屏） |
| :--- | :--- | :--- |
| **旋转视角** | 左键全向自由拖拽（横纵无死角） | 单指全向滑动 |
| **缩放镜头** | 鼠标滚轮（所有模式含动画均可） | 双指捏合缩放 |
| **切换场景** | 右侧导航栏 `SU7 / 车身 / 风阻 / 雷达` 或滚动滚轮 | 点击右侧导航栏或上下滑动 |
| **触发 / 退出展示动画** | 按 `Space`（空格键）、长按画面或点击侧边栏按钮 | 长按屏幕或点击右下角动作按钮 |
| **切换车型 / 第一视角 / 拍照** | 左上角菜单按钮展开侧边栏（`V` 切换第一视角，`P` 拍照模式） | 点击左上角菜单按钮（侧边栏支持上下滚动） |
| **第一视角内环顾 / 变焦** | 左键拖拽环顾座舱，滚轮调整视野 FOV | 单指拖拽环顾座舱，双指捏合调整 FOV |
| **切换漆面 / 警车皮肤** | 底部色盘图标（最右侧警徽图标为警车版） | 点击底部色盘图标 |

---

## 更新内容一览

1. **三车型即时切换**：左上角毛玻璃侧边栏支持在 `XIAOMI SU7 2024`、`XIAOMI SU7 Ultra 2025` 与 `XIAOMI Vision GT` 之间随时切换，不需要刷新页面，并集成第一视角（`V`）、动画开关（`空格/长按`）与照相模式（`P`）快捷键。
2. **Xiaomi Vision GT 概念超跑实装**：补全前机盖复用 SU7 的 3D 立体 `mi` 徽标、车顶鲨鱼鳍双面 `VISION GT` 与红色气动边条、四轮横梁 `xiaomi` 字标、车尾涵道 `xiaomi` 字标，以及配套的车身参数、全息风洞流线和概念架构展示。
3. **SU7 Ultra 三款配色/涂装**：
   - **闪电黄**（原型车套件，带碳纤维大尾翼、车门拉花与黄色卡钳）
   - **太空银**（量产版车身，单独做了 GLB 轻量化压缩以便静态托管）
   - **警车涂装**（基于太空银漆面按实车比例手工对齐 UV，避开双风道开孔，配可闪烁车顶警灯与警笛音频）
4. **SU7 Ultra 专属文案与参数**：首页金色徽标、车身尺寸标尺（`1465mm / 3000mm / 5115mm / 1970mm`）、空气动力学展示（`285kg 最大下压力`）、Xiaomi HAD 智驾传感器界面均按 Ultra 参数单独做了替换，原版 SU7 文案保持原样。
5. **全新 3D 城市点云雷达与全向拖拽**：重做了雷达演示场景，加入粒子高楼、路灯、电线杆、周边车流与沿楼体纵向爬升的扫描波纹及脉冲音效；并解除全页面视角纵向限位与回正锁定，各模式均支持横纵丝滑拖拽和滚轮缩放。
6. **拍照模式（`P`）与第一视角（`V`）**：照相模式一键隐藏全部干扰界面并导出高清 PNG 原图；第一视角直接切入主驾方向盘正前方（支持拖拽环顾与滚轮调整 FOV）。
7. **移动端触控适配**：支持双指捏合缩放、长按触发动画、侧边栏竖向滑动与横屏建议手势提示。

---

## 本地运行与 Wallpaper Engine

项目是纯静态资源，入口在 `su7/index.html`，不需要额外安装 Node 依赖或跑打包命令。

### 本地预览

```bash
git clone https://github.com/Zihium/su7-3D.git
cd su7-3D
python -m http.server 8765
```

浏览器打开 `http://127.0.0.1:8765/su7/index.html` 即可（注意需通过本地 HTTP 服务打开，直接双击 `file://` 会受浏览器跨域策略限制无法加载 `.glb` 模型）。

### 作为动态壁纸使用（Wallpaper Engine）

项目已内置完整的 Wallpaper Engine 网页壁纸工程配置（[su7/project.json](su7/project.json) 与预览图 [su7/preview.jpg](su7/preview.jpg)），在 Wallpaper Engine 中选择「打开壁纸」->「打开离线壁纸」并选中 `su7/project.json`（或填写在线地址 `https://su7-3d.pages.dev/`）即可使用，支持在 Wallpaper Engine 右侧属性栏实时调节：
- 车型选择（`SU7 2024` / `SU7 Ultra 2025`）与对应全部车漆/警车涂装
- 展示视角（总览 / 车身 / 风阻 / 雷达）与第一人称驾驶员视角开关
- **纯净壁纸模式**（隐藏全部界面按钮与文字）、**待机自动缓慢环绕**与环绕速度
- 展示动画开关、警车车顶警灯/警笛开关、自动隐藏网页双层圆点光标及全屏应用自动暂停静音

![Wallpaper Engine 时间壁纸模式效果](docs/screenshots/18_wallpaper_engine_clock.jpg)

---

## 一键部署

所有模型资源已经压缩控制在单文件 25 MiB 以内，可直接部署到主流静态托管平台：

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/Zihium/su7-3D)
[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/Zihium/su7-3D)
[![Deploy to Cloudflare Pages](https://img.shields.io/badge/Deploy%20to-Cloudflare%20Pages-F38020?style=for-the-badge&logo=cloudflarepages&logoColor=white)](https://dash.cloudflare.com/?to=/:account/pages/new/provider/github)

> 部署配置中如果要求填写根目录（Root Directory），填 `su7` 即可，构建命令留空。

---

## 模型来源与轻量化压缩

- **模型压缩与轻量化方案**：
  - 原始 GLB 资产中超过 21–23 MB 为未压缩的 `Float32` 几何顶点与拓扑缓冲数据。本项目在保留全部原有材质节点（含 `KHR_materials_clearcoat`、`KHR_materials_transmission`、`KHR_materials_specular`）及 `EXT_texture_webp` 纹理编码的基础上，对全部三角网格图元（Primitive）实施了基于 **`KHR_draco_mesh_compression`** 的高精度有损量化编码：
    - 顶点位置（`POSITION`）：**14-bit** 量化精度
    - 顶点法线（`NORMAL`）：**10-bit** 量化精度
    - 纹理坐标（`TEXCOORD_0`）：**12-bit** 量化精度
  - 同时重构 GLB 二进制块（Binary Chunk）与 `accessor` / `bufferView` 索引映射，剔除冗余未压缩几何缓冲，使浏览器端通过 WebAssembly Draco 解码器实时还原高精度曲面细节：
    - `sm_car_ultra.glb`：**23.64 MB → 3.68 MB**（体积缩减 **84.5%**）
    - `sm_car_ultra_silver.glb`：**24.85 MB → 3.15 MB**（体积缩减 **87.3%**）
    - `sm_vision_gt.glb`：经同等 Draco 高精度量化压缩控制在 **2.61 MB**

---

---

## 项目参考与致谢

- 本项目源自 **Gamemcu** 团队项目
- 原视频地址：[bilibili.com/video/BV18x4y1m7Km](https://www.bilibili.com/video/BV18x4y1m7Km/?spm_id_from=333.1387.upload.video_card.click)
- 原团队网站：[www.gamemcu.com](https://www.gamemcu.com)
- **SU7 Ultra 3D 模型来源**：感谢 Sketchfab 创作者 **ddiaz-design** 提供的模型资产
- 主页地址：[https://sketchfab.com/ddiaz-design](https://sketchfab.com/ddiaz-design)

---

## 版权声明

本项目（含 Three.js 场景代码、交互逻辑与全部警车涂装贴图）版权归作者所有。

- **使用时请注明来源**：转载、引用、二次分发或修改后发布，请保留仓库链接 [github.com/Zihium/su7-3D](https://github.com/Zihium/su7-3D) 与作者署名。
- **SU7 Ultra 警车皮肤为本人原创**：`docs/screenshots` 中展示的 Ultra 警车整车贴图（机盖 `警察 POLICE` 标识、藏蓝斜向腰线、警徽与 `公安` 字样、蓝黄双色延伸条纹、车顶警示灯灯罩配色）由本项目作者独立绘制并手工对齐 UV，未使用任何第三方现成涂装素材。
- **第三方资产**：SU7 Ultra 3D 模型来自 Sketchfab 创作者 **ddiaz-design**，版权归原作者；SU7 原始项目源自 **Gamemcu** 团队。本项目仅对模型做了几何压缩与材质重建，模型版权不随本项目转移。
- **商业使用**：商业展示、线下展览或集成进付费产品前，请先联系作者取得书面授权。

### 赞助支持

如果这个项目对你有帮助，欢迎请作者喝杯咖啡，感谢每一份支持。

| 微信支付 | 支付宝 |
| :---: | :---: |
| <img src="docs/sponsor/wechat-pay.png" width="300" alt="微信收款码"> | <img src="docs/sponsor/alipay.jpg" width="300" alt="支付宝收款码"> |
