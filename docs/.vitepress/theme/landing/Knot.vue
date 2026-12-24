<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, useId } from "vue";
import { angle, chords, gaps, petals, R, rays, ring, SIZE, star, strand, tips, visit } from "./knot";
import { useCopy, useLive, way } from "./use";

const { t } = useCopy();
const root = ref<HTMLElement>();
const { live } = useLive(root);
const uid = useId();

// Which way in sits on which tip. The short names take the sides, where a
// phone has the least room.
const AT = ["ovpn", "wg", "xray", "tg", "dns", "l2tp", "ike", "oc"];
const labels = computed(() =>
  AT.map((key, i) => {
    const n = t.value.ways.tabs.findIndex((x) => x.key === key);
    const a = (angle(i) * Math.PI) / 180;
    const r = R + 24;
    return {
      n,
      name: t.value.ways.tabs[n].name,
      style: {
        left: `${50 + ((Math.cos(a) * r) / SIZE) * 100}%`,
        top: `${50 + ((Math.sin(a) * r) / SIZE) * 100}%`,
        transform: `translate(${(-50 + Math.cos(a) * 50).toFixed(1)}%, ${(-50 + Math.sin(a) * 50).toFixed(1)}%)`,
        "--k": visit.indexOf(i),
      },
    };
  }),
);
const hot = ref(-1);

