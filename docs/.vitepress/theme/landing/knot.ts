// The geometry of the hero knot: an eight-pointed star drawn with one line
// that never lifts, woven through a ring. Every crossing alternates over and
// under, the way strapwork does.

export type P = [number, number];

export const SIZE = 720;
const C = SIZE / 2;
export const R = 252;
const RING = 198;
const BAND = 18;

const at = (deg: number, r: number): P => [C + Math.cos((deg * Math.PI) / 180) * r, C + Math.sin((deg * Math.PI) / 180) * r];
const f = (n: number) => n.toFixed(1);
const line = (a: P, b: P) => `M${f(a[0])} ${f(a[1])}L${f(b[0])} ${f(b[1])}`;

/** The angle of a tip in degrees; the first is at the top, then clockwise. */
export const angle = (i: number) => i * 45 - 90;
export const tips: P[] = Array.from({ length: 8 }, (_, i) => at(angle(i), R));

/** The order in which the line visits the tips: every third one. */
export const visit = Array.from({ length: 8 }, (_, k) => (k * 3) % 8);

/** The whole star as one closed line. */
export const strand = visit.map((i, k) => `${k ? "L" : "M"}${f(tips[i][0])} ${f(tips[i][1])}`).join("") + "Z";

const chordOf = (k: number): [P, P] => [tips[visit[k]], tips[visit[(k + 1) % 8]]];
const LEN = Math.hypot(chordOf(0)[0][0] - chordOf(0)[1][0], chordOf(0)[0][1] - chordOf(0)[1][1]);

function cross([a, b]: [P, P], [c, d]: [P, P]): number | null {
  const [rx, ry, sx, sy] = [b[0] - a[0], b[1] - a[1], d[0] - c[0], d[1] - c[1]];
  const den = rx * sy - ry * sx;
  if (Math.abs(den) < 1e-6) return null;
  const t = ((c[0] - a[0]) * sy - (c[1] - a[1]) * sx) / den;
  const u = ((c[0] - a[0]) * ry - (c[1] - a[1]) * rx) / den;
  return t > 0.001 && t < 0.999 && u > 0.001 && u < 0.999 ? t : null;
}

const ringOver: string[] = [];

/** The eight straight runs of the line, with the parts that pass over. */
export const chords = Array.from({ length: 8 }, (_, k) => {
  const me = chordOf(k);
  const [a, b] = me;
  const dir: P = [(b[0] - a[0]) / LEN, (b[1] - a[1]) / LEN];
  const hits: { t: number; half: number; ring?: P }[] = [];
  for (let j = 0; j < 8; j++) {
    if (j === k) continue;
    const t = cross(me, chordOf(j));
    if (t === null) continue;
    const [c, d] = chordOf(j);
    const sin = Math.abs(dir[0] * (d[1] - c[1]) - dir[1] * (d[0] - c[0])) / LEN;
    hits.push({ t, half: BAND / 2 / sin + 2 });
  }
  // The ring is centred, so its crossings sit evenly around the middle.
  const mid = Math.hypot((a[0] + b[0]) / 2 - C, (a[1] + b[1]) / 2 - C);
  const off = Math.sqrt(RING * RING - mid * mid) / LEN;
  for (const t of [0.5 - off, 0.5 + off]) hits.push({ t, half: BAND / 2 / (off * LEN / RING) + 3, ring: [a[0] + dir[0] * t * LEN, a[1] + dir[1] * t * LEN] });
  hits.sort((x, y) => x.t - y.t);
  const over: string[] = [];
  hits.forEach((h, n) => {
    if (n % 2 === 0) {
      const p = (s: number): P => [a[0] + dir[0] * (h.t * LEN + s), a[1] + dir[1] * (h.t * LEN + s)];
      over.push(line(p(-h.half), p(h.half)));
    } else if (h.ring) {
      const mine = (Math.atan2(h.ring[1] - C, h.ring[0] - C) * 180) / Math.PI;
      const w = ((h.half + 1) / RING) * (180 / Math.PI);
      const [p, q] = [at(mine - w, RING), at(mine + w, RING)];
      ringOver.push(`M${f(p[0])} ${f(p[1])}A${RING} ${RING} 0 0 1 ${f(q[0])} ${f(q[1])}`);
    }
  });
  return { d: line(a, b), over: over.join("") };
});

export const ring = { r: RING, over: ringOver.join("") };
export const band = BAND;

/** The eight-pointed star outline (two squares). */
export function star(cx: number, cy: number, r: number, turn = 0): string {
  let d = "";
  for (let i = 0; i < 16; i++) {
    const a = ((i * 22.5 + turn - 90) * Math.PI) / 180;
    const k = i % 2 ? r * 0.7654 : r;
    d += `${i ? "L" : "M"}${f(cx + Math.cos(a) * k)} ${f(cy + Math.sin(a) * k)}`;
  }
  return d + "Z";
}

/** The petals behind the line: kites between neighbouring tips. */
export const petals = Array.from({ length: 8 }, (_, i) => {
  const p = [at(angle(i), R * 0.98), at(angle(i) + 22.5, R * 0.54), at(angle(i), R * 0.414), at(angle(i) - 22.5, R * 0.54)];
  return p.map(([x, y], n) => `${n ? "L" : "M"}${f(x)} ${f(y)}`).join("") + "Z";
});

/** The gaps between the points of the star, out to the ring. */
export const gaps = Array.from({ length: 8 }, (_, i) => {
  const m = angle(i) + 22.5;
  const p = [at(m, R * 0.54), at(m - 10.5, RING), at(m + 10.5, RING)];
  return `M${f(p[0][0])} ${f(p[0][1])}L${f(p[1][0])} ${f(p[1][1])}A${RING} ${RING} 0 0 1 ${f(p[2][0])} ${f(p[2][1])}Z`;
});

/** The construction lines: every run carried on past its tips. */
export const rays = Array.from({ length: 8 }, (_, k) => {
  const [a, b] = chordOf(k);
  const e: P = [((b[0] - a[0]) / LEN) * 92, ((b[1] - a[1]) / LEN) * 92];
  return line([a[0] - e[0], a[1] - e[1]], a) + line(b, [b[0] + e[0], b[1] + e[1]]);
}).join("");
