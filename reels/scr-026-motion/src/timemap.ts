/* SCR-026 silence cut: each pause of the voice [s0, s1] (old time) is shortened to k seconds.
 * The motion keeps its old timings and runs through the old timeline: oldT(newT) is piecewise linear,
 * slope 1 while the voice speaks, sped up inside the shortened pauses (nothing is skipped). */
export const PAUSES: [number, number, number][] = [
  [3.3, 3.81, 0.22],
  [5.57, 6.13, 0.22],
  [7.93, 8.29, 0.2],
  [10.39, 10.82, 0.22],
  [13.84, 14.18, 0.3],
  [16.98, 17.54, 0.25],
  [19.87, 20.13, 0.15],
  [20.79, 21.12, 0.18],
  [22.41, 22.71, 0.18],
  [23.98, 24.44, 0.22],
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
