# Xiaomi SU7 / SU7 Ultra 3D 网页展厅（含警车涂装）

[English](README.en.md) | [**简体中文**](README.md) | [繁體中文](README.zh-Hant.md) | [Русский](README.ru.md) | [Español](README.es.md) | [한국어](README.ko.md) | [日本語](README.ja.md)

基于 Three.js 做的纯前端小米汽车 3D 展示页面。最早是在 [Gamemcu](https://www.bilibili.com/video/BV18x4y1m7Km/?spm_id_from=333.1387.upload.video_card.click) 版SU7 基础上重构了一套中国公安警车涂装，后来又陆陆续续把 **Xiaomi SU7 Ultra** 整车模型、三种车身涂装（闪电黄 / 太空银 / 警车版）、侧边车型切换、拍照模式和手机端手势操作都加了进来。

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

## 核心交互模式（SU7 Ultra 示例）

### 1. 车身尺寸标注（Body）

切到「车身」标签后，点击「查看车身」或长按画面 / 按下空格键，镜头会拉到标准侧视并顺次打出光影扫描线和尺寸标尺：车长 `5115mm`（带大尾翼参数）、车宽 `1970mm`、车高 `1465mm`、轴距 `3000mm`。动画期间随时能滚轮放大看轮毂或尾翼细节。

![SU7 Ultra 车身尺寸与特征线](docs/screenshots/08_ultra_body_size.png)

### 2. 空气动力学与风阻（Aerodynamics）

「风阻」板块改成了 SU7 Ultra 对应的大前铲 + U 型风刀介绍，核心数据换为 `285kg 最大下压力`。进入动画后车身材质会平滑半透隐去，突出车头到车尾的蓝色气流线轨迹；警车涂装模式下车顶警灯也会一起隐形，不遮挡流线。

![SU7 Ultra 空气动力学流线](docs/screenshots/09_ultra_aero.png)

### 3. 3D 雷达探测（3D Radar）

「雷达」板块展示 Xiaomi HAD 端到端全场景智驾（双 Orin 508 TOPS、1 颗激光雷达、11 颗摄像头、3 颗毫米波雷达、12 颗超声波雷达）。进入演示动画后，可以用鼠标直接拖拽调整 3D 俯仰角度，也能滚轮缩放查看路面标线、周围车辆模型和地面扩散的扫描波纹。

![SU7 Ultra 雷达 3D 探测视角](docs/screenshots/10_ultra_radar_3d.png)

### 4. 拍照模式（Photo Mode）

在侧边栏点击「进入照相模式」后，页面上的标题、右侧导航、右下角按钮以及底部色盘都会全部隐藏，此时可以自由旋转构图、双指或滚轮变焦、按空格看动画；下方只留下一个轻量控制条，点相机按钮直接保存当前 WebGL 画面为本地图片，点退出回到正常界面。

![拍照模式无遮挡构图](docs/screenshots/11_photo_mode.png)

### 5. 第一人称驾驶员视角（First-Person View，快捷键 `V`）

在侧边栏点击「切换第一视角」或直接按下键盘 `V` 键，镜头会平滑切入主驾座椅方向盘正前方（支持 `SU7 2024` 与 `SU7 Ultra 2025` 两款车型）。进入后自动隐藏屏幕中间标题正文、底部色盘与角标，只保留右侧 `SU7 / 车身 / 风阻 / 雷达` 四个页面切换按钮与左上角菜单按钮；拖拽画面可环顾方向盘、中控屏与车窗外景，滚轮或双指捏合可调整驾驶舱视野（FOV），再次点击按钮或按 `V` 即可切回原视角。

| SU7 2024 主驾正前方 | SU7 2024 环顾中控与副驾 | SU7 Ultra 2025 碳纤维方向盘 |
| :---: | :---: | :---: |
| ![SU7 第一人称主驾视角](docs/screenshots/15_fpv_su7_driver.png) | ![SU7 第一人称环顾中控](docs/screenshots/16_fpv_su7_console.png) | ![SU7 Ultra 第一人称驾驶位](docs/screenshots/17_fpv_ultra_driver.png) |

---

## 侧边栏与车型切换

点击页面左上角的圆形菜单按钮，会展开和底部色盘风格一致的半透明毛玻璃侧边栏。里面放了 SU7 与 SU7 Ultra 的实车徽标卡片，点对应按钮就能切换模型，下方是拍照模式入口。

![左上角侧边栏与双车型切换](docs/screenshots/01_sidebar_menu.png)
## Xiaomi SU7 2024（标准版与白底警车版）

如果喜欢经典款 SU7 造型，可以在侧边栏切回 `XIAOMI SU7 2024`。里面保留了原版全部车身配色和一套纯白底漆版本的公安警车涂装（藏蓝+明黄腰线、无前盖风道开孔的纯白机盖），同样带有车顶警灯、警笛音效和完整四套交互视角。

| 警车版总览 | 车身尺寸光影 |
| :---: | :---: |
| ![SU7 2024 警车总览](docs/screenshots/police-overview.png) | ![SU7 2024 车身动画](docs/screenshots/police-body.png) |

| 隐身风阻流线 | 雷达 3D 拖拽视角 |
| :---: | :---: |
| ![SU7 2024 风阻流线](docs/screenshots/police-aero.png) | ![SU7 2024 雷达视角](docs/screenshots/police-radar.png) |

---

## 键鼠与触控操作

| 操作 | 桌面端（鼠标 / 键盘） | 移动端（触摸屏） |
| :--- | :--- | :--- |
| **旋转视角** | 左键拖拽 | 单指滑动 |
| **缩放镜头** | 鼠标滚轮（所有模式含动画均可） | 双指捏合缩放 |
| **切换场景** | 右侧导航栏 `SU7 / 车身 / 风阻 / 雷达` 或滚动滚轮 | 点击右侧导航栏或上下滑动 |
| **触发 / 退出展示动画** | 按 `Space`（空格键）或长按画面 | 长按屏幕或点击右下角动作按钮 |
| **切换车型 / 拍照 / 第一视角** | 左上角菜单按钮展开侧边栏（按 `V` 快捷切换第一视角） | 点击左上角菜单按钮 |
| **第一视角内环顾 / 变焦** | 左键拖拽环顾座舱，滚轮调整视野 FOV | 单指拖拽环顾座舱，双指捏合调整 FOV |
| **切换漆面 / 警车皮肤** | 底部色盘图标（最右侧警徽图标为警车版） | 点击底部色盘图标 |

---

## 更新内容一览

1. **双车型即时切换**：左上角毛玻璃侧边栏支持在 `XIAOMI SU7 2024` 与 `XIAOMI SU7 Ultra 2025` 之间来回切换，不需要刷新页面。
2. **SU7 Ultra 三款配色/涂装**：
   - **闪电黄**（原型车套件，带碳纤维大尾翼、车门拉花与黄色卡钳）
   - **太空银**（量产版车身，单独做了 GLB 轻量化压缩以便静态托管）
   - **警车涂装**（基于太空银漆面按实车比例手工对齐 UV，避开双风道开孔，配可闪烁车顶警灯与警笛音频）
3. **SU7 Ultra 专属文案与参数**：首页金色徽标、车身尺寸标尺（`1465mm / 3000mm / 5115mm / 1970mm`）、空气动力学展示（`285kg 最大下压力`）、Xiaomi HAD 智驾传感器界面均按 Ultra 参数单独做了替换，原版 SU7 文案保持原样。
4. **拍照模式**：侧边栏一键隐藏所有 UI、标题和导航栏，只保留干净画面和底部快门/退出栏，点一下直接导出 PNG 原图。
5. **雷达 3D 视角 & 滚轮缩放**：原版雷达界面只能死板俯视，改成了可拖拽旋转、可滚轮缩放的 3D 视角；车身和风阻动画里同样支持随时滚轮缩放。
6. **移动端触控适配**：补全了双指捏合缩放与长按触发动画逻辑，手机竖屏/横屏或折叠屏也能正常看车。
7. **第一人称驾驶员视角（快捷键 `V`）**：侧边栏新增「切换第一视角」按钮（也支持按 `V` 一键切换），镜头直接切入主驾方向盘正前方，隐藏屏幕中间文字，仅保留右侧四个页面切换按钮，支持拖拽环顾驾驶舱与滚轮/双指调整视野。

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

项目已内置完整的 Wallpaper Engine 网页壁纸工程配置（`su7/project.json` 与预览图 `su7/preview.jpg`）。在 Wallpaper Engine 中选择「打开壁纸」->「打开离线壁纸」并选中 `su7/project.json`（或填写在线地址 `https://su7-3d.pages.dev/`）即可使用。

在 Wallpaper Engine 右侧属性栏可实时调节：

| 属性 | 类型 | 说明 |
| :--- | :--- | :--- |
| 车型选择 | 下拉 | `XIAOMI SU7 2024` 与 `XIAOMI SU7 Ultra 2025` 即时切换 |
| SU7 2024 涂装 | 下拉 | 海湾蓝 / 雅灰 / 寒武岩灰 / 霞光紫 / 熔岩橙 / 柠檬黄 / 警车涂装 / 经典白 / Cat 涂装（仅车型为 SU7 2024 时显示） |
| SU7 Ultra 涂装 | 下拉 | 闪电黄 / 太空银 / 警车涂装（仅车型为 SU7 Ultra 2025 时显示） |
| 展示视角 | 下拉 | 首页总览 / 车身尺寸 / 空气动力学（风阻）/ 智能驾驶（3D 雷达） |
| 第一人称驾驶员视角（`V`） | 开关 | 镜头直接切入主驾方向盘正前方 |
| 纯净壁纸模式 | 开关 | 隐藏全部界面按钮与文字，只留车辆画面 |
| 待机自动缓慢环绕 | 开关 | 无操作时镜头自动缓慢环绕车身 |
| 环绕速度 | 滑块 | `0.10` – `2.00`，仅在开启自动环绕后可调 |
| 开启展示动画 | 开关 | 等价于页面上按空格 / 长按画面 |
| 警车车顶警灯 | 开关 | 仅警车涂装生效 |
| 警车警笛音效 | 开关 | 仅警车涂装生效 |
| 显示网页圆点光标 | 开关 | 默认关闭，即自动隐藏网页的双层圆点光标 |

壁纸不接管网页音频处理；当有其他应用全屏运行时，Wallpaper Engine 会自动暂停壁纸并静音，切回桌面后自动恢复。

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
