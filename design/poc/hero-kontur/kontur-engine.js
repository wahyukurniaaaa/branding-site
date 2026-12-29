/**
 * Isolated Proof of Concept — The Living Architecture (Kontur) Engine
 * Zero dependencies. Pure Canvas 2D perspective projection + progressive enhancement.
 * Target budget: < 5 KB gzipped, < 8 ms avg frame time, DPR clamped <= 2, auto-pause offscreen.
 */

const ACCENT = '#ff5728';
const BG = '#0c0d10';
const DURATION_MS = 12700;

const SHAPES = [
  [
    [490, 1110, -220, 50, 45, 70],
    [654, 640, -150, 48, 125, 60],
    [742, 308, -90, 63, 154, 25],
    [941, 109, -155, 108, -130, 128],
    [1240, 188, -240, 75, -255, 10],
    [1790, 140, -110, -106, 210, 15],
  ],
  [
    [570, 1150, -190, 135, 10, 120],
    [813, 664, -135, 44, -125, 125],
    [787, 328, -90, -129, -15, 20],
    [954, 195, -185, -86, 92, 36],
    [1288, 264, -190, 103, 175, 110],
    [1820, -125, -120, 38, 55, 85],
  ],
  [
    [530, 1160, -120, 95, 10, 96],
    [807, 577, -90, 110, 35, 120],
    [744, 308, -145, -91, 88, 65],
    [940, 78, -160, -11, -97, 44],
    [1254, 173, -155, 86, 24, 79],
    [1820, 480, -100, 20, 100, 52],
  ],
];

const FRONTS = [
  [
    [540, 1110, 80, 95, 10, 66],
    [667, 918, 135, 80, 74, 95],
    [870, 747, 100, 40, -78, 60],
    [1116, 789, 185, 70, -92, -55],
    [1345, 704, 118, 20, 108, 20],
    [1700, 230, 200, 32, 78, 120],
  ],
  [
    [534, 1150, 95, 80, 10, 60],
    [753, 742, 165, 47, 95, 75],
    [864, 760, 174, -12, 99, -28],
    [1127, 780, 125, 124, -50, 60],
    [1366, 615, 177, 38, -142, 48],
    [1770, 584, 170, 16, 95, 60],
  ],
  [
    [536, 1090, 110, 35, 30, 75],
    [718, 608, 135, 35, -50, 78],
    [892, 831, 70, 14, -45, 68],
    [1054, 718, 133, -12, -59, 52],
    [1234, 824, 162, 23, -47, 54],
    [1770, 65, 95, 50, -64, 87],
  ],
];

const { sin, cos, PI, min, max } = Math;
const clamp = (x) => min(1, max(0, x));
const blend = (a, b, x) => a + (b - a) * x;
const smooth = (x) => {
  x = clamp(x);
  return x * x * (3 - 2 * x);
};

function spline(v0, v1, v2, v3, t) {
  return (
    v1 +
    0.5 *
      t *
      (v2 -
        v0 +
        t * (2 * v0 - 5 * v1 + 4 * v2 - v3 + t * (3 * (v1 - v2) + v3 - v0)))
  );
}

function buildFeatheredPortrait(img) {
  const w = img.naturalWidth;
  const h = img.naturalHeight;
  const off = document.createElement('canvas');
  off.width = w;
  off.height = h;
  const oc = off.getContext('2d');
  if (!oc) return null;

  oc.filter = 'grayscale(1) contrast(1.06) brightness(0.95)';
  oc.drawImage(img, 0, 0, w, h);
  oc.filter = 'none';

  oc.globalCompositeOperation = 'destination-out';
  const leftFade = oc.createLinearGradient(0, 0, w * 0.15, 0);
  leftFade.addColorStop(0, 'rgba(0,0,0,1)');
  leftFade.addColorStop(1, 'rgba(0,0,0,0)');
  oc.fillStyle = leftFade;
  oc.fillRect(0, 0, w * 0.15, h);

  const rightFade = oc.createLinearGradient(w * 0.85, 0, w, 0);
  rightFade.addColorStop(0, 'rgba(0,0,0,0)');
  rightFade.addColorStop(1, 'rgba(0,0,0,1)');
  oc.fillStyle = rightFade;
  oc.fillRect(w * 0.85, 0, w * 0.15, h);

  const bottomFade = oc.createLinearGradient(0, h * 0.82, 0, h);
  bottomFade.addColorStop(0, 'rgba(0,0,0,0)');
  bottomFade.addColorStop(1, 'rgba(0,0,0,1)');
  oc.fillStyle = bottomFade;
  oc.fillRect(0, h * 0.82, w, h * 0.18);

  return off;
}

