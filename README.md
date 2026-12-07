# Xiaomi SU7 3D 展示与警车涂装重构版

基于 Three.js 构建的小米 SU7 网页端 3D 交互展示项目，在原版基础上重点重构了中国公安警车涂装、车顶警灯与光效、真实警笛音效，以及全新的动画交互体验。

- **在线体验**：https://su7-3d.pages.dev/
- **Wallpaper Engine动态壁纸**：https://steamcommunity.com/sharedfiles/filedetails/?id=3852326714
- **项目参考与致谢**：本项目源自 **Gamemcu** 团队的项目
- 原视频地址：[bilibili.com/video/BV18x4y1m7Km](https://www.bilibili.com/video/BV18x4y1m7Km/?spm_id_from=333.1387.upload.video_card.click)
- 原团队网站：[www.gamemcu.com)

---

## 功能演示（以警车皮肤为例）

### 1. 警车涂装与车顶警灯
- **定制警车涂装**：纯白底漆搭配藏蓝+明黄双色飘带、机盖 `警察 POLICE` 标语、两侧警徽与 `公安` 贴花，所有文字与徽章均贴合车身曲面且左右不镜像反转。
- **精细车顶警灯**：位于前排座椅正上方，包含红/白/蓝三段透明灯罩、内部 LED 发光模组与底座支架，支持红蓝爆闪及地面反光投射。
- **独立控制栏**：切换到警车皮肤后，右下角出现 `警灯` 与 `警笛` 快捷开关；进入各模式动画时会自动开启警灯与警笛（警笛支持淡入淡出，并随视角拉近/拉远自动调整音量）。

![警车外观与涂装](docs/screenshots/police-overview.png)

### 2. 车身模式（Body）
- 长按画面或按下 `空格键` 进入车身特征线与光影展示动画，再按一次 `空格键` 或再次长按退出。
- 动画中支持**鼠标滚轮**自由调整视角远近，警灯闪烁与地面反射同步联动。

![车身模式动画](docs/screenshots/police-body.png)

### 3. 风阻模式（Aerodynamics）
- 进入风阻流线动画后，车体与车顶警灯、光效会随车身一同平滑隐形，突出空气动力学流线轨迹，同样支持滚轮缩放视角。

![风阻模式动画](docs/screenshots/police-aero.png)

### 4. 雷达模式（3D Radar）
- 打破原版纯 2D 俯视限制，进入雷达探测动画后可**拖动鼠标**自由旋转倾斜 3D 视角，并配合**鼠标滚轮**缩放观察周围车辆与斑马线探测环。

![雷达模式 3D 视角](docs/screenshots/police-radar.png)

---

## 一键部署

本项目为纯前端静态站点（入口位于 `su7/index.html`），可直接一键部署到常见静态托管平台：

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/Zihium/su7-3D)
[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/Zihium/su7-3D)
[![Deploy to Cloudflare Pages](https://img.shields.io/badge/Deploy%20to-Cloudflare%20Pages-F38020?style=for-the-badge&logo=cloudflarepages&logoColor=white)](https://dash.cloudflare.com/?to=/:account/pages/new/provider/github)

> 部署时若平台询问根目录（Root Directory），填写 `su7` 即可。

---

## 本地运行

```bash
git clone https://github.com/Zihium/su7-3D.git
cd su7-3D
python -m http.server 8765
```

浏览器访问 `http://127.0.0.1:8765/su7/index.html` 即可体验。

## 操作说明

- **切换涂装**：点击底部色盘图标（第 8 个警徽图标为警车皮肤）
- **切换场景**：点击右侧导航栏 `SU7 / 车身 / 风阻 / 雷达` 或滚动鼠标滚轮
- **进入 / 退出动画**：长按屏幕或按 `Space`（空格键）
- **动画内视角控制**：鼠标拖拽旋转视角（含雷达模式 3D 视角），鼠标滚轮调整焦距远近
