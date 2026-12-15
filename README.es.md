# Xiaomi SU7 / SU7 Ultra / Vision GT — Expositor 3D web (con librea policial)

[English](README.en.md) | [简体中文](README.md) | [繁體中文](README.zh-Hant.md) | [Русский](README.ru.md) | [**Español**](README.es.md) | [한국어](README.ko.md) | [日本語](README.ja.md)

Expositor 3D de coches Xiaomi totalmente front-end, construido con Three.js. Nació como una reelaboración de la demo del SU7 de [Gamemcu](https://www.bilibili.com/video/BV18x4y1m7Km/?spm_id_from=333.1387.upload.video_card.click) con una librea policial de seguridad pública china, y desde entonces incorporó **Xiaomi SU7 Ultra** (Lightning Yellow / Space Silver / policial), el hipercoche conceptual **Xiaomi Vision Gran Turismo**, un escenario de radar 3D en ciudad de nube de puntos, selector de tres modelos en la barra lateral, primera persona (`V`), modo foto (`P`) y gestos táctiles para móvil.

**Demo en línea**: https://su7-3d.pages.dev/

**Fondo de pantalla dinámico para Wallpaper Engine**: https://steamcommunity.com/sharedfiles/filedetails/?id=3852326714

---

## Xiaomi SU7 Ultra 2025: varias libreas

La paleta de color inferior ofrece tres acabados en el modo SU7 Ultra: **Lightning Yellow**, **Space Silver** y la **librea policial**.

### 1. Lightning Yellow

Conserva la pintura amarilla brillante característica del prototipo, la franja continua del capó, el emblema `Ultra` en el lateral, las pinzas de freno amarillas y el alerón trasero fijo de fibra de carbono. El título de la portada usa el emblema `Ultra` oficial en dorado con el subtítulo «Máximo rendimiento, berlina tecnológica».

| Vista frontal izquierda a 45° | Trasera con alerón de fibra de carbono |
| :---: | :---: |
| ![SU7 Ultra Lightning Yellow, vista frontal izquierda](docs/screenshots/02_ultra_yellow_front.png) | ![SU7 Ultra Lightning Yellow, vista trasera](docs/screenshots/03_ultra_yellow_rear.png) |

### 2. Space Silver

La pintura metalizada Space Silver de serie muestra un grano fino bajo la iluminación de estudio en distintos ángulos; la base gris plateada combina con el faldón inferior negro y el gran alerón trasero. Al volver a este acabado, la barra de luces del techo y los botones de control de la sirena se ocultan automáticamente.

| Vista frontal lateral | Perfil completo | Vista trasera |
| :---: | :---: | :---: |
| ![SU7 Ultra Space Silver, frontal lateral](docs/screenshots/12_ultra_silver_front.png) | ![SU7 Ultra Space Silver, perfil](docs/screenshots/13_ultra_silver_side.png) | ![SU7 Ultra Space Silver, trasera](docs/screenshots/14_ultra_silver_rear.png) |

### 3. Librea policial del SU7 Ultra

Textura de carrocería completa repintada sobre la pintura Space Silver:

- **Capó**: el rótulo `警察 POLICE` se centra en la zona plana bajo el capó delantero y evita a propósito las dos entradas de aire del Ultra, de modo que el texto no se deforma ni se recorta.
- **Laterales**: una línea de cintura diagonal azul marino cubre el aleta delantera y el faldón; las puertas llevan el emblema policial y los caracteres `公安` (seguridad pública), y las aletas traseras lucen franjas dobles azul y amarillo. Los lados izquierdo y derecho se mapean por separado, así que no aparece texto reflejado ni invertido.
- **Barra de luces del techo y control de luz/sonido**: reutiliza los tres segmentos transparentes rojo/blanco/azul con sus módulos LED internos. Al cambiar a la librea policial aparecen dos botones rápidos en la esquina inferior derecha, `警灯` (luces) y `警笛` (sirena). Con las luces encendidas, las manchas rojas y azules se proyectan en tiempo real sobre la carrocería y el suelo; la sirena usa una grabación real, con fundido de entrada y salida y volumen según la distancia a la cámara, y se activa automáticamente al entrar en cada modo de animación.

| Frontal a 45° con el rótulo del capó | Perfil con emblema y línea de cintura |
| :---: | :---: |
| ![Librea policial SU7 Ultra, frontal](docs/screenshots/04_ultra_police_front.png) | ![Librea policial SU7 Ultra, lateral](docs/screenshots/05_ultra_police_side.png) |

| Trasera a 45° con detalle de pilotos | Vista cenital de luces y capó |
| :---: | :---: |
| ![Librea policial SU7 Ultra, trasera](docs/screenshots/06_ultra_police_rear.png) | ![Librea policial SU7 Ultra, cenital](docs/screenshots/07_ultra_police_top.png) |

---

## Xiaomi Vision Gran Turismo (Hipercoche conceptual)

Pulsa **XIAOMI VISION GT** en la barra lateral para cambiar al hipercoche eléctrico conceptual. La portada muestra su logotipo ancho exclusivo y su subtítulo junto a cuatro insignias exteriores reconstruidas directamente sobre la carrocería 3D:
- **Emblema 3D `mi` en el capó delantero**: reutiliza directamente la malla volumétrica `Logo001` del Xiaomi SU7 (convertida de atributos `Int16` cuantificados a `Float32` y alineada con la inclinación del capó).
- **Calcas `VISION GT` en la aleta dorsal**: insignias bilaterales `VISION` en metal cepillado y `GT` rojo/plata colocadas bajo una moldura aerodinámica roja que recorre la cresta de carbono y el borde posterior.
- **Insignias `xiaomi` en los tapacubos aerodinámicos**: situadas en el lado derecho del travesaño horizontal fijo de las cuatro llantas cerradas de carbono.
- **Palabra `xiaomi` en el conducto trasero**: integrada a ras en el puente vertical central de carbono dentro del piloto trasero anular rojo.

| Vista exterior y logotipo principal | Emblema `mi` delantero y tapacubos | Aleta `VISION GT` y conducto trasero |
| :---: | :---: | :---: |
| ![Vision GT vista general](docs/screenshots/19_vgt_overview.png) | ![Vision GT insignias frontales y llantas](docs/screenshots/20_vgt_logos_front.png) | ![Vision GT trasera y aleta dorsal](docs/screenshots/21_vgt_logos_rear.png) |

### Textos y efectos propios de Vision GT

- **Diseño / Carrocería**: texto del hipercoche eléctrico esculpido por el viento y dimensiones reales (`4734 mm` de largo, `2077 mm` de ancho, `1071 mm` de alto y `1969 kg` de peso), con ángulos de escaneo ajustados a la baja altura de techo.
- **Aerodinámica**: destaca la eficiencia aerodinámica de `4.1` (`Cd 0.29` / carga `-1.2`) y el sistema Active Wake Control; al iniciar la animación la carrocería se vuelve translúcida en una malla holográfica de flujo conservando el halo rojo del piloto trasero.
- **Arquitectura conceptual / Radar 3D en ciudad**: muestra los `2010 HP` eléctricos, el control activo de estela, el canal del piloto anular, las llantas magnéticas y el habitáculo Sofa Racer con Xiaomi MiMo, integrado en el nuevo escenario urbano LiDAR 3D.

| Cotas y dimensiones reales | Flujo aerodinámico holográfico | Radar urbano de puntos 3D |
| :---: | :---: | :---: |
| ![Vision GT dimensiones](docs/screenshots/22_vgt_body_size.png) | ![Vision GT aerodinámica](docs/screenshots/23_vgt_aero.png) | ![Vision GT radar 3D](docs/screenshots/24_vgt_radar_city.png) |

---

## Modos de interacción principales (ejemplos con el SU7 Ultra)

### 1. Dimensiones de la carrocería (Body)

Cambia a la pestaña «Carrocería» y pulsa «Ver carrocería» o mantén pulsada la imagen / presiona la barra espaciadora. La cámara se aleja hasta una vista lateral estándar y reproduce en secuencia la línea de escaneo luminosa con las cotas: longitud `5115 mm` (con el gran alerón), anchura `1970 mm`, altura `1465 mm`, batalla `3000 mm`. Durante la animación puedes acercar con la rueda del ratón en cualquier momento para ver las llantas o el alerón.

![SU7 Ultra: dimensiones y líneas características](docs/screenshots/08_ultra_body_size.png)

### 2. Aerodinámica y resistencia (Aerodynamics)

La sección «Aerodinámica» se reescribió para el gran splitter delantero y las cuchillas en U del SU7 Ultra, y la cifra principal pasa a `285 kg de carga aerodinámica máxima`. Al entrar en la animación, el material de la carrocería se vuelve semitransparente de forma suave y destacan las líneas azules de flujo de aire de morro a cola; en modo librea policial la barra de luces del techo también se oculta para no tapar las líneas.

![SU7 Ultra: líneas de flujo aerodinámico](docs/screenshots/09_ultra_aero.png)

### 3. Detección con radar 3D en ciudad (3D LiDAR Radar)

La sección «Radar» muestra la conducción inteligente integral Xiaomi HAD (dos Orin a 508 TOPS, 1 lidar, 11 cámaras, 3 radares de ondas milimétricas y 12 radares ultrasónicos; en Vision GT presenta los `2010 HP` y la arquitectura conceptual). Al activar la animación se pasa al **nuevo escenario de radar urbano 3D en nube de puntos**:
- **Ciudad tridimensional de partículas**: edificios de varias alturas, farolas, postes eléctricos y árboles de partículas a ambos lados de la vía, junto con vehículos circulando y aparcados.
- **Ondas láser que trepan por las fachadas y sonido**: los pulsos radiales barren toda la calzada y ascienden verticalmente por las fachadas de los edificios al alcanzarlos, acompañados de audio real de radar.
- **Órbita libre sin bloqueo en todos los ejes**: se eliminaron el límite vertical y el centrado automático en todas las páginas para poder arrastrar horizontal y verticalmente con fluidez.

![SU7 Ultra: nuevo radar urbano 3D](docs/screenshots/10_ultra_radar_3d.png)

### 4. Modo foto (atajo `P`)

Pulsa «Entrar en modo foto» en la barra lateral o directamente la tecla `P` para ocultar títulos, navegación, botones y paleta. Compón la toma libremente, haz zoom con rueda o pellizco y activa la animación con Espacio; guarda un PNG desde el botón de cámara o pulsa `P` para salir.

![Modo foto: composición despejada](docs/screenshots/11_photo_mode.png)

### 5. Vista en primera persona del conductor (atajo `V`)

Pulsa «Cambiar a vista en primera persona» en la barra lateral o simplemente la tecla `V`. La cámara se desplaza suavemente hasta situarse justo delante del volante en el asiento del conductor (compatible con `SU7 2024` y `SU7 Ultra 2025`). Al entrar se ocultan automáticamente el texto del centro de la pantalla, la paleta inferior y los distintivos de las esquinas, y solo quedan los cuatro botones de cambio de página `SU7 / Carrocería / Aerodinámica / Radar` a la derecha y el botón de menú arriba a la izquierda. Arrastrando puedes mirar alrededor del volante, la pantalla central y el exterior; la rueda o el pellizco con dos dedos ajustan el campo de visión (FOV) de la cabina. Pulsa de nuevo el botón o `V` para volver.

| SU7 2024: vista al frente del conductor | SU7 2024: consola central y acompañante | SU7 Ultra 2025: volante de fibra de carbono |
| :---: | :---: | :---: |
| ![SU7: vista en primera persona](docs/screenshots/15_fpv_su7_driver.png) | ![SU7: vista de la consola](docs/screenshots/16_fpv_su7_console.png) | ![SU7 Ultra: asiento del conductor](docs/screenshots/17_fpv_ultra_driver.png) |

---

## Barra lateral y cambio de modelo

Pulsa el botón circular de menú arriba a la izquierda y se despliega una barra lateral translúcida con efecto de cristal esmerilado, a juego con la paleta inferior. Contiene las tarjetas de `SU7`, `SU7 Ultra` y `Vision GT`, además de los accesos a primera persona (`V`), animación (`Espacio / pulsación larga`) y modo foto (`P`).

![Barra lateral con selector de tres modelos](docs/screenshots/01_sidebar_menu.png)

## Xiaomi SU7 2024 (versión estándar y policial blanca)

Si prefieres la silueta clásica del SU7, vuelve a `XIAOMI SU7 2024` en la barra lateral. Conserva todos los colores de carrocería originales y añade una versión de librea policial de seguridad pública sobre pintura blanca pura (línea de cintura azul marino + amarillo brillante, capó blanco sin entradas de aire), también con barra de luces en el techo, sonido de sirena y las cuatro vistas interactivas.

| Vista general de la versión policial | Dimensiones con iluminación |
| :---: | :---: |
| ![SU7 2024: vista general policial](docs/screenshots/police-overview.png) | ![SU7 2024: animación de carrocería](docs/screenshots/police-body.png) |

| Líneas de flujo translúcidas | Nuevo radar urbano 3D en puntos |
| :---: | :---: |
| ![SU7 2024: líneas aerodinámicas](docs/screenshots/police-aero.png) | ![SU7 2024 policial: radar urbano 3D](docs/screenshots/police-radar.png) |

---

## Controles de ratón, teclado y táctiles

| Acción | Escritorio (ratón / teclado) | Móvil (pantalla táctil) |
| :--- | :--- | :--- |
| **Girar la vista** | Arrastrar libremente en X/Y con el botón izquierdo | Deslizar libremente con un dedo |
| **Zoom de cámara** | Rueda del ratón (en todos los modos, incluidas las animaciones) | Pellizco con dos dedos |
| **Cambiar de escena** | Navegación derecha `SU7 / Carrocería / Aerodinámica / Radar` o girar la rueda | Tocar la navegación derecha o deslizar arriba/abajo |
| **Activar / salir de una animación** | Pulsar `Space`, mantener pulsado o botón de la barra lateral | Mantener pulsada la pantalla o tocar el botón de acción |
| **Cambiar de modelo / primera persona / modo foto** | Abrir barra lateral arriba a la izquierda (`V` primera persona, `P` modo foto) | Tocar menú arriba a la izquierda (barra lateral desplazable) |
| **Mirar alrededor / zoom en primera persona** | Arrastrar con el botón izquierdo para mirar la cabina, rueda para ajustar el FOV | Arrastrar con un dedo para mirar, pellizco para ajustar el FOV |
| **Cambiar pintura / skin policial** | Iconos de la paleta inferior (el icono del emblema policial, a la derecha del todo, es la versión policial) | Tocar los iconos de la paleta inferior |

---

## Resumen de novedades

1. **Cambio instantáneo entre tres modelos**: la barra lateral alterna entre `XIAOMI SU7 2024`, `XIAOMI SU7 Ultra 2025` y `XIAOMI Vision GT` sin recargar, e integra atajos para primera persona (`V`), animación (`Espacio`) y modo foto (`P`).
2. **Hipercoche conceptual Xiaomi Vision GT**: incorpora los cuatro logotipos exteriores (emblema 3D `mi` del SU7 en el capó, calcas bilaterales `VISION GT` + franja roja en la aleta dorsal, `xiaomi` en los cuatro tapacubos aerodinámicos y `xiaomi` en el conducto trasero), cotas (`4734 mm / 2077 mm / 1071 mm / 1969 kg`), flujo aerodinámico (`4.1`) y arquitectura conceptual (`2010 HP`).
3. **Tres libreas del SU7 Ultra**:
   - **Lightning Yellow** (paquete del prototipo, con alerón trasero de fibra de carbono, calcas en las puertas y pinzas amarillas)
   - **Space Silver** (carrocería de serie, comprimida aparte en un GLB ligero para alojamiento estático)
   - **Librea policial** (UV alineadas a mano según las proporciones del coche real sobre la pintura Space Silver, evitando las dos entradas de aire; incluye barra de luces intermitente en el techo y audio de sirena)
4. **Textos y datos propios del SU7 Ultra**: emblema dorado, cotas (`1465 mm / 3000 mm / 5115 mm / 1970 mm`), aerodinámica (`285 kg de carga aerodinámica máxima`) e interfaz Xiaomi HAD propios del Ultra manteniendo intacto el SU7 original.
5. **Nuevo radar urbano 3D en nube de puntos y arrastre libre**: incorpora edificios de partículas, farolas, postes, tráfico circundante, ondas que suben por las fachadas y sonido de radar; se elimina el bloqueo vertical de cámara en todos los modos.
6. **Modo foto (`P`) y vista en primera persona (`V`)**: exportación limpia en PNG o vista desde el asiento del conductor con giro libre y ajuste de FOV.
7. **Adaptación táctil móvil**: pellizco de dos dedos, pulsación larga, barra lateral desplazable en vertical y guía gestual apaisada al cargar.

---

## Ejecución local y Wallpaper Engine

El proyecto es totalmente estático: el punto de entrada es `su7/index.html` y no hacen falta dependencias de Node ni compilación.

### Vista previa local

```bash
git clone https://github.com/Zihium/su7-3D.git
cd su7-3D
python -m http.server 8765
```

Abre `http://127.0.0.1:8765/su7/index.html` en el navegador. Debe servirse por HTTP local: si se abre directamente con `file://`, el navegador aplica sus restricciones de origen y los modelos `.glb` no cargan.

### Como fondo de pantalla dinámico (Wallpaper Engine)

El proyecto ya incluye un proyecto completo de fondo web para Wallpaper Engine ([su7/project.json](su7/project.json) y la imagen de vista previa [su7/preview.jpg](su7/preview.jpg)). En Wallpaper Engine elige «Abrir fondo» -> «Abrir fondo sin conexión» y selecciona `su7/project.json` (o introduce la URL en línea `https://su7-3d.pages.dev/`) y queda listo para usar. El panel de propiedades de la derecha permite ajustar en vivo:
- el modelo (`SU7 2024` / `SU7 Ultra 2025`) y todas las pinturas y libreas policiales correspondientes
- la vista de exhibición (general / carrocería / aerodinámica / radar) y la vista en primera persona
- el **modo fondo limpio** (oculta todos los botones y textos), la **órbita automática lenta en reposo** y su velocidad
- la animación de exhibición, las luces y la sirena del techo policial, la ocultación automática del cursor de dos capas y la pausa y el silencio automáticos con una aplicación a pantalla completa

![Modo fondo de reloj en Wallpaper Engine](docs/screenshots/18_wallpaper_engine_clock.jpg)

---

## Despliegue en un clic

Todos los recursos de los modelos están comprimidos por debajo de 25 MiB por archivo, así que el proyecto se puede desplegar directamente en las principales plataformas de alojamiento estático:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/Zihium/su7-3D)
[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/Zihium/su7-3D)
[![Deploy to Cloudflare Pages](https://img.shields.io/badge/Deploy%20to-Cloudflare%20Pages-F38020?style=for-the-badge&logo=cloudflarepages&logoColor=white)](https://dash.cloudflare.com/?to=/:account/pages/new/provider/github)

> Si la configuración de despliegue pide un directorio raíz (Root Directory), pon `su7` y deja el comando de compilación vacío.

---

## Origen del modelo y compresión ligera

- **Cómo se comprimió y aligeró el modelo**:
  - Más de 21–23 MB de los GLB originales eran búferes de geometría y topología `Float32` sin comprimir. Conservando todos los nodos de material originales (incluidos `KHR_materials_clearcoat`, `KHR_materials_transmission` y `KHR_materials_specular`) y la codificación de texturas `EXT_texture_webp`, el proyecto aplica una cuantización con pérdida de alta precisión basada en **`KHR_draco_mesh_compression`** a todas las primitivas de malla triangular:
    - Posiciones de vértices (`POSITION`): cuantización de **14 bits**
    - Normales de vértices (`NORMAL`): cuantización de **10 bits**
    - Coordenadas de textura (`TEXCOORD_0`): cuantización de **12 bits**
  - Al mismo tiempo se reconstruyeron el bloque binario del GLB (Binary Chunk) y el mapeo de índices `accessor` / `bufferView`, eliminando búferes de geometría redundantes, de modo que el navegador restaura en tiempo real el detalle de superficie de alta precisión mediante el decodificador Draco en WebAssembly:
    - `sm_car_ultra.glb`: **23.64 MB → 3.68 MB** (reducción del **84.5%**)
    - `sm_car_ultra_silver.glb`: **24.85 MB → 3.15 MB** (reducción del **87.3%**)
    - `sm_vision_gt.glb`: comprimido a **2.61 MB** mediante la misma cuantización Draco de alta precisión

---

## Créditos y referencias

- Este proyecto deriva del proyecto del equipo **Gamemcu**
- Vídeo original: [bilibili.com/video/BV18x4y1m7Km](https://www.bilibili.com/video/BV18x4y1m7Km/?spm_id_from=333.1387.upload.video_card.click)
- Web del equipo original: [www.gamemcu.com](https://www.gamemcu.com)
- **Origen del modelo 3D del SU7 Ultra**: gracias al creador de Sketchfab **ddiaz-design** por ceder los recursos del modelo
- Perfil: [https://sketchfab.com/ddiaz-design](https://sketchfab.com/ddiaz-design)

---

## Aviso de derechos de autor

Los derechos de autor de este proyecto —el código de la escena en Three.js, la lógica de interacción y todas las texturas de la librea policial— pertenecen a su autor.

- **Es obligatorio citar la fuente**: si republicas, citas, redistribuyes o publicas una versión modificada, conserva el enlace al repositorio [github.com/Zihium/su7-3D](https://github.com/Zihium/su7-3D) y acredita al autor.
- **La librea policial del SU7 Ultra es obra original del autor**: la textura de carrocería completa del Ultra en versión policial que aparece en `docs/screenshots` (el rótulo `警察 POLICE` del capó, la línea de cintura diagonal azul marino, el emblema policial y los caracteres `公安`, las franjas azul y amarillo de las aletas traseras y los colores de los difusores de la barra de luces) fue dibujada y alineada por UV a mano por el autor del proyecto, sin usar material de librea de terceros.
- **Recursos de terceros**: el modelo 3D del SU7 Ultra proviene del creador de Sketchfab **ddiaz-design** y sus derechos quedan con el autor original; el proyecto SU7 original proviene del equipo **Gamemcu**. Este proyecto solo recomprime geometría y reconstruye materiales: los derechos del modelo no se transfieren con él.
- **Uso comercial**: para exhibición comercial, exposiciones presenciales o integración en productos de pago, contacta antes con el autor para obtener permiso por escrito.

### Patrocinio

Si este proyecto te ha resultado útil, puedes invitar al autor a un café. Gracias por cualquier apoyo.

| WeChat Pay | Alipay |
| :---: | :---: |
| <img src="docs/sponsor/wechat-pay.png" width="300" alt="Código QR de WeChat Pay"> | <img src="docs/sponsor/alipay.jpg" width="300" alt="Código QR de Alipay"> |
