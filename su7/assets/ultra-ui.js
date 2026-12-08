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
    var BASE_CARPAINT_MAP = null;
    var ultraPoliceBuilt = false;
    var ultraPoliceTex = null;
    var ultraPoliceDecals = null;
    var ultraLightBarAdded = false;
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
            if (!BASE_CARPAINT_MAP && m.map) BASE_CARPAINT_MAP = m.map;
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

    function buildUltraPolice() {
      var api = S.api;
      if (!api || !ultraNode || ultraPoliceBuilt) return;
      ultraPoliceBuilt = true;

      var V3 = ultraNode.position.constructor;
      var M4 = ultraNode.matrixWorld.constructor;
      ultraNode.updateMatrixWorld(true);
      var rootInv = new M4().copy(ultraNode.matrixWorld).invert();

      var paintParts = [];
      var paintMeshes = [];
      var v = new V3();
      var mn = [1e9, 1e9, 1e9], mx = [-1e9, -1e9, -1e9];

      ultraNode.traverse(function (o) {
        if (!o.isMesh || !o.geometry || !o.geometry.attributes.position || !o.geometry.attributes.uv) return;
        var mats = Array.isArray(o.material) ? o.material : [o.material];
        var isPaint = mats.some(function (m) { return m && m.name === 'CarPaint'; });
        if (!isPaint) return;

        paintMeshes.push(o);
        var Mg = new M4().multiplyMatrices(rootInv, o.matrixWorld);
        var geo = o.geometry;
        var aPos = geo.attributes.position, aNor = geo.attributes.normal, aUv = geo.attributes.uv, aIdx = geo.index;
        var n = aPos.count;
        var P = new Float32Array(n * 3), N = new Float32Array(n * 3), UV = new Float32Array(n * 2);
        for (var i = 0; i < n; i++) {
          v.fromBufferAttribute(aPos, i).applyMatrix4(Mg);
          P[i * 3] = v.x; P[i * 3 + 1] = v.y; P[i * 3 + 2] = v.z;
          if (v.x < mn[0]) mn[0] = v.x; if (v.y < mn[1]) mn[1] = v.y; if (v.z < mn[2]) mn[2] = v.z;
          if (v.x > mx[0]) mx[0] = v.x; if (v.y > mx[1]) mx[1] = v.y; if (v.z > mx[2]) mx[2] = v.z;
          if (aNor) v.fromBufferAttribute(aNor, i).transformDirection(Mg);
          else v.set(0, 1, 0);
          N[i * 3] = v.x; N[i * 3 + 1] = v.y; N[i * 3 + 2] = v.z;
          UV[i * 2] = aUv.getX(i); UV[i * 2 + 1] = aUv.getY(i);
        }
        paintParts.push({ name: o.name || '', geo: geo, P: P, N: N, UV: UV, idx: aIdx, count: n, isMirror: /Mirror/i.test(o.name || '') });
      });

      if (!paintParts.length) return;
      var lenL = mx[0] - mn[0], lenU = mx[1] - mn[1], lenW = mx[2] - mn[2];
      var cen = [(mn[0] + mx[0]) * 0.5, (mn[1] + mx[1]) * 0.5, (mn[2] + mx[2]) * 0.5];
      var F = [1, 0, 0], U = [0, 1, 0], R = [0, 0, 1];

      var lm = { fwC: 0.205, fwR: 0.080, rwC: 0.808, rwR: 0.080, hlStart: 0.095, tlStart: 0.895, tlEnd: 0.965 };
      var SW = 2048, SH = Math.max(128, Math.round(SW * lenU / lenL));
      var sideCv = api.drawSideSymmetric(SW, SH, lm);
      var sD = sideCv.getContext('2d').getImageData(0, 0, SW, SH).data;

      var T = 2048;
      var atlas = document.createElement('canvas');
      atlas.width = T; atlas.height = T;
      var actx = atlas.getContext('2d');
      var img = actx.createImageData(T, T);
      var pix = img.data;
      for (var z = 0; z < pix.length; z += 4) { pix[z] = 255; pix[z + 1] = 255; pix[z + 2] = 255; pix[z + 3] = 255; }

      for (var pi = 0; pi < paintParts.length; pi++) {
        var pt = paintParts[pi];
        if (pt.isMirror) continue;
        var idx = pt.idx, cnt = idx ? idx.count : pt.count;
        var PU = pt.P, PN = pt.N, PUV = pt.UV;
        for (var t3 = 0; t3 < cnt; t3 += 3) {
          var ia = idx ? idx.getX(t3) : t3;
          var ib = idx ? idx.getX(t3 + 1) : t3 + 1;
          var ic = idx ? idx.getX(t3 + 2) : t3 + 2;
          var u0 = PUV[ia * 2] * T, v0 = PUV[ia * 2 + 1] * T;
          var u1 = PUV[ib * 2] * T, v1 = PUV[ib * 2 + 1] * T;
          var u2 = PUV[ic * 2] * T, v2 = PUV[ic * 2 + 1] * T;
          var minX = Math.max(0, Math.floor(Math.min(u0, u1, u2)));
          var maxX = Math.min(T - 1, Math.ceil(Math.max(u0, u1, u2)));
          var minY = Math.max(0, Math.floor(Math.min(v0, v1, v2)));
          var maxY = Math.min(T - 1, Math.ceil(Math.max(v0, v1, v2)));
          if (maxX < minX || maxY < minY) continue;
          var area = (u1 - u0) * (v2 - v0) - (u2 - u0) * (v1 - v0);
          if (Math.abs(area) < 1e-9) continue;
          var inv = 1 / area;
          for (var py = minY; py <= maxY; py++) {
            var fy = py + 0.5;
            for (var pxx = minX; pxx <= maxX; pxx++) {
              var fx = pxx + 0.5;
              var w0 = ((u1 - fx) * (v2 - fy) - (u2 - fx) * (v1 - fy)) * inv;
              var w1 = ((u2 - fx) * (v0 - fy) - (u0 - fx) * (v2 - fy)) * inv;
              var w2 = 1 - w0 - w1;
              if (w0 < -0.02 || w1 < -0.02 || w2 < -0.02) continue;
              var X = w0 * PU[ia * 3] + w1 * PU[ib * 3] + w2 * PU[ic * 3];
              var Y = w0 * PU[ia * 3 + 1] + w1 * PU[ib * 3 + 1] + w2 * PU[ic * 3 + 1];
              var Z = w0 * PU[ia * 3 + 2] + w1 * PU[ib * 3 + 2] + w2 * PU[ic * 3 + 2];
              var NX = w0 * PN[ia * 3] + w1 * PN[ib * 3] + w2 * PN[ic * 3];
              var NZ = w0 * PN[ia * 3 + 2] + w1 * PN[ib * 3 + 2] + w2 * PN[ic * 3 + 2];
              var tt = 0.5 - (X - cen[0]) / lenL;
              var hh = 0.5 + (Y - cen[1]) / lenU;
              var aw = Math.abs(NZ);
              var onFrontLip = (hh < 0.13 && Math.abs((Z - cen[2]) / (lenW * 0.5)) > 0.42 && tt < 0.14);
              if ((aw > 0.24 && !(tt < 0.34 && aw < 0.45)) || onFrontLip) {
                var sx = Math.max(0, Math.min(SW - 1, Math.round(tt * (SW - 1))));
                var sy = Math.max(0, Math.min(SH - 1, Math.round((1 - hh) * (SH - 1))));
                var so = (sy * SW + sx) * 4;
                if (sD[so + 3] > 1) {
                  var al = sD[so + 3] / 255;
                  var o2 = (py * T + pxx) * 4;
                  pix[o2] = Math.round(255 * (1 - al) + sD[so] * al);
                  pix[o2 + 1] = Math.round(255 * (1 - al) + sD[so + 1] * al);
                  pix[o2 + 2] = Math.round(255 * (1 - al) + sD[so + 2] * al);
                }
              }
            }
          }
        }
      }
      actx.putImageData(img, 0, 0);

      var srcTex = BASE_CARPAINT_MAP || Ne.ut_car_body_t_gm.value;
      var tex = new srcTex.constructor(atlas);
      if (typeof tex.onUploadCallback !== 'function') tex.onUploadCallback = function () {};
      tex.image = atlas;
      if (tex.source) tex.source.data = atlas;
      tex.flipY = false;
      if ('colorSpace' in srcTex) tex.colorSpace = srcTex.colorSpace;
      if ('encoding' in srcTex) tex.encoding = srcTex.encoding;
      tex.wrapS = 1001; tex.wrapT = 1001;
      tex.needsUpdate = true;
      ultraPoliceTex = tex;

      // 3D 贴合曲面文字与警徽贴花
      var MeshCls = paintMeshes[0].constructor;
      var GeoCls = paintMeshes[0].geometry.constructor;
      var AttrCls = paintMeshes[0].geometry.attributes.position.constructor;
      var MatCls = ultraCarPaintMats[0].constructor;
      var GrpCls = ultraNode.constructor;
      var protoPos = paintMeshes[0].geometry.attributes.position;
      var protoNor = paintMeshes[0].geometry.attributes.normal || protoPos;
      var protoUv = paintMeshes[0].geometry.attributes.uv || protoPos;
      var protoIdx = paintMeshes[0].geometry.index || null;

      function mkAttr(proto, data, size) {
        var a = (proto && typeof proto.clone === 'function') ? proto.clone() : new AttrCls(data, size);
        a.array = data; a.itemSize = size; a.count = data.length / size; a.normalized = false;
        if (typeof a.onUploadCallback !== 'function') a.onUploadCallback = function () {};
        a.needsUpdate = true;
        return a;
      }
      function carPos(ttVal, hhVal, latFrac) {
        return [cen[0] + (0.5 - ttVal) * lenL, cen[1] + (hhVal - 0.5) * lenU, cen[2] + latFrac * (lenW * 0.5)];
      }

      ultraPoliceDecals = new GrpCls();
      ultraPoliceDecals.name = 'ultraPoliceDecals';
      var baseDecalOpts = {
        MeshCls: MeshCls, GeoCls: GeoCls, MatCls: MatCls, mkAttr: mkAttr,
        protoPos: protoPos, protoNor: protoNor, protoUv: protoUv, protoIdx: protoIdx,
        baseMat: Ne.sm_car.meshData.materials.Car_body
      };
      function addUD(opts) {
        var m = Object.assign({}, baseDecalOpts, opts);
        var mesh = api.buildSurfaceDecal(paintParts, m);
        if (mesh) ultraPoliceDecals.add(mesh);
      }
      addUD({ name: 'uHood', O: carPos(0.172, 0.52, 0), U: [0, 0, -1], V: [-1, 0, 0], N: [0, 1, 0], halfW: 0.44, halfH: 0.44, maxD: 0.35, minDot: 0.45, offset: 0.0022, tex: api.createHoodTex(Ne.ut_car_body_t_gm.value) });
      addUD({ name: 'uLBadge', O: carPos(0.452, 0.388, -0.88), U: [-1, 0, 0], V: [0, 1, 0], N: [0, 0, -1], halfW: 0.145, halfH: 0.195, maxD: 0.35, minDot: 0.35, offset: 0.0022, tex: api.createBadgeTex(Ne.ut_car_body_t_gm.value) });
      addUD({ name: 'uLGongAn', O: carPos(0.640, 0.382, -0.88), U: [-1, 0, 0], V: [0, 1, 0], N: [0, 0, -1], halfW: 0.255, halfH: 0.130, maxD: 0.35, minDot: 0.35, offset: 0.0022, tex: api.createGongAnTex(Ne.ut_car_body_t_gm.value) });
      addUD({ name: 'uRBadge', O: carPos(0.452, 0.388, 0.88), U: [1, 0, 0], V: [0, 1, 0], N: [0, 0, 1], halfW: 0.145, halfH: 0.195, maxD: 0.35, minDot: 0.35, offset: 0.0022, tex: api.createBadgeTex(Ne.ut_car_body_t_gm.value) });
      addUD({ name: 'uRGongAn', O: carPos(0.640, 0.382, 0.88), U: [1, 0, 0], V: [0, 1, 0], N: [0, 0, 1], halfW: 0.255, halfH: 0.130, maxD: 0.35, minDot: 0.35, offset: 0.0022, tex: api.createGongAnTex(Ne.ut_car_body_t_gm.value) });
      ultraNode.add(ultraPoliceDecals);
    }

    Ct.on('ULTRA_COLOR', function (colorKey) {
      if (colorKey === 'yellow') {
        for (var i = 0; i < ultraCarPaintMats.length; i++) {
          if (ultraCarPaintMats[i].color && BASE_CARPAINT_HEX !== null) {
            ultraCarPaintMats[i].color.setHex(BASE_CARPAINT_HEX);
          }
          if (BASE_CARPAINT_MAP) {
            ultraCarPaintMats[i].map = BASE_CARPAINT_MAP;
            ultraCarPaintMats[i].needsUpdate = true;
          }
        }
        if (ultraPoliceDecals) ultraPoliceDecals.visible = false;
        if (S.api) S.api.setUltraPoliceActive(false);
      } else if (colorKey === 'police') {
        buildUltraPolice();
        for (var j = 0; j < ultraCarPaintMats.length; j++) {
          if (ultraCarPaintMats[j].color) ultraCarPaintMats[j].color.setHex(0xffffff);
          if (ultraPoliceTex) {
            ultraCarPaintMats[j].map = ultraPoliceTex;
            ultraCarPaintMats[j].needsUpdate = true;
          }
        }
        if (ultraPoliceDecals) ultraPoliceDecals.visible = true;
        if (S.api) S.api.setUltraPoliceActive(true);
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
            '<div class="sb-card-sub">2024 款标准版</div>' +
          '</div>' +
          '<span class="sb-badge">当前</span>' +
        '</button>' +
        '<button type="button" class="sb-card" data-model="ultra">' +
          '<div class="sb-card-main">' +
            '<img class="sb-logo-img sb-logo-ultra" src="./1.0.1/texture/t_su7_ultra_logo.png" alt="XIAOMI SU7 Ultra 2025" />' +
            '<div class="sb-card-sub">2025 款赛道性能版</div>' +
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
