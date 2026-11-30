// Easing helpers shared by the scenes.
export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));

/** Smoothstep: 0 at `a`, 1 at `b`, eased in between. */
export function smooth(a: number, b: number, x: number) {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
}

/** Overshoots a little past 1 before settling, for parts that drop into place. */
export function easeOutBack(x: number) {
  const c = 1.6;
  return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2);
}

/** Frame-rate independent factor for easing a value toward its target at `rate` per second. */
export const damp = (dt: number, rate: number) => 1 - Math.exp(-dt * rate);
