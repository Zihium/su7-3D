/* =============================================================================
 *  Xiaomi Vision GT 专属特效层
 *  1. 雷达页点阵 / 进入动画后的雷达网，全部由 VGT 网格采样生成
 *  2. 风阻页流线、进入动画后的蓝色数字框架，按 VGT 包围盒生成
 *  3. 与车型/场景/动画状态联动，VGT 模式下隐藏 SU7 复用的原特效
 * ============================================================================= */
(function () {
  'use strict';

  var S = window.__SU7_POLICE;
  function ready() { return !!(S && S.Ne && S.Ct && S.viewer && S.Ne.ut_car_body_t_gm); }
  if (!ready()) {
    var tries = 0;
    var wait = setInterval(function () {
      S = window.__SU7_POLICE;
      if (ready() || ++tries > 400) {
        clearInterval(wait);
        if (ready()) boot();
        else window.__VGT_FX_STATUS = { error: 'app not ready' };
      }
    }, 100);
    return;
  }
  boot();

  function boot() {
    var Ne = S.Ne, Ct = S.Ct, viewer = S.viewer;
    var root = null;

    var model = 'su7';
    var state = 0;
    var fx = false;
    var built = false;

    var groups = {};
    var base = {};
    var dimLabels = null;
    var dimAnchors = null;
    var dimLayer = null;
    var anim = { t: 0, mats: [], rings: [], windTex: null };

    var V3, M4, Q, GeoCls, AttrCls, MeshCls, GrpCls, InstCls, MatCls, ColorCls, TexCls;
    var standardMat = null;
    var dotGeo = null;
    var bbox = null;
    var dims = null;

    function log() {
      try { console.log.apply(console, ['[vgt-fx]'].concat([].slice.call(arguments))); } catch (e) {}
    }

    function findCtor() {
      var sample = null;
      root.traverse(function (o) {
        if (!sample && o.isMesh && o.geometry && o.geometry.attributes && o.geometry.attributes.position) sample = o;
        if (!standardMat && o.isMesh && o.material && o.material.isMeshStandardMaterial) standardMat = o.material;
      });
      if (!sample) return false;
      V3 = root.position.constructor;
      M4 = root.matrixWorld.constructor;
      Q = root.quaternion.constructor;
      GeoCls = sample.geometry.constructor;
      AttrCls = sample.geometry.attributes.position.constructor;
      MeshCls = sample.constructor;
      GrpCls = root.constructor;
      MatCls = standardMat ? standardMat.constructor : sample.material.constructor;
      ColorCls = standardMat ? standardMat.color.constructor : null;
      TexCls = Ne.ut_car_body_t_gm && Ne.ut_car_body_t_gm.value ? Ne.ut_car_body_t_gm.value.constructor : null;

      if (!InstCls && base.radarDots) InstCls = base.radarDots.constructor;
      if (!base.radarDots || !InstCls) {
        viewer.scene.traverse(function (o) {
          if (o.isInstancedMesh && o.material && o.material.isShaderMaterial && o.count < 200) {
            if (!InstCls) InstCls = o.constructor;
            if (!base.radarDots) base.radarDots = o;
          }
        });
      }
      return !!GeoCls && !!AttrCls && !!InstCls && !!TexCls;
    }

    function sampleCar() {
      root.updateWorldMatrix(true, true);
      var inv = new M4().copy(root.matrixWorld).invert();
      var v = new V3();
      var pts = [];
      var mn = [1e9, 1e9, 1e9], mx = [-1e9, -1e9, -1e9];

      root.traverse(function (o) {
        if (!o.isMesh) return;
        var g = o.geometry;
        if (!g || !g.attributes || !g.attributes.position) return;
        var pos = g.attributes.position;
        var nor = g.attributes.normal;
        var count = pos.count;
        var stride = Math.max(1, Math.floor(count / 2600));
        var nv = new V3();
        for (var i = 0; i < count; i += stride) {
          v.fromBufferAttribute(pos, i).applyMatrix4(o.matrixWorld).applyMatrix4(inv);
          if (nor) {
            nv.fromBufferAttribute(nor, i).transformDirection(o.matrixWorld).normalize();
          } else {
            nv.set(0, 1, 0);
          }
          v.x += nv.x * 0.045; v.y += nv.y * 0.045; v.z += nv.z * 0.045;
          pts.push(v.x, v.y, v.z);
          if (v.x < mn[0]) mn[0] = v.x; if (v.y < mn[1]) mn[1] = v.y; if (v.z < mn[2]) mn[2] = v.z;
          if (v.x > mx[0]) mx[0] = v.x; if (v.y > mx[1]) mx[1] = v.y; if (v.z > mx[2]) mx[2] = v.z;
        }
      });

      bbox = { min: mn, max: mx, size: [mx[0] - mn[0], mx[1] - mn[1], mx[2] - mn[2]] };
      dims = {
        L: bbox.size[0],
        H: bbox.size[1],
        W: bbox.size[2],
        x0: mn[0], x1: mx[0],
        y0: mn[1], y1: mx[1],
        z0: mn[2], z1: mx[2],
        cx: (mn[0] + mx[0]) * 0.5,
        cz: (mn[2] + mx[2]) * 0.5
      };
      return pts;
    }

    function sampleEdges() {
      root.updateWorldMatrix(true, true);
      var inv = new M4().copy(root.matrixWorld).invert();
      var out = [];
      var va = new V3(), vb = new V3();
      root.traverse(function (o) {
        if (!o.isMesh) return;
        var g = o.geometry;
        if (!g || !g.attributes || !g.attributes.position) return;
        var pos = g.attributes.position, idx = g.index;
        var tri = idx ? idx.count / 3 : pos.count / 3;
        var step = Math.max(1, Math.floor(tri / 260));
        for (var t = 0; t < tri; t += step) {
          var ia = idx ? idx.getX(t * 3) : t * 3;
          var ib = idx ? idx.getX(t * 3 + 1) : t * 3 + 1;
          var ic = idx ? idx.getX(t * 3 + 2) : t * 3 + 2;
          var ids = [ia, ib, ic];
          for (var e = 0; e < 3; e++) {
            va.fromBufferAttribute(pos, ids[e]);
            vb.fromBufferAttribute(pos, ids[(e + 1) % 3]);
            for (var k = 0; k < 2; k++) {
              var q = va.clone().lerp(vb, (k + 0.5) / 2);
              q.applyMatrix4(o.matrixWorld).applyMatrix4(inv);
              out.push(q.x, q.y, q.z);
            }
          }
        }
      });
      return out;
    }

    function dotMaterial(hex, opacity, sizePulse) {
      var m = standardMat.clone();
      if (m.color) m.color.setHex(0x000000);
      if (m.emissive && ColorCls) {
        m.emissive.setHex(hex);
        m.emissiveIntensity = 2.6;
      }
      m.transparent = true;
      m.opacity = opacity;
      m.depthWrite = false;
      m.blending = 2;
      m.toneMapped = false;
      m.side = 2;
      if ('metalness' in m) m.metalness = 0;
      if ('roughness' in m) m.roughness = 1;
      m.userData = { baseOpacity: opacity, pulse: sizePulse || 0 };
      anim.mats.push(m);
      return m;
    }

    function makeOcta() {
      var g = new GeoCls();
      var p = new Float32Array([
        1, 0, 0, -1, 0, 0, 0, 1, 0,
        0, -1, 0, 0, 0, 1, 0, 0, -1
      ]);
      var idx = new Uint16Array([
        0, 2, 4, 4, 2, 1, 1, 2, 5, 5, 2, 0,
        4, 3, 0, 1, 3, 4, 5, 3, 1, 0, 3, 5
      ]);
      g.setAttribute('position', new AttrCls(p, 3));
      g.setIndex(new AttrCls(idx, 1));
      if (g.computeVertexNormals) g.computeVertexNormals();
      return g;
    }

    function makeDots(pts, hex, opacity, sizeMin, sizeMax, count, glow) {
      var total = pts.length / 3;
      var n = Math.min(count, total);
      var step = Math.max(1, Math.floor(total / n));
      var mat = dotMaterial(hex, opacity, 0);
      if (glow !== undefined) mat.emissiveIntensity = glow;
      var mesh = new InstCls(dotGeo, mat, n);
      var m = new M4(), pos = new V3(), quat = new Q(), scl = new V3();
      var k = 0;
      for (var i = 0; i < total && k < n; i += step) {
        pos.set(pts[i * 3], pts[i * 3 + 1], pts[i * 3 + 2]);
        quat.set(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).normalize();
        var s = sizeMin + Math.random() * (sizeMax - sizeMin);
        scl.set(s, s, s);
        m.compose(pos, quat, scl);
        mesh.setMatrixAt(k++, m);
      }
      mesh.count = k;
      mesh.instanceMatrix.needsUpdate = true;
      mesh.frustumCulled = false;
      return mesh;
    }

    function makeGlowMaterial(hex, opacity) {
      var m = standardMat.clone();
      if (m.color) m.color.setHex(0xffffff);
      if (m.emissive && ColorCls) {
        m.emissive.setHex(hex);
        m.emissiveIntensity = 1.9;
      }
      m.transparent = true;
      m.opacity = opacity;
      m.depthWrite = false;
      m.blending = 2;
      m.toneMapped = false;
      m.side = 2;
      if ('metalness' in m) m.metalness = 0;
      if ('roughness' in m) m.roughness = 1;
      m.userData = { baseOpacity: opacity, pulse: 0 };
      anim.mats.push(m);
      return m;
    }

    function makeDashTexture() {
      if (!TexCls) return null;
      var c = document.createElement('canvas');
      c.width = 256; c.height = 8;
      var g = c.getContext('2d');
      g.clearRect(0, 0, 256, 8);
      var grad = g.createLinearGradient(0, 0, 256, 0);
      grad.addColorStop(0.00, 'rgba(255,255,255,0)');
      grad.addColorStop(0.16, 'rgba(255,255,255,0.95)');
      grad.addColorStop(0.42, 'rgba(255,255,255,0.95)');
      grad.addColorStop(0.58, 'rgba(255,255,255,0.18)');
      grad.addColorStop(0.74, 'rgba(255,255,255,0.95)');
      grad.addColorStop(0.92, 'rgba(255,255,255,0.25)');
      grad.addColorStop(1.00, 'rgba(255,255,255,0)');
      g.fillStyle = grad;
      g.fillRect(0, 0, 256, 8);
      var t = new TexCls(c);
      t.wrapS = t.wrapT = 1000;
      t.needsUpdate = true;
      if ('colorSpace' in t && Ne.ut_car_body_t_gm && Ne.ut_car_body_t_gm.value) {
        t.colorSpace = Ne.ut_car_body_t_gm.value.colorSpace;
      }
      return t;
    }

    function ribbonGeometry(curve, width) {
      var P = [], UV = [], I = [];
      var n = curve.length;
      var up = new V3(0, 1, 0);
      var tan = new V3(), side = new V3(), a = new V3(), b = new V3();
      for (var i = 0; i < n; i++) {
        var p = curve[i];
        if (i < n - 1) tan.set(curve[i + 1][0] - p[0], curve[i + 1][1] - p[1], curve[i + 1][2] - p[2]);
        else tan.set(p[0] - curve[i - 1][0], p[1] - curve[i - 1][1], p[2] - curve[i - 1][2]);
        if (tan.lengthSq() < 1e-9) tan.set(1, 0, 0);
        tan.normalize();
        side.copy(tan).cross(up);
        if (side.lengthSq() < 1e-6) side.set(0, 0, 1);
        side.normalize();
        var w = width * (0.35 + 0.65 * Math.sin(Math.PI * i / (n - 1)));
        a.set(p[0], p[1], p[2]).addScaledVector(side, w);
        b.set(p[0], p[1], p[2]).addScaledVector(side, -w);
        P.push(a.x, a.y, a.z, b.x, b.y, b.z);
        var u = i / (n - 1);
        UV.push(u, 0, u, 1);
        if (i < n - 1) {
          var r = i * 2;
          I.push(r, r + 1, r + 2, r + 2, r + 1, r + 3);
        }
      }
      var g = new GeoCls();
      g.setAttribute('position', new AttrCls(new Float32Array(P), 3));
      g.setAttribute('uv', new AttrCls(new Float32Array(UV), 2));
      g.setIndex(new AttrCls(new Uint32Array(I), 1));
      if (g.computeVertexNormals) g.computeVertexNormals();
      return g;
    }

    function curvePts(ctrl, segs) {
      var out = [];
      for (var i = 0; i < ctrl.length - 1; i++) {
        var p0 = ctrl[Math.max(0, i - 1)], p1 = ctrl[i], p2 = ctrl[i + 1], p3 = ctrl[Math.min(ctrl.length - 1, i + 2)];
        for (var s = 0; s < segs; s++) {
          var t = s / segs, t2 = t * t, t3 = t2 * t;
          var x = 0.5 * (2 * p1[0] + (-p0[0] + p2[0]) * t + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3);
          var y = 0.5 * (2 * p1[1] + (-p0[1] + p2[1]) * t + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3);
          var z = 0.5 * (2 * p1[2] + (-p0[2] + p2[2]) * t + (2 * p0[2] - 5 * p1[2] + 4 * p2[2] - p3[2]) * t2 + (-p0[2] + 3 * p1[2] - 3 * p2[2] + p3[2]) * t3);
          out.push([x, y, z]);
        }
      }
      out.push(ctrl[ctrl.length - 1].slice());
      return out;
    }

    function buildWindLines() {
      var g = new GrpCls();
      var tex = makeDashTexture();
      anim.windTex = tex;
      var mat = makeGlowMaterial(0xffffff, 0.62);
      if (tex) { mat.map = tex; mat.emissiveMap = tex; }

      var L = dims.L, H = dims.H, W = dims.W;
      var x0 = dims.x0, x1 = dims.x1, cx = dims.cx;

      // 车顶上方的主气流：中间高、两侧低，全部在车身外表面之上
      for (var i = 0; i < 9; i++) {
        var zf = (i / 8) * 2 - 1;
        var z = zf * W * 0.26;
        var topY = H * (1.16 - 0.22 * zf * zf) + 0.06;
        var ctrl = [
          [x1 + 1.05, H * (0.66 + 0.14 * (1 - Math.abs(zf))), z * 1.18],
          [x1 + 0.30, H * (0.78 + 0.12 * (1 - Math.abs(zf))), z * 1.06],
          [cx + 0.55, topY, z],
          [cx - 0.45, topY * (0.99 - 0.05 * Math.abs(zf)), z],
          [x0 - 0.05, H * (0.72 + 0.12 * (1 - Math.abs(zf))), z * 1.04],
          [x0 - 0.95, H * (0.42 + 0.12 * (1 - Math.abs(zf))), z * 1.12]
        ];
        var mesh = new MeshCls(ribbonGeometry(curvePts(ctrl, 18), 0.016 + 0.008 * (1 - Math.abs(zf))), mat);
        mesh.frustumCulled = false;
        g.add(mesh);
      }

      // 车身两侧外沿的贴面气流
      for (var side = -1; side <= 1; side += 2) {
        for (var k = 0; k < 2; k++) {
          var zz = side * (W * 0.5 + 0.06 + k * 0.05);
          var yy = H * (0.34 + k * 0.34);
          var c2 = [
            [x1 + 0.85, 0.20, zz * 0.96],
            [x1 + 0.15, H * 0.45, zz],
            [cx + 0.45, yy, zz],
            [x0 - 0.05, H * 0.40, zz],
            [x0 - 0.80, 0.18, zz * 1.02]
          ];
          var m2 = new MeshCls(ribbonGeometry(curvePts(c2, 16), 0.012), mat);
          m2.frustumCulled = false;
          g.add(m2);
        }
      }

      // 车底低位流线
      for (var b = 0; b < 3; b++) {
        var zb = ((b / 2) * 2 - 1) * W * 0.14;
        var c3 = [
          [x1 + 0.70, 0.055, zb],
          [x1 + 0.05, 0.05, zb],
          [cx, 0.05, zb],
          [x0 - 0.05, 0.055, zb],
          [x0 - 0.70, 0.06, zb]
        ];
        var m3 = new MeshCls(ribbonGeometry(curvePts(c3, 14), 0.009), mat);
        m3.frustumCulled = false;
        g.add(m3);
      }
      g.visible = false;
      return g;
    }

    function ringGeometry(radius, width, segments) {
      var P = [], I = [];
      var step = Math.PI * 2 / segments;
      for (var i = 0; i < segments; i++) {
        if (i % 6 === 5) continue;
        var a0 = i * step, a1 = a0 + step * 0.82;
        for (var j = 0; j <= 4; j++) {
          var a = a0 + (a1 - a0) * (j / 4);
          var ca = Math.cos(a), sa = Math.sin(a);
          var r0 = radius - width, r1 = radius + width;
          P.push(ca * r0, 0, sa * r0, ca * r1, 0, sa * r1);
          if (j < 4) {
            var b = (i * 5 + j) * 2;
            I.push(b, b + 1, b + 2, b + 2, b + 1, b + 3);
          }
        }
      }
      var g = new GeoCls();
      g.setAttribute('position', new AttrCls(new Float32Array(P), 3));
      g.setIndex(new AttrCls(new Uint32Array(I), 1));
      if (g.computeVertexNormals) g.computeVertexNormals();
      return g;
    }

    function labelEl(text) {
      var el = document.createElement('span');
      el.textContent = text;
      el.style.position = 'absolute';
      el.style.transform = 'translate(-50%,-50%)';
      el.style.color = '#ffffff';
      el.style.font = '600 12px/1.2 "Microsoft YaHei","PingFang SC",sans-serif';
      el.style.letterSpacing = '0.04em';
      el.style.textShadow = '0 1px 4px rgba(0,0,0,.9)';
      el.style.whiteSpace = 'nowrap';
      return el;
    }

    function buildDim() {
      var g = new GrpCls();
      var mat = makeGlowMaterial(0xffffff, 0.55);
      var L = dims.L, W = dims.W, H = dims.H, cx = dims.cx;

      function line(a, b, w) {
        var m = new MeshCls(ribbonGeometry([a, b], w || 0.006), mat);
        m.frustumCulled = false;
        g.add(m);
      }
      // 车长线：车侧下沿
      line([dims.x0 - 0.10, 0.035, W * 0.5 + 0.10], [dims.x1 + 0.10, 0.035, W * 0.5 + 0.10], 0.005);
      // 车宽线：车头前缘
      line([dims.x1 + 0.10, 0.035, dims.z0 - 0.10], [dims.x1 + 0.10, 0.035, dims.z1 + 0.10], 0.005);
      // 车高线：车尾侧面竖线
      line([dims.x0 - 0.10, 0.03, W * 0.5 + 0.10], [dims.x0 - 0.10, H + 0.04, W * 0.5 + 0.10], 0.005);

      dimAnchors = {
        height: [dims.x0 - 0.12, H * 0.55, W * 0.5 + 0.12],
        length: [cx + L * 0.06, 0.10, W * 0.5 + 0.20],
        weight: [cx - L * 0.20, 0.10, W * 0.5 + 0.20],
        width: [dims.x1 - 0.15, 0.10, W * 0.5 + 0.32]
      };

      dimLayer = document.createElement('div');
      dimLayer.id = 'vgt-dim-layer';
      window.__VGT_DIM = dimLayer;
      dimLayer.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:60;overflow:hidden;';
      dimLabels = {
        height: labelEl('1071mm'),
        length: labelEl('4734mm'),
        weight: labelEl('1969kg'),
        width: labelEl('2077mm')
      };
      for (var k in dimLabels) dimLayer.appendChild(dimLabels[k]);
      document.body.appendChild(dimLayer);

      g.visible = false;
      return g;
    }

    function updateDim() {
      if (!dimLayer) return;
      var show = model === 'vgt' && state === 3 && root;
      dimLayer.style.display = show ? 'block' : 'none';
      if (!show) return;
      var cam = viewer.camera;
      var w = window.innerWidth, h = window.innerHeight;
      var v = new V3();
      for (var k in dimAnchors) {
        var a = dimAnchors[k];
        v.set(a[0], a[1], a[2]).applyMatrix4(root.matrixWorld).project(cam);
        var el = dimLabels[k];
        if (v.z > 1) { el.style.display = 'none'; continue; }
        el.style.display = 'block';
        var x = (v.x * 0.5 + 0.5) * w;
        var y = (-v.y * 0.5 + 0.5) * h;
        x = Math.max(46, Math.min(w - 46, x));
        y = Math.max(24, Math.min(h - 24, y));
        el.style.left = x.toFixed(1) + 'px';
        el.style.top = y.toFixed(1) + 'px';
      }
    }

    function buildRadarNet() {
      var g = new GrpCls();
      var ringMat = makeGlowMaterial(0x6fe6ff, 0.42);
      var radiusBase = Math.max(dims.L, dims.W) * 0.55;
      for (var i = 0; i < 12; i++) {
        var r = radiusBase + i * dims.L * 0.17;
        var mesh = new MeshCls(ringGeometry(r, 0.012 + i * 0.0015, 150), ringMat.clone());
        mesh.position.y = 0.02 + i * 0.003;
        mesh.frustumCulled = false;
        mesh.userData.phase = i * 0.55;
        mesh.userData.baseR = r;
        g.add(mesh);
        anim.rings.push(mesh);
      }

      var arcMat = makeGlowMaterial(0x7ae8ff, 0.55);
      for (var a = 0; a < 9; a++) {
        var x = dims.x0 + dims.L * (0.12 + a * 0.095);
        var ctrl = [];
        for (var s = 0; s <= 6; s++) {
          var zf = s / 6 * 2 - 1;
          var z = zf * (dims.W * 0.62);
          var y = dims.H * (0.36 + 0.70 * Math.pow(Math.max(0, 1 - Math.abs(zf)), 1.5));
          ctrl.push([x, y + 0.05, z]);
        }
        var mesh2 = new MeshCls(ribbonGeometry(curvePts(ctrl, 12), 0.009), arcMat);
        mesh2.frustumCulled = false;
        g.add(mesh2);
      }
      g.visible = false;
      return g;
    }

    function build() {
      if (built || !root) return;
      window.__VGT_FX_STATUS = { phase: 'building' };
      if (!findCtor()) return;
      dotGeo = makeOcta();
      var pts = sampleCar();
      var edgePts = sampleEdges();

      groups.wind = buildWindLines();
      groups.radarDots = makeDots(pts, 0xffffff, 0.72, 0.010, 0.026, 320);
      groups.radarDots.visible = false;
      groups.frame = makeDots(edgePts, 0x54dcff, 0.30, 0.004, 0.009, 3200, 0.9);
      groups.frame.visible = false;
      groups.dim = buildDim();
      groups.dim.name = 'vgtFxDim';
      groups.radarNet = buildRadarNet();
      var netDots = makeDots(edgePts, 0x76e6ff, 0.42, 0.006, 0.013, 3600, 1.2);
      groups.radarNet.add(netDots);

      groups.wind.name = 'vgtFxWind';
      groups.radarDots.name = 'vgtFxRadarDots';
      groups.frame.name = 'vgtFxFrame';
      groups.radarNet.name = 'vgtFxRadarNet';

      root.add(groups.wind);
      root.add(groups.radarDots);
      root.add(groups.frame);
      root.add(groups.dim);
      root.add(groups.radarNet);

      built = true;
      window.__VGT_FX_STATUS = { phase: 'built', dims: dims, groups: Object.keys(groups), dimLayer: !!dimLayer };
      log('built', { L: dims.L.toFixed(2), H: dims.H.toFixed(2), W: dims.W.toFixed(2), points: pts.length / 3 });
      sync();
    }

    function baseHide() {
      base.wind = Ne.sm_windspeed;
      base.line = Ne.sm_linecar;
      base.radar = Ne.sm_carradar;
      if (!base.radarDots) {
        viewer.scene.traverse(function (o) {
          if (o.isInstancedMesh && o.material && o.material.isShaderMaterial && o.count < 200) base.radarDots = o;
        });
      }
    }

    function enforceBase() {
      var detach = model === 'vgt';
      var list = [base.wind, base.line, base.radar, base.radarDots, Ne.sm_size];
      for (var i = 0; i < list.length; i++) {
        var o = list[i];
        if (!o) continue;
        if (detach) {
          if (o.parent) {
            o.userData.__vgtParent = o.parent;
            o.parent.remove(o);
          }
        } else if (o.userData.__vgtParent && !o.parent) {
          o.userData.__vgtParent.add(o);
          delete o.userData.__vgtParent;
        }
      }
    }

    function sync() {
      if (!built) return;
      var isVgt = model === 'vgt';
      groups.wind.visible = isVgt && state === 4 && !fx;
      groups.frame.visible = isVgt && state === 4 && fx;
      groups.radarDots.visible = isVgt && state === 5 && !fx;
      groups.radarNet.visible = isVgt && state === 5 && fx;
      if (groups.dim) groups.dim.visible = isVgt && state === 3;
    }

    function animate(dt) {
      if (!built) return;
      anim.t += dt;
      var t = anim.t;
      if (groups.frame.visible) {
        groups.frame.visible = true;
        if (groups.frame.material) groups.frame.material.opacity = 0.42 + 0.22 * Math.sin(t * 2.2);
      }
      if (groups.radarNet.visible) {
        for (var i = 0; i < anim.rings.length; i++) {
          var r = anim.rings[i];
          var ph = r.userData.phase;
          var s = 0.88 + 0.16 * Math.sin(t * 0.9 + ph);
          r.scale.set(s, 1, s);
          if (r.material) r.material.opacity = 0.08 + 0.26 * Math.max(0, Math.sin(t * 1.1 + ph));
        }
      }
      if (anim.windTex) anim.windTex.offset.x = (anim.windTex.offset.x - dt * 0.22) % 1;
    }

    function loop() {
      requestAnimationFrame(loop);
      var now = performance.now();
      var dt = Math.min(0.05, (now - (loop.last || now)) * 0.001);
      loop.last = now;
      enforceBase();
      animate(dt);
      updateDim();
    }

    function attach() {
      var ui = window.__SU7_UI;
      model = (ui && ui.getActiveModel) ? ui.getActiveModel() : 'su7';
      state = Ct.currentShowingState || 0;
      fx = !!Ct.isInClickEffect;
      baseHide();
      requestAnimationFrame(loop);
    }

    if (Ct && typeof Ct.on === 'function') {
      Ct.on(Ct.UPDATESHOWINGSTATE, function (st) { state = st; sync(); });
      Ct.on(Ct.CLICKEFFECT, function (on) { fx = !!on; sync(); });
      Ct.on('SWITCH_CAR_MODEL', function (m) { model = m || 'su7'; sync(); });
    }

    attach();

    var timer = setInterval(function () {
      var node = S.vgtNode;
      if (node && node !== root) {
        root = node;
        built = false;
        anim.rings.length = 0;
        anim.mats.length = 0;
        try { build(); } catch (e) { window.__VGT_FX_STATUS = { phase: 'error', error: String(e && e.stack || e) }; log('build failed', e); }
      }
      if (root && !built) {
        try { build(); } catch (e) { log('build retry failed', e); }
      }
      if (!base.radarDots) baseHide();
    }, 350);

    setTimeout(function () {
      if (!root) log('waiting for vgtNode');
    }, 4000);
  }
})();
