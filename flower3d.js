// True 3D Native WebGL Parametric Rose + Continuous Heart-to-Bud Particle Morph Engine
// 1:1 recreation of slovami.uz (DhiIZJ1Tbmg) — zero external dependencies, GPU-accelerated 60 FPS!

class Flower3DWebGL {
  constructor(canvas) {
    this.canvas = canvas;
    this.gl = canvas.getContext('webgl', {
      alpha: false,
      antialias: true,
      premultipliedAlpha: false,
      powerPreference: 'high-performance',
    });
    this.ready = false;
    if (!this.gl) return;

    this.w = window.innerWidth;
    this.h = window.innerHeight;
    this.dpr = Math.min(window.devicePixelRatio || 1, 1.75);

    this.initShaders();
    this.initGeometry();
    this.resize();
    this.ready = true;
  }

  compileShader(type, src) {
    const gl = this.gl;
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
      console.error('Shader error:', gl.getShaderInfoLog(s));
      return null;
    }
    return s;
  }

  createProgram(vsSrc, fsSrc) {
    const gl = this.gl;
    const p = gl.createProgram();
    const vs = this.compileShader(gl.VERTEX_SHADER, vsSrc);
    const fs = this.compileShader(gl.FRAGMENT_SHADER, fsSrc);
    gl.attachShader(p, vs);
    gl.attachShader(p, fs);
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
      console.error('Program error:', gl.getProgramInfoLog(p));
      return null;
    }
    return p;
  }

  initShaders() {
    // 1) Additive Glowing 3D Silk Line Shader
    const lineVS = `
      attribute vec3 aPos;
      attribute vec4 aCol;
      uniform mat4 uMVP;
      varying vec4 vCol;
      void main() {
        gl_Position = uMVP * vec4(aPos, 1.0);
        vCol = aCol;
      }
    `;
    const lineFS = `
      precision mediump float;
      varying vec4 vCol;
      void main() {
        gl_FragColor = vCol;
      }
    `;
    this.lineProg = this.createProgram(lineVS, lineFS);
    this.lineLoc = {
      aPos: this.gl.getAttribLocation(this.lineProg, 'aPos'),
      aCol: this.gl.getAttribLocation(this.lineProg, 'aCol'),
      uMVP: this.gl.getUniformLocation(this.lineProg, 'uMVP'),
    };

    // 2) Additive Soft-Glow 3D Particle Shader (for morphing heart particles, petal rim stipple, stars!)
    const ptVS = `
      attribute vec3 aPos;
      attribute vec4 aCol;
      attribute float aSize;
      uniform mat4 uMVP;
      uniform float uDpr;
      varying vec4 vCol;
      void main() {
        vec4 clip = uMVP * vec4(aPos, 1.0);
        gl_Position = clip;
        float dist = max(1.2, clip.w);
        gl_PointSize = clamp((aSize * uDpr * 4.2) / dist, 1.2, 22.0);
        vCol = aCol;
      }
    `;
    const ptFS = `
      precision mediump float;
      varying vec4 vCol;
      void main() {
        vec2 c = gl_PointCoord - vec2(0.5);
        float d = length(c) * 2.0;
        if (d > 1.0) discard;
        float core = exp(-d * d * 3.8);
        gl_FragColor = vec4(vCol.rgb, vCol.a * core);
      }
    `;
    this.ptProg = this.createProgram(ptVS, ptFS);
    this.ptLoc = {
      aPos: this.gl.getAttribLocation(this.ptProg, 'aPos'),
      aCol: this.gl.getAttribLocation(this.ptProg, 'aCol'),
      aSize: this.gl.getAttribLocation(this.ptProg, 'aSize'),
      uMVP: this.gl.getUniformLocation(this.ptProg, 'uMVP'),
      uDpr: this.gl.getUniformLocation(this.ptProg, 'uDpr'),
    };
  }

  initGeometry() {
    const gl = this.gl;
    this.lineBuf = gl.createBuffer();
    this.ptBuf = gl.createBuffer();

    // ── 1) Pre-allocate 1,800 Continuous 3D Heart -> Rose Bud Morph Particles ──
    const hRand = (n) => {
      const x = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
      return x - Math.floor(x);
    };

    this.morphCount = 1650;
    this.morphPts = [];
    for (let i = 0; i < this.morphCount; i++) {
      // Crisp 3D heart silhouette (45% right along the outer heart contour for unmistakable heart shape!)
      const u = hRand(i * 19.3) * Math.PI * 2;
      const isEdge = i % 9 < 4;
      const shell = isEdge
        ? 0.92 + hRand(i * 47.7) * 0.10
        : 0.18 + Math.pow(hRand(i * 47.7), 0.62) * 0.78;
      const hx = (16 * Math.pow(Math.sin(u), 3) * shell) * 0.088;
      const hy = (13 * Math.cos(u) - 5 * Math.cos(2 * u) - 2 * Math.cos(3 * u) - Math.cos(4 * u)) * shell * 0.088 + 0.18;
      const maxZ = Math.sqrt(Math.max(0.02, 1 - Math.min(1, shell * shell) * 0.78)) * 0.52;
      const hz = (hRand(i * 83.1) - 0.5) * 2.0 * maxZ;

      // Target position inside the inverted-cone glowing neon-pink rose bud!
      const bH = hRand(i * 31.9); // 0 = base of bud, 1 = glowing upper cone rim
      const bAng = hRand(i * 61.7) * Math.PI * 2;
      const bRad = (0.08 + Math.pow(bH, 0.75) * 0.42) * (0.72 + 0.32 * hRand(i * 97.3));
      const bx = Math.cos(bAng) * bRad;
      const by = 0.05 + bH * 0.92;
      const bz = Math.sin(bAng) * bRad;

      this.morphPts.push({
        hx, hy, hz,
        bx, by, bz,
        shell,
        swirl: (hRand(i * 53.3) - 0.5) * 5.2,
        phase: hRand(i * 101.7) * 6.28,
        size: 1.5 + hRand(i * 71.1) * 2.4,
      });
    }

    // ── 2) 48 3D Parametric Rose Petals (Golden-Angle Phyllotaxis 137.508°!) ──
    // Smooth velvety cupped rose petals with 22 curved longitudinal silk ribs + stippled white-pink rim!
    this.petalCount = 48;
    this.petals = [];
    const goldenAngle = 2.39996323;
    for (let p = 0; p < this.petalCount; p++) {
      const f = p / (this.petalCount - 1); // 0 = innermost core spiral, 1 = outermost wide velvet petal
      const az = p * goldenAngle;
      const ribCount = 24;
      const wavePhase = hRand(p * 43.1) * 6.28;
      this.petals.push({
        p,
        f,
        az,
        ribCount,
        segs: 6,
        len: 0.36 + Math.pow(f, 0.82) * 0.96,
        wid: 0.22 + Math.pow(f, 0.78) * 0.54,
        baseRad: 0.03 + Math.pow(f, 1.15) * 0.18,
        baseY: 0.42 - Math.pow(f, 0.85) * 0.26,
        delay: (1 - f) * 0.42 + hRand(p * 17.7) * 0.08,
        openMin: 0.14 + f * 0.15,                 // Tight glowing inverted-cone rose bud!
        openMax: 0.22 + Math.pow(f, 0.80) * 0.94, // Lush, round, full cupped rose head (exact Reel silhouette!)
        curlTip: 0.10 + f * 0.26,
        wavePhase,
      });
    }

    this.maxLineVerts = 56000;
    this.lineData = new Float32Array(this.maxLineVerts * 7);

    this.maxPtVerts = 6000;
    this.ptData = new Float32Array(this.maxPtVerts * 8);
  }

  resize() {
    if (!this.gl) return;
    const rect = this.canvas.getBoundingClientRect();
    this.w = Math.max(1, Math.round(rect.width || window.innerWidth));
    this.h = Math.max(1, Math.round(rect.height || window.innerHeight));
    this.dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    this.canvas.width = Math.round(this.w * this.dpr);
    this.canvas.height = Math.round(this.h * this.dpr);
    this.gl.viewport(0, 0, this.gl.drawingBufferWidth, this.gl.drawingBufferHeight);
  }

  // Minimal 4x4 column-major Perspective & LookAt matrices (zero external math library!)
  makePerspective(fovRad, aspect, near, far) {
    const f = 1.0 / Math.tan(fovRad * 0.5);
    const nf = 1.0 / (near - far);
    return new Float32Array([
      f / aspect, 0, 0, 0,
      0, f, 0, 0,
      0, 0, (far + near) * nf, -1,
      0, 0, 2 * far * near * nf, 0,
    ]);
  }

  makeLookAt(ex, ey, ez, tx, ty, tz) {
    let zx = ex - tx, zy = ey - ty, zz = ez - tz;
    let zl = Math.hypot(zx, zy, zz) || 1;
    zx /= zl; zy /= zl; zz /= zl;
    // up = (0, 1, 0)
    let xx = zz, xy = 0, xz = -zx;
    let xl = Math.hypot(xx, xy, xz) || 1;
    xx /= xl; xy /= xl; xz /= xl;
    let yx = zy * xz - zz * xy;
    let yy = zz * xx - zx * xz;
    let yz = zx * xy - zy * xx;
    return new Float32Array([
      xx, yx, zx, 0,
      xy, yy, zy, 0,
      xz, yz, zz, 0,
      -(xx * ex + xy * ey + xz * ez),
      -(yx * ex + yy * ey + yz * ez),
      -(zx * ex + zy * ey + zz * ez),
      1,
    ]);
  }

  mulMat4(a, b) {
    const out = new Float32Array(16);
    for (let c = 0; c < 4; c++) {
      for (let r = 0; r < 4; r++) {
        out[c * 4 + r] =
          a[0 * 4 + r] * b[c * 4 + 0] +
          a[1 * 4 + r] * b[c * 4 + 1] +
          a[2 * 4 + r] * b[c * 4 + 2] +
          a[3 * 4 + r] * b[c * 4 + 3];
      }
    }
    return out;
  }

  render(t) {
    if (!this.ready) return;
    const gl = this.gl;

    // Auto-sync backing buffer & viewport EVERY frame so (0,0,0) is ALWAYS 100% dead-center!
    const rect = this.canvas.getBoundingClientRect();
    const cw = Math.max(1, Math.round(rect.width || window.innerWidth));
    const ch = Math.max(1, Math.round(rect.height || window.innerHeight));
    const curDpr = Math.min(window.devicePixelRatio || 1, 1.75);
    const targetW = Math.round(cw * curDpr);
    const targetH = Math.round(ch * curDpr);
    if (this.canvas.width !== targetW || this.canvas.height !== targetH) {
      this.w = cw;
      this.h = ch;
      this.dpr = curDpr;
      this.canvas.width = targetW;
      this.canvas.height = targetH;
    }
    gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);

    const isMobile = cw < 600;

    gl.clearColor(0.0, 0.0, 0.0, 1.0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.disable(gl.DEPTH_TEST);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE);

    const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
    const ss = (e0, e1, x) => {
      const k = clamp01((x - e0) / (e1 - e0));
      return k * k * (3 - 2 * k);
    };
    const mix = (a, b, k) => a + (b - a) * k;

    // 2-stage cinematic 3D camera:
    //  Stage 1 (0 -> 5s): Straight-on centered view of the 3D Heart
    //  Stage 2 (5.1 -> 7.5s): Side-elevated view as bud folds & stem grows
    //  Stage 3 (7.5 -> 11.4s): Smooth rise HIGHER UP into elevated top-front view looking right into the blooming round rose!
    const roseCamP = ss(5.1, 7.6, t);
    const highCamP = ss(7.6, 11.5, t);
    const aspect = gl.drawingBufferWidth / Math.max(1, gl.drawingBufferHeight);
    const distScale = isMobile ? 1.24 : 1.05;
    const camX = Math.sin(t * 0.35) * 0.16 * roseCamP;
    const camY = mix(mix(0.22, 2.35, roseCamP), 4.05, highCamP) * distScale;
    const camZ = mix(mix(5.75, 5.55, roseCamP), 4.45, highCamP) * distScale;
    const targetY = mix(mix(0.05, -0.35, roseCamP), -0.18, highCamP);

    const proj = this.makePerspective((38 * Math.PI) / 180, aspect, 0.1, 50.0);
    const view = this.makeLookAt(camX, camY, camZ, 0, targetY, 0);
    const mvp = this.mulMat4(proj, view);

    let lOff = 0;
    const lBuf = this.lineData;
    const pushLine = (x1, y1, z1, r1, g1, b1, a1, x2, y2, z2, r2, g2, b2, a2) => {
      if (lOff + 14 > lBuf.length) return;
      lBuf[lOff++] = x1; lBuf[lOff++] = y1; lBuf[lOff++] = z1;
      lBuf[lOff++] = r1; lBuf[lOff++] = g1; lBuf[lOff++] = b1; lBuf[lOff++] = a1;
      lBuf[lOff++] = x2; lBuf[lOff++] = y2; lBuf[lOff++] = z2;
      lBuf[lOff++] = r2; lBuf[lOff++] = g2; lBuf[lOff++] = b2; lBuf[lOff++] = a2;
    };

    let pOff = 0;
    const pBuf = this.ptData;
    const pushPt = (x, y, z, r, g, b, a, sz) => {
      if (pOff + 8 > pBuf.length) return;
      pBuf[pOff++] = x; pBuf[pOff++] = y; pBuf[pOff++] = z;
      pBuf[pOff++] = r; pBuf[pOff++] = g; pBuf[pOff++] = b; pBuf[pOff++] = a;
      pBuf[pOff++] = sz;
    };

    // ── A) Continuous 3D Heart Shimmer -> turn(360) -> beat() -> fold() Morph Particles! ──
    if (t < 7.8) {
      const appear = ss(0.1, 0.9, t);
      const turnP = ss(3.15, 4.35, t);
      const rotY = turnP * Math.PI * 2 + Math.sin(t * 0.7) * 0.06;
      const cosR = Math.cos(rotY);
      const sinR = Math.sin(rotY);

      let beat = 1.0;
      if (t >= 4.3 && t < 5.1) {
        const bt = (t - 4.3) / 0.8;
        beat = 1.0 + Math.sin(bt * Math.PI * 2) * Math.exp(-bt * 1.4) * 0.16;
      }

      const foldP = ss(5.05, 6.25, t);
      const morphFade = appear * (1.0 - ss(6.8, 7.75, t));

      for (let i = 0; i < this.morphCount; i++) {
        const mp = this.morphPts[i];
        // Rotate heart coordinates during turn(360), then swirl continuously into the 3D rose bud!
        const hx = (mp.hx * cosR - mp.hz * sinR) * beat;
        const hy = mp.hy * beat;
        const hz = (mp.hx * sinR + mp.hz * cosR) * beat;

        const swirlA = mp.swirl * Math.sin(foldP * Math.PI);
        const cs = Math.cos(swirlA);
        const sn = Math.sin(swirlA);
        const mx = mix(hx, mp.bx, foldP);
        const mz = mix(hz, mp.bz, foldP);
        const fx = mx * cs - mz * sn;
        const fy = mix(hy, mp.by, foldP);
        const fz = mx * sn + mz * cs;

        const tw = 0.65 + 0.35 * Math.sin(t * 3.4 + mp.phase);
        // Subtle neon aura during heart phase (so readable 2D language text stays razor-sharp!),
        // blazing bright neon pink as it folds into the bud!
        const alpha = morphFade * tw * mix(0.42, 0.76, foldP);
        const r = 1.0;
        const g = mix(0.22, 0.62, 1 - mp.shell);
        const b = mix(0.58, 0.86, 1 - mp.shell);
        pushPt(fx, fy, fz, r, g, b, alpha, mp.size * mix(0.85, 1.15, foldP));
      }
    }

    // ── B) 3D Sage-Mint Sketchy Stem & 2 Curved Botanical Herringbone Leaves (flower.stem.grow()) ──
    if (t >= 5.7) {
      const stemP = ss(5.75, 7.05, t);
      const leafLP = ss(6.2, 7.2, t);
      const leafRP = ss(6.45, 7.4, t);
      const stemTopY = 0.08;
      const stemLen = 2.05 * stemP;
      const sway = Math.sin(t * 0.75) * 0.04;

      // 20 organic 3D stem fibers tapering & fading cleanly into darkness at the bottom!
      const segs = 12;
      for (let i = 0; i < 20; i++) {
        const ang = (i / 20) * Math.PI * 2;
        const rad = 0.042 * (0.55 + 0.45 * ((i * 7) % 5) / 4);
        const isHi = i % 4 === 0;
        const cr = isHi ? 0.68 : 0.28;
        const cg = isHi ? 0.88 : 0.56;
        const cb = isHi ? 0.80 : 0.46;
        const baseA = isHi ? 0.36 : 0.26;

        let px0 = Math.cos(ang) * rad;
        let py0 = stemTopY;
        let pz0 = Math.sin(ang) * rad;
        for (let s = 1; s <= segs; s++) {
          const u = s / segs;
          const taper = 1.0 - u * 0.38;
          const fade = u < 0.62 ? 1.0 : 1.0 - (u - 0.62) / 0.38;
          const x1 = Math.cos(ang + u * 0.4) * rad * taper + sway * u * u;
          const y1 = stemTopY - stemLen * u;
          const z1 = Math.sin(ang + u * 0.4) * rad * taper;
          pushLine(px0, py0, pz0, cr, cg, cb, baseA * fade, x1, y1, z1, cr, cg, cb, baseA * fade);
          if (isHi && s % 2 === 0 && fade > 0.25) {
            pushPt(x1, y1, z1, 0.82, 0.96, 0.90, 0.38 * fade, 1.3);
          }
          px0 = x1; py0 = y1; pz0 = z1;
        }
      }

      // Helper: True 3D Botanical Herringbone Leaf with Glowing Stippled Serrated Rim!
      const pushLeaf3D = (anchorY, side, tiltY, length, growP) => {
        if (growP <= 0.02) return;
        const L = length * growP;
        const ribs = 26;
        const dirX = side;
        // Midrib curve points
        let mx0 = side * 0.04, my0 = anchorY, mz0 = 0.02;
        let prevUpX = mx0, prevUpY = my0, prevUpZ = mz0;
        let prevDnX = mx0, prevDnY = my0, prevDnZ = mz0;

        for (let k = 1; k <= ribs; k++) {
          const u = k / ribs;
          const mx1 = side * (0.04 + L * u * 0.86);
          const my1 = anchorY + tiltY * L * u - Math.sin(u * Math.PI) * 0.05;
          const mz1 = 0.02 + Math.sin(u * Math.PI) * 0.16;
          // Midrib segment
          pushLine(mx0, my0, mz0, 0.62, 0.86, 0.78, 0.55, mx1, my1, mz1, 0.62, 0.86, 0.78, 0.55);

          // Leaf width envelope (pointed organic rose leaf!)
          const env = Math.sin(Math.pow(u, 0.82) * Math.PI) * L * 0.28;
          const tipShift = L * 0.09 * side;
          const upX = mx1 + tipShift;
          const upY = my1 + env * 0.72;
          const upZ = mz1 + env * 0.52;
          const dnX = mx1 + tipShift * 0.85;
          const dnY = my1 - env * 0.65;
          const dnZ = mz1 - env * 0.35;

          // Dense diagonal herringbone veins!
          pushLine(mx0, my0, mz0, 0.34, 0.62, 0.52, 0.34, upX, upY, upZ, 0.68, 0.90, 0.82, 0.42);
          pushLine(mx0, my0, mz0, 0.34, 0.62, 0.52, 0.34, dnX, dnY, dnZ, 0.68, 0.90, 0.82, 0.42);

          // Crisp serrated outer rim edges + glowing stipple dots
          pushLine(prevUpX, prevUpY, prevUpZ, 0.74, 0.94, 0.86, 0.48, upX, upY, upZ, 0.74, 0.94, 0.86, 0.48);
          pushLine(prevDnX, prevDnY, prevDnZ, 0.74, 0.94, 0.86, 0.48, dnX, dnY, dnZ, 0.74, 0.94, 0.86, 0.48);

          if (k % 2 === 0) {
            pushPt(upX, upY, upZ, 0.86, 0.98, 0.94, 0.62, 1.5);
            pushPt(dnX, dnY, dnZ, 0.86, 0.98, 0.94, 0.62, 1.5);
          }
          mx0 = mx1; my0 = my1; mz0 = mz1;
          prevUpX = upX; prevUpY = upY; prevUpZ = upZ;
          prevDnX = dnX; prevDnY = dnY; prevDnZ = dnZ;
        }
      };

      // Exact placement from final_step_103.png: left leaf under lower-left bloom, right leaf slightly lower!
      pushLeaf3D(-0.22, -1, -0.58, 0.82, leafLP);
      pushLeaf3D(-0.68,  1, -0.42, 0.78, leafRP);
    }

    // ── C) TRUE 3D PARAMETRIC VELVET SILK-STROKE ROSE (48 Petals × 20 Curved Silk Ribs + Stipple Rim!) ──
    if (t >= 5.3) {
      const budIn = ss(5.3, 6.2, t);
      const bloomGlobal = ss(6.9, 10.65, t);
      const slowSpin = Math.sin(t * 0.36) * 0.14;

      for (let pi = 0; pi < this.petalCount; pi++) {
        const pt = this.petals[pi];
        const localBloom = ss(pt.delay * 0.8, pt.delay * 0.8 + 0.56, bloomGlobal);
        const openAng = mix(pt.openMin, pt.openMax, localBloom);
        const az = pt.az + slowSpin;
        const cosA = Math.cos(az);
        const sinA = Math.sin(az);
        const perpX = -sinA;
        const perpZ = cosA;

        const pLen = pt.len * mix(0.68, 1.0, localBloom);
        const pWid = pt.wid * mix(0.44, 1.0, localBloom);
        const rc = pt.ribCount;
        const segs = pt.segs;

        let prevRimX = 0, prevRimY = 0, prevRimZ = 0;
        let prevSubX = 0, prevSubY = 0, prevSubZ = 0;

        for (let k = 0; k <= rc; k++) {
          const u = (k / rc) * 2.0 - 1.0; // -1 .. +1 across petal width
          // Smooth organic rose-petal rim profile (gentle curve, ZERO sharp spikes!)
          const rimLenFactor = 1.0 - 0.13 * u * u + 0.025 * Math.cos(u * 4.2 + pt.wavePhase);

          let x0 = 0, y0 = 0, z0 = 0;
          let r0 = 0.85, g0 = 0.05, b0 = 0.42, a0 = 0;

          for (let s = 0; s <= segs; s++) {
            const v = (s / segs) * rimLenFactor;
            // Smooth rounded rose-petal width envelope
            const wEnv = Math.pow(Math.sin(clamp01(v) * Math.PI * 0.86), 0.52) * (0.28 + 0.72 * v);
            const halfW = pWid * wEnv;

            // 3D petal spine curving upward & outward, with graceful reflex curl at outer tip!
            const tipCurl = Math.pow(v, 2.6) * pt.curlTip * localBloom;
            const localAng = openAng * Math.pow(v, 0.85) + tipCurl;
            const radDist = pt.baseRad + pLen * v * Math.sin(localAng);
            const hDist = pt.baseY + pLen * v * Math.cos(localAng);

            // Smooth 3D cupping curvature across petal width (edges curve warmly inward!)
            const cupIn = (1.0 - u * u) * 0.14 * pWid * v;
            const rFinal = radDist + cupIn;
            const side = u * halfW;

            const px1 = cosA * rFinal + perpX * side;
            const py1 = hDist - (u * u) * 0.05 * pLen * v;
            const pz1 = sinA * rFinal + perpZ * side;

            // Luminous neon-magenta silk gradient: deep hot pink at base -> glowing pale rose-white at rim!
            const rimGlow = Math.pow(v / Math.max(0.1, rimLenFactor), 2.1);
            const r1 = 1.0;
            const g1 = mix(0.06, 0.72, rimGlow) + (1.0 - pt.f) * 0.14;
            const b1 = mix(0.46, 0.90, rimGlow) + (1.0 - pt.f) * 0.08;
            // Balanced rich velvety neon-magenta silk glow matching final_step_103.png!
            const tierAlpha = mix(0.22, 0.30, pt.f) * budIn * mix(0.50, 1.0, v);

            if (s > 0) {
              pushLine(x0, y0, z0, r0, g0, b0, a0, px1, py1, pz1, r1, g1, b1, tierAlpha);
            }

            // Capture outer rim & sub-rim vertices for glowing scalloped ridge + stipple particles!
            if (s === segs) {
              if (k > 0) {
                const rimA = mix(0.42, 0.62, pt.f) * budIn;
                pushLine(prevRimX, prevRimY, prevRimZ, 1.0, 0.84, 0.94, rimA, px1, py1, pz1, 1.0, 0.84, 0.94, rimA);
              }
              // Stippled luminous white-pink rim dots (matches final_step_103.png's iconic dotted petal rims!)
              if (k % 2 === 0 || k === rc) {
                pushPt(px1, py1, pz1, 1.0, 0.88, 0.96, 0.76 * budIn, mix(1.4, 1.75, pt.f));
              }
              prevRimX = px1; prevRimY = py1; prevRimZ = pz1;
            } else if (s === segs - 1) {
              if (k > 0) {
                const subA = 0.22 * budIn;
                pushLine(prevSubX, prevSubY, prevSubZ, 1.0, 0.38, 0.74, subA, px1, py1, pz1, 1.0, 0.38, 0.74, subA);
              }
              prevSubX = px1; prevSubY = py1; prevSubZ = pz1;
            }

            x0 = px1; y0 = py1; z0 = pz1;
            r0 = r1; g0 = g1; b0 = b1; a0 = tierAlpha;
          }
        }
      }

      // Soft central glowing hot-pink light core points right inside the cupped heart
      for (let i = 0; i < 45; i++) {
        const a = i * 2.39996 + slowSpin * 2;
        const rad = Math.sqrt(i / 45) * 0.24;
        pushPt(Math.cos(a) * rad, 0.52 + Math.sin(i) * 0.06, Math.sin(a) * rad, 1.0, 0.28, 0.68, 0.36 * budIn, 4.5);
      }
    }

    // ── Flush All 3D Silk Lines to GPU in ONE Draw Call! ──
    const lineVertCount = lOff / 7;
    if (lineVertCount > 0) {
      gl.useProgram(this.lineProg);
      gl.uniformMatrix4fv(this.lineLoc.uMVP, false, mvp);
      gl.bindBuffer(gl.ARRAY_BUFFER, this.lineBuf);
      gl.bufferData(gl.ARRAY_BUFFER, lBuf.subarray(0, lOff), gl.DYNAMIC_DRAW);
      gl.enableVertexAttribArray(this.lineLoc.aPos);
      gl.vertexAttribPointer(this.lineLoc.aPos, 3, gl.FLOAT, false, 28, 0);
      gl.enableVertexAttribArray(this.lineLoc.aCol);
      gl.vertexAttribPointer(this.lineLoc.aCol, 4, gl.FLOAT, false, 28, 12);
      gl.drawArrays(gl.LINES, 0, lineVertCount);
    }

    // ── Flush All 3D Soft-Glow Particles to GPU in ONE Draw Call! ──
    const ptVertCount = pOff / 8;
    if (ptVertCount > 0) {
      gl.useProgram(this.ptProg);
      gl.uniformMatrix4fv(this.ptLoc.uMVP, false, mvp);
      gl.uniform1f(this.ptLoc.uDpr, this.dpr);
      gl.bindBuffer(gl.ARRAY_BUFFER, this.ptBuf);
      gl.bufferData(gl.ARRAY_BUFFER, pBuf.subarray(0, pOff), gl.DYNAMIC_DRAW);
      gl.enableVertexAttribArray(this.ptLoc.aPos);
      gl.vertexAttribPointer(this.ptLoc.aPos, 3, gl.FLOAT, false, 32, 0);
      gl.enableVertexAttribArray(this.ptLoc.aCol);
      gl.vertexAttribPointer(this.ptLoc.aCol, 4, gl.FLOAT, false, 32, 12);
      gl.enableVertexAttribArray(this.ptLoc.aSize);
      gl.vertexAttribPointer(this.ptLoc.aSize, 1, gl.FLOAT, false, 32, 28);
      gl.drawArrays(gl.POINTS, 0, ptVertCount);
    }
  }
}
