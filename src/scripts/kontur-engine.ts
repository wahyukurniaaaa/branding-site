/**
 * Production Kontur 3D Hero Island — Progressive Enhancement Engine
 *
 * Implements:
 * 1. Signature 3D object (Catmull-Rom parametric ribbons with perspective projection)
 * 2. Integration with personal photography (pre-feathered RGBA portrait between back & front ribbons)
 * 3. On-demand subtle mouse cursor parallax (active on desktop mouse, 0% CPU when idle)
 * 4. Scroll-aware lifecycle (IntersectionObserver auto-pause + tab visibility auto-pause)
 *
 * Sequence plays once (5.5s: Kontur -> Lipatan -> Selaras/W), then settles cleanly at W.
 * Zero external dependencies. Respects prefers-reduced-motion and preserves static <picture> fallback.
 */

import {
  KONTUR_BASE_HEIGHT,
  KONTUR_BASE_WIDTH,
  KONTUR_DURATION_MS,
  blend,
  catmullRom,
  clamp,
  clampDpr,
  getKonturDetail,
  projectPoint,
  smoothstep,
} from '@lib/kontur-math';

type Station = readonly [number, number, number, number, number, number];
type Series = readonly [readonly Station[], readonly Station[], readonly Station[]];

const ACCENT = '#ff5728';
const BG = '#0c0d10';

