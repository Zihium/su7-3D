/* =============================================================================
 *  小米 SU7 左侧菜单栏 / 车型切换 (SU7 2024 & SU7 Ultra 2025) / 照相模式
 * ============================================================================= */
(function () {
  'use strict';

  function initUltraUI() {
    var S = window.__SU7_POLICE;
    if (!S || !S.Ne || !S.Ct || !S.viewer) {
      setTimeout(initUltraUI, 120);
      return;
    }

    var Ne = S.Ne;
    var Ct = S.Ct;
    var viewer = S.viewer;
    var activeModel = 'su7'; // 'su7' | 'ultra'
    var ultraNode = null;
    var ultraLoading = false;
    var ultraWheels = [];
    var ultraCarPaintMats = [];
    var photoMode = false;
    var toastTimer = null;

    var BASE_CARPAINT_HEX = null;
    var origSizeMap = null;
    var ultraSizeMap = null;

    function swapSizeDimensionTexture(modelId) {
      try {
        var sizeMat = Ne.sm_size && Ne.sm_size.meshData && Ne.sm_size.meshData.materials && Ne.sm_size.meshData.materials.size;
        if (!sizeMat) return;
        if (!origSizeMap) origSizeMap = sizeMat.map;
        if (modelId === 'su7') {
          if (origSizeMap) {
            sizeMat.map = origSizeMap;
            sizeMat.needsUpdate = true;
          }
          return;
        }
        if (ultraSizeMap) {
          sizeMat.map = ultraSizeMap;
          sizeMat.needsUpdate = true;
          return;
        }
        var img = new Image();
        img.onload = function () {
          var src = origSizeMap;
          var tex = new src.constructor(img);
          if (typeof tex.onUploadCallback !== 'function') tex.onUploadCallback = function () {};
          tex.image = img;
          if (tex.source) tex.source.data = img;
          tex.flipY = src.flipY;
          if ('colorSpace' in src) tex.colorSpace = src.colorSpace;
          if ('encoding' in src) tex.encoding = src.encoding;
          tex.wrapS = src.wrapS;
          tex.wrapT = src.wrapT;
          tex.magFilter = src.magFilter;
          tex.minFilter = src.minFilter;
          tex.generateMipmaps = src.generateMipmaps;
          tex.needsUpdate = true;
          ultraSizeMap = tex;
          if (activeModel === 'ultra') {
            sizeMat.map = ultraSizeMap;
            sizeMat.needsUpdate = true;
          }
        };
        img.src = './1.0.1/texture/t_su7_ultra_size.png';
      } catch (e) { console.warn('[ultra] size texture swap failed:', e); }
    }

    function showToast(text) {
      var el = document.getElementById('su7-toast');
      if (!el) {
        el = document.createElement('div');
        el.id = 'su7-toast';
        document.body.appendChild(el);
      }
      el.textContent = text;
      el.classList.add('show');
      if (toastTimer) clearTimeout(toastTimer);
      toastTimer = setTimeout(function () {
        el.classList.remove('show');
      }, 2200);
    }

    function stopEvt(e) {
      e.stopPropagation();
    }

    /* ---------------------------------------------------- 溶解着色器同步 */
    function applyUltraDiscard(mat) {
      if (!mat || mat.__ultraDiscardApplied) return;
      mat.__ultraDiscardApplied = true;
      var origOBC = typeof mat.onBeforeCompile === 'function' ? mat.onBeforeCompile : null;
      var origKey = typeof mat.customProgramCacheKey === 'function' ? mat.customProgramCacheKey.call(mat) : '';
      mat.customProgramCacheKey = function () { return 'ultra_discard_v1_' + origKey; };
      mat.onBeforeCompile = function (shader, renderer) {
        if (origOBC) origOBC.call(this, shader, renderer);
        shader.vertexShader = shader.vertexShader
          .replace('#include <common>', '#include <common>\nvarying vec3 vUltraWorldPos;')
          .replace('#include <project_vertex>', '#include <project_vertex>\nvUltraWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;');
        shader.fragmentShader = shader.fragmentShader
          .replace('#include <common>', '#include <common>\nvarying vec3 vUltraWorldPos;\nuniform float vDiscardOpacity;')
          .replace(
            '#include <clipping_planes_fragment>',
            'float mmUltra = 1.0 - (vUltraWorldPos.x + 2.7) / 5.4;\n' +
            'if (mmUltra < (1.0 - vDiscardOpacity)) discard;\n' +
            '#include <clipping_planes_fragment>'
          )
          .replace(
            '#include <dithering_fragment>',
            '#include <dithering_fragment>\n' +
            'float uEdge = (1.0 - step(mmUltra, (1.0 - vDiscardOpacity))) * step(mmUltra, (1.0 - vDiscardOpacity) + 0.0028);\n' +
            'gl_FragColor = vec4(mix(gl_FragColor.rgb, vec3(0.5, 0.9, 1.0), uEdge), gl_FragColor.a);'
          );
        shader.uniforms.vDiscardOpacity = Ne.u_car_discard;
      };
      mat.needsUpdate = true;
    }

    /* ------------------------------------------- 计算 Ultra 包围盒并精准落地对齐 */
    function alignUltraToStudio(rawAsset) {
      var GrpCls = Ne.sm_car.constructor;
      var V3 = Ne.sm_car.position.constructor;
      var pivot = new GrpCls();
      pivot.name = 'sm_car_ultra_pivot';

      // SU7 Ultra 经过 GLB 节点变换后车头朝 +Z，绕 Y 轴旋转 +90 度使其车头朝向 +X（与原车一致）
      rawAsset.rotation.set(0, Math.PI * 0.5, 0);
      rawAsset.updateMatrixWorld(true);

      var mn = [1e9, 1e9, 1e9], mx = [-1e9, -1e9, -1e9];
      var v = new V3();
      var wheels = [];
      var paintMats = [];

      rawAsset.traverse(function (o) {
        if (/^Rim_[1-4]$/.test(o.name)) {
          wheels.push(o);
        }
        if (!o.isMesh) return;
        if (Ne.PlaneReflectLayer !== undefined) o.layers.enable(Ne.PlaneReflectLayer);
        o.frustumCulled = false;

        var mats = Array.isArray(o.material) ? o.material : [o.material];
        for (var mi = 0; mi < mats.length; mi++) {
          var m = mats[mi];
          if (!m) continue;
          if (m.name === 'CarPaint') {
            if (!BASE_CARPAINT_HEX && m.color) BASE_CARPAINT_HEX = m.color.getHex();
            if (paintMats.indexOf(m) === -1) paintMats.push(m);
            m.envMapIntensity = 1.35;
          }
          if (m.name === 'Windows' || m.name === 'Roof_Glass' || m.name === 'D_Glass') {
            m.depthWrite = false;
          }
          applyUltraDiscard(m);
        }

        var geo = o.geometry;
        if (!geo || !geo.attributes || !geo.attributes.position) return;
        var pos = geo.attributes.position;
        var mw = o.matrixWorld;
        var step = pos.count > 12000 ? 4 : 1;
        for (var i = 0; i < pos.count; i += step) {
          v.fromBufferAttribute(pos, i).applyMatrix4(mw);
          if (v.x < mn[0]) mn[0] = v.x; if (v.y < mn[1]) mn[1] = v.y; if (v.z < mn[2]) mn[2] = v.z;
          if (v.x > mx[0]) mx[0] = v.x; if (v.y > mx[1]) mx[1] = v.y; if (v.z > mx[2]) mx[2] = v.z;
        }
      });

      var lenX = mx[0] - mn[0];
      var targetLen = 5.16;
      var sc = (lenX > 0.001 && isFinite(lenX)) ? (targetLen / lenX) : 1.0;
      rawAsset.scale.setScalar(sc);

      var cx = (mn[0] + mx[0]) * 0.5 * sc;
      var cz = (mn[2] + mx[2]) * 0.5 * sc;
      var minY = mn[1] * sc;
      rawAsset.position.set(-cx, -minY, -cz);

      pivot.add(rawAsset);
      ultraWheels = wheels;
      ultraCarPaintMats = paintMats;
      return pivot;
    }

    function spinUltraWheelsLoop() {
      var lastT = performance.now();
      function tick(now) {
        var dt = Math.min(0.05, (now - lastT) * 0.001);
        lastT = now;
        if (activeModel === 'ultra' && ultraNode && S.carSpeedUpdate) {
          var vel = S.carSpeedUpdate._currentVelocity || 0;
          if (Math.abs(vel) > 0.001) {
            // 原模型旋转了 PI，车轮局部 Z 轴滚动方向同步
            var ang = vel * dt / (Math.PI * 0.72) * 2 * Math.PI;
            for (var i = 0; i < ultraWheels.length; i++) {
              ultraWheels[i].rotateZ(ang);
            }
          }
        }
        requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    }
    spinUltraWheelsLoop();

    /* ----------------------------------------------------- 车型切换逻辑 */
    function switchToModel(modelId) {
      if (modelId === activeModel) {
        closeSidebar();
        return;
      }
      if (modelId === 'su7') {
        activeModel = 'su7';
        if (ultraNode) ultraNode.visible = false;
        Ne.sm_car.visible = true;
        swapSizeDimensionTexture('su7');
        Ct.emit('SWITCH_CAR_MODEL', 'su7');
        updateSidebarSelection();
        closeSidebar();
        return;
      }

      // 切换到 XIAOMI SU7 Ultra 2025
      if (ultraNode) {
        activeModel = 'ultra';
        Ne.sm_car.visible = false;
        ultraNode.visible = true;
        swapSizeDimensionTexture('ultra');
        Ct.emit('SWITCH_CAR_MODEL', 'ultra');
        updateSidebarSelection();
        closeSidebar();
        return;
      }

      if (ultraLoading) return;
      ultraLoading = true;
      updateSidebarSelection();
      showToast('正在加载 XIAOMI SU7 Ultra 2025 模型...');

      var url = './1.0.1/mesh/sm_car_ultra.glb';
      viewer.loadAsset({ url: url }).then(function (asset) {
        ultraLoading = false;
        ultraNode = alignUltraToStudio(asset);
        var host = Ne.sm_car.parent || viewer.scene;
        host.add(ultraNode);
        activeModel = 'ultra';
        Ne.sm_car.visible = false;
        ultraNode.visible = true;
        swapSizeDimensionTexture('ultra');
        Ct.emit('SWITCH_CAR_MODEL', 'ultra');
        updateSidebarSelection();
        closeSidebar();
        showToast('已切换至 XIAOMI SU7 Ultra 2025');
      }).catch(function (err) {
        ultraLoading = false;
        updateSidebarSelection();
        console.error('[ultra] load failed:', err);
        showToast('Ultra 模型加载失败，请检查网络后重试');
      });
    }

    Ct.on('ULTRA_COLOR', function (colorKey) {
      if (colorKey === 'yellow') {
        for (var i = 0; i < ultraCarPaintMats.length; i++) {
          if (ultraCarPaintMats[i].color && BASE_CARPAINT_HEX !== null) {
            ultraCarPaintMats[i].color.setHex(BASE_CARPAINT_HEX);
          }
        }
      } else if (colorKey === 'reserved') {
        showToast('已预留配色位置，更多配色敬请期待');
      }
    });

    /* ------------------------------------------------ 左上角汉堡菜单 & 侧边栏 */
    var menuBtn = document.createElement('button');
    menuBtn.id = 'su7-menu-btn';
    menuBtn.type = 'button';
    menuBtn.title = '菜单';
    menuBtn.setAttribute('aria-label', '打开菜单');
    menuBtn.innerHTML =
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round">' +
      '<line x1="4" y1="6.5" x2="20" y2="6.5"/>' +
      '<line x1="4" y1="12" x2="20" y2="12"/>' +
      '<line x1="4" y1="17.5" x2="20" y2="17.5"/>' +
      '</svg>';

    var backdrop = document.createElement('div');
    backdrop.id = 'su7-sidebar-backdrop';

    var sidebar = document.createElement('aside');
    sidebar.id = 'su7-sidebar';
    sidebar.innerHTML =
      '<div class="sb-header">' +
        '<div class="sb-brand">XIAOMI <span>SU7</span></div>' +
        '<button type="button" class="sb-close" id="sb-close-btn" aria-label="关闭菜单">✕</button>' +
      '</div>' +
      '<div class="sb-section">' +
        '<div class="sb-label">切换车型</div>' +
        '<button type="button" class="sb-card active" data-model="su7">' +
          '<div class="sb-card-main">' +
            '<img class="sb-logo-img sb-logo-su7" src="./1.0.1/icon/xiaomi_su7.webp" alt="XIAOMI SU7 2024" />' +
            '<div class="sb-card-sub">2024 款标准版 · 含警车涂装</div>' +
          '</div>' +
          '<span class="sb-badge">当前</span>' +
        '</button>' +
        '<button type="button" class="sb-card" data-model="ultra">' +
          '<div class="sb-card-main">' +
            '<img class="sb-logo-img sb-logo-ultra" src="./1.0.1/texture/t_su7_ultra_logo.png" alt="XIAOMI SU7 Ultra 2025" />' +
            '<div class="sb-card-sub">2025 款赛道性能版 · 闪电黄</div>' +
          '</div>' +
          '<span class="sb-badge">切换</span>' +
        '</button>' +
      '</div>' +
      '<div class="sb-section">' +
        '<div class="sb-label">功能模式</div>' +
        '<button type="button" class="sb-action" id="sb-photo-btn">' +
          '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
            '<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>' +
            '<circle cx="12" cy="13" r="4"/>' +
          '</svg>' +
          '<span>进入照相模式</span>' +
        '</button>' +
      '</div>';

    /* -------------------------------------------------- 照相模式浮窗控制条 */
    var photoBar = document.createElement('div');
    photoBar.id = 'su7-photo-bar';
    photoBar.innerHTML =
      '<button type="button" class="pb-btn pb-shoot" id="pb-shoot-btn">' +
        '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
          '<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>' +
          '<circle cx="12" cy="13" r="4"/>' +
        '</svg>' +
        '<span>拍照保存</span>' +
      '</button>' +
      '<button type="button" class="pb-btn pb-exit" id="pb-exit-btn">退出照相模式</button>';

    [menuBtn, backdrop, sidebar, photoBar].forEach(function (el) {
      ['pointerdown', 'pointerup', 'mousedown', 'mouseup', 'touchstart', 'touchmove', 'touchend'].forEach(function (ev) {
        el.addEventListener(ev, stopEvt);
      });
      document.body.appendChild(el);
    });

    function openSidebar() {
      sidebar.classList.add('open');
      backdrop.classList.add('open');
    }
    function closeSidebar() {
      sidebar.classList.remove('open');
      backdrop.classList.remove('open');
    }

    function updateSidebarSelection() {
      var cards = sidebar.querySelectorAll('.sb-card');
      for (var i = 0; i < cards.length; i++) {
        var c = cards[i];
        var m = c.getAttribute('data-model');
        var badge = c.querySelector('.sb-badge');
        if (m === activeModel) {
          c.classList.add('active');
          if (badge) badge.textContent = '当前';
        } else {
          c.classList.remove('active');
          if (badge) badge.textContent = (m === 'ultra' && ultraLoading) ? '加载中...' : '切换';
        }
      }
    }

    menuBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      if (sidebar.classList.contains('open')) closeSidebar();
      else openSidebar();
    });
    backdrop.addEventListener('click', function (e) {
      e.stopPropagation();
      closeSidebar();
    });
    sidebar.querySelector('#sb-close-btn').addEventListener('click', function (e) {
      e.stopPropagation();
      closeSidebar();
    });

    var cards = sidebar.querySelectorAll('.sb-card');
    for (var ci = 0; ci < cards.length; ci++) {
      cards[ci].addEventListener('click', function (e) {
        e.stopPropagation();
        switchToModel(this.getAttribute('data-model'));
      });
    }

    function setPhotoMode(on) {
      photoMode = !!on;
      document.body.classList.toggle('su7-photo-mode', photoMode);
      if (photoMode) {
        closeSidebar();
        showToast('已进入照相模式：自由拖动旋转与双指/滚轮缩放，点击底部按钮拍照');
      }
    }

    sidebar.querySelector('#sb-photo-btn').addEventListener('click', function (e) {
      e.stopPropagation();
      setPhotoMode(true);
    });

    photoBar.querySelector('#pb-exit-btn').addEventListener('click', function (e) {
      e.stopPropagation();
      setPhotoMode(false);
    });

    photoBar.querySelector('#pb-shoot-btn').addEventListener('click', function (e) {
      e.stopPropagation();
      try {
        var cvs = viewer.canvas || document.querySelector('#root canvas');
        if (!cvs) return;
        // 闪白快门效果
        var flash = document.createElement('div');
        flash.id = 'su7-shutter-flash';
        document.body.appendChild(flash);
        setTimeout(function () { flash.remove(); }, 320);

        var dataUrl = cvs.toDataURL('image/png');
        var a = document.createElement('a');
        var prefix = activeModel === 'ultra' ? 'Xiaomi_SU7_Ultra_2025_' : 'Xiaomi_SU7_2024_';
        a.download = prefix + new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19) + '.png';
        a.href = dataUrl;
        document.body.appendChild(a);
        a.click();
        a.remove();
        showToast('照片已保存');
      } catch (err) {
        console.error(err);
        showToast('截图保存失败');
      }
    });

    window.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        if (sidebar.classList.contains('open')) closeSidebar();
        else if (photoMode) setPhotoMode(false);
      }
    });

    function syncMenuVisibility(newState) {
      var cur = (typeof newState === 'number') ? newState : Ct.currentShowingState;
      var stateOk = (cur >= 2);
      var inFx = !!Ct.isInClickEffect;
      menuBtn.style.display = stateOk ? 'flex' : 'none';
      menuBtn.style.opacity = inFx ? '0' : '1';
      menuBtn.style.pointerEvents = inFx ? 'none' : 'auto';
    }
    Ct.on(Ct.UPDATESHOWINGSTATE, syncMenuVisibility);
    Ct.on(Ct.CLICKEFFECT, function () { syncMenuVisibility(); });
    syncMenuVisibility();
    setTimeout(syncMenuVisibility, 300);
    setTimeout(syncMenuVisibility, 1200);
  }

  initUltraUI();
})();
