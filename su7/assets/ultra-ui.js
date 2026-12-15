/* =============================================================================
 *  小米 SU7 左侧菜单栏 / 车型切换 (SU7 2024 & SU7 Ultra 2025) / 照相模式
 * ============================================================================= */
(function () {
  'use strict';

  function initUltraUI() {
    var S = window.__SU7_POLICE;
    // 预加载三车标题图，避免切换时标题图未解码导致黑屏/反色闪烁
    ['./1.0.1/texture/t_vision_gt_logo.png',
     './1.0.1/texture/t_su7_ultra_logo.png',
     './res/icon/xiaomi_su7.webp'].forEach(function (src) {
      var im = new Image();
      im.decoding = 'async';
      im.src = src;
    });
    if (!S || !S.Ne || !S.Ct || !S.viewer) {
      setTimeout(initUltraUI, 120);
      return;
    }

    var Ne = S.Ne;
    var Ct = S.Ct;
    var viewer = S.viewer;
    var activeModel = 'su7'; // 'su7' | 'ultra' | 'vgt'
    var desiredModel = 'su7'; // 最后一次用户选择的目标车型，异步加载完成后只认这个值
    var ultraNode = null;
    var ultraLoading = false;
    var ultraSilverNode = null;
    var ultraSilverLoading = false;
    var vgtNode = null;
    var vgtLoading = false;
    var ultraWheels = [];
    var ultraSilverWheels = [];
    var ultraCarPaintMats = [];
    var photoMode = false;
    var toastTimer = null;

    var BASE_CARPAINT_HEX = null;
    var BASE_CARPAINT_MAP = null;
    var BASE_SILVER_PROPS = null;
    var ultraSilverCarPaintMats = [];
    var ultraSilverFlankMeshes = [];
    var ultraPoliceBuilt = false;
    var ultraPoliceTex = null;
    var ultraPoliceDecals = null;
    var origSizeMap = null;
    var ultraSizeMap = null;
    var vgtSizeMap = null;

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
        if (modelId === 'vgt') {
          if (vgtSizeMap) {
            sizeMat.map = vgtSizeMap;
            sizeMat.needsUpdate = true;
            return;
          }
          var vimg = new Image();
          vimg.onload = function () {
            var src = origSizeMap;
            var tex = new src.constructor(vimg);
            if (typeof tex.onUploadCallback !== 'function') tex.onUploadCallback = function () {};
            tex.image = vimg;
            if (tex.source) tex.source.data = vimg;
            tex.flipY = src.flipY;
            if ('colorSpace' in src) tex.colorSpace = src.colorSpace;
            if ('encoding' in src) tex.encoding = src.encoding;
            tex.wrapS = src.wrapS;
            tex.wrapT = src.wrapT;
            tex.magFilter = src.magFilter;
            tex.minFilter = src.minFilter;
            tex.generateMipmaps = src.generateMipmaps;
            tex.needsUpdate = true;
            vgtSizeMap = tex;
            if (activeModel === 'vgt') {
              sizeMat.map = vgtSizeMap;
              sizeMat.needsUpdate = true;
            }
          };
          vimg.src = './1.0.1/texture/t_vision_gt_size.png?v=3';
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
            'if (vDiscardOpacity <= 0.004) discard;\n' +
            'float mmUltra = 1.0 - (vUltraWorldPos.x + 2.7) / 5.4;\n' +
            'float cutUltra = (1.0 - vDiscardOpacity) * 1.04;\n' +
            'if (mmUltra < cutUltra) discard;\n' +
            '#include <clipping_planes_fragment>'
          )
          .replace(
            '#include <dithering_fragment>',
            '#include <dithering_fragment>\n' +
            'float uEdge = (1.0 - step(mmUltra, cutUltra)) * step(mmUltra, cutUltra + 0.0032);\n' +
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
      var flankMeshes = [];
      var isSilver = !!rawAsset._isSilver;

      rawAsset.traverse(function (o) {
        if (/^Rim_[1-4]$/.test(o.name)) {
          wheels.push(o);
        }
        if (/carFlankLogo/i.test(o.name || '') && o.isMesh) {
          flankMeshes.push(o);
        }
        if (!o.isMesh) return;
        if (Ne.PlaneReflectLayer !== undefined) o.layers.enable(Ne.PlaneReflectLayer);
        o.frustumCulled = false;

        var mats = Array.isArray(o.material) ? o.material : [o.material];
        for (var mi = 0; mi < mats.length; mi++) {
          var m = mats[mi];
          if (!m) continue;
          if (m.name === 'CarPaint') {
            if (isSilver) {
              if (!BASE_SILVER_PROPS) {
                BASE_SILVER_PROPS = {
                  color: m.color ? m.color.getHex() : 0xffffff,
                  map: m.map || null,
                  aoMap: m.aoMap || null,
                  aoMapIntensity: m.aoMapIntensity,
                  metalness: m.metalness,
                  roughness: m.roughness
                };
              }
              if (paintMats.indexOf(m) === -1) paintMats.push(m);
              m.envMapIntensity = 1.45;
            } else {
              if (!BASE_CARPAINT_HEX && m.color) BASE_CARPAINT_HEX = m.color.getHex();
              if (!BASE_CARPAINT_MAP && m.map) BASE_CARPAINT_MAP = m.map;
              if (paintMats.indexOf(m) === -1) paintMats.push(m);
              m.envMapIntensity = 1.35;
            }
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
      if (isSilver) {
        ultraSilverWheels = wheels;
        ultraSilverCarPaintMats = paintMats;
        ultraSilverFlankMeshes = flankMeshes;
      } else {
        ultraWheels = wheels;
        ultraCarPaintMats = paintMats;
      }
      return pivot;
    }

    function alignVgtToStudio(rawAsset) {
      var GrpCls = Ne.sm_car.constructor;
      var V3 = Ne.sm_car.position.constructor;
      var pivot = new GrpCls();
      pivot.name = 'sm_vision_gt_pivot';

      rawAsset.rotation.set(0, 0, 0);
      rawAsset.updateMatrixWorld(true);

      var mn = [1e9, 1e9, 1e9], mx = [-1e9, -1e9, -1e9];
      var v = new V3();
      rawAsset.traverse(function (o) {
        if (!o.isMesh) return;
        if (Ne.PlaneReflectLayer !== undefined) o.layers.enable(Ne.PlaneReflectLayer);
        o.frustumCulled = false;
        var mats = Array.isArray(o.material) ? o.material : [o.material];
        for (var mi = 0; mi < mats.length; mi++) {
          var m = mats[mi];
          if (!m) continue;
          if ('envMapIntensity' in m) m.envMapIntensity = 1.4;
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
      var sc = (lenX > 0.001 && isFinite(lenX)) ? (5.05 / lenX) : 1.0;
      rawAsset.scale.setScalar(sc);
      var cx = (mn[0] + mx[0]) * 0.5 * sc;
      var cz = (mn[2] + mx[2]) * 0.5 * sc;
      var minY = mn[1] * sc;
      rawAsset.position.set(-cx, -minY, -cz);
      pivot.add(rawAsset);
      return pivot;
    }

    function spinUltraWheelsLoop() {
      var lastT = performance.now();
      function tick(now) {
        var dt = Math.min(0.05, (now - lastT) * 0.001);
        lastT = now;
        if (activeModel === 'ultra' && S.carSpeedUpdate) {
          var vel = S.carSpeedUpdate._currentVelocity || 0;
          if (Math.abs(vel) > 0.001) {
            var ang = vel * dt / (Math.PI * 0.72) * 2 * Math.PI;
            var wList = (ultraSilverNode && ultraSilverNode.visible) ? ultraSilverWheels : (ultraNode && ultraNode.visible ? ultraWheels : []);
            for (var i = 0; i < wList.length; i++) {
              wList[i].rotateZ(ang);
            }
          }
        }
        requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    }
    spinUltraWheelsLoop();

    /* ----------------------------------------------------- 车型切换逻辑 */
    function addObjectToScene(obj) {
      if (viewer && typeof viewer.addNode === 'function') {
        viewer.addNode(obj);
      } else if (Ne.sm_car.parent && typeof Ne.sm_car.parent.add === 'function') {
        Ne.sm_car.parent.add(obj);
      } else if (viewer && viewer.scene && typeof viewer.scene.add === 'function') {
        viewer.scene.add(obj);
      }
    }

    // 可见性统一收口：任何时刻只允许一个车模节点可见，避免异步加载期间多车叠在一起
    function showOnlyModel(which) {
      Ne.sm_car.visible = (which === 'su7');
      if (ultraNode) ultraNode.visible = false;
      if (ultraSilverNode) ultraSilverNode.visible = false;
      if (vgtNode) vgtNode.visible = false;

      if (which === 'ultra') {
        var useSilver = !!(ultraSilverNode && typeof weState !== 'undefined' && weState &&
          (weState.ultraColor === 'silver' || weState.ultraColor === 'police'));
        if (useSilver) ultraSilverNode.visible = true;
        else if (ultraNode) ultraNode.visible = true;
        else if (ultraSilverNode) ultraSilverNode.visible = true;
      } else if (which === 'vgt' && vgtNode) {
        vgtNode.visible = true;
      }
    }

    function switchToModel(modelId) {
      if (modelId !== 'su7' && modelId !== 'ultra' && modelId !== 'vgt') modelId = 'su7';
      // 先记录用户最终选择：异步加载回来时若这里已经变了，就不再抢占画面
      desiredModel = modelId;

      var ready = modelId === 'su7' ||
        (modelId === 'ultra' && (ultraNode || ultraSilverNode)) ||
        (modelId === 'vgt' && vgtNode);
      if (modelId === activeModel && ready) {
        showOnlyModel(modelId);
        closeSidebar();
        return;
      }

      if (modelId === 'su7') {
        activeModel = 'su7';
        showOnlyModel('su7');
        swapSizeDimensionTexture('su7');
        Ct.emit('SWITCH_CAR_MODEL', 'su7');
        updateSidebarSelection();
        closeSidebar();
        return;
      }

      if (modelId === 'vgt') {
        if (vgtNode) {
          activeModel = 'vgt';
          showOnlyModel('vgt');
          swapSizeDimensionTexture('vgt');
          Ct.emit('SWITCH_CAR_MODEL', 'vgt');
          updateSidebarSelection();
          closeSidebar();
          return;
        }
        if (vgtLoading) return;
        vgtLoading = true;
        updateSidebarSelection();
        showToast('正在加载 XIAOMI Vision GT 模型...');
        viewer.loadAsset({ url: './1.0.1/mesh/sm_vision_gt.glb' }).then(function (asset) {
          vgtLoading = false;
          if (!vgtNode) {
            vgtNode = alignVgtToStudio(asset);
            S.vgtNode = vgtNode;
            addObjectToScene(vgtNode);
          }
          vgtNode.visible = false;
          // 加载期间用户已经切到别的车型：保持隐藏，不覆盖当前选择
          if (desiredModel !== 'vgt') {
            updateSidebarSelection();
            return;
          }
          activeModel = 'vgt';
          showOnlyModel('vgt');
          swapSizeDimensionTexture('vgt');
          Ct.emit('SWITCH_CAR_MODEL', 'vgt');
          updateSidebarSelection();
          closeSidebar();
          showToast('已切换至 XIAOMI Vision GT');
          if (typeof applyWeSceneProps === 'function') applyWeSceneProps();
        }).catch(function (err) {
          vgtLoading = false;
          updateSidebarSelection();
          console.error('[vgt] load failed:', err);
          showToast('Vision GT 模型加载失败，请检查网络后重试');
        });
        return;
      }

      // 切换到 XIAOMI SU7 Ultra 2025
      if (ultraNode || ultraSilverNode) {
        activeModel = 'ultra';
        showOnlyModel('ultra');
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
        if (!ultraNode) {
          ultraNode = alignUltraToStudio(asset);
          S.ultraNode = ultraNode;
          addObjectToScene(ultraNode);
        }
        ultraNode.visible = false;
        // 加载期间用户已经切到别的车型：保持隐藏，不覆盖当前选择
        if (desiredModel !== 'ultra') {
          updateSidebarSelection();
          return;
        }
        activeModel = 'ultra';
        showOnlyModel('ultra');
        swapSizeDimensionTexture('ultra');
        Ct.emit('SWITCH_CAR_MODEL', 'ultra');
        updateSidebarSelection();
        closeSidebar();
        showToast('已切换至 XIAOMI SU7 Ultra 2025');
        if (typeof applyWeSceneProps === 'function') applyWeSceneProps();
      }).catch(function (err) {
        ultraLoading = false;
        updateSidebarSelection();
        console.error('[ultra] load failed:', err);
        showToast('Ultra 模型加载失败，请检查网络后重试');
      });
    }

    function buildUltraPolice() {
      var api = S.api;
      if (!api || !ultraSilverNode || ultraPoliceBuilt) return;
      ultraPoliceBuilt = true;

      var V3 = ultraSilverNode.position.constructor;
      var M4 = ultraSilverNode.matrixWorld.constructor;
      ultraSilverNode.updateMatrixWorld(true);
      var rootInv = new M4().copy(ultraSilverNode.matrixWorld).invert();

      var paintParts = [];
      var paintMeshes = [];
      var v = new V3();
      var mn = [1e9, 1e9, 1e9], mx = [-1e9, -1e9, -1e9];

      ultraSilverNode.traverse(function (o) {
        if (!o.isMesh || !o.geometry || !o.geometry.attributes.position || !o.geometry.attributes.uv) return;
        if (/carFlankLogo/i.test(o.name || '')) return;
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
        var nm = o.name || '';
        // 隔离机盖 (carPaint_3_2 / carPaint_9)、尾箱盖 (carPaint_2 / carPaint_8)、后视镜，保持纯粹太空银
        var isProtectedPanel = /carPaint_(3_2|9|2|8)\b|Mirror/i.test(nm);
        paintParts.push({ name: nm, geo: geo, P: P, N: N, UV: UV, idx: aIdx, count: n, isMirror: /Mirror/i.test(nm), isProtected: isProtectedPanel });
      });

      if (!paintParts.length) return;
      var lenL = mx[0] - mn[0], lenU = mx[1] - mn[1], lenW = mx[2] - mn[2];
      var cen = [(mn[0] + mx[0]) * 0.5, (mn[1] + mx[1]) * 0.5, (mn[2] + mx[2]) * 0.5];

      var lm = { fwC: 0.205, fwR: 0.080, rwC: 0.808, rwR: 0.080, hlStart: 0.095, tlStart: 0.895, tlEnd: 0.965 };
      var SW = 2048, SH = Math.max(128, Math.round(SW * lenU / lenL));
      var sideCv = api.drawSideSymmetric(SW, SH, lm);
      // 为 SU7 Ultra 警车补充侧裙下方明黄细线与后轮眉下方侧裙（严格贴合参考图）
      var sg = sideCv.getContext('2d');
      var sx1 = (lm.fwC + lm.fwR * 0.72) * SW, sx2 = (lm.rwC - lm.rwR * 0.72) * SW;
      sg.fillStyle = 'rgb(244,181,24)';
      sg.fillRect(sx1, SH * (1 - 0.118), sx2 - sx1, Math.max(2, SH * 0.009));
      var rbs1 = (lm.rwC + lm.rwR * 0.72) * SW, rbs2 = 0.945 * SW;
      sg.fillStyle = 'rgb(19,29,58)';
      sg.beginPath();
      sg.moveTo(rbs1, SH);
      sg.lineTo(rbs1, SH * (1 - 0.165));
      sg.quadraticCurveTo((rbs1 + rbs2) * 0.5, SH * (1 - 0.172), rbs2, SH * (1 - 0.178));
      sg.lineTo(rbs2, SH);
      sg.closePath();
      sg.fill();
      var sD = sg.getImageData(0, 0, SW, SH).data;

      var T = 2048;
      var atlas = document.createElement('canvas');
      atlas.width = T; atlas.height = T;
      var actx = atlas.getContext('2d');
      var img = actx.createImageData(T, T);
      var pix = img.data;
      var mask = new Uint8Array(T * T);
      // 太空银金属底色
      var SR = 218, SG = 224, SB = 232;
      for (var z = 0; z < pix.length; z += 4) { pix[z] = SR; pix[z + 1] = SG; pix[z + 2] = SB; pix[z + 3] = 255; }

      for (var pi = 0; pi < paintParts.length; pi++) {
        var pt = paintParts[pi];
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
              var Rcol = SR, Gcol = SG, Bcol = SB;
              if (pt.isMirror) {
                Rcol = 19; Gcol = 29; Bcol = 58;
              } else if (!pt.isProtected) {
                var X = w0 * PU[ia * 3] + w1 * PU[ib * 3] + w2 * PU[ic * 3];
                var Y = w0 * PU[ia * 3 + 1] + w1 * PU[ib * 3 + 1] + w2 * PU[ic * 3 + 1];
                var Z = w0 * PU[ia * 3 + 2] + w1 * PU[ib * 3 + 2] + w2 * PU[ic * 3 + 2];
                var NY = w0 * PN[ia * 3 + 1] + w1 * PN[ib * 3 + 1] + w2 * PN[ic * 3 + 1];
                var NZ = w0 * PN[ia * 3 + 2] + w1 * PN[ib * 3 + 2] + w2 * PN[ic * 3 + 2];
                var tt = 0.5 - (X - cen[0]) / lenL;
                var hh = 0.5 + (Y - cen[1]) / lenU;
                var absLat = Math.abs(Z - cen[2]) / (lenW * 0.5);
                var aw = Math.abs(NZ);
                var onHoodShoulder = (tt < 0.34 && (absLat < 0.74 && NY > 0.50 || aw < 0.45));
                var inRearBumperMask = (tt > 0.89 && hh < 0.24 && aw < 0.55);
                if (!onHoodShoulder && !inRearBumperMask && aw > 0.24) {
                  var sx = Math.max(0, Math.min(SW - 1, Math.round(tt * (SW - 1))));
                  var sy = Math.max(0, Math.min(SH - 1, Math.round((1 - hh) * (SH - 1))));
                  var so = (sy * SW + sx) * 4;
                  if (sD[so + 3] > 1) {
                    var al = sD[so + 3] / 255;
                    Rcol = Math.round(SR * (1 - al) + sD[so] * al);
                    Gcol = Math.round(SG * (1 - al) + sD[so + 1] * al);
                    Bcol = Math.round(SB * (1 - al) + sD[so + 2] * al);
                  }
                }
              }
              var o2 = (py * T + pxx) * 4;
              pix[o2] = Rcol; pix[o2 + 1] = Gcol; pix[o2 + 2] = Bcol; pix[o2 + 3] = 255;
              mask[py * T + pxx] = 1;
            }
          }
        }
      }

      // 6 轮 UV 边缘扩边膨胀，彻底杜绝接缝小黑点与锯齿
      for (var it = 0; it < 6; it++) {
        var snap = new Uint8ClampedArray(pix);
        var grew = false;
        for (var y2 = 1; y2 < T - 1; y2++) {
          for (var x2 = 1; x2 < T - 1; x2++) {
            var id = y2 * T + x2;
            if (mask[id]) continue;
            var srcId = -1;
            if (mask[id - 1]) srcId = id - 1;
            else if (mask[id + 1]) srcId = id + 1;
            else if (mask[id - T]) srcId = id - T;
            else if (mask[id + T]) srcId = id + T;
            if (srcId < 0) continue;
            var so2 = srcId * 4, dof = id * 4;
            pix[dof] = snap[so2]; pix[dof + 1] = snap[so2 + 1]; pix[dof + 2] = snap[so2 + 2];
            mask[id] = 2;
            grew = true;
          }
        }
        for (var k2 = 0; k2 < T * T; k2++) if (mask[k2] === 2) mask[k2] = 1;
        if (!grew) break;
      }
      actx.putImageData(img, 0, 0);

      var srcTex = (BASE_SILVER_PROPS && BASE_SILVER_PROPS.map) || Ne.ut_car_body_t_gm.value;
      var tex = new srcTex.constructor(atlas);
      if (typeof tex.onUploadCallback !== 'function') tex.onUploadCallback = function () {};
      tex.image = atlas;
      if (tex.source) tex.source.data = atlas;
      tex.flipY = false;
      if (tex.repeat) tex.repeat.set(1, 1);
      if (tex.offset) tex.offset.set(0, 0);
      if ('colorSpace' in srcTex) tex.colorSpace = srcTex.colorSpace;
      if ('encoding' in srcTex) tex.encoding = srcTex.encoding;
      tex.wrapS = 1001; tex.wrapT = 1001;
      tex.generateMipmaps = true;
      tex.needsUpdate = true;
      ultraPoliceTex = tex;

      // 3D 贴合曲面文字与警徽贴花
      var MeshCls = paintMeshes[0].constructor;
      var GeoCls = paintMeshes[0].geometry.constructor;
      var AttrCls = paintMeshes[0].geometry.attributes.position.constructor;
      var MatCls = ultraSilverCarPaintMats[0].constructor;
      var GrpCls = ultraSilverNode.constructor;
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
      addUD({ name: 'uHood', O: carPos(0.182, 0.52, 0), U: [0, 0, -1], V: [-1, 0, 0], N: [0, 1, 0], halfW: 0.20, halfH: 0.18, maxD: 0.35, minDot: 0.45, offset: 0.0024, tex: api.createHoodTex(Ne.ut_car_body_t_gm.value) });
      addUD({ name: 'uLBadge', O: carPos(0.452, 0.388, -0.88), U: [-1, 0, 0], V: [0, 1, 0], N: [0, 0, -1], halfW: 0.145, halfH: 0.195, maxD: 0.35, minDot: 0.35, offset: 0.0024, tex: api.createBadgeTex(Ne.ut_car_body_t_gm.value) });
      addUD({ name: 'uLGongAn', O: carPos(0.640, 0.382, -0.88), U: [-1, 0, 0], V: [0, 1, 0], N: [0, 0, -1], halfW: 0.255, halfH: 0.130, maxD: 0.35, minDot: 0.35, offset: 0.0024, tex: api.createGongAnTex(Ne.ut_car_body_t_gm.value) });
      addUD({ name: 'uRBadge', O: carPos(0.452, 0.388, 0.88), U: [1, 0, 0], V: [0, 1, 0], N: [0, 0, 1], halfW: 0.145, halfH: 0.195, maxD: 0.35, minDot: 0.35, offset: 0.0024, tex: api.createBadgeTex(Ne.ut_car_body_t_gm.value) });
      addUD({ name: 'uRGongAn', O: carPos(0.640, 0.382, 0.88), U: [1, 0, 0], V: [0, 1, 0], N: [0, 0, 1], halfW: 0.255, halfH: 0.130, maxD: 0.35, minDot: 0.35, offset: 0.0024, tex: api.createGongAnTex(Ne.ut_car_body_t_gm.value) });
      ultraSilverNode.add(ultraPoliceDecals);
    }

    function ensureSilverLoaded(cb) {
      if (ultraSilverNode) {
        cb();
        return;
      }
      if (ultraSilverLoading) return;
      ultraSilverLoading = true;
      showToast('正在加载太空银基础模型...');
      viewer.loadAsset({ url: './1.0.1/mesh/sm_car_ultra_silver.glb' }).then(function (asset) {
        ultraSilverLoading = false;
        asset._isSilver = true;
        ultraSilverNode = alignUltraToStudio(asset);
        S.ultraSilverNode = ultraSilverNode;
        addObjectToScene(ultraSilverNode);
        cb();
      }).catch(function (err) {
        ultraSilverLoading = false;
        console.error('[ultra-silver] load failed:', err);
        showToast('模型加载失败，请重试');
      });
    }

    Ct.on('ULTRA_COLOR', function (colorKey) {
      if (colorKey === 'yellow') {
        if (ultraSilverNode) ultraSilverNode.visible = false;
        if (ultraNode) ultraNode.visible = (activeModel === 'ultra');
        if (ultraPoliceDecals) ultraPoliceDecals.visible = false;
        if (S.api) S.api.setUltraPoliceActive(false);
      } else if (colorKey === 'silver') {
        ensureSilverLoaded(function () {
          if (ultraNode) ultraNode.visible = false;
          ultraSilverNode.visible = (activeModel === 'ultra');
          for (var j = 0; j < ultraSilverFlankMeshes.length; j++) ultraSilverFlankMeshes[j].visible = true;
          for (var i = 0; i < ultraSilverCarPaintMats.length; i++) {
            var m = ultraSilverCarPaintMats[i];
            if (BASE_SILVER_PROPS) {
              if (m.color) m.color.setHex(BASE_SILVER_PROPS.color);
              m.map = BASE_SILVER_PROPS.map;
              m.aoMap = BASE_SILVER_PROPS.aoMap;
              m.aoMapIntensity = BASE_SILVER_PROPS.aoMapIntensity;
              m.metalness = BASE_SILVER_PROPS.metalness;
              m.roughness = BASE_SILVER_PROPS.roughness;
              m.needsUpdate = true;
            }
          }
          if (ultraPoliceDecals) ultraPoliceDecals.visible = false;
          if (S.api) S.api.setUltraPoliceActive(false);
        });
      } else if (colorKey === 'police') {
        ensureSilverLoaded(function () {
          if (ultraNode) ultraNode.visible = false;
          ultraSilverNode.visible = (activeModel === 'ultra');
          buildUltraPolice();
          for (var j = 0; j < ultraSilverFlankMeshes.length; j++) ultraSilverFlankMeshes[j].visible = false;
          for (var i = 0; i < ultraSilverCarPaintMats.length; i++) {
            var m = ultraSilverCarPaintMats[i];
            if (m.color) m.color.setHex(0xffffff);
            if (ultraPoliceTex) m.map = ultraPoliceTex;
            m.aoMap = null;
            m.metalness = 0.72;
            m.roughness = 0.14;
            m.needsUpdate = true;
          }
          if (ultraPoliceDecals) ultraPoliceDecals.visible = true;
          if (S.api) S.api.setUltraPoliceActive(true);
        });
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
            '<img class="sb-logo-img sb-logo-ultra" src="./1.0.1/texture/t_su7_ultra_logo_sb.webp" alt="XIAOMI SU7 Ultra 2025" />' +
            '<div class="sb-card-sub">2025 款赛道性能版</div>' +
          '</div>' +
          '<span class="sb-badge">切换</span>' +
        '</button>' +
        '<button type="button" class="sb-card" data-model="vgt">' +
          '<div class="sb-card-main">' +
            '<img class="sb-logo-img sb-logo-vgt" src="./1.0.1/texture/t_vision_gt_logo_sb.webp" alt="XIAOMI Vision GT" />' +
            '<div class="sb-card-sub">概念超跑</div>' +
          '</div>' +
          '<span class="sb-badge">切换</span>' +
        '</button>' +
      '</div>' +
      '<div class="sb-section">' +
        '<div class="sb-label">功能模式</div>' +
        '<button type="button" class="sb-action" id="sb-fpv-btn">' +
          '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
            '<circle cx="12" cy="12" r="9"/>' +
            '<circle cx="12" cy="12" r="2.2"/>' +
            '<line x1="3.6" y1="9.5" x2="10" y2="11.2"/>' +
            '<line x1="20.4" y1="9.5" x2="14" y2="11.2"/>' +
            '<line x1="12" y1="14.2" x2="12" y2="21"/>' +
          '</svg>' +
          '<span class="sb-fpv-text">切换第一视角</span>' +
          '<kbd class="sb-kbd">V</kbd>' +
        '</button>' +
        '<button type="button" class="sb-action" id="sb-anim-btn">' +
          '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
            '<polygon points="6 3 20 12 6 21 6 3"/>' +
          '</svg>' +
          '<span class="sb-anim-text">进入动画</span>' +
          '<kbd class="sb-kbd">空格/长按</kbd>' +
        '</button>' +
        '<button type="button" class="sb-action" id="sb-photo-btn">' +
          '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
            '<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>' +
            '<circle cx="12" cy="13" r="4"/>' +
          '</svg>' +
          '<span class="sb-photo-text">进入照相模式</span>' +
          '<kbd class="sb-kbd">P</kbd>' +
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
          if (badge) badge.textContent = ((m === 'ultra' && ultraLoading) || (m === 'vgt' && vgtLoading)) ? '加载中...' : '切换';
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

    var animBtn = sidebar.querySelector('#sb-anim-btn');
    var animBtnText = animBtn && animBtn.querySelector('.sb-anim-text');
    if (animBtn) {
      animBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        if ((Ct.currentShowingState || 0) < 2) return;
        closeSidebar();
        Ct.emit(Ct.CLICKEFFECT, !Ct.isInClickEffect);
      });
    }

    var photoBtn = sidebar.querySelector('#sb-photo-btn');
    var photoBtnText = photoBtn && photoBtn.querySelector('.sb-photo-text');
    function setPhotoMode(on) {
      photoMode = !!on;
      document.body.classList.toggle('su7-photo-mode', photoMode);
      if (photoBtn) photoBtn.classList.toggle('active', photoMode);
      if (photoBtnText) photoBtnText.textContent = photoMode ? '退出照相模式' : '进入照相模式';
      if (photoMode) {
        closeSidebar();
        showToast('已进入照相模式：自由拖动旋转与双指/滚轮缩放，点击底部按钮拍照（按 P 退出）');
      }
    }

    photoBtn.addEventListener('click', function (e) {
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
        else if (fpvMode) setFpvMode(false);
        return;
      }
      if (!e.repeat && (e.key === 'v' || e.key === 'V')) {
        var ae = document.activeElement;
        if (ae && (ae.tagName === 'INPUT' || ae.tagName === 'TEXTAREA' || ae.tagName === 'SELECT')) return;
        if ((Ct.currentShowingState || 0) >= 2) {
          e.preventDefault();
          setFpvMode(!fpvMode);
        }
        return;
      }
      if (!e.repeat && (e.key === 'p' || e.key === 'P')) {
        var ae2 = document.activeElement;
        if (ae2 && (ae2.tagName === 'INPUT' || ae2.tagName === 'TEXTAREA' || ae2.tagName === 'SELECT')) return;
        if ((Ct.currentShowingState || 0) >= 2) {
          e.preventDefault();
          setPhotoMode(!photoMode);
        }
      }
    });

    /* ------------------------------------------- 第一视角（驾驶员座椅视角） */
    var fpvMode = false;
    var fpvBlend = 0;
    var fpvYaw = 0, fpvPitch = -0.07, fpvFov = 64;
    var fpvTargetYaw = 0, fpvTargetPitch = -0.07, fpvTargetFov = 64;
    var fpvDragging = false, fpvLastX = 0, fpvLastY = 0, fpvPinchDist = 0, fpvTouchId = -1;
    var savedExtFov = 33.4;
    var fpvHooked = false;
    var fpvBtn = sidebar.querySelector('#sb-fpv-btn');
    var fpvBtnText = fpvBtn && fpvBtn.querySelector('.sb-fpv-text');

    function clampFpv(val, mn, mx) {
      return Math.max(mn, Math.min(mx, val));
    }

    function getDriverEye() {
      if (activeModel === 'vgt') {
        // Vision GT：低矮座舱，眼位按 VGT 归一化包围盒重新定位
        return { x: -0.06, y: 1.00, z: -0.32 };
      }
      if (activeModel === 'ultra') {
        return { x: -0.08, y: 1.18, z: -0.39 };
      }
      return { x: -0.08, y: 1.15, z: -0.38 };
    }

    function ensureFpvCameraHook() {
      if (fpvHooked) return;
      var su = S.carSpeedUpdate;
      var orbitCtr = su && su._springCameraOB;
      var springCam = orbitCtr && orbitCtr._springCamera;
      var cam = viewer && viewer.camera;
      if (!orbitCtr || !springCam || !cam) return;
      fpvHooked = true;

      var V3 = cam.position.constructor;
      var Quat = cam.quaternion.constructor;
      var extPos = new V3();
      var extQuat = new Quat();
      var fpvPos = new V3();
      var fpvQuat = new Quat();
      var lookTarget = new V3();
      var savedFov = cam.fov || 33.4;

      var origOrbitUpdate = orbitCtr.update.bind(orbitCtr);
      var origCamUpdate = springCam.update.bind(springCam);

      springCam.update = function (dt) {
        origCamUpdate(dt);
        if (!fpvMode && fpvBlend <= 0.0005) return;
        extPos.copy(cam.position);
        extQuat.copy(cam.quaternion);
      };

      orbitCtr.update = function (dt) {
        var safeDt = Math.min(0.05, Math.max(0.001, dt || 0.016));
        if (fpvMode) {
          orbitCtr.targetFov = savedExtFov;
        }
        origOrbitUpdate(dt);
        if (!fpvMode && fpvBlend <= 0.0005) return;

        savedFov = cam.fov;
        var targetBlend = fpvMode ? 1 : 0;
        fpvBlend += (targetBlend - fpvBlend) * Math.min(1, safeDt * 7.5);
        if (!fpvMode && fpvBlend <= 0.001) {
          fpvBlend = 0;
          cam.fov = savedExtFov;
          cam.updateProjectionMatrix();
          return;
        }

        var sm = Math.min(1, safeDt * 12);
        fpvYaw += (fpvTargetYaw - fpvYaw) * sm;
        fpvPitch += (fpvTargetPitch - fpvPitch) * sm;
        fpvFov += (fpvTargetFov - fpvFov) * sm;

        var eye = getDriverEye();
        var vib = 0;
        if (su && Math.abs(su._currentVelocity || 0) > 0.05) {
          var tNow = performance.now() * 0.001;
          var vr = Math.min(1, Math.abs(su._currentVelocity) / 16);
          vib = Math.sin(tNow * 29) * 0.0016 * vr;
        }

        var cp = Math.cos(fpvPitch), sp = Math.sin(fpvPitch);
        var cy = Math.cos(fpvYaw), sy = Math.sin(fpvYaw);
        var dx = cp * cy, dy = sp, dz = -cp * sy;

        fpvPos.set(eye.x, eye.y + vib, eye.z);
        lookTarget.set(fpvPos.x + dx, fpvPos.y + dy, fpvPos.z + dz);

        cam.position.copy(fpvPos);
        cam.up.set(0, 1, 0);
        cam.lookAt(lookTarget);
        fpvQuat.copy(cam.quaternion);

        if (fpvBlend < 0.999) {
          cam.position.copy(extPos).lerp(fpvPos, fpvBlend);
          cam.quaternion.copy(extQuat).slerp(fpvQuat, fpvBlend);
          cam.fov = savedFov + (fpvFov - savedFov) * fpvBlend;
        } else {
          cam.position.copy(fpvPos);
          cam.quaternion.copy(fpvQuat);
          cam.fov = fpvFov;
        }
        cam.updateProjectionMatrix();
      };

      var cvs = viewer.canvas || document.querySelector('#root canvas');
      if (cvs) {
        cvs.addEventListener('pointerdown', function (e) {
          if (!fpvMode || e.pointerType === 'touch') return;
          if (e.button === 0) {
            fpvDragging = true;
            fpvLastX = e.pageX;
            fpvLastY = e.pageY;
          }
        });
        window.addEventListener('pointermove', function (e) {
          if (!fpvMode || !fpvDragging || e.pointerType === 'touch') return;
          var ddx = e.pageX - fpvLastX;
          var ddy = e.pageY - fpvLastY;
          fpvLastX = e.pageX;
          fpvLastY = e.pageY;
          var sens = 0.0028 * (fpvFov / 64);
          fpvTargetYaw = clampFpv(fpvTargetYaw + ddx * sens, -2.35, 2.35);
          fpvTargetPitch = clampFpv(fpvTargetPitch + ddy * sens, -0.65, 0.85);
        });
        window.addEventListener('pointerup', function () {
          fpvDragging = false;
        });
        cvs.addEventListener('wheel', function (e) {
          if (!fpvMode) return;
          e.preventDefault();
          e.stopPropagation();
          fpvTargetFov = clampFpv(fpvTargetFov + e.deltaY * 0.025, 38, 82);
        }, { passive: false, capture: true });

        cvs.addEventListener('touchstart', function (e) {
          if (!fpvMode) return;
          var ts = e.touches;
          if (ts.length === 1) {
            fpvPinchDist = 0;
            fpvTouchId = ts[0].identifier;
            fpvLastX = ts[0].pageX;
            fpvLastY = ts[0].pageY;
          } else if (ts.length >= 2) {
            fpvTouchId = -1;
            fpvPinchDist = Math.hypot(ts[0].pageX - ts[1].pageX, ts[0].pageY - ts[1].pageY);
          }
        }, { passive: true });
        cvs.addEventListener('touchmove', function (e) {
          if (!fpvMode) return;
          var ts = e.touches;
          if (ts.length === 1) {
            if (fpvPinchDist || ts[0].identifier !== fpvTouchId) {
              fpvPinchDist = 0;
              fpvTouchId = ts[0].identifier;
              fpvLastX = ts[0].pageX;
              fpvLastY = ts[0].pageY;
              return;
            }
            var ddx = ts[0].pageX - fpvLastX;
            var ddy = ts[0].pageY - fpvLastY;
            fpvLastX = ts[0].pageX;
            fpvLastY = ts[0].pageY;
            var sens = 0.0034 * (fpvFov / 64);
            fpvTargetYaw = clampFpv(fpvTargetYaw + ddx * sens, -2.35, 2.35);
            fpvTargetPitch = clampFpv(fpvTargetPitch + ddy * sens, -0.65, 0.85);
          } else if (ts.length >= 2) {
            fpvTouchId = -1;
            var dist = Math.hypot(ts[0].pageX - ts[1].pageX, ts[0].pageY - ts[1].pageY);
            if (!fpvPinchDist) { fpvPinchDist = dist; return; }
            var delta = clampFpv(fpvPinchDist - dist, -35, 35);
            fpvPinchDist = dist;
            fpvTargetFov = clampFpv(fpvTargetFov + delta * 0.08, 38, 82);
          }
        }, { passive: true });
      }
    }

    function setFpvMode(on) {
      ensureFpvCameraHook();
      var next = !!on;
      if (next === fpvMode) {
        closeSidebar();
        return;
      }
      var su = S.carSpeedUpdate;
      var orbitCtr = su && su._springCameraOB;
      fpvMode = next;
      document.body.classList.toggle('su7-fpv-mode', fpvMode);
      if (fpvBtn) fpvBtn.classList.toggle('active', fpvMode);
      if (fpvBtnText) fpvBtnText.textContent = fpvMode ? '退出第一视角' : '切换第一视角';

      if (fpvMode) {
        if (orbitCtr) {
          savedExtFov = orbitCtr.targetFov || 33.4;
          orbitCtr.enableControlCamera = false;
        }
        fpvTargetYaw = 0;
        fpvTargetPitch = -0.07;
        fpvTargetFov = 64;
        fpvYaw = 0;
        fpvPitch = -0.07;
        fpvFov = 64;
        fpvDragging = false;
        closeSidebar();
        showToast('已切换至第一视角（按 V 或在菜单中可切回）');
      } else {
        fpvDragging = false;
        if (orbitCtr) {
          var cam = viewer && viewer.camera;
          var targetFov = Ct.isInClickEffect
            ? (Ct.currentShowingState === 5 ? 25 : (Ct.currentShowingState === 3 ? 45 : 60))
            : 33.4;
          savedExtFov = targetFov;
          if (cam) {
            cam.fov = targetFov;
            cam.updateProjectionMatrix();
          }
          orbitCtr.enableControlCamera = true;
          orbitCtr.targetFov = targetFov;
        }
        closeSidebar();
        showToast('已切回原视角');
      }
    }

    if (fpvBtn) {
      fpvBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        setFpvMode(!fpvMode);
      });
    }

    function syncMenuVisibility(newState, fxOverride) {
      var cur = (typeof newState === 'number') ? newState : Ct.currentShowingState;
      var stateOk = (cur >= 2);
      var inFx = (typeof fxOverride === 'boolean') ? fxOverride : !!Ct.isInClickEffect;
      menuBtn.style.display = stateOk ? 'flex' : 'none';
      menuBtn.style.opacity = inFx ? '0' : '1';
      menuBtn.style.pointerEvents = inFx ? 'none' : 'auto';
    }
    Ct.on(Ct.UPDATESHOWINGSTATE, function (st) { syncMenuVisibility(st); });
    Ct.on(Ct.CLICKEFFECT, function (inFx) {
      syncMenuVisibility(undefined, !!inFx);
      if (animBtn) animBtn.classList.toggle('active', !!inFx);
      if (animBtnText) animBtnText.textContent = inFx ? '退出动画' : '进入动画';
    });
    syncMenuVisibility();
    setTimeout(syncMenuVisibility, 300);
    setTimeout(syncMenuVisibility, 1200);

    /* ------------------------------------------- Wallpaper Engine 全面适配 */
    window.__SU7_UI = {
      switchToModel: switchToModel,
      setFpvMode: setFpvMode,
      setPhotoMode: setPhotoMode,
      getActiveModel: function () { return activeModel; }
    };

    var weState = {
      autoOrbit: false,
      orbitSpeed: 0.45,
      paused: false,
      timeMode: false,
      clockSize: 100,
      ultraColor: 'yellow',
      su7ColorHex: '#25d6e9',
      props: {}
    };

    var WE_PREFS_KEY = 'su7_we_prefs_v1';
    function saveWePrefs() {
      try {
        localStorage.setItem(WE_PREFS_KEY, JSON.stringify({
          props: weState.props,
          autoOrbit: weState.autoOrbit,
          orbitSpeed: weState.orbitSpeed,
          timeMode: weState.timeMode,
          clockSize: weState.clockSize,
          hideui: document.body.classList.contains('su7-we-hideui'),
          showcursor: !document.body.classList.contains('su7-we-nocursor')
        }));
      } catch (e) {}
    }

    function loadWePrefs() {
      try {
        var raw = localStorage.getItem(WE_PREFS_KEY);
        if (!raw) return;
        var saved = JSON.parse(raw);
        if (saved.props) weState.props = Object.assign({}, saved.props, weState.props);
        if (typeof saved.autoOrbit === 'boolean') weState.autoOrbit = saved.autoOrbit;
        if (typeof saved.orbitSpeed === 'number') weState.orbitSpeed = saved.orbitSpeed;
        if (typeof saved.timeMode === 'boolean') {
          weState.timeMode = saved.timeMode;
          document.body.classList.toggle('su7-we-timemode', weState.timeMode);
        }
        if (typeof saved.clockSize === 'number') weState.clockSize = saved.clockSize;
        if (typeof saved.hideui === 'boolean') document.body.classList.toggle('su7-we-hideui', saved.hideui);
        if (typeof saved.showcursor === 'boolean') document.body.classList.toggle('su7-we-nocursor', !saved.showcursor);
      } catch (e) {}
    }
    loadWePrefs();

    /* ------------------------------------------- 时间壁纸模式时钟（Airstrike 字体 + 随车漆变色） */
    var clockEl = document.createElement('div');
    clockEl.id = 'su7-we-clock';
    document.body.appendChild(clockEl);

    function updateClockText() {
      var d = new Date();
      var hh = ('00' + d.getHours()).slice(-2);
      var mm = ('00' + d.getMinutes()).slice(-2);
      clockEl.textContent = hh + ':' + mm;
    }
    updateClockText();
    setInterval(updateClockText, 1000);

    function syncClockStyle() {
      clockEl.style.fontSize = 'calc(8.5vmin * ' + (weState.clockSize / 100) + ')';
      if (activeModel === 'ultra') {
        if (weState.ultraColor === 'silver') clockEl.style.color = '#dce3ec';
        else if (weState.ultraColor === 'police') clockEl.style.color = '#eef4ff';
        else clockEl.style.color = '#ffe853';
      } else if (activeModel === 'vgt') {
        clockEl.style.color = '#dce3ec';
      } else {
        clockEl.style.color = weState.su7ColorHex || '#25d6e9';
      }
    }
    syncClockStyle();

    Ct.on(Ct.CHANGECOLOR, function (col, tcar) {
      if (tcar) {
        weState.su7ColorHex = '#ffffff';
      } else if (col && typeof col.getHexString === 'function') {
        var c = col.clone();
        if (typeof c.convertLinearToSRGB === 'function') c.convertLinearToSRGB();
        weState.su7ColorHex = '#' + c.getHexString();
      }
      if (S.b4 && activeModel === 'su7') {
        for (var bi = 0; bi < S.b4.length; bi++) {
          if (S.b4[bi].col === col && S.b4[bi].tcar === tcar) {
            weState.props.su7color = String(bi);
            saveWePrefs();
            break;
          }
        }
      }
      syncClockStyle();
    });
    Ct.on('ULTRA_COLOR', function (ck) {
      weState.ultraColor = ck || 'yellow';
      weState.props.ultracolor = weState.ultraColor;
      syncClockStyle();
      saveWePrefs();
    });
    Ct.on('SWITCH_CAR_MODEL', function (m) {
      weState.props.carmodel = m || 'su7';
      syncClockStyle();
      saveWePrefs();
    });

    function isWallpaperEngine() {
      return !!(
        window.wallpaperRegisterAudioListener ||
        window.wallpaperRequestRandomFileForProperty ||
        /WallpaperEngine/i.test(navigator.userAgent)
      );
    }
    if (isWallpaperEngine() && !localStorage.getItem(WE_PREFS_KEY)) {
      document.body.classList.add('su7-we-nocursor');
    }

    // Wallpaper Engine 宿主是否已经下发过属性：普通网页里永远为 false，
    // 这样浏览器打开时不会拿上一次会话缓存的车型把自己切到 Ultra / Vision GT。
    var weHostActive = false;

    function applyWeSceneProps() {
      if (!weHostActive) return;
      if ((Ct.currentShowingState || 0) < 2) return;
      var p = weState.props;
      if (p.carmodel !== undefined && p.carmodel !== activeModel) {
        switchToModel(p.carmodel);
      }
      if (p.su7color !== undefined && activeModel === 'su7') {
        var idx = parseInt(p.su7color, 10);
        if (!isNaN(idx) && S.b4 && S.b4[idx]) {
          Ct.emit(Ct.CHANGECOLOR, S.b4[idx].col, S.b4[idx].tcar);
        }
      }
      if (p.ultracolor !== undefined && activeModel === 'ultra') {
        weState.ultraColor = p.ultracolor;
        Ct.emit('ULTRA_COLOR', p.ultracolor);
      }
      if (p.viewstate !== undefined) {
        var st = parseInt(p.viewstate, 10);
        if (st >= 2 && st <= 5 && st !== Ct.currentShowingState) {
          Ct.emit(Ct.UPDATESHOWINGSTATE, st);
        }
      }
      if (p.fpvmode !== undefined && !!p.fpvmode !== fpvMode) {
        setFpvMode(!!p.fpvmode);
      }
      if (p.playanim !== undefined && !!p.playanim !== !!Ct.isInClickEffect) {
        Ct.emit(Ct.CLICKEFFECT, !!p.playanim);
      }
      if (p.policelights !== undefined && S.api && S.api.setLights) {
        S.api.setLights(!!p.policelights);
      }
      if (p.policesiren !== undefined && S.api && S.api.setSiren) {
        S.api.setSiren(!!p.policesiren);
      }
      syncClockStyle();
    }

    var weAppliedOnce = false;
    var isApplyingWeProps = false;
    Ct.on(Ct.UPDATESHOWINGSTATE, function (st) {
      if (st >= 2) {
        if (!weAppliedOnce) {
          weAppliedOnce = true;
          isApplyingWeProps = true;
          applyWeSceneProps();
          isApplyingWeProps = false;
          setTimeout(function () {
            isApplyingWeProps = true;
            applyWeSceneProps();
            isApplyingWeProps = false;
          }, 150);
        } else if (!isApplyingWeProps) {
          weState.props.viewstate = String(st);
          saveWePrefs();
        }
      }
    });
    if ((Ct.currentShowingState || 0) >= 2 && !weAppliedOnce) {
      weAppliedOnce = true;
      isApplyingWeProps = true;
      applyWeSceneProps();
      isApplyingWeProps = false;
      setTimeout(function () {
        isApplyingWeProps = true;
        applyWeSceneProps();
        isApplyingWeProps = false;
      }, 150);
    }

    var weCvs = (viewer && viewer.canvas) || document.querySelector('#root canvas');
    if (weCvs) {
      weCvs.addEventListener('webglcontextlost', function (e) {
        e.preventDefault();
      }, false);
    }

    (function startWeOrbitLoop() {
      var last = performance.now();
      function tick(now) {
        var dt = Math.min(0.05, (now - last) * 0.001);
        last = now;
        if (!weState.paused && weState.autoOrbit && !fpvMode && (Ct.currentShowingState || 0) >= 2) {
          var su = S.carSpeedUpdate;
          var orbitCtr = su && su._springCameraOB;
          if (orbitCtr && orbitCtr._button === -1 && orbitCtr._deltaRotation) {
            orbitCtr._deltaRotation.y += dt * 0.18 * weState.orbitSpeed;
          }
        }
        requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    })();

    var weBridge = window.__SU7_WE_BRIDGE || {};
    weBridge.onProperties = function (properties) {
      if (!properties) return;
      // 走到这里说明是 Wallpaper Engine 宿主在推属性，才允许回放上次会话的车型/视角
      weHostActive = true;
      if (properties.carmodel) weState.props.carmodel = properties.carmodel.value;
      if (properties.su7color) weState.props.su7color = properties.su7color.value;
      if (properties.ultracolor) weState.props.ultracolor = properties.ultracolor.value;
      if (properties.viewstate) weState.props.viewstate = properties.viewstate.value;
      if (properties.fpvmode) weState.props.fpvmode = properties.fpvmode.value;
      if (properties.playanim) weState.props.playanim = properties.playanim.value;
      if (properties.policelights) weState.props.policelights = properties.policelights.value;
      if (properties.policesiren) weState.props.policesiren = properties.policesiren.value;
      if (properties.autoorbit) weState.autoOrbit = !!properties.autoorbit.value;
      if (properties.orbitspeed) weState.orbitSpeed = Number(properties.orbitspeed.value) || 0.45;
      if (properties.hideui !== undefined) {
        document.body.classList.toggle('su7-we-hideui', !!properties.hideui.value);
      }
      if (properties.timemode !== undefined) {
        weState.timeMode = !!properties.timemode.value;
        document.body.classList.toggle('su7-we-timemode', weState.timeMode);
      }
      if (properties.clocksize !== undefined) {
        weState.clockSize = Number(properties.clocksize.value) || 100;
        syncClockStyle();
      }
      if (properties.showcursor !== undefined) {
        document.body.classList.toggle('su7-we-nocursor', !properties.showcursor.value);
      }
      saveWePrefs();
      applyWeSceneProps();
    };
    weBridge.onPaused = function (isPaused) {
      weState.paused = !!isPaused;
      if (isPaused && S.api && S.api.sirenEngine) {
        S.api.sirenEngine.stop();
      }
    };
    window.__SU7_WE_BRIDGE = weBridge;
    if (weBridge.queuedProps) {
      weBridge.onProperties(weBridge.queuedProps);
      weBridge.queuedProps = null;
    }

    /* ------------------------------------------- 全车型雷达动画：纯粒子 3D 细节城市 + 自由拖拽 + 周边及路边停泊车流 */
    (function initRadarCity() {
      var PointsCls = S.Points;
      var ShaderMatCls = S.ShaderMaterial;
      var GeoCls = S.BufferGeometry;
      var AttrCls = S.Float32BufferAttribute || S.BufferAttribute;
      var MeshCls = S.Mesh;
      var GrpCls = S.Group;
      if (!PointsCls || !ShaderMatCls || !GeoCls || !AttrCls || !MeshCls) return;

      var P = [], C = [], SZ = [], KIND = [], ENTRYZ = [];
      var curEntryZ = 0;

      function pushPt(x, y, z, r, g, b, sz, kind) {
        P.push(x, y, z);
        C.push(r, g, b);
        SZ.push(sz);
        KIND.push(kind || 0);
        ENTRYZ.push(kind === 1 ? curEntryZ : 0);
      }

      var LOOP = 140.0;
      var HALF = LOOP * 0.5;
      function wrapX(x) {
        return ((x + HALF) % LOOP + LOOP) % LOOP - HALF;
      }

      var seed = 1337;
      function rnd() {
        seed = (seed * 16807) % 2147483647;
        return (seed - 1) / 2147483646;
      }

      // 将 3D 结构线段转为带微扰的纯粒子点列（彻底消除生硬几何线条）
      function addLineSeg(x0, y0, z0, x1, y1, z1, r, g, b, a, stepLen, kindVal) {
        var dx = x1 - x0, dy = y1 - y0, dz = z1 - z0;
        var len = Math.sqrt(dx * dx + dy * dy + dz * dz);
        var step = stepLen || 0.36;
        var n = Math.max(2, Math.ceil(len / step));
        var k = kindVal !== undefined ? kindVal : 1;
        var jit = k === 2 ? 0.025 : 0.055;
        var baseSz = (0.85 + a * 0.95) * (k === 2 ? 1.05 : 1.0);
        for (var i = 0; i <= n; i++) {
          var t = i / n;
          var px = wrapX(x0 + dx * t + (rnd() - 0.5) * jit);
          var py = Math.max(0.02, y0 + dy * t + (rnd() - 0.5) * jit);
          var pz = z0 + dz * t + (rnd() - 0.5) * jit;
          var br = 0.65 + 0.45 * a;
          pushPt(px, py, pz, Math.min(1, r * br), Math.min(1, g * br), Math.min(1, b * br), baseSz * (0.82 + rnd() * 0.42), k);
        }
      }

      // 3D 盒体采样为粒子棱线与结构节点（无实体、无线框硬边）
      function addBoxLines(cx, y0, cz, w, h, d, r, g, b, a, stepLen, kindVal) {
        var x0 = cx - w * 0.5, x1 = cx + w * 0.5;
        var y1 = y0 + h;
        var z0 = cz - d * 0.5, z1 = cz + d * 0.5;
        var st = stepLen || 0.46;
        var kv = kindVal !== undefined ? kindVal : 1;
        addLineSeg(x0,y0,z0, x1,y0,z0, r,g,b,a, st, kv); addLineSeg(x1,y0,z0, x1,y0,z1, r,g,b,a, st, kv);
        addLineSeg(x1,y0,z1, x0,y0,z1, r,g,b,a, st, kv); addLineSeg(x0,y0,z1, x0,y0,z0, r,g,b,a, st, kv);
        addLineSeg(x0,y1,z0, x1,y1,z0, r,g,b,a, st, kv); addLineSeg(x1,y1,z0, x1,y1,z1, r,g,b,a, st, kv);
        addLineSeg(x1,y1,z1, x0,y1,z1, r,g,b,a, st, kv); addLineSeg(x0,y1,z1, x0,y1,z0, r,g,b,a, st, kv);
        addLineSeg(x0,y0,z0, x0,y1,z0, r,g,b,a, st, kv); addLineSeg(x1,y0,z0, x1,y1,z0, r,g,b,a, st, kv);
        addLineSeg(x1,y0,z1, x1,y1,z1, r,g,b,a, st, kv); addLineSeg(x0,y0,z1, x0,y1,z1, r,g,b,a, st, kv);
      }

      // 3D 圆柱体/灯杆/圆塔采样为纯粒子点云结构
      function addCylLines(x0, y0, z0, x1, y1, z1, r0, r1, segs, rings, cr, cg, cb, a, kindVal) {
        var dx = x1 - x0, dy = y1 - y0, dz = z1 - z0;
        var len = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (len < 1e-4) return;
        var ux = dx / len, uy = dy / len, uz = dz / len;
        var ax = Math.abs(uy) < 0.9 ? 0 : 1, ay = Math.abs(uy) < 0.9 ? 1 : 0, az = 0;
        var tx = uy * az - uz * ay, ty = uz * ax - ux * az, tz = ux * ay - uy * ax;
        var tl = Math.sqrt(tx * tx + ty * ty + tz * tz) || 1;
        tx /= tl; ty /= tl; tz /= tl;
        var bx = uy * tz - uz * ty, by = uz * tx - ux * tz, bz = ux * ty - uy * tx;
        var kv = kindVal !== undefined ? kindVal : 2;
        var stepRing = kv === 1 ? 0.45 : 0.14;

        var ringCnt = Math.max(2, rings || 2);
        for (var ri = 0; ri < ringCnt; ri++) {
          var t = ri / (ringCnt - 1);
          var cx = x0 + dx * t, cy = y0 + dy * t, cz = z0 + dz * t;
          var rr = r0 + (r1 - r0) * t;
          var circumPts = Math.max(segs, Math.ceil((2 * Math.PI * rr) / stepRing));
          for (var i = 0; i < circumPts; i++) {
            var th = (i / circumPts) * Math.PI * 2;
            pushPt(
              wrapX(cx + (Math.cos(th) * tx + Math.sin(th) * bx) * rr + (rnd() - 0.5) * 0.03),
              cy + (Math.cos(th) * ty + Math.sin(th) * by) * rr + (rnd() - 0.5) * 0.03,
              cz + (Math.cos(th) * tz + Math.sin(th) * bz) * rr + (rnd() - 0.5) * 0.03,
              cr, cg, cb, 0.95 + a * 0.8, kv
            );
          }
        }
        var ribStep = segs >= 10 ? 2 : 2;
        for (var j = 0; j < segs; j += ribStep) {
          var th2 = (j / segs) * Math.PI * 2;
          var rx = Math.cos(th2) * tx + Math.sin(th2) * bx;
          var ry = Math.cos(th2) * ty + Math.sin(th2) * by;
          var rz = Math.cos(th2) * tz + Math.sin(th2) * bz;
          addLineSeg(x0 + rx * r0, y0 + ry * r0, z0 + rz * r0, x1 + rx * r1, y1 + ry * r1, z1 + rz * r1, cr, cg, cb, a * 0.9, kv === 1 ? 0.55 : 0.24, kv);
        }
      }

      // 3D 极简线框+粒子矩形建筑（轮廓棱线 + 结构竖肋 + 错落楼层环线 + 骑楼立柱雨棚 + 屋顶机电盒 + 散射粒子窗带）
      function addBoxBldg(cx, cz, bw, bd, bh, y0, dim, winDense) {
        var wx = wrapX(cx);
        var zDir = cz > 0 ? 1 : -1;
        var frontZ = cz - zDir * (bd * 0.5);
        var backZ = cz + zDir * (bd * 0.5);
        var xA = wx - bw * 0.5, xB = wx + bw * 0.5;
        var hTop = y0 + bh;

        // 主体 3D 线框
        addBoxLines(wx, y0, cz, bw, bh, bd, 0.36 * dim, 0.78 * dim, 0.98 * dim, 0.36 * dim);
        // 临街外凸竖向立柱线条
        var pilars = Math.max(2, Math.floor(bw / 3.0));
        for (var pi = 1; pi < pilars; pi++) {
          var pxRib = xA + (pi / pilars) * bw;
          addLineSeg(pxRib, y0, frontZ, pxRib, hTop, frontZ, 0.30 * dim, 0.72 * dim, 0.94 * dim, 0.24 * dim);
        }
        // 屋顶女儿墙 & 屋顶机电房线框
        addBoxLines(wx, hTop, cz, bw + 0.24, 0.38, bd + 0.24, 0.48 * dim, 0.88 * dim, 1.0 * dim, 0.44 * dim);
        if (bw > 5.0 && bd > 4.0) {
          addBoxLines(wx - bw * 0.16, hTop + 0.38, cz, bw * 0.32, 1.4, bd * 0.36, 0.40 * dim, 0.82 * dim, 0.98 * dim, 0.34 * dim);
          addBoxLines(wx + bw * 0.22, hTop + 0.38, cz + zDir * 0.4, 1.2, 0.9, 1.2, 0.48 * dim, 0.88 * dim, 1.0 * dim, 0.36 * dim);
        }
        // 底层骑楼圆柱线框 + 入口挑檐雨棚线框
        if (y0 < 0.5 && bh > 6.5) {
          addBoxLines(wx, 3.5, frontZ - zDir * 0.65, bw * 0.86, 0.22, 1.3, 0.44 * dim, 0.86 * dim, 1.0 * dim, 0.42 * dim);
          for (var col = 0; col <= 3; col++) {
            var colX = wx - bw * 0.38 + (col / 3) * (bw * 0.76);
            addCylLines(colX, 0, frontZ - zDir * 1.1, colX, 3.5, frontZ - zDir * 1.1, 0.16, 0.16, 6, 2, 0.44 * dim, 0.84 * dim, 1.0 * dim, 0.38 * dim);
          }
        }

        // 水平楼层环形结构线 + 发光微粒窗带
        var floorH = 1.45 + rnd() * 0.22;
        var floors = Math.floor(bh / floorH);
        for (var fl = 1; fl <= floors; fl++) {
          var fy = y0 + fl * floorH;
          if (fy > hTop) break;
          var isCrown = fl === floors;
          if (!isCrown && fl % 2 === 0) {
            addLineSeg(xA, fy, frontZ, xB, fy, frontZ, 0.32 * dim, 0.76 * dim, 0.96 * dim, 0.20 * dim);
            addLineSeg(xA, fy, frontZ, xA, fy, backZ, 0.26 * dim, 0.68 * dim, 0.92 * dim, 0.16 * dim);
            addLineSeg(xB, fy, frontZ, xB, fy, backZ, 0.26 * dim, 0.68 * dim, 0.92 * dim, 0.16 * dim);
          }
          if (!isCrown && rnd() < 0.20) continue;
          var segs = Math.max(4, Math.floor(bw * (isCrown ? 3.6 : (winDense || 2.8))));
          for (var sx = 0; sx <= segs; sx++) {
            if (!isCrown && rnd() < 0.26) continue;
            var px = (cx - bw * 0.5) + (sx / segs) * bw + (rnd() - 0.5) * 0.12;
            var lum = isCrown ? 0.98 : (0.48 + 0.48 * rnd());
            pushPt(wrapX(px), fy + (rnd() - 0.5) * 0.06, frontZ + (rnd() - 0.5) * 0.10,
              (0.42 * lum + 0.18) * dim, (0.88 * lum + 0.10) * dim, 1.0 * dim,
              isCrown ? 1.5 : 1.15, 1);
          }
          var sSegs = Math.max(3, Math.floor(bd * 2.0));
          for (var sz2 = 0; sz2 <= sSegs; sz2++) {
            if (!isCrown && rnd() < 0.36) continue;
            var pz = frontZ + zDir * (sz2 / sSegs) * bd;
            pushPt(wrapX(cx - bw * 0.5), fy, pz, 0.38 * dim, 0.84 * dim, 0.98 * dim, 1.1, 1);
            pushPt(wrapX(cx + bw * 0.5), fy, pz, 0.38 * dim, 0.84 * dim, 0.98 * dim, 1.1, 1);
          }
        }
        // 立面轻薄粒子弥散
        var volCnt = Math.floor((bw + bd) * bh * 0.65);
        for (var vp = 0; vp < volCnt; vp++) {
          var vx = (cx - bw * 0.5) + rnd() * bw;
          var vy = y0 + rnd() * bh;
          var vz = frontZ + zDir * rnd() * bd;
          pushPt(wrapX(vx), vy, vz, 0.38 * dim, 0.84 * dim, 1.0 * dim, 1.05 + rnd() * 0.75, 1);
        }
      }

      // 3D 极简线框+粒子圆柱地标塔楼
      function addCylBldg(cx, cz, rad, bh, dim) {
        var wx = wrapX(cx);
        var ringLayers = Math.max(4, Math.floor(bh / 2.2));
        addCylLines(wx, 0, cz, wx, bh, cz, rad, rad * 0.96, 12, ringLayers, 0.38 * dim, 0.82 * dim, 1.0 * dim, 0.30 * dim);
        addCylLines(wx, bh, cz, wx, bh + 1.4, cz, rad * 0.55, rad * 0.45, 10, 2, 0.46 * dim, 0.88 * dim, 1.0 * dim, 0.38 * dim);
        addLineSeg(wx, bh + 1.4, cz, wx, bh + 4.8, cz, 0.60 * dim, 0.94 * dim, 1.0 * dim, 0.60 * dim);

        var rings = Math.floor(bh / 1.45);
        for (var r = 1; r <= rings; r++) {
          var ry = r * 1.45;
          var isTop = r === rings;
          var ptsOnRing = Math.floor(rad * 12);
          for (var i = 0; i < ptsOnRing; i++) {
            if (!isTop && rnd() < 0.24) continue;
            var ang = (i / ptsOnRing) * Math.PI * 2;
            pushPt(wrapX(cx + Math.cos(ang) * rad), ry, cz + Math.sin(ang) * rad,
              (isTop ? 0.78 : 0.46) * dim, (isTop ? 0.98 : 0.90) * dim, 1.0 * dim,
              isTop ? 1.5 : 1.15, 1);
          }
        }
      }

      // 1. 两侧多类型错落 3D 极简建筑群 (|z| = 17.5..38m)
      var cityBlocks = [
        { x: -62, z: -20.5, w: 13.5, d: 6.5, h: 8.2, type: 'podium' },
        { x: -45, z: -22.0, w: 9.2, d: 7.5, h: 21.5, type: 'stepped' },
        { x: -31, z: -19.2, w: 8.0, d: 6.2, h: 13.5, type: 'twin' },
        { x: -17, z: -23.5, w: 11.0, d: 6.8, h: 24.8, type: 'tower' },
        { x: -2, z: -19.8, w: 12.6, d: 5.8, h: 7.6, type: 'podium' },
        { x: 14, z: -21.5, w: 4.8, d: 4.8, h: 19.2, type: 'cyl' },
        { x: 29, z: -20.2, w: 10.2, d: 7.2, h: 26.0, type: 'stepped' },
        { x: 46, z: -22.8, w: 8.8, d: 6.4, h: 15.2, type: 'twin' },
        { x: 60, z: -19.6, w: 11.4, d: 6.0, h: 9.4, type: 'podium' },

        { x: -57, z: 21.5, w: 10.0, d: 6.8, h: 22.4, type: 'stepped' },
        { x: -41, z: 19.4, w: 13.2, d: 5.8, h: 7.8, type: 'podium' },
        { x: -25, z: 22.8, w: 8.6, d: 6.6, h: 25.4, type: 'tower' },
        { x: -9, z: 20.4, w: 4.6, d: 4.6, h: 17.6, type: 'cyl' },
        { x: 5, z: 21.8, w: 10.6, d: 7.0, h: 14.8, type: 'twin' },
        { x: 21, z: 19.6, w: 12.2, d: 6.0, h: 8.4, type: 'podium' },
        { x: 37, z: 22.2, w: 9.6, d: 7.4, h: 24.2, type: 'stepped' },
        { x: 53, z: 20.5, w: 8.4, d: 6.2, h: 19.0, type: 'tower' },
        { x: 66, z: 23.0, w: 11.0, d: 6.8, h: 12.4, type: 'twin' },

        { x: -52, z: -32.5, w: 12.0, d: 7.0, h: 27.0, type: 'tower', back: 1 },
        { x: -26, z: -34.0, w: 14.0, d: 8.0, h: 30.5, type: 'stepped', back: 1 },
        { x: 4, z: -31.8, w: 11.5, d: 7.0, h: 24.5, type: 'tower', back: 1 },
        { x: 34, z: -33.5, w: 13.0, d: 7.5, h: 29.0, type: 'stepped', back: 1 },
        { x: 58, z: -31.0, w: 11.0, d: 6.5, h: 22.0, type: 'tower', back: 1 },
        { x: -48, z: 33.0, w: 13.0, d: 7.5, h: 28.5, type: 'stepped', back: 1 },
        { x: -18, z: 31.5, w: 11.5, d: 6.8, h: 25.0, type: 'tower', back: 1 },
        { x: 12, z: 34.2, w: 14.0, d: 7.8, h: 31.0, type: 'stepped', back: 1 },
        { x: 42, z: 32.0, w: 12.0, d: 7.0, h: 26.5, type: 'tower', back: 1 }
      ];

      var frontBldgVecs = [];
      for (var bi = 0; bi < cityBlocks.length; bi++) {
        var b = cityBlocks[bi];
        var dim = b.back ? 0.68 : 1.02;
        var bDepth = b.type === 'cyl' ? b.w * 2.0 : b.d;
        var bHalfW = b.type === 'cyl' ? b.w : b.w * 0.5;
        var fz = b.z > 0 ? Math.max(2.0, b.z - bDepth * 0.5) : Math.min(-2.0, b.z + bDepth * 0.5);
        curEntryZ = fz;
        if (!b.back && frontBldgVecs.length < 18) {
          frontBldgVecs.push([b.x, bHalfW, Math.abs(fz), b.z > 0 ? 1.0 : -1.0]);
        }
        if (b.type === 'podium') {
          addBoxBldg(b.x, b.z, b.w, b.d, b.h, 0, dim, 3.2);
          addBoxBldg(b.x + (rnd() - 0.5) * 3.0, b.z, b.w * 0.38, b.d * 0.42, 2.4, b.h, dim * 1.05, 2.2);
        } else if (b.type === 'stepped') {
          var h1 = b.h * 0.34, h2 = b.h * 0.42, h3 = b.h * 0.24;
          addBoxBldg(b.x, b.z, b.w, b.d, h1, 0, dim, 3.0);
          addBoxBldg(b.x + 0.6, b.z + (b.z > 0 ? 0.6 : -0.6), b.w * 0.72, b.d * 0.72, h2, h1, dim, 2.8);
          addBoxBldg(b.x + 0.9, b.z + (b.z > 0 ? 1.0 : -1.0), b.w * 0.45, b.d * 0.48, h3, h1 + h2, dim * 1.05, 2.6);
          addLineSeg(wrapX(b.x + 0.9), b.h, b.z + (b.z > 0 ? 1.0 : -1.0), wrapX(b.x + 0.9), b.h + 4.2, b.z + (b.z > 0 ? 1.0 : -1.0), 0.72 * dim, 0.96 * dim, 1.0 * dim, 0.62 * dim);
        } else if (b.type === 'twin') {
          addBoxBldg(b.x - b.w * 0.26, b.z, b.w * 0.46, b.d * 0.88, b.h, 0, dim, 2.8);
          addBoxBldg(b.x + b.w * 0.26, b.z + (b.z > 0 ? 0.8 : -0.8), b.w * 0.46, b.d * 0.82, b.h * 0.72, 0, dim * 0.95, 2.6);
          addBoxLines(wrapX(b.x), b.h * 0.48, b.z + (b.z > 0 ? 0.3 : -0.3), b.w * 0.40, 1.5, 2.2, 0.46 * dim, 0.88 * dim, 1.0 * dim, 0.38 * dim);
        } else if (b.type === 'cyl') {
          addCylBldg(b.x, b.z, b.w, b.h, dim);
        } else {
          addBoxBldg(b.x, b.z, b.w, b.d, b.h, 0, dim, 3.0);
        }
      }
      curEntryZ = 0;

      // 2. 极简 3D 线框+粒子路灯、电线杆（含横担/绝缘子/变压器）与交通门架
      // 2a. 路灯：3D 六边形底座框 + 锥形灯杆线框 + 斜挑臂斜撑 + 长方体灯头框 + 粒子光晕
      for (var li = 0; li < 8; li++) {
        for (var side = -1; side <= 1; side += 2) {
          var lxPole = wrapX(-61 + li * 17.5 + (side > 0 ? 8.5 : 0) + (rnd() - 0.5) * 1.8);
          var lzPole = side * (12.4 + rnd() * 0.7);
          var poleH = 6.6 + rnd() * 0.8;
          addCylLines(lxPole, 0, lzPole, lxPole, 0.45, lzPole, 0.24, 0.18, 6, 2, 0.62, 0.92, 1.0, 0.58);
          addCylLines(lxPole, 0.45, lzPole, lxPole, poleH, lzPole, 0.12, 0.06, 6, 3, 0.72, 0.96, 1.0, 0.68);
          var armLen = 1.75;
          var lampZ = lzPole - side * armLen;
          var lampY = poleH + 0.32;
          addLineSeg(lxPole, poleH - 0.04, lzPole, lxPole, lampY, lampZ, 0.82, 0.98, 1.0, 0.80);
          addLineSeg(lxPole, poleH - 0.82, lzPole, lxPole, poleH + 0.10, lzPole - side * 0.78, 0.68, 0.94, 1.0, 0.58);
          addBoxLines(lxPole, lampY - 0.06, lampZ, 0.38, 0.14, 0.76, 0.92, 1.0, 1.0, 0.85);
          for (var lp = 0; lp < 16; lp++) {
            pushPt(wrapX(lxPole + (rnd() - 0.5) * 0.22), lampY - 0.10 + (rnd() - 0.5) * 0.12, lampZ + (rnd() - 0.5) * 0.26,
              0.96, 1.0, 1.0, 2.25, 2);
          }
          for (var cone = 0; cone < 22; cone++) {
            var cf = rnd();
            var cr = 0.22 + cf * 1.35;
            var ca = rnd() * Math.PI * 2;
            pushPt(wrapX(lxPole + Math.cos(ca) * cr), lampY - cf * 4.2, lampZ + Math.sin(ca) * cr,
              0.62, 0.94, 1.0, 1.05 + (1 - cf) * 0.75, 2);
          }
        }
      }

      // 2b. 极简 3D 线框电线杆（杆身线条 + 双层横担线框 + 绝缘子线框 + 柱上变压器线框 + 细架空线）
      var prevPoleX = null;
      for (var ui = 0; ui < 6; ui++) {
        var ux = -58 + ui * 23.2 + (rnd() - 0.5) * 2.4;
        var wxU = wrapX(ux);
        var uz = -15.6 + (rnd() - 0.5) * 0.35;
        var uh = 8.4 + rnd() * 0.6;
        addCylLines(wxU, 0, uz, wxU, uh, uz, 0.17, 0.10, 6, 3, 0.58, 0.88, 1.0, 0.56);
        addLineSeg(wxU, uh, uz, wxU, uh + 0.6, uz, 0.78, 0.96, 1.0, 0.68);
        addBoxLines(wxU, uh - 0.42, uz, 0.14, 0.14, 2.3, 0.72, 0.94, 1.0, 0.64);
        addBoxLines(wxU, uh - 1.35, uz, 0.12, 0.12, 1.7, 0.66, 0.90, 1.0, 0.56);
        addLineSeg(wxU, uh - 1.10, uz, wxU, uh - 0.42, uz - 0.85, 0.58, 0.88, 1.0, 0.50);
        addLineSeg(wxU, uh - 1.10, uz, wxU, uh - 0.42, uz + 0.85, 0.58, 0.88, 1.0, 0.50);
        for (var ins = -1; ins <= 1; ins++) {
          addCylLines(wxU, uh - 0.28, uz + ins * 0.95, wxU, uh - 0.06, uz + ins * 0.95, 0.075, 0.055, 5, 2, 0.86, 0.98, 1.0, 0.76);
        }
        if (ui % 2 === 1) {
          addCylLines(wxU + 0.42, uh - 3.3, uz, wxU + 0.42, uh - 2.1, uz, 0.34, 0.34, 8, 3, 0.62, 0.92, 1.0, 0.54);
          addBoxLines(wxU + 0.22, uh - 3.4, uz, 0.56, 0.10, 0.56, 0.68, 0.94, 1.0, 0.56);
        }
        if (prevPoleX !== null) {
          var span = ux - prevPoleX;
          for (var w = 0; w < 14; w++) {
            var wf0 = w / 14, wf1 = (w + 1) / 14;
            var s0 = Math.sin(wf0 * Math.PI) * 0.42, s1 = Math.sin(wf1 * Math.PI) * 0.42;
            var xA2 = wrapX(prevPoleX + wf0 * span), xB2 = wrapX(prevPoleX + wf1 * span);
            if (Math.abs(xB2 - xA2) < 15.0) {
              addLineSeg(xA2, uh - 0.12 - s0, uz - 0.95, xB2, uh - 0.12 - s1, uz - 0.95, 0.52, 0.88, 1.0, 0.32);
              addLineSeg(xA2, uh - 0.12 - s0 * 0.96, uz, xB2, uh - 0.12 - s1 * 0.96, uz, 0.52, 0.88, 1.0, 0.32);
              addLineSeg(xA2, uh - 0.12 - s0 * 0.92, uz + 0.95, xB2, uh - 0.12 - s1 * 0.92, uz + 0.95, 0.52, 0.88, 1.0, 0.32);
            }
          }
        }
        prevPoleX = ux;
      }

      // 2c. 极简 3D 线框悬臂交通指示牌门架
      var signSpecs = [[-36, -13.2, -1], [8, 13.4, 1], [44, -13.1, -1]];
      for (var si = 0; si < signSpecs.length; si++) {
        var sx0 = wrapX(signSpecs[si][0]), sz0 = signSpecs[si][1], sDir = signSpecs[si][2];
        addCylLines(sx0, 0, sz0, sx0, 5.7, sz0, 0.15, 0.13, 6, 3, 0.68, 0.94, 1.0, 0.62);
        addLineSeg(sx0, 5.45, sz0, sx0, 5.45, sz0 - sDir * 3.8, 0.72, 0.96, 1.0, 0.66);
        addBoxLines(sx0 + 0.08, 4.75, sz0 - sDir * 2.55, 0.10, 1.35, 2.2, 0.78, 0.98, 1.0, 0.68);
        var pZ0 = sz0 - sDir * 1.5, pZ1 = sz0 - sDir * 3.6;
        for (var pxb = 0; pxb <= 10; pxb++) {
          var pzLerp = pZ0 + (pZ1 - pZ0) * (pxb / 10);
          pushPt(wrapX(sx0), 4.75, pzLerp, 0.88, 0.98, 1.0, 1.35, 2);
          pushPt(wrapX(sx0), 6.08, pzLerp, 0.88, 0.98, 1.0, 1.35, 2);
        }
      }

      // 3. 3D 线框树干分叉 + 多层次薄荷绿行道树点云簇 (|z| = 13.2..17.2m)
      for (var tx = -66; tx <= 66; tx += 5.4) {
        for (var ts = -1; ts <= 1; ts += 2) {
          if (rnd() < 0.24) continue;
          var tcx = wrapX(tx + (rnd() - 0.5) * 2.6);
          var tcz = ts * (13.6 + rnd() * 3.2);
          var treeType = rnd();
          var tcy = treeType < 0.35 ? (0.8 + rnd() * 0.6) : (treeType < 0.75 ? (1.8 + rnd() * 1.0) : (3.0 + rnd() * 1.4));
          var rad = treeType < 0.35 ? (0.75 + rnd() * 0.45) : (1.2 + rnd() * 0.95);
          if (treeType >= 0.35) {
            addCylLines(tcx, 0, tcz, tcx, tcy * 0.95, tcz, 0.12, 0.06, 5, 2, 0.40, 0.92, 0.80, 0.46);
            addLineSeg(tcx, tcy * 0.65, tcz, tcx + rad * 0.35, tcy * 1.05, tcz + rad * 0.25, 0.42, 0.95, 0.82, 0.42);
            addLineSeg(tcx, tcy * 0.70, tcz, tcx - rad * 0.32, tcy * 1.08, tcz - rad * 0.22, 0.42, 0.95, 0.82, 0.42);
          }
          var leafCnt = treeType < 0.35 ? 46 : 92;
          for (var lf = 0; lf < leafCnt; lf++) {
            var th = rnd() * Math.PI * 2;
            var ph = Math.acos(2 * rnd() - 1);
            var rr = Math.pow(rnd(), 0.44) * rad;
            var lx = tcx + rr * Math.sin(ph) * Math.cos(th);
            var ly = Math.max(0.10, tcy + rr * 0.72 * Math.cos(ph));
            var lz = tcz + rr * Math.sin(ph) * Math.sin(th);
            pushPt(wrapX(lx), ly, lz, 0.36, 0.98, 0.80, 1.15 + rnd() * 0.75, 3);
          }
        }
      }

      // 4. 宽阔六车道主路与人行道星海级精细激光点云（自动避开临街建筑基底占地，仅覆盖街道、人行道与建筑间空隙）
      for (var rp = 0; rp < 36000; rp++) {
        var rx2 = (rnd() - 0.5) * LOOP;
        var bandPick = rnd();
        var rz2 = bandPick < 0.68 ? (rnd() - 0.5) * 26.0 : (rnd() - 0.5) * 68.0;
        var absZ = Math.abs(rz2);
        if (absZ > 15.5) {
          var insideB = false;
          for (var biCheck = 0; biCheck < frontBldgVecs.length; biCheck++) {
            var bv = frontBldgVecs[biCheck];
            if (rz2 * bv[3] > bv[2] - 0.2 && Math.abs(wrapX(rx2 - bv[0])) < bv[1] + 0.2) {
              insideB = true;
              break;
            }
          }
          if (insideB) continue;
        }
        var isCurb = Math.abs(absZ - 12.2) < 0.25;
        var isLane = (Math.abs(absZ - 3.2) < 0.10 || Math.abs(absZ - 7.6) < 0.10) && (Math.abs(wrapX(rx2) % 9.0) < 3.4);
        var isWhite = (rp % 3 !== 0) || isCurb || isLane;
        pushPt(
          rx2,
          isCurb ? 0.06 + rnd() * 0.06 : 0.015 + rnd() * 0.02,
          rz2,
          isWhite ? 0.90 : 0.58,
          isWhite ? 0.97 : 0.95,
          1.0,
          (isCurb || isLane) ? 1.25 : (0.72 + rnd() * 0.58),
          0
        );
      }

      var bldgFlat = new Float32Array(72);
      for (var fi = 0; fi < Math.min(18, frontBldgVecs.length); fi++) {
        bldgFlat[fi * 4] = frontBldgVecs[fi][0];
        bldgFlat[fi * 4 + 1] = frontBldgVecs[fi][1];
        bldgFlat[fi * 4 + 2] = frontBldgVecs[fi][2];
        bldgFlat[fi * 4 + 3] = frontBldgVecs[fi][3];
      }

      // 建筑柱网与塔楼传入 aEntryZ，用于脉冲触壁后沿建筑表面纵向攀升蔓延（2.4s 低频节奏）
      var uScroll = { value: 0 };
      var uOpacity = { value: 0 };
      var uTime = { value: 0 };
      var uPixelRatio = { value: Math.min(2, window.devicePixelRatio || 1) };
      var uBldgs = { value: bldgFlat };

      var geo = new GeoCls();
      geo.setAttribute('position', new AttrCls(new Float32Array(P), 3));
      geo.setAttribute('aColor', new AttrCls(new Float32Array(C), 3));
      geo.setAttribute('aSize', new AttrCls(new Float32Array(SZ), 1));
      geo.setAttribute('aKind', new AttrCls(new Float32Array(KIND), 1));
      geo.setAttribute('aEntryZ', new AttrCls(new Float32Array(ENTRYZ), 1));

      var mat = new ShaderMatCls({
        transparent: true,
        depthWrite: false,
        blending: 2,
        uniforms: {
          uScroll: uScroll,
          uOpacity: uOpacity,
          uTime: uTime,
          uPixelRatio: uPixelRatio
        },
        vertexShader: [
          'attribute vec3 aColor;',
          'attribute float aSize;',
          'attribute float aKind;',
          'attribute float aEntryZ;',
          'uniform float uScroll;',
          'uniform float uTime;',
          'uniform float uPixelRatio;',
          'varying vec3 vColor;',
          'varying float vFog;',
          'void main() {',
          '  vec3 pos = position;',
          '  pos.x = mod(pos.x - uScroll + 70.0, 140.0) - 70.0;',
          '  vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);',
          '  gl_Position = projectionMatrix * mvPos;',
          '  float dist = max(3.5, -mvPos.z);',
          '  float baseScale = (aKind > 0.5) ? 44.0 : 28.0;',
          '  float maxSz = (aKind < 0.5) ? 5.0 : 7.8;',
          '  gl_PointSize = clamp(aSize * uPixelRatio * (baseScale / dist), 1.15, maxSz);',
          '  float radDist = length(pos.xz);',
          '  float scanDist;',
          '  if (aKind > 0.5 && aKind < 1.5 && abs(aEntryZ) > 0.5) {',
          '    // 激光触达建筑临街墙面后停止横向穿模，改为沿建筑外立面快速纵向攀升蔓延',
          '    float groundArrive = length(vec2(pos.x, aEntryZ));',
          '    float sideDelay = max(0.0, abs(pos.z) - abs(aEntryZ)) * 0.45;',
          '    scanDist = groundArrive + pos.y * 0.55 + sideDelay;',
          '  } else {',
          '    scanDist = radDist + pos.y * 1.05;',
          '  }',
          '  // 探测速度 13.5 m/s，周期 32.4 m（每 2.40 秒一次从容扫描脉冲）',
          '  float w = mod(scanDist - uTime * 13.5, 32.4);',
          '  float ringBoost = exp(-pow(w - 1.8, 2.0) * 0.65);',
          '  vColor = mix(aColor, vec3(0.40, 1.0, 0.80), ringBoost * (aKind < 0.5 ? 0.78 : 0.95));',
          '  gl_PointSize += ringBoost * (aKind < 0.5 ? 1.15 : 2.10);',
          '  float fogX = smoothstep(69.0, 26.0, abs(pos.x));',
          '  float fogR = smoothstep(70.0, 22.0, radDist);',
          '  float fogZ = (aKind > 0.5) ? smoothstep(50.0, 28.0, abs(pos.z)) : smoothstep(38.0, 18.0, abs(pos.z));',
          '  vFog = fogX * fogR * fogZ;',
          '}'
        ].join('\n'),
        fragmentShader: [
          'uniform float uOpacity;',
          'varying vec3 vColor;',
          'varying float vFog;',
          'void main() {',
          '  float d = length(gl_PointCoord - vec2(0.5));',
          '  if (d > 0.5) discard;',
          '  float alpha = smoothstep(0.5, 0.05, d) * uOpacity * vFog;',
          '  gl_FragColor = vec4(vColor, alpha);',
          '}'
        ].join('\n')
      });

      var cityPts = new PointsCls(geo, mat);
      cityPts.name = 'radarLidarCity';
      cityPts.frustumCulled = false;
      cityPts.visible = false;
      addObjectToScene(cityPts);

      // 4b. 全场景 360° 雷达探测激光网平面（遇到建筑物外立面立即止步并激亮墙脚接触线，不穿模渗透）
      var netGeo = new GeoCls();
      netGeo.setAttribute('position', new AttrCls(new Float32Array([
        -68, 0.04, -68,  68, 0.04, -68,  68, 0.04, 68,
        -68, 0.04, -68,  68, 0.04, 68,  -68, 0.04, 68
      ]), 3));
      var netMat = new ShaderMatCls({
        transparent: true,
        depthWrite: false,
        blending: 2,
        side: 2,
        uniforms: { uTime: uTime, uOpacity: uOpacity, uScroll: uScroll, uBldgs: uBldgs },
        vertexShader: [
          'varying vec3 vPos;',
          'void main() {',
          '  vPos = position;',
          '  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);',
          '}'
        ].join('\n'),
        fragmentShader: [
          'uniform float uTime;',
          'uniform float uOpacity;',
          'uniform float uScroll;',
          'uniform vec4 uBldgs[18];',
          'varying vec3 vPos;',
          'void main() {',
          '  float r = length(vPos.xz);',
          '  if (r < 4.2 || r > 66.0) discard;',
          '  float bMask = 1.0;',
          '  float wallEdgeGlow = 0.0;',
          '  for (int i = 0; i < 18; i++) {',
          '    vec4 b = uBldgs[i];',
          '    float dx = mod(vPos.x - (b.x - uScroll) + 70.0, 140.0) - 70.0;',
          '    float inX = 1.0 - smoothstep(b.y - 0.35, b.y + 0.35, abs(dx));',
          '    float sideHit = vPos.z * b.w;',
          '    if (inX > 0.01 && sideHit > b.z - 0.55) {',
          '      float wallCut = smoothstep(b.z + 0.15, b.z - 0.35, sideHit);',
          '      bMask = min(bMask, mix(1.0, wallCut, inX));',
          '      wallEdgeGlow = max(wallEdgeGlow, inX * exp(-pow((sideHit - b.z) * 2.2, 2.0)));',
          '    }',
          '  }',
          '  if (bMask < 0.01) discard;',
          '  float ang = atan(vPos.z, vPos.x);',
          '  float phase = r - uTime * 3.8;',
          '  float ringCell = fract(phase / 4.8);',
          '  float ringLine = smoothstep(0.055, 0.015, abs(ringCell - 0.5));',
          '  float segCount = floor(38.0 + r * 2.1);',
          '  float dash = smoothstep(0.42, 0.56, abs(fract(ang * segCount / 6.2831853) - 0.5) * 2.0);',
          '  float spoke = pow(max(0.0, cos(ang * 20.0 - uTime * 0.65)), 20.0) * 0.18;',
          '  float w = mod(r - uTime * 13.5, 32.4);',
          '  float surge = exp(-pow(w - 1.8, 2.0) * 0.72);',
          '  float innerFade = smoothstep(4.2, 8.8, r);',
          '  float outerFade = smoothstep(66.0, 22.0, r) * smoothstep(17.2, 14.8, abs(vPos.z));',
          '  float netAlpha = ((ringLine * dash * (0.24 + 0.44 * surge) + spoke * (0.20 + 0.62 * surge)) + wallEdgeGlow * surge * 0.55) * innerFade * outerFade * bMask;',
          '  vec3 col = mix(vec3(0.55, 0.94, 1.0), vec3(0.28, 1.0, 0.58), clamp(surge * 0.85 + wallEdgeGlow * 0.5, 0.0, 1.0));',
          '  gl_FragColor = vec4(col, netAlpha * uOpacity);',
          '}'
        ].join('\n')
      });
      var radarLaserNetMesh = new MeshCls(netGeo, netMat);
      radarLaserNetMesh.name = 'radarLaserNetWide';
      radarLaserNetMesh.frustumCulled = false;
      radarLaserNetMesh.visible = false;
      addObjectToScene(radarLaserNetMesh);

      // 5. 周边行驶车流（同车道同速防追尾重叠）及道路两侧停泊车辆（完全复用 sm_simpleCar 样式）
      var extraCarsGrp = GrpCls ? new GrpCls() : null;
      var extraCarsBuilt = false;
      var extraCarMat = null;
      var movingFleet = [];
      var parkedFleet = [];
      function ensureExtraCars() {
        if (extraCarsBuilt || !extraCarsGrp || !Ne.sm_simpleCar || !Ne.sm_simpleCar.children || !Ne.sm_simpleCar.children.length) return;
        var srcCar = Ne.sm_simpleCar.children[0];
        if (!srcCar || !srcCar.geometry || !srcCar.material) return;
        extraCarMat = srcCar.material.clone();
        extraCarMat.customProgramCacheKey = function () { return 'radarExtraCar55v3'; };
        extraCarMat.onBeforeCompile = function (shader) {
          shader.uniforms.uScanTime = uTime;
          shader.vertexShader = shader.vertexShader
            .replace('#include <common>', '#include <common>\nvarying vec3 vWorldPosition;')
            .replace('#include <fog_vertex>', '#include <fog_vertex>\nvWorldPosition = vec3(modelMatrix * vec4(position, 1.0));');
          shader.fragmentShader = shader.fragmentShader
            .replace('#include <common>', '#include <common>\nuniform float uScanTime;\nvarying vec3 vWorldPosition;')
            .replace(
              'vec4 diffuseColor = vec4( diffuse, opacity );',
              'float rScan = length(vWorldPosition.xz);\n' +
              'float sW = mod(rScan - uScanTime * 13.5, 32.4);\n' +
              'float scanHit = exp(-pow(sW - 1.8, 2.0) * 0.72);\n' +
              'float op = opacity * clamp(1.0 - abs(vWorldPosition.x) / 56.0, 0.0, 1.0);\n' +
              'vec3 carCol = mix(diffuse, vec3(0.30, 1.0, 0.58), scanHit * 0.75);\n' +
              'vec4 diffuseColor = vec4(carCol, op);'
            );
        };
        extraCarMat.opacity = 0;

        function spawnClone(x, z, yawOffset, scaleMul) {
          var m = new MeshCls(srcCar.geometry, extraCarMat);
          m.position.set(x, srcCar.position.y, z);
          m.rotation.copy(srcCar.rotation);
          if (yawOffset) m.rotation.y += yawOffset;
          var sm = scaleMul || 1.0;
          m.scale.set(srcCar.scale.x * sm, srcCar.scale.y * (0.96 + 0.04 * sm), srcCar.scale.z * sm);
          m.renderOrder = 10;
          extraCarsGrp.add(m);
          return m;
        }

        // 不规则错落的周围行进车流（前后左右错位、差异化车速与微幅车道偏移，内置跟车防重叠间距检查）
        var movSpecs = [
          { x: 13.8, z: -3.7, vel: 3.1, minX: -54, maxX: 54, sc: 1.02 },
          { x: -19.5, z: -4.4, vel: 2.2, minX: -54, maxX: 54, sc: 0.96 },
          { x: 26.5, z: 3.6, vel: -2.6, minX: -54, maxX: 54, sc: 1.05 },
          { x: -11.2, z: 4.5, vel: -1.7, minX: -54, maxX: 54, sc: 0.94 },
          { x: 5.5, z: -7.7, vel: 4.3, minX: -56, maxX: 56, sc: 1.00 },
          { x: -34.0, z: -8.3, vel: 3.4, minX: -56, maxX: 56, sc: 1.04 },
          { x: 31.0, z: 7.5, vel: -3.5, minX: -56, maxX: 56, sc: 0.97 },
          { x: -24.5, z: 8.5, vel: -2.1, minX: -56, maxX: 56, sc: 1.01 },
          { x: 19.2, z: -0.35, vel: 1.7, minX: 11.5, maxX: 40.0, osc: 1, sc: 0.98 },
          { x: -17.0, z: 0.45, vel: 1.3, minX: -38.0, maxX: -11.0, osc: 1, sc: 1.03 }
        ];
        for (var mi = 0; mi < movSpecs.length; mi++) {
          var sp = movSpecs[mi];
          movingFleet.push({ mesh: spawnClone(sp.x, sp.z, (rnd() - 0.5) * 0.03, sp.sc), spec: sp, dir: 1, baseZ: sp.z, phase: rnd() * 6.28 });
        }

        // 不规则路边停泊车辆（有的两三辆紧挨停靠，有的留出长空档、路口空位，车身角度与边距略有自然偏差）
        var parkSpecs = [
          // 左侧路边（簇状+空档分布）
          [-61.0, -10.7, 0.03, 0.98], [-53.8, -11.1, -0.02, 1.03], [-28.5, -10.6, 0.04, 0.95],
          [-21.2, -10.95, -0.015, 1.02], [-14.0, -11.2, 0.025, 0.97], [12.5, -10.75, -0.03, 1.04],
          [42.0, -11.0, 0.02, 0.96], [49.4, -10.7, -0.025, 1.01],
          // 右侧路边（与左侧完全错开的不对称空档）
          [-56.5, 11.15, -0.03, 1.02], [-36.2, 10.65, 0.02, 0.97], [-29.0, 10.95, 0.04, 1.05],
          [3.5, 10.7, -0.02, 0.95], [27.0, 11.2, 0.015, 1.00], [34.4, 10.8, -0.035, 0.98]
        ];
        for (var pi2 = 0; pi2 < parkSpecs.length; pi2++) {
          var ps = parkSpecs[pi2];
          parkedFleet.push({ mesh: spawnClone(ps[0], ps[1], ps[2], ps[3]) });
        }

        extraCarsGrp.visible = false;
        addObjectToScene(extraCarsGrp);
        extraCarsBuilt = true;
      }

      // 6. 与参考视频节奏同步的 770Hz 声呐雷达探测音效（每 2.40s 随主波发射触发一次）
      var radarAudioCtx = null;
      function unlockRadarAudio() {
        var AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        if (!radarAudioCtx) {
          try { radarAudioCtx = new AC(); } catch (e) { return null; }
        }
        if (radarAudioCtx.state === 'suspended') {
          try { radarAudioCtx.resume(); } catch (e) {}
        }
        return radarAudioCtx;
      }
      function playRadarPing() {
        var ctx = unlockRadarAudio();
        if (!ctx || ctx.state !== 'running' || document.hidden) return;
        var nowT = ctx.currentTime;

        function emitTone(startT, freqStart, freqEnd, peakGain, dur) {
          var osc = ctx.createOscillator();
          var g = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freqStart, startT);
          osc.frequency.exponentialRampToValueAtTime(freqEnd, startT + dur);
          g.gain.setValueAtTime(0.0001, startT);
          g.gain.linearRampToValueAtTime(peakGain, startT + 0.010);
          g.gain.exponentialRampToValueAtTime(0.0001, startT + dur);
          osc.connect(g);
          g.connect(ctx.destination);
          osc.start(startT);
          osc.stop(startT + dur + 0.02);
        }

        // 主声呐脉冲 (776 -> 762 Hz) + 高频泛音 (1540 Hz) + 低频质感 (200 Hz) + 轻柔空间回响
        emitTone(nowT, 776, 762, 0.14, 0.42);
        emitTone(nowT, 1540, 1510, 0.028, 0.18);
        emitTone(nowT, 200, 185, 0.042, 0.09);
        emitTone(nowT + 0.24, 768, 756, 0.036, 0.32);
      }

      var userOrbitedRadar = false;
      function markUserOrbited() {
        unlockRadarAudio();
        if (Ct.currentShowingState === 5 && Ct.isInClickEffect) userOrbitedRadar = true;
      }
      window.addEventListener('pointerdown', markUserOrbited, true);
      window.addEventListener('touchstart', markUserOrbited, true);
      window.addEventListener('keydown', unlockRadarAudio, true);
      window.addEventListener('wheel', markUserOrbited, { passive: true, capture: true });

      var lastT = performance.now();
      var radarFxT = 0;
      var wasRadarFx = false;
      var lastPingIdx = -1;
      function tickCity(now) {
        var dt = Math.min(0.05, (now - lastT) * 0.001);
        lastT = now;
        var inRadarFx = (Ct.currentShowingState === 5 && Ct.isInClickEffect);
        var targetOp = inRadarFx ? 0.94 : 0.0;
        uOpacity.value += (targetOp - uOpacity.value) * Math.min(1, dt * 3.5);
        var vis = uOpacity.value > 0.01;
        cityPts.visible = vis;
        radarLaserNetMesh.visible = vis;
        ensureExtraCars();
        if (extraCarsGrp) {
          extraCarsGrp.visible = vis;
          if (extraCarMat) extraCarMat.opacity = Math.min(1, uOpacity.value / 0.94);
        }
        if (inRadarFx) {
          if (Ne.u_floor_typeSwitch) Ne.u_floor_typeSwitch.value = 0.0;
          if (!wasRadarFx) {
            radarFxT = 0;
            userOrbitedRadar = false;
            lastPingIdx = -1;
          }
          if (!weState.paused) radarFxT += dt;
          var ctr = S.springCtr;
          if (ctr && (ctr._button !== -1 || ctr._touchID !== -1)) userOrbitedRadar = true;
          if (ctr && !userOrbitedRadar && !weState.paused) {
            var sweepYaw = 0.34 * Math.cos(radarFxT * 0.22) - 0.14 * Math.sin(radarFxT * 0.15);
            var sweepPitch = 0.22 + 0.13 * (0.5 - 0.5 * Math.cos(radarFxT * 0.26));
            ctr._targetRotation.y += (sweepYaw - ctr._targetRotation.y) * Math.min(1, dt * 1.4);
            ctr._targetRotation.z += (sweepPitch - ctr._targetRotation.z) * Math.min(1, dt * 1.4);
          }
        }
        wasRadarFx = inRadarFx;
        if (vis && !weState.paused) {
          var vel = (S.carSpeedUpdate && S.carSpeedUpdate._currentVelocity) || 0;
          var stepVel = Math.max(8.0, Math.abs(vel) || 16.0);
          uScroll.value = (uScroll.value + dt * stepVel) % LOOP;
          uTime.value += dt;
          if (inRadarFx) {
            var pingIdx = Math.floor(uTime.value / 2.40);
            if (pingIdx !== lastPingIdx) {
              lastPingIdx = pingIdx;
              playRadarPing();
            }
          }
          for (var mi = 0; mi < movingFleet.length; mi++) {
            var item = movingFleet[mi], s = item.spec, m = item.mesh;
            m.position.z = item.baseZ + Math.sin(uTime.value * 0.45 + item.phase) * 0.16;
            if (s.osc) {
              m.position.x += item.dir * s.vel * dt;
              if (m.position.x > s.maxX) { m.position.x = s.maxX; item.dir = -1; }
              else if (m.position.x < s.minX) { m.position.x = s.minX; item.dir = 1; }
            } else {
              // 同车道前车防追尾限速，允许自然错速但不发生穿模
              var vEff = s.vel;
              for (var mj = 0; mj < movingFleet.length; mj++) {
                if (mj === mi || movingFleet[mj].spec.osc) continue;
                var om = movingFleet[mj].mesh;
                if (Math.abs(om.position.z - m.position.z) < 2.2) {
                  var aheadDist = (vEff > 0) ? (om.position.x - m.position.x) : (m.position.x - om.position.x);
                  if (aheadDist > 0 && aheadDist < 9.5) vEff = 0;
                }
              }
              m.position.x += vEff * dt;
              if (m.position.x > s.maxX) m.position.x = s.minX;
              else if (m.position.x < s.minX) m.position.x = s.maxX;
            }
          }
          for (var pi2 = 0; pi2 < parkedFleet.length; pi2++) {
            var pm = parkedFleet[pi2].mesh;
            pm.position.x -= stepVel * dt;
            if (pm.position.x < -HALF) pm.position.x += LOOP;
            else if (pm.position.x > HALF) pm.position.x -= LOOP;
          }
        }
        requestAnimationFrame(tickCity);
      }
      requestAnimationFrame(tickCity);
    })();
  }

  if (!window.wallpaperPropertyListener) {
    window.wallpaperPropertyListener = {
      applyUserProperties: function (properties) {
        var b = window.__SU7_WE_BRIDGE = window.__SU7_WE_BRIDGE || {};
        if (b.onProperties) b.onProperties(properties);
        else b.queuedProps = Object.assign(b.queuedProps || {}, properties);
      },
      setPaused: function (isPaused) {
        var b = window.__SU7_WE_BRIDGE = window.__SU7_WE_BRIDGE || {};
        if (b.onPaused) b.onPaused(isPaused);
      }
    };
  }

  initUltraUI();
})();
