/**
 * Pure mathematical primitives for The Living Architecture — Kontur.
 * Separated from Canvas/DOM code so they are deterministic and unit-testable.
 */

export const KONTUR_BASE_WIDTH = 1024;
export const KONTUR_BASE_HEIGHT = 970;
export const KONTUR_DURATION_MS = 5500;

export function clamp(x: number, minVal = 0, maxVal = 1): number {
  return Math.min(maxVal, Math.max(minVal, x));
}

export function blend(a: number, b: number, x: number): number {
  return a + (b - a) * x;
}

export function smoothstep(x: number): number {
  const c = clamp(x);
  return c * c * (3 - 2 * c);
}

export function catmullRom(v0: number, v1: number, v2: number, v3: number, t: number): number {
  return (
    v1 + 0.5 * t * (v2 - v0 + t * (2 * v0 - 5 * v1 + 4 * v2 - v3 + t * (3 * (v1 - v2) + v3 - v0)))
  );
}

/**
 * Clamp DPR to <= 2 to protect fill-rate and battery on 3x mobile displays.
 */
export function clampDpr(devicePixelRatio: number): number {
  if (!Number.isFinite(devicePixelRatio) || devicePixelRatio <= 0) return 1;
  return Math.min(2, Math.max(1, devicePixelRatio));
}

/**
 * Adaptive curve & sample budget for desktop vs mobile viewports.
 */
export function getKonturDetail(isPhone: boolean): { curves: number; samples: number } {
  return isPhone ? { curves: 24, samples: 90 } : { curves: 32, samples: 140 };
}

/**
 * Compute next discrete pose when user activates the control under prefers-reduced-motion.
 */
export function nextReducedPose(currentT: number): number {
  if (currentT < 0.5) return 0.5;
  if (currentT < 1) return 1;
  return 0;
}

/**
 * Perspective projection of a 3D point onto the 2D Kontur canvas space.
 */
export function projectPoint(
  x: number,
  y: number,
  z: number,
  cx: number,
  cy: number,
  cosTilt: number,
  sinTilt: number,
  cosPitch: number,
  sinPitch: number,
  focalLength = 1850,
): [number, number] {
  const dx = x - cx;
  const dy = y - cy;
  const rx = cosTilt * dx + sinTilt * z;
  const rz = cosTilt * z - sinTilt * dx;
  const m = focalLength / (focalLength - cosPitch * rz - sinPitch * dy);
  return [cx + rx * m, cy + (dy * cosPitch - rz * sinPitch) * m];
}
