# Xiaomi SU7 / SU7 Ultra 3D 웹 쇼룸 (경찰차 도색 포함)

[English](README.en.md) | [简体中文](README.md) | [繁體中文](README.zh-Hant.md) | [Русский](README.ru.md) | [Español](README.es.md) | [**한국어**](README.ko.md) | [日本語](README.ja.md)

Three.js로 만든 순수 프런트엔드 샤오미 자동차 3D 전시 페이지입니다. 처음에는 [Gamemcu](https://www.bilibili.com/video/BV18x4y1m7Km/?spm_id_from=333.1387.upload.video_card.click) 버전 SU7을 바탕으로 중국 공안 경찰차 도색을 새로 구현한 프로젝트였고, 이후 **Xiaomi SU7 Ultra** 차량 모델, 세 가지 차체 도색(라이트닝 옐로우 / 스페이스 실버 / 경찰차 버전), 사이드바 모델 전환, 포토 모드, 모바일 제스처 조작 등을 차례로 추가했습니다.

**온라인 데모**: https://su7-3d.pages.dev/

**Wallpaper Engine 동적 배경화면**: https://steamcommunity.com/sharedfiles/filedetails/?id=3852326714

---

## Xiaomi SU7 Ultra 2025 다중 도색 전시

하단 색상 팔레트는 SU7 Ultra 모드에서 세 가지 외관을 제공합니다: **라이트닝 옐로우**, **스페이스 실버**, **경찰차 도색**.

### 1. 라이트닝 옐로우 (Lightning Yellow)

Ultra 프로토타입의 상징적인 밝은 노란색 도장, 보닛을 가로지르는 스트라이프, 측면 `Ultra` 엠블럼, 노란색 브레이크 캘리퍼, 고정식 카본 파이버 리어 윙을 그대로 유지했습니다. 첫 화면 제목은 공식 골드 `Ultra` 엠블럼과 「최고의 성능, 테크 세단」 부제를 사용합니다.

| 좌전방 45° 외관 | 리어와 카본 파이버 리어 윙 |
| :---: | :---: |
| ![SU7 Ultra 라이트닝 옐로우 좌전방](docs/screenshots/02_ultra_yellow_front.png) | ![SU7 Ultra 라이트닝 옐로우 리어](docs/screenshots/03_ultra_yellow_rear.png) |

### 2. 스페이스 실버 (Space Silver)

양산형 스페이스 실버 메탈릭 도장은 스튜디오 조명 아래 각도에 따라 잔입자 반사가 섬세하며, 은회색 바탕에 검은 하부 스커트와 대형 리어 윙이 어울립니다. 이 도색으로 되돌아오면 지붕 경광등과 사이렌 제어 버튼이 자동으로 접힙니다.

| 전측면 | 정측면 라인 | 리어 |
| :---: | :---: | :---: |
| ![SU7 Ultra 스페이스 실버 전측면](docs/screenshots/12_ultra_silver_front.png) | ![SU7 Ultra 스페이스 실버 정측면](docs/screenshots/13_ultra_silver_side.png) | ![SU7 Ultra 스페이스 실버 리어](docs/screenshots/14_ultra_silver_rear.png) |

### 3. SU7 Ultra 경찰차 도색

스페이스 실버 도장 위에 다시 그린 차체 전체 텍스처입니다:

- **보닛**: `警察 POLICE` 문구를 보닛 아래 평평한 영역 중앙에 배치하고 Ultra 보닛의 이중 공기 흡입구를 피했기 때문에 글자가 변형되거나 잘리지 않습니다.
- **차체 측면**: 네이비 대각선 허리선이 프런트 펜더와 사이드 스커트를 감싸고, 도어에는 경찰 엠블럼과 `公安` 글자, 리어 펜더에는 파랑·노랑 두 줄 스트라이프가 들어갑니다. 좌우를 각각 매핑해 거울처럼 뒤집힌 글자가 생기지 않습니다.
- **지붕 경광등과 빛·소리 제어**: 빨강/흰색/파랑 3단 투명 렌즈와 내부 LED 모듈을 그대로 사용합니다. 경찰차 도색으로 바꾸면 오른쪽 아래에 `警灯`(경광등)과 `警笛`(사이렌) 두 단축 버튼이 나타납니다. 경광등을 켜면 빨강·파랑 빛무늬가 차체와 바닥에 실시간으로 투사되고, 사이렌은 실제 사이렌 음원을 사용해 페이드 인·아웃과 카메라 거리에 따른 음량 조절을 지원하며 각 애니메이션 모드에 들어갈 때 자동으로 함께 켜집니다.

| 전방 45°와 보닛 표식 | 정측면 엠블럼과 허리선 |
| :---: | :---: |
| ![SU7 Ultra 경찰차 도색 전측면](docs/screenshots/04_ultra_police_front.png) | ![SU7 Ultra 경찰차 도색 측면](docs/screenshots/05_ultra_police_side.png) |

| 후방 45°와 테일램프 디테일 | 위에서 본 경광등과 보닛 |
| :---: | :---: |
| ![SU7 Ultra 경찰차 도색 리어](docs/screenshots/06_ultra_police_rear.png) | ![SU7 Ultra 경찰차 도색 상단 뷰](docs/screenshots/07_ultra_police_top.png) |

---

## 핵심 인터랙션 모드 (SU7 Ultra 예시)

### 1. 차체 치수 표시 (Body)

「차체」 탭으로 이동한 뒤 「차체 보기」를 클릭하거나 화면을 길게 누르거나 스페이스 키를 누르면, 카메라가 표준 측면 뷰로 빠지면서 빛 스캔 라인과 치수 눈금이 순서대로 표시됩니다: 전장 `5115mm`(대형 리어 윙 사양), 전폭 `1970mm`, 전고 `1465mm`, 축거 `3000mm`. 애니메이션 중에도 휠이나 리어 윙을 휠 스크롤로 확대해 볼 수 있습니다.

![SU7 Ultra 차체 치수와 특징선](docs/screenshots/08_ultra_body_size.png)

### 2. 공기역학과 항력 (Aerodynamics)

「공기역학」 섹션은 SU7 Ultra에 맞춰 대형 프런트 스플리터와 U자형 에어 블레이드 설명으로 바뀌었고, 핵심 수치는 `최대 다운포스 285kg`으로 교체했습니다. 애니메이션에 들어가면 차체 재질이 부드럽게 반투명해지며 차 앞에서 뒤로 이어지는 파란 기류선이 강조되고, 경찰차 도색 모드에서는 지붕 경광등도 함께 사라져 기류선을 가리지 않습니다.

![SU7 Ultra 공기역학 기류선](docs/screenshots/09_ultra_aero.png)

### 3. 3D 레이더 탐지 (3D Radar)

「레이더」 섹션은 Xiaomi HAD 엔드투엔드 전 시나리오 지능 주행(듀얼 Orin 508 TOPS, 라이다 1개, 카메라 11개, 밀리미터파 레이더 3개, 초음파 레이더 12개)을 보여줍니다. 시연 애니메이션에 들어가면 마우스로 직접 드래그해 3D 상하 각도를 조정할 수 있고, 휠로 확대해 노면 표시, 주변 차량 모델, 바닥으로 퍼지는 스캔 파동을 볼 수 있습니다.

![SU7 Ultra 레이더 3D 탐지 뷰](docs/screenshots/10_ultra_radar_3d.png)

### 4. 포토 모드 (Photo Mode)

사이드바에서 「포토 모드 진입」을 클릭하면 페이지의 제목, 오른쪽 내비게이션, 오른쪽 아래 버튼, 하단 색상 팔레트가 모두 숨겨집니다. 이 상태에서 구도를 자유롭게 돌리고 두 손가락이나 휠로 줌하며 스페이스로 애니메이션을 볼 수 있습니다. 아래에는 가벼운 컨트롤 바만 남는데, 카메라 버튼을 누르면 현재 WebGL 화면이 로컬 이미지로 저장되고 종료 버튼을 누르면 일반 화면으로 돌아갑니다.

![포토 모드 방해 요소 없는 구도](docs/screenshots/11_photo_mode.png)

### 5. 1인칭 운전자 시점 (단축키 `V`)

사이드바에서 「1인칭 시점으로 전환」을 클릭하거나 키보드 `V` 키를 누르면 카메라가 운전석 스티어링 휠 정면으로 부드럽게 이동합니다(`SU7 2024`와 `SU7 Ultra 2025` 모두 지원). 진입하면 화면 중앙 제목 본문, 하단 색상 팔레트, 모서리 배지가 자동으로 숨겨지고 오른쪽 `SU7 / 차체 / 공기역학 / 레이더` 네 개 페이지 전환 버튼과 왼쪽 위 메뉴 버튼만 남습니다. 화면을 드래그하면 스티어링 휠, 센터 디스플레이, 창밖 풍경을 둘러볼 수 있고 휠이나 두 손가락으로 실내 시야각(FOV)을 조정할 수 있으며, 버튼을 다시 누르거나 `V`를 누르면 원래 시점으로 돌아갑니다.

| SU7 2024 운전석 정면 | SU7 2024 센터 콘솔과 조수석 | SU7 Ultra 2025 카본 스티어링 휠 |
| :---: | :---: | :---: |
| ![SU7 1인칭 운전석 시점](docs/screenshots/15_fpv_su7_driver.png) | ![SU7 1인칭 센터 콘솔 시점](docs/screenshots/16_fpv_su7_console.png) | ![SU7 Ultra 1인칭 운전석](docs/screenshots/17_fpv_ultra_driver.png) |

---

## 사이드바와 모델 전환

페이지 왼쪽 위의 원형 메뉴 버튼을 누르면 하단 색상 팔레트와 같은 스타일의 반투명 프로스트 글라스 사이드바가 펼쳐집니다. 안에는 SU7과 SU7 Ultra의 실제 차량 엠블럼 카드가 있고 해당 버튼을 누르면 모델이 바뀌며, 아래에는 포토 모드 진입 항목이 있습니다.

![왼쪽 위 사이드바와 두 모델 전환](docs/screenshots/01_sidebar_menu.png)

## Xiaomi SU7 2024 (스탠더드와 흰색 경찰차 버전)

클래식한 SU7 실루엣이 좋다면 사이드바에서 `XIAOMI SU7 2024`로 되돌아가면 됩니다. 원래 차체 색상 전체와 순백 도장 기반의 공안 경찰차 도색(네이비+밝은 노랑 허리선, 보닛 공기 흡입구가 없는 순백 보닛)이 그대로 있으며, 지붕 경광등과 사이렌 음향, 네 가지 인터랙션 시점도 모두 포함됩니다.

| 경찰차 버전 개요 | 차체 치수 조명 효과 |
| :---: | :---: |
| ![SU7 2024 경찰차 개요](docs/screenshots/police-overview.png) | ![SU7 2024 차체 애니메이션](docs/screenshots/police-body.png) |

| 투명 공기역학 기류선 | 레이더 3D 드래그 뷰 |
| :---: | :---: |
| ![SU7 2024 공기역학 기류선](docs/screenshots/police-aero.png) | ![SU7 2024 레이더 뷰](docs/screenshots/police-radar.png) |

---

## 마우스·키보드·터치 조작

| 동작 | 데스크톱(마우스 / 키보드) | 모바일(터치스크린) |
| :--- | :--- | :--- |
| **시점 회전** | 왼쪽 버튼 드래그 | 한 손가락 스와이프 |
| **카메라 줌** | 마우스 휠(애니메이션 포함 모든 모드) | 두 손가락 핀치 줌 |
| **장면 전환** | 오른쪽 내비게이션 `SU7 / 차체 / 공기역학 / 레이더` 또는 휠 스크롤 | 오른쪽 내비게이션 탭 또는 위아래 스와이프 |
| **시연 애니메이션 실행 / 종료** | `Space`(스페이스 키) 또는 화면 길게 누르기 | 화면 길게 누르기 또는 오른쪽 아래 동작 버튼 탭 |
| **모델 전환 / 포토 모드 / 1인칭 시점** | 왼쪽 위 메뉴 버튼으로 사이드바 펼치기(`V` 키로 1인칭 시점 전환) | 왼쪽 위 메뉴 버튼 탭 |
| **1인칭 시점에서 둘러보기 / 줌** | 왼쪽 버튼 드래그로 실내 둘러보기, 휠로 FOV 조정 | 한 손가락 드래그로 둘러보기, 두 손가락 핀치로 FOV 조정 |
| **도색 / 경찰차 스킨 전환** | 하단 색상 팔레트 아이콘(맨 오른쪽 경찰 엠블럼 아이콘이 경찰차 버전) | 하단 색상 팔레트 아이콘 탭 |

---

## 업데이트 내역

1. **두 모델 즉시 전환**: 왼쪽 위 프로스트 글라스 사이드바에서 `XIAOMI SU7 2024`와 `XIAOMI SU7 Ultra 2025`를 페이지 새로고침 없이 오갈 수 있습니다.
2. **SU7 Ultra 세 가지 도색**:
   - **라이트닝 옐로우** (프로토타입 패키지, 카본 파이버 리어 윙과 도어 데칼, 노란 캘리퍼)
   - **스페이스 실버** (양산형 차체, 정적 호스팅을 위해 별도로 GLB 경량 압축 적용)
   - **경찰차 도색** (스페이스 실버 도장 위에 실차 비율로 UV를 손수 정렬해 이중 공기 흡입구를 피했고, 점멸 지붕 경광등과 사이렌 음원 포함)
3. **SU7 Ultra 전용 문구와 제원**: 첫 화면 골드 엠블럼, 차체 치수 눈금(`1465mm / 3000mm / 5115mm / 1970mm`), 공기역학 표시(`최대 다운포스 285kg`), Xiaomi HAD 지능 주행 센서 화면을 모두 Ultra 제원으로 교체했으며 원본 SU7 문구는 그대로 유지했습니다.
4. **포토 모드**: 사이드바에서 한 번 누르면 모든 UI와 제목, 내비게이션이 숨고 깨끗한 화면과 하단 셔터/종료 바만 남으며, 한 번 누르면 PNG 원본으로 바로 내보냅니다.
5. **레이더 3D 뷰와 휠 줌**: 원래 레이더 화면은 고정된 상단 시점뿐이었지만, 드래그로 회전하고 휠로 확대할 수 있는 3D 뷰로 바꿨습니다. 차체와 공기역학 애니메이션에서도 언제든 휠 줌이 됩니다.
6. **모바일 터치 대응**: 두 손가락 핀치 줌과 길게 눌러 애니메이션 실행 로직을 보완해 세로·가로 화면과 폴더블에서도 차량이 정상적으로 보입니다.
7. **1인칭 운전자 시점(단축키 `V`)**: 사이드바에 「1인칭 시점으로 전환」 버튼을 추가했고(`V` 키로도 전환), 카메라가 운전석 스티어링 휠 정면으로 들어가며 화면 중앙 텍스트를 숨기고 오른쪽 네 개 페이지 버튼만 남기고, 드래그로 실내를 둘러보고 휠·핀치로 시야각을 조정할 수 있습니다.

---

## 로컬 실행과 Wallpaper Engine

프로젝트는 순수 정적 리소스이며 진입점은 `su7/index.html`이므로 Node 의존성 설치나 빌드 명령이 필요 없습니다.

### 로컬 미리보기

```bash
git clone https://github.com/Zihium/su7-3D.git
cd su7-3D
python -m http.server 8765
```

브라우저에서 `http://127.0.0.1:8765/su7/index.html`을 열면 됩니다. 반드시 로컬 HTTP 서버로 열어야 하며, `file://`로 직접 더블클릭하면 브라우저 교차 출처 정책 때문에 `.glb` 모델을 불러오지 못합니다.

### 동적 배경화면으로 사용하기 (Wallpaper Engine)

프로젝트에는 Wallpaper Engine 웹 배경화면 프로젝트 구성([su7/project.json](su7/project.json)과 미리보기 이미지 [su7/preview.jpg](su7/preview.jpg))이 이미 포함되어 있습니다. Wallpaper Engine에서 「배경화면 열기」 -> 「오프라인 배경화면 열기」를 선택하고 `su7/project.json`을 지정하거나 온라인 주소 `https://su7-3d.pages.dev/`를 입력하면 바로 사용할 수 있으며, 오른쪽 속성 패널에서 다음을 실시간으로 조정할 수 있습니다:
- 차종 선택(`SU7 2024` / `SU7 Ultra 2025`)과 해당하는 모든 도색 및 경찰차 도색
- 전시 시점(개요 / 차체 / 공기역학 / 레이더)과 1인칭 운전자 시점 스위치
- **클린 배경화면 모드**(모든 버튼과 텍스트 숨김), **대기 시 자동 저속 회전**과 회전 속도
- 전시 애니메이션, 지붕 경광등·사이렌 스위치, 웹 이중 점 커서 자동 숨김, 전체 화면 앱 실행 시 자동 일시정지 및 음소거

![Wallpaper Engine 시계 배경화면 모드](docs/screenshots/18_wallpaper_engine_clock.jpg)

---

## 원클릭 배포

모든 모델 리소스가 파일당 25 MiB 이내로 압축되어 있어 주요 정적 호스팅 플랫폼에 바로 배포할 수 있습니다:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/Zihium/su7-3D)
[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/Zihium/su7-3D)
[![Deploy to Cloudflare Pages](https://img.shields.io/badge/Deploy%20to-Cloudflare%20Pages-F38020?style=for-the-badge&logo=cloudflarepages&logoColor=white)](https://dash.cloudflare.com/?to=/:account/pages/new/provider/github)

> 배포 설정에서 루트 디렉터리(Root Directory)를 요구하면 `su7`을 입력하고 빌드 명령은 비워 두세요.

---

## 모델 출처와 경량 압축 구현

- **모델 압축 및 경량화 방식**:
  - 원본 GLB 자산 중 21–23 MB 이상이 압축되지 않은 `Float32` 기하 정점과 위상 버퍼 데이터였습니다. 이 프로젝트는 기존 재질 노드( `KHR_materials_clearcoat`, `KHR_materials_transmission`, `KHR_materials_specular` 포함)와 `EXT_texture_webp` 텍스처 인코딩을 모두 유지한 상태에서, 모든 삼각 메시 프리미티브(Primitive)에 **`KHR_draco_mesh_compression`** 기반 고정밀 손실 양자화 인코딩을 적용했습니다:
    - 정점 위치(`POSITION`): **14-bit** 양자화
    - 정점 법선(`NORMAL`): **10-bit** 양자화
    - 텍스처 좌표(`TEXCOORD_0`): **12-bit** 양자화
  - 동시에 GLB 바이너리 청크(Binary Chunk)와 `accessor` / `bufferView` 인덱스 매핑을 재구성하고 중복된 비압축 기하 버퍼를 제거해, 브라우저에서 WebAssembly Draco 디코더로 고정밀 곡면 디테일을 실시간 복원합니다:
    - `sm_car_ultra.glb`: **23.64 MB → 3.68 MB** (용량 **84.5%** 감소)
    - `sm_car_ultra_silver.glb`: **24.85 MB → 3.15 MB** (용량 **87.3%** 감소)

---

## 참고 및 감사

- 이 프로젝트는 **Gamemcu** 팀 프로젝트에서 출발했습니다
- 원본 영상: [bilibili.com/video/BV18x4y1m7Km](https://www.bilibili.com/video/BV18x4y1m7Km/?spm_id_from=333.1387.upload.video_card.click)
- 원본 팀 웹사이트: [www.gamemcu.com](https://www.gamemcu.com)
- **SU7 Ultra 3D 모델 출처**: 모델 자산을 제공해 주신 Sketchfab 크리에이터 **ddiaz-design**께 감사드립니다
- 프로필: [https://sketchfab.com/ddiaz-design](https://sketchfab.com/ddiaz-design)

---

## 저작권 고지

이 프로젝트(Three.js 장면 코드, 인터랙션 로직, 모든 경찰차 도색 텍스처 포함)의 저작권은 저자에게 있습니다.

- **출처 표기 필수**: 재게시, 인용, 재배포 또는 수정 후 게시할 때는 저장소 링크 [github.com/Zihium/su7-3D](https://github.com/Zihium/su7-3D)와 저자 표기를 유지해 주세요.
- **SU7 Ultra 경찰차 스킨은 저자 본인의 창작물입니다**: `docs/screenshots`에 나오는 Ultra 경찰차 전신 텍스처(보닛 `警察 POLICE` 표식, 네이비 대각선 허리선, 경찰 엠블럼과 `公安` 글자, 파랑·노랑 리어 스트라이프, 루프 경광등 렌즈 색상)는 이 프로젝트 저자가 직접 그리고 UV를 수작업으로 정렬한 것으로, 제3자의 기성 도색 소재를 사용하지 않았습니다.
- **제3자 자산**: SU7 Ultra 3D 모델은 Sketchfab 크리에이터 **ddiaz-design**의 제공물이며 저작권은 원저작자에게 있습니다. 원본 SU7 프로젝트는 **Gamemcu** 팀에서 시작되었습니다. 이 프로젝트는 모델의 지오메트리 압축과 재질 재구성만 수행했으며, 모델 저작권이 이 프로젝트로 이전되지 않습니다.
- **상업적 사용**: 상업 전시, 오프라인 전시 또는 유료 제품 통합 전에 저자에게 먼저 연락해 서면 허가를 받아 주세요.

### 후원

이 프로젝트가 도움이 되었다면 저자에게 커피 한 잔을 사주셔도 좋습니다. 어떤 지원이든 감사합니다.

| 위챗페이 | 알리페이 |
| :---: | :---: |
| <img src="docs/sponsor/wechat-pay.png" width="300" alt="위챗페이 QR 코드"> | <img src="docs/sponsor/alipay.jpg" width="300" alt="알리페이 QR 코드"> |
