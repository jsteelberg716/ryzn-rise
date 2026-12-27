export const clamp = (x: number) => Math.max(0, Math.min(1, x));
/** 0 before `a`, 1 after `b`. */
export const span = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
export const mix = (a: number, b: number, k: number) => a + (b - a) * k;
export const out = (k: number) => 1 - Math.pow(1 - k, 4);
export const into = (k: number) => k * k * k;
export const both = (k: number) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
/** Goes a little too far and comes back. */
export const spring = (k: number) => {
  const c = 1.4;
  return 1 + (c + 1) * Math.pow(k - 1, 3) + c * Math.pow(k - 1, 2);
};
