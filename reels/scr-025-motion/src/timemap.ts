/* SCR-025 silence cut: each pause of the voice [s0, s1] (old time) is shortened to k seconds.
 * The motion keeps its old timings and runs through the old timeline: oldT(newT) is piecewise linear,
 * slope 1 while the voice speaks, sped up inside the shortened pauses (nothing is skipped). */
export const PAUSES: [number, number, number][] = [
  [3.79, 4.42, 0.22],
  [7.32, 7.9, 0.22],
  [8.58, 9.34, 0.22],
  [13.83, 14.42, 0.35],
  [15.74, 16.28, 0.22],
  [17.27, 18.17, 0.3],
  [22.52, 23.1, 0.22],
  [27.19, 27.84, 0.22],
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