export function createKonturHero(container, options = {}) {
  const initStart = performance.now();
  const canvas = container.querySelector('canvas');
  const fallbackImg = container.querySelector('img[data-kontur-fallback]');
  const toggleBtn = container.querySelector('[data-kontur-toggle]');
  const onTelemetry = options.onTelemetry || (() => {});

  if (!canvas || !fallbackImg || options.forceFallback) {
    container.dataset.konturState = 'fallback';
    if (canvas) canvas.hidden = true;
    if (toggleBtn) toggleBtn.hidden = true;
    return { destroy() {}, setPose() {}, toggle() {}, getStats: () => ({ state: 'fallback' }) };
  }

  const ctx = canvas.getContext('2d', { alpha: true });
  if (!ctx) {
    container.dataset.konturState = 'fallback';
    canvas.hidden = true;
    if (toggleBtn) toggleBtn.hidden = true;
    return { destroy() {}, setPose() {}, toggle() {}, getStats: () => ({ state: 'fallback' }) };
  }

  const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const BASE_W = 1024;
  const BASE_H = 970;

  let portraitLayer = null;
  let playing = false;
  let rafId = 0;
  let t = 0;
  let lastNow = 0;
  let panX = 0;
  let panY = 0;
  let dpr = 1;
  let isPhone = window.innerWidth < 768;
  let isVisible = true;
  let degraded = false;
  let slowFrames = 0;
  const frameTimes = [];
  let initMs = 0;

  function resize() {
    isPhone = container.clientWidth < 520 || window.innerWidth < 768;
    // Clamp DPR <= 2 to keep fill-rate bounded on 3x mobile displays
    dpr = min(window.devicePixelRatio || 1, 2);
    const scale = min(1, max(0.5, (container.clientWidth || BASE_W) / BASE_W));
    const targetW = Math.round(BASE_W * scale * dpr);
    const targetH = Math.round(BASE_H * scale * dpr);
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }
    if (portraitLayer) draw();
  }

  function trace(points) {
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  }

  function drawSheet(series, front, a, b, phase) {
    const controls = series[0].map((row, i) =>
      row.map((v, j) => blend(blend(v, series[1][i][j], a), series[2][i][j], b))
    );
    const samples = isPhone ? 90 : 140;
    const step = samples / 5;
    const cross = [];
    for (let j = 0; j <= samples; j++) {
      const k = min(4, Math.floor(j / step));
      const u = j / step - k;
      const c0 = controls[max(0, k - 1)];
      const c1 = controls[k];
      const c2 = controls[k + 1];
      const c3 = controls[min(5, k + 2)];
      const twist = phase + (0.038 * 150 * j) / samples + (front ? 0.9 : 0);
      cross.push([
        spline(c0[0], c1[0], c2[0], c3[0], u),
        spline(c0[1], c1[1], c2[1], c3[1], u),
        spline(c0[2], c1[2], c2[2], c3[2], u),
        spline(c0[3], c1[3], c2[3], c3[3], u),
        spline(c0[4], c1[4], c2[4], c3[4], u),
        spline(c0[5], c1[5], c2[5], c3[5], u),
        sin(twist),
        cos(twist),
      ]);
    }

    const metal = a * (1 - b);
    const n = isPhone ? 24 : 32;
    const cx = 1055;
    const cy = 450;
    const tilt = 0.15 * panX + 0.048 * sin(phase);
    const pitch = panY * 0.1;
    const ct = cos(tilt);
    const st = sin(tilt);
    const cp = cos(pitch);
    const sp = sin(pitch);

    function line(q) {
      return cross.map(([x, y, z, dx, dy, dz, sa, ca]) => {
        const bend = (1 - q * q) * (1 - 0.78 * b);
        const X = x - cx + q * dx + 46 * bend * ca;
        const Y = y - cy + q * dy + 36 * bend * sa;
        const Z = z + q * dz + 62 * bend * ca;
        const rx = ct * X + st * Z;
        const rz = ct * Z - st * X;
        const m = 1850 / (1850 - cp * rz - sp * Y);
        const px = cx + rx * m;
        const py = cy + (Y * cp - rz * sp) * m;
        return [
          px,
          isPhone && !front && py < 85
            ? 85 + (py - 85) * 0.55 - 16 * b * smooth((85 - py) / 60)
            : py,
        ];
      });
    }

    const silver = ctx.createLinearGradient(580, front ? 820 : 260, 1470, front ? 480 : 400);
    for (const [p, col] of [
      [0, '#666a70'],
      [0.14, '#fcffff'],
      [0.3, '#858a8e'],
      [0.43, '#2e353a'],
      [0.58, '#e0e3df'],
      [0.69, '#73767c'],
      [0.88, '#ffffff'],
      [1, '#92959a'],
    ]) {
      silver.addColorStop(p, col);
    }

    ctx.lineJoin = 'round';
    for (let i = 0; i <= n; i++) {
      const q = (i * 2) / n - 1;
      const edge = line(q);
      const lamella = Math.pow(0.5 + 0.5 * cos(7.2 * q + phase + panX), 3);
      const gleam = 0.26 + 0.74 * lamella;
      const opacity = blend(0.81 + 0.14 * cos(phase + q * 2.5), gleam, metal);
      const hot = i === n - 2 || i === n - 3;

      if (metal > 0.015 || hot) {
        const other = line(q + ((hot ? 1 : 0.8 * metal) * 2) / n);
        ctx.globalAlpha = hot ? 1 : metal * gleam;
        trace(edge.concat(other.reverse()));
        ctx.closePath();
        ctx.fillStyle = hot ? ACCENT : silver;
        ctx.fill();
      }
      ctx.globalAlpha = hot ? 1 : opacity;
      trace(edge);
      ctx.strokeStyle = hot ? ACCENT : silver;
      ctx.lineWidth = hot ? 2.8 : 1.65;
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }

  function draw() {
    if (!portraitLayer) return;
    const t0 = performance.now();
    const sx = canvas.width / BASE_W;
    const sy = canvas.height / BASE_H;
    ctx.setTransform(sx, 0, 0, sy, 0, 0);
    ctx.clearRect(0, 0, BASE_W, BASE_H);

    const a = smooth((t - 0.035) / 0.41);
    const b = smooth((t - 0.535) / 0.42);
    const phase = t * 2 * PI;

    ctx.translate(-513, 26);
    drawSheet(SHAPES, false, a, b, phase);

    const width = 800;
    const height = (width * portraitLayer.height) / portraitLayer.width;
    ctx.drawImage(portraitLayer, 1057 - width / 2 - 5 * panX, -34 - 4 * panY, width, height);

    const fade = ctx.createLinearGradient(0, 872, 0, 936);
    fade.addColorStop(0, '#0c0d1000');
    fade.addColorStop(1, BG);
    ctx.fillStyle = fade;
    ctx.fillRect(500, 872, 1030, 72);

    drawSheet(FRONTS, true, a, b, phase);

    const dt = performance.now() - t0;
    frameTimes.push(dt);
    if (frameTimes.length > 120) frameTimes.shift();

    // Runtime performance watchdog: degrade to static pose if device cannot sustain ~35fps
    if (playing && dt > 28) {
      slowFrames++;
      if (slowFrames >= 20 && !options.disableWatchdog) {
        degraded = true;
        stop();
        container.dataset.konturState = 'degraded';
      }
    } else {
      slowFrames = 0;
    }

    onTelemetry(getStats());
  }

  function updateButton() {
    if (!toggleBtn) return;
    const label = playing
      ? 'Jeda Kontur'
      : reducedQuery.matches
      ? 'Pose berikutnya'
      : t >= 1
      ? 'Putar ulang Kontur'
      : 'Putar Kontur';
    toggleBtn.setAttribute('aria-label', label);
    toggleBtn.title = label;
    toggleBtn.setAttribute('aria-pressed', String(playing));
    toggleBtn.dataset.playing = String(playing);
  }

  function stop() {
    cancelAnimationFrame(rafId);
    playing = false;
    if (container.dataset.konturState === 'playing') {
      container.dataset.konturState = reducedQuery.matches ? 'reduced' : 'paused';
    }
    updateButton();
  }

  function tick(now) {
    t = clamp(t + min(120, now - lastNow) / DURATION_MS);
    lastNow = now;
    draw();
    if (t >= 1) {
      stop();
      container.dataset.konturState = 'complete';
    } else if (playing && isVisible) {
      rafId = requestAnimationFrame(tick);
    }
  }

  function play() {
    if (degraded) return;
    if (reducedQuery.matches) {
      t = t < 0.5 ? 0.5 : t < 1 ? 1 : 0;
      draw();
      container.dataset.konturState = 'reduced';
      updateButton();
      return;
    }
    if (playing) {
      stop();
      return;
    }
    if (t >= 1) t = 0;
    lastNow = performance.now();
    playing = true;
    container.dataset.konturState = 'playing';
    updateButton();
    rafId = requestAnimationFrame(tick);
  }

  function setPose(value) {
    stop();
    t = clamp(value);
    panX = 0;
    panY = 0;
    draw();
  }

  function getStats() {
    const sorted = [...frameTimes].sort((a, b) => a - b);
    const avg = sorted.length
      ? sorted.reduce((sum, x) => sum + x, 0) / sorted.length
      : 0;
    const p95 = sorted.length ? sorted[Math.floor(sorted.length * 0.95)] : 0;
    return {
      state: container.dataset.konturState || 'init',
      t: Number(t.toFixed(3)),
      dpr,
      canvasW: canvas.width,
      canvasH: canvas.height,
      curves: isPhone ? 24 : 32,
      frames: frameTimes.length,
      initMs: Number(initMs.toFixed(2)),
      avgFrameMs: Number(avg.toFixed(2)),
      p95FrameMs: Number(p95.toFixed(2)),
      degraded,
      reducedMotion: reducedQuery.matches,
    };
  }

  function onPointerMove(e) {
    if (!playing || reducedQuery.matches || e.pointerType !== 'mouse') return;
    const rect = canvas.getBoundingClientRect();
    panX = (2 * (e.clientX - rect.left)) / rect.width - 1;
    panY = (2 * (e.clientY - rect.top)) / rect.height - 1;
  }

  function onPointerLeave() {
    panX = 0;
    panY = 0;
  }

  function onVisibilityChange() {
    if (document.hidden && playing) stop();
  }

  function onReducedChange() {
    stop();
    t = 0;
    panX = 0;
    panY = 0;
    container.dataset.konturState = reducedQuery.matches ? 'reduced' : 'paused';
    draw();
  }

  const ro = new ResizeObserver(resize);
  ro.observe(container);

  const io = new IntersectionObserver(
    (entries) => {
      isVisible = entries[0]?.isIntersecting ?? true;
      if (!isVisible && playing) stop();
    },
    { threshold: 0.05 }
  );
  io.observe(container);

  canvas.addEventListener('pointermove', onPointerMove);
  canvas.addEventListener('pointerleave', onPointerLeave);
  document.addEventListener('visibilitychange', onVisibilityChange);
  reducedQuery.addEventListener('change', onReducedChange);
  if (toggleBtn) toggleBtn.addEventListener('click', play);

  function activate() {
    portraitLayer = buildFeatheredPortrait(fallbackImg);
    if (!portraitLayer) {
      container.dataset.konturState = 'fallback';
      return;
    }
    resize();
    initMs = performance.now() - initStart;
    canvas.hidden = false;
    // Fade out static fallback img once canvas has painted first frame to guarantee 0 CLS
    fallbackImg.dataset.enhanced = 'true';
    if (toggleBtn) toggleBtn.hidden = false;

    if (reducedQuery.matches) {
      container.dataset.konturState = 'reduced';
      draw();
      updateButton();
    } else if (options.autoPlay !== false) {
      play();
    } else {
      container.dataset.konturState = 'ready';
      draw();
      updateButton();
    }
  }

  if (fallbackImg.complete && fallbackImg.naturalWidth > 0) {
    activate();
  } else {
    fallbackImg.addEventListener('load', activate, { once: true });
    fallbackImg.addEventListener(
      'error',
      () => {
        container.dataset.konturState = 'fallback';
      },
      { once: true }
    );
  }

  return {
    play,
    stop,
    toggle: play,
    setPose,
    getStats,
    destroy() {
      stop();
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerleave', onPointerLeave);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      reducedQuery.removeEventListener('change', onReducedChange);
      if (toggleBtn) toggleBtn.removeEventListener('click', play);
    },
  };
}