const SHAPES: Series = [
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

const FRONTS: Series = [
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

const SILVER_STOPS: readonly [number, string][] = [
  [0, '#666a70'],
  [0.14, '#fcffff'],
  [0.3, '#858a8e'],
  [0.43, '#2e353a'],
  [0.58, '#e0e3df'],
  [0.69, '#73767c'],
  [0.88, '#ffffff'],
  [1, '#92959a'],
];

function buildFeatheredPortrait(img: HTMLImageElement): HTMLCanvasElement | null {
  const w = img.naturalWidth;
  const h = img.naturalHeight;
  if (!w || !h) return null;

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

function mountKonturStage(stage: HTMLElement): void {
  if (stage.dataset.konturMounted === 'true') return;
  stage.dataset.konturMounted = 'true';

  const canvas = stage.querySelector<HTMLCanvasElement>('canvas[data-kontur-canvas]');
  const fallbackImg = stage.querySelector<HTMLImageElement>('img[data-kontur-fallback]');

  if (!canvas || !fallbackImg) return;

  const ctx = canvas.getContext('2d', { alpha: true });
  if (!ctx) {
    stage.dataset.konturState = 'fallback';
    return;
  }

  const autoPlay = stage.dataset.konturAutoplay !== 'false';
  const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

  let portraitLayer: HTMLCanvasElement | null = null;
  let playing = false;
  let rafId = 0;
  let t = 0;
  let lastNow = 0;
  let panX = 0;
  let panY = 0;
  let targetPanX = 0;
  let targetPanY = 0;
  let dpr = 1;
  let isPhone = window.innerWidth < 768;
  let isVisible = false;
  let imageReady = false;
  let activating = false;
  let degraded = false;
  let slowFrames = 0;

  function resize(): void {
    if (!canvas) return;
    isPhone = stage.clientWidth < 520 || window.innerWidth < 768;
    dpr = clampDpr(window.devicePixelRatio || 1);
    const scale = clamp((stage.clientWidth || KONTUR_BASE_WIDTH) / KONTUR_BASE_WIDTH, 0.5, 1);
    const targetW = Math.round(KONTUR_BASE_WIDTH * scale * dpr);
    const targetH = Math.round(KONTUR_BASE_HEIGHT * scale * dpr);
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }
    if (portraitLayer) draw();
  }

  function trace(points: [number, number][]): void {
    if (!ctx || points.length === 0) return;
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) {
      ctx.lineTo(points[i][0], points[i][1]);
    }
  }

  function drawSheet(series: Series, front: boolean, a: number, b: number, phase: number): void {
    if (!ctx) return;
    const controls = series[0].map((row, i) =>
      row.map((v, j) => blend(blend(v, series[1][i][j], a), series[2][i][j], b)),
    );

    const { curves, samples } = getKonturDetail(isPhone);
    const step = samples / 5;
    const cross: number[][] = [];

    for (let j = 0; j <= samples; j++) {
      const k = Math.min(4, Math.floor(j / step));
      const u = j / step - k;
      const c0 = controls[Math.max(0, k - 1)];
      const c1 = controls[k];
      const c2 = controls[k + 1];
      const c3 = controls[Math.min(5, k + 2)];
      const twist = phase + (0.038 * 150 * j) / samples + (front ? 0.9 : 0);
      cross.push([
        catmullRom(c0[0], c1[0], c2[0], c3[0], u),
        catmullRom(c0[1], c1[1], c2[1], c3[1], u),
        catmullRom(c0[2], c1[2], c2[2], c3[2], u),
        catmullRom(c0[3], c1[3], c2[3], c3[3], u),
        catmullRom(c0[4], c1[4], c2[4], c3[4], u),
        catmullRom(c0[5], c1[5], c2[5], c3[5], u),
        Math.sin(twist),
        Math.cos(twist),
      ]);
    }

    const metal = a * (1 - b);
    const cx = 1055;
    const cy = 450;
    const tilt = 0.14 * panX + 0.048 * Math.sin(phase);
    const pitch = panY * 0.09;
    const ct = Math.cos(tilt);
    const st = Math.sin(tilt);
    const cp = Math.cos(pitch);
    const sp = Math.sin(pitch);

    function line(q: number): [number, number][] {
      return cross.map(([x, y, z, dx, dy, dz, sa, ca]) => {
        const bend = (1 - q * q) * (1 - 0.78 * b);
        const [px, py] = projectPoint(
          x + q * dx + 46 * bend * ca,
          y + q * dy + 36 * bend * sa,
          z + q * dz + 62 * bend * ca,
          cx,
          cy,
          ct,
          st,
          cp,
          sp,
        );
        return [
          px,
          isPhone && !front && py < 85
            ? 85 + (py - 85) * 0.55 - 16 * b * smoothstep((85 - py) / 60)
            : py,
        ];
      });
    }

    const silver = ctx.createLinearGradient(580, front ? 820 : 260, 1470, front ? 480 : 400);
    for (const [stop, color] of SILVER_STOPS) {
      silver.addColorStop(stop, color);
    }

    ctx.lineJoin = 'round';
    for (let i = 0; i <= curves; i++) {
      const q = (i * 2) / curves - 1;
      const edge = line(q);
      const lamella = Math.pow(0.5 + 0.5 * Math.cos(7.2 * q + phase + panX), 3);
      const gleam = 0.26 + 0.74 * lamella;
      const opacity = blend(0.81 + 0.14 * Math.cos(phase + q * 2.5), gleam, metal);
      const hot = i === curves - 2 || i === curves - 3;

      if (metal > 0.015 || hot) {
        const other = line(q + ((hot ? 1 : 0.8 * metal) * 2) / curves);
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

  function draw(): void {
    if (!ctx || !canvas || !portraitLayer) return;
    const t0 = performance.now();
    const sx = canvas.width / KONTUR_BASE_WIDTH;
    const sy = canvas.height / KONTUR_BASE_HEIGHT;

    ctx.setTransform(sx, 0, 0, sy, 0, 0);
    ctx.clearRect(0, 0, KONTUR_BASE_WIDTH, KONTUR_BASE_HEIGHT);

    const a = smoothstep((t - 0.035) / 0.41);
    const b = smoothstep((t - 0.535) / 0.42);
    const phase = t * 2 * Math.PI;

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
    if (playing && dt > 28) {
      slowFrames++;
      if (slowFrames >= 20) {
        degraded = true;
        stopLoop();
        stage.dataset.konturState = 'degraded';
      }
    } else {
      slowFrames = 0;
    }
  }

  function stopLoop(): void {
    cancelAnimationFrame(rafId);
    rafId = 0;
  }

  function scheduleLoop(): void {
    if (rafId || degraded || !isVisible || document.hidden || reducedQuery.matches) return;
    lastNow = performance.now();
    rafId = requestAnimationFrame(tick);
  }

  function tick(now: number): void {
    rafId = 0;
    const dt = Math.min(120, Math.max(0, now - lastNow));
    lastNow = now;

    if (playing) {
      t = clamp(t + dt / KONTUR_DURATION_MS);
      if (t >= 1) {
        playing = false;
        stage.dataset.konturState = 'complete';
      }
    }

    // Smoothly approach pointer parallax target; stop RAF loop once settled (0% idle CPU)
    const ease = 1 - Math.exp(-dt * 0.012);
    panX += (targetPanX - panX) * ease;
    panY += (targetPanY - panY) * ease;

    const parallaxMoving =
      Math.abs(targetPanX - panX) > 0.002 || Math.abs(targetPanY - panY) > 0.002;
    if (!parallaxMoving) {
      panX = targetPanX;
      panY = targetPanY;
    }

    draw();

    if ((playing || parallaxMoving) && isVisible && !document.hidden && !degraded) {
      rafId = requestAnimationFrame(tick);
    }
  }

  const ro = new ResizeObserver(resize);
  ro.observe(stage);

  const io = new IntersectionObserver(
    (entries) => {
      isVisible = entries[0]?.isIntersecting ?? true;
      if (!isVisible) {
        stopLoop();
      } else {
        activate();
        if (playing) scheduleLoop();
      }
    },
    { threshold: 0.05 },
  );
  io.observe(stage);

  // On-demand subtle mouse parallax even after entrance animation settles at W
  canvas.addEventListener('pointermove', (e) => {
    if (degraded || reducedQuery.matches || e.pointerType !== 'mouse') return;
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    targetPanX = clamp((2 * (e.clientX - rect.left)) / rect.width - 1, -1, 1);
    targetPanY = clamp((2 * (e.clientY - rect.top)) / rect.height - 1, -1, 1);
    scheduleLoop();
  });

  canvas.addEventListener('pointerleave', () => {
    if (degraded || reducedQuery.matches) return;
    targetPanX = 0;
    targetPanY = 0;
    scheduleLoop();
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      stopLoop();
    } else if (playing && isVisible) {
      scheduleLoop();
    }
  });

  reducedQuery.addEventListener('change', () => {
    stopLoop();
    playing = false;
    panX = panY = targetPanX = targetPanY = 0;
    t = 1;
    stage.dataset.konturState = reducedQuery.matches ? 'reduced' : 'complete';
    draw();
  });

  async function activate(): Promise<void> {
    if (!isVisible || !imageReady || portraitLayer || activating || !fallbackImg || !canvas) return;
    activating = true;

    try {
      if (typeof fallbackImg.decode === 'function') {
        await fallbackImg.decode();
      }
    } catch {
      // Some browsers reject decode() on cached/already-decoded images; proceed if dimensions exist.
    }

    if (!isVisible || portraitLayer || !fallbackImg.naturalWidth) {
      activating = false;
      return;
    }

    portraitLayer = buildFeatheredPortrait(fallbackImg);
    activating = false;
    if (!portraitLayer) {
      stage.dataset.konturState = 'fallback';
      return;
    }

    resize();
    if (reducedQuery.matches) {
      t = 1;
      stage.dataset.konturState = 'reduced';
      draw();
    } else if (autoPlay) {
      t = 0;
      playing = true;
      stage.dataset.konturState = 'playing';
      draw();
      scheduleLoop();
    } else {
      // Static pages like /about/ settle directly on the iconic W pose with hover parallax
      t = 1;
      stage.dataset.konturState = 'ready';
      draw();
    }

    // Swap only after the first canvas frame has been painted
    canvas.hidden = false;
    fallbackImg.dataset.enhanced = 'true';
  }

  function onImageReady(): void {
    imageReady = true;
    activate();
  }

  if (fallbackImg.complete && fallbackImg.naturalWidth > 0) {
    onImageReady();
  } else {
    fallbackImg.addEventListener('load', onImageReady, { once: true });
    fallbackImg.addEventListener(
      'error',
      () => {
        stage.dataset.konturState = 'fallback';
      },
      { once: true },
    );
  }
}

export function initKonturStages(): void {
  document.querySelectorAll<HTMLElement>('[data-kontur-stage]').forEach(mountKonturStage);
}
