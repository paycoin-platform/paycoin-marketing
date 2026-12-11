/* SCR-016 silence cut: each pause of the voice [s0, s1] (old time) is shortened to k seconds.
 * The motion keeps its old timings and runs through the old timeline: oldT(newT) is piecewise linear,
 * slope 1 while the voice speaks, sped up inside the shortened pauses (nothing is skipped). */
export const PAUSES: [number, number, number][] = [
  [2.68, 3.14, 0.16],
  [5.14, 5.38, 0.16],
  [8.91, 9.25, 0.16],
  [14.55, 14.8, 0.16],
  [15.78, 15.99, 0.16],
  [16.76, 17.07, 0.16],
  [22.68, 22.97, 0.16],
];
// knots (old, new)
const KN: [number, number][] = [[0, 0]];
let shift = 0;
for (const [a, b, k] of PAUSES) {
  KN.push([a, a - shift]);
  shift += b - a - k;
  KN.push([b, b - shift]);
}
const lerpK = (x: number, from: 0 | 1, to: 0 | 1) => {
  for (let i = 1; i < KN.length; i++) {
    if (x <= KN[i][from]) {
      const [p, q] = [KN[i - 1], KN[i]];
      return p[to] + ((x - p[from]) / (q[from] - p[from] || 1)) * (q[to] - p[to]);
    }
  }
  const last = KN[KN.length - 1];
  return last[to] + (x - last[from]);
};
export const toNew = (oldT: number) => lerpK(oldT, 0, 1);
export const toOld = (newT: number) => lerpK(newT, 1, 0);
export const REMOVED = shift;
