import { describe, expect, test } from 'bun:test';
import {
  blend,
  catmullRom,
  clamp,
  clampDpr,
  getKonturDetail,
  nextReducedPose,
  projectPoint,
  smoothstep,
} from '../../src/lib/kontur-math';

describe('Kontur 3D math primitives', () => {
  test('clamp bounds values cleanly', () => {
    expect(clamp(-0.5)).toBe(0);
    expect(clamp(1.8)).toBe(1);
    expect(clamp(0.4)).toBe(0.4);
  });

  test('blend interpolates linearly and smoothstep eases endpoints', () => {
    expect(blend(10, 20, 0.5)).toBe(15);
    expect(smoothstep(0)).toBe(0);
    expect(smoothstep(0.5)).toBe(0.5);
    expect(smoothstep(1)).toBe(1);
  });

  test('catmullRom passes through control points v1 and v2', () => {
    expect(catmullRom(0, 10, 20, 30, 0)).toBe(10);
    expect(catmullRom(0, 10, 20, 30, 1)).toBe(20);
  });

  test('clampDpr caps 3x mobile screens to 2 and guards invalid values', () => {
    expect(clampDpr(3)).toBe(2);
    expect(clampDpr(2)).toBe(2);
    expect(clampDpr(1.5)).toBe(1.5);
    expect(clampDpr(0)).toBe(1);
    expect(clampDpr(Number.NaN)).toBe(1);
  });

  test('getKonturDetail reduces curves and spline samples on mobile', () => {
    expect(getKonturDetail(true)).toEqual({ curves: 24, samples: 90 });
    expect(getKonturDetail(false)).toEqual({ curves: 32, samples: 140 });
  });

  test('nextReducedPose cycles Kontur -> Lipatan -> Selaras -> Kontur', () => {
    expect(nextReducedPose(0)).toBe(0.5);
    expect(nextReducedPose(0.5)).toBe(1);
    expect(nextReducedPose(1)).toBe(0);
  });

  test('projectPoint applies perspective scaling from z depth', () => {
    const [nearX] = projectPoint(1200, 450, 200, 1055, 450, 1, 0, 1, 0);
    const [farX] = projectPoint(1200, 450, -200, 1055, 450, 1, 0, 1, 0);
    expect(nearX).toBeGreaterThan(1200);
    expect(farX).toBeLessThan(1200);
  });
});