// The picture leans a little toward the pointer.
let raf = 0;
let ev: PointerEvent | undefined;
function move(e: PointerEvent) {
  ev = e;
  raf ||= requestAnimationFrame(() => {
    raf = 0;
    const el = root.value;
    if (!el || !ev) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--px", String(Math.max(-1, Math.min(1, (ev.clientX - r.left - r.width / 2) / r.width))));
    el.style.setProperty("--py", String(Math.max(-1, Math.min(1, (ev.clientY - r.top - r.height / 2) / r.height))));
  });
}
onMounted(() => {
  if (matchMedia("(pointer: fine)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches) addEventListener("pointermove", move, { passive: true });
});
onUnmounted(() => {
  removeEventListener("pointermove", move);
  cancelAnimationFrame(raf);
});
</script>

<template>
  <div ref="root" class="knot" :class="{ live }" dir="ltr">
    <div class="lean">
      <svg :viewBox="`0 0 ${SIZE} ${SIZE}`" aria-hidden="true">
        <defs>
          <radialGradient :id="uid + 'g'">
            <stop offset="0" stop-color="var(--o-live)" stop-opacity=".34" />
            <stop offset=".45" stop-color="var(--o-second)" stop-opacity=".16" />
            <stop offset="1" stop-color="var(--o-second)" stop-opacity="0" />
          </radialGradient>
          <mask :id="uid + 'm'"><circle :cx="SIZE / 2" :cy="SIZE / 2" r="345" :fill="`url(#${uid}f)`" /></mask>
          <radialGradient :id="uid + 'f'"><stop offset=".72" stop-color="#fff" /><stop offset="1" stop-color="#000" /></radialGradient>
          <clipPath v-for="(c, k) in chords" :id="uid + 'c' + k" :key="k" clipPathUnits="userSpaceOnUse">
            <path v-for="(o, n) in c.over.split('M').slice(1)" :key="n" :d="cut(o)" />
          </clipPath>
        </defs>
        <circle :cx="SIZE / 2" :cy="SIZE / 2" r="350" :fill="`url(#${uid}g)`" />

        <path v-for="(p, i) in petals" :key="'p' + i" :d="p" class="petal" :class="{ hot: hot === i }" />
        <path v-for="(g, i) in gaps" :key="'g' + i" :d="g" class="gap" />
        <path :d="rays" class="fine" :mask="`url(#${uid}m)`" />
        <path :d="star(SIZE / 2, SIZE / 2, 101)" class="fine" />
        <path :d="star(SIZE / 2, SIZE / 2, 101, 22.5)" class="fine" />

        <!-- the ring and the line, then the parts of each that pass over -->
        <g fill="none">
          <circle :cx="SIZE / 2" :cy="SIZE / 2" :r="ring.r" class="edge ring" />
          <circle :cx="SIZE / 2" :cy="SIZE / 2" :r="ring.r" class="fill" />
          <path :d="strand" class="edge line" stroke-miterlimit="6" />
          <path :d="strand" class="fill" stroke-miterlimit="6" />
          <path v-for="(c, k) in chords" :key="'l' + k" :d="c.d" class="light" :style="{ '--n': k }" />
          <path :d="ring.over" class="edge ring" />
          <path :d="ring.over" class="fill" />
          <g v-for="(c, k) in chords" :key="'o' + k">
            <path :d="c.over" class="edge line" />
            <path :d="c.over" class="fill" />
            <path :d="c.d" class="light" :style="{ '--n': k }" :clip-path="`url(#${uid}c${k})`" />
          </g>
        </g>

        <path v-for="(p, i) in tips" :key="'t' + i" :d="star(p[0], p[1], 15)" class="tip" :class="{ hot: hot === i }" :style="{ '--k': visit.indexOf(i) }" />
      </svg>

      <div class="core" aria-hidden="true">
        <svg viewBox="0 0 120 120">
          <path :d="star(60, 60, 58)" class="tile" />
          <g class="mark" transform="translate(29.5 27.5) scale(.61)">
            <circle cx="50" cy="57" r="33" />
            <path d="M24.07 17.9 37.36 42.55" class="under" />
            <path d="M19 8.5 50 66 81 8.5" />
            <path d="M55.6 24.48A33 33 0 0 1 79.07 41.39" class="under" />
            <path d="M55.6 24.48A33 33 0 0 1 79.07 41.39" stroke-linecap="butt" />
          </g>
        </svg>
      </div>
    </div>

    <ul :aria-label="t.ways.tabsLabel">
      <li v-for="(l, i) in labels" :key="l.name" :style="l.style">
        <a href="#ways" @click="way = l.n" @pointerenter="hot = i" @pointerleave="hot = -1" @focus="hot = i" @blur="hot = -1">{{ l.name }}</a>
      </li>
    </ul>
  </div>
</template>

<script lang="ts">
// A short run of the line as a box, so a light can be shown on it and nowhere else.
function cut(o: string): string {
  const [x1, y1, x2, y2] = o.split(/[ L]/).map(Number);
  const l = Math.hypot(x2 - x1, y2 - y1);
  const [nx, ny] = [(-(y2 - y1) / l) * 8, ((x2 - x1) / l) * 8];
  return `M${x1 + nx} ${y1 + ny}L${x2 + nx} ${y2 + ny}L${x2 - nx} ${y2 - ny}L${x1 - nx} ${y1 - ny}Z`;
}
</script>

<style scoped>
.knot {
  --px: 0;
  --py: 0;
  position: relative;
  width: 100%;
  aspect-ratio: 1;
  perspective: 1100px;
}
.lean {
  position: absolute;
  inset: 0;
  transform: rotateY(calc(var(--px) * 9deg)) rotateX(calc(var(--py) * -9deg));
  transform-style: preserve-3d;
  transition: transform 0.6s var(--o-out);
}
.lean > svg { display: block; width: 100%; height: 100%; overflow: visible; }

.petal { fill: var(--o-live); fill-opacity: 0.17; transition: fill-opacity 0.35s; }
.petal.hot { fill-opacity: 0.6; }
.gap { fill: var(--o-second); fill-opacity: 0.2; }
.fine { fill: none; stroke: var(--o-line-strong); stroke-width: 1; }

/* a band is its edge colour with the ground laid over it */
.edge { stroke-width: 18px; }
.edge.line { stroke: var(--o-live); }
.edge.ring { stroke: var(--o-second); }
.fill { stroke: var(--o-strap); stroke-width: 13.5px; }

/* one light runs the whole line: each straight run shows its share of it */
.light {
  stroke: var(--o-live);
  stroke-width: 5px;
  stroke-linecap: round;
  stroke-dasharray: 90 1772.54;
  stroke-dashoffset: calc(90px + var(--n) * 465.64px);
  opacity: 0;
}
.live .light { opacity: 1; animation: run 14s linear infinite; }
@keyframes run { to { stroke-dashoffset: calc(90px + var(--n) * 465.64px - 3725.08px); } }

.tip { fill: var(--o-strap); stroke: var(--o-live); stroke-width: 2.5; stroke-linejoin: round; transition: fill 0.3s; }
.live .tip { animation: arrive 7s linear calc(var(--k) * 1.75s - 14s) infinite; }
.tip.hot { fill: var(--o-live); animation: none; }
@keyframes arrive {
  0%, 3% { fill: var(--o-live); }
  22%, 100% { fill: var(--o-strap); }
}

.core {
  position: absolute;
  inset: 0;
  margin: auto;
  width: 19%;
  height: 19%;
  transform: translateZ(46px);
  filter: drop-shadow(0 14px 26px var(--o-shadow)) drop-shadow(0 0 22px var(--o-glow));
}
.core svg { display: block; width: 100%; }
.tile { fill: var(--o-live); }
.mark { fill: none; stroke: #001f1c; stroke-width: 11.5; stroke-linecap: round; stroke-linejoin: round; }
.under { stroke: var(--o-live); stroke-width: 18; stroke-linecap: butt; }

ul { margin: 0; padding: 0; list-style: none; }
li { position: absolute; margin: 0; }
li a {
  display: grid;
  place-items: center;
  min-height: 40px;
  padding: 0 9px;
  border-radius: 10px;
  color: var(--vp-c-text-1);
  font-size: 15px;
  font-weight: 650;
  line-height: 1.3;
  white-space: nowrap;
  transition: color 0.2s, background 0.2s;
}
li a:hover { color: var(--o-live-text); background: var(--o-live-wash); }

@media (max-width: 639px) {
  li a { min-height: 44px; padding: 0 5px; font-size: 12.5px; }
}
</style>
