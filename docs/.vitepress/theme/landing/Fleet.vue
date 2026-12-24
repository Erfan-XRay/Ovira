<script setup lang="ts">
import { computed, ref } from "vue";
import { NODE_CMD } from "./copy";
import { star } from "./knot";
import { mx, roundedPath, useCopy, useLive } from "./use";

const { fa, t } = useCopy();
const f = computed(() => t.value.fleet);
const root = ref<HTMLElement>();
const { live } = useLive(root);
const step = ref(0);

type Pt = [number, number];
// One map in two shapes: across a desktop, down a phone.
const MAPS = {
  wide: { w: 1160, h: 400, panel: [130, 200], a: [500, 96], b: [500, 304], relay: [770, 96], users: [1040, 200], m: [[230, 200], [334, 96]], n: [[230, 200], [334, 304]], c: [[866, 96], [970, 200]], d: [[866, 304], [970, 200]] },
  tall: { w: 340, h: 560, panel: [170, 64], a: [80, 250], b: [260, 250], relay: [80, 372], users: [170, 500], m: [[170, 122], [80, 212]], n: [[170, 122], [260, 212]], c: [[80, 410], [170, 500]], d: [[260, 410], [170, 500]] },
} as unknown as Record<string, { w: number; h: number } & Record<"panel" | "a" | "b" | "relay" | "users", Pt> & Record<"m" | "n" | "c" | "d", Pt[]>>;
const maps = computed(() =>
  Object.entries(MAPS).map(([key, M]) => {
    const X = ([x, y]: Pt): Pt => [mx(x, M.w, fa.value), y];
    const path = (...pts: Pt[]) => roundedPath(pts.map(X), 26);
    return {
      key,
      w: M.w,
      h: M.h,
      panel: X(M.panel),
      a: X(M.a),
      b: X(M.b),
      relay: X(M.relay),
      users: X(M.users),
      ma: path(M.panel, ...M.m, M.a),
      mb: path(M.panel, ...M.n, M.b),
      ca: path(M.a, ...M.c, M.users),
      cb: path(M.b, ...M.d, M.users),
      tall: key === "tall",
    };
  }),
);
</script>

<template>
  <section :id="f.id" ref="root" class="ov-section fleet" :class="{ live }">
    <div class="ov-wrap">
      <header class="ov-head" data-reveal>
        <h2 class="ov-h2">{{ f.title }}</h2>
        <p class="ov-lede">{{ f.lede }}</p>
      </header>

      <div class="map" :class="'s' + step">
        <svg v-for="m in maps" :key="m.key" :class="m.key" :viewBox="`0 0 ${m.w} ${m.h}`" role="img" :aria-label="f.label">
          <g class="mg a"><path :d="m.ma" class="rail" /><path :d="m.ma" class="dash" /></g>
          <g class="mg b"><path :d="m.mb" class="rail" /><path :d="m.mb" class="dash" /></g>
          <g class="cu a"><path :d="m.ca" class="rail" /><path :d="m.ca" class="flow" /></g>
          <g class="cu b"><path :d="m.cb" class="rail" /><path :d="m.cb" class="flow" /></g>

          <g class="pn">
            <path :d="star(m.panel[0], m.panel[1], 50)" />
            <text :x="m.panel[0]" :y="m.panel[1] + 6">{{ f.scene.panel }}</text>
          </g>
          <g class="nd a">
            <path :d="star(m.a[0], m.a[1], 27)" />
            <text :x="m.a[0]" :y="m.a[1] - 40" class="mono">{{ f.scene.node1 }}</text>
          </g>
          <g class="nd b">
            <path :d="star(m.b[0], m.b[1], 27)" />
            <text :x="m.b[0]" :y="m.b[1] + (m.tall ? -40 : 52)" class="mono">{{ f.scene.node2 }}</text>
          </g>
          <g class="rl">
            <rect :x="m.relay[0] - 15" :y="m.relay[1] - 15" width="30" height="30" rx="7" />
            <text :x="m.relay[0] + (m.tall ? 62 : 0)" :y="m.relay[1] + (m.tall ? 5 : -40)" class="mono">{{ f.scene.relay }}</text>
          </g>
          <g class="us">
            <circle :cx="m.users[0]" :cy="m.users[1]" r="25" />
            <path :d="`M${m.users[0] - 11} ${m.users[1] + 11}a11 11 0 0 1 22 0M${m.users[0]} ${m.users[1] - 2}m-5 -3a5 5 0 1 0 10 0a5 5 0 1 0-10 0`" />
            <text :x="m.users[0]" :y="m.users[1] + 48">{{ f.scene.customers }}</text>
          </g>
        </svg>
      </div>

      <div class="steps">
        <div v-for="(s, i) in f.steps" :key="i" class="st" :class="{ on: step === i }" @pointerenter="step = i">
          <h3><button type="button" :aria-pressed="step === i" @click="step = i">{{ s.title }}</button></h3>
          <p>{{ s.text }}</p>
          <code v-if="i === 2" dir="ltr">{{ NODE_CMD }}</code>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.map svg { display: block; width: 100%; height: auto; overflow: visible; }
.map .tall { display: none; }
@media (max-width: 699px) {
  .map .wide { display: none; }
  .map .tall { display: block; max-width: 400px; margin: 0 auto; }
}

path, circle { fill: none; stroke-linecap: round; stroke-linejoin: round; }
.rail { stroke: var(--o-line-strong); stroke-width: 9; }
.dash { stroke: var(--o-second); stroke-width: 3; stroke-dasharray: 2 12; }
.flow { stroke: var(--o-live); stroke-width: 3.5; stroke-dasharray: 46 120; }
.live .dash { animation: move 1.6s linear infinite; }
.live .flow { animation: go 3s linear infinite; }
@keyframes move { to { stroke-dashoffset: -28; } }
@keyframes go { to { stroke-dashoffset: -332; } }
.mg, .cu, .nd, .rl { transition: opacity 0.4s; }

text { fill: var(--vp-c-text-1); font-family: var(--vp-font-family-base); font-size: 16px; font-weight: 700; text-anchor: middle; }
text.mono { font-family: var(--vp-font-family-mono); font-size: 14.5px; font-weight: 500; }
.pn path { fill: var(--o-live); stroke: color-mix(in srgb, var(--o-live) 35%, transparent); stroke-width: 9; }
.pn text { fill: #001f1c; }
.nd path { fill: var(--o-raise); stroke: var(--o-live); stroke-width: 3; transition: fill 0.3s; }
.rl rect { fill: var(--o-raise); stroke: var(--o-saffron); stroke-width: 3; }
.us circle { fill: var(--o-raise); stroke: var(--vp-c-text-2); stroke-width: 2.5; }
.us path { stroke: var(--vp-c-text-1); stroke-width: 2.2; }

/* the step you point at stays lit, the rest of the map steps back */
.s0 :is(.cu, .rl), .s1 :is(.mg, .b), .s2 :is(.a, .rl) { opacity: 0.28; }
.s0 .nd path, .s1 .nd.a path, .s2 .nd.b path { fill: color-mix(in srgb, var(--o-live) 45%, var(--o-raise)); }

.steps { display: grid; margin-top: 44px; border: 1px solid var(--o-line); border-radius: 20px; background: var(--o-raise); overflow: hidden; }
.st { position: relative; padding: 24px 26px 26px; }
.st + .st { border-top: 1px solid var(--o-line); }
.st::before { content: ""; position: absolute; inset-block-start: 0; inset-inline: 0; height: 3px; background: var(--o-live); transform: scaleX(0); transition: transform 0.5s var(--o-out); transform-origin: left; }
[dir="rtl"] .st::before { transform-origin: right; }
.st.on::before { transform: none; }
@media (min-width: 900px) {
  .steps { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .st + .st { border-top: 0; border-inline-start: 1px solid var(--o-line); }
}
h3 { margin: 0; font-size: 21px; line-height: 1.4; }
h3 button { min-height: 44px; font: inherit; text-align: start; color: inherit; }
p { margin: 4px 0 0; font-size: 15.5px; line-height: 1.75; color: var(--vp-c-text-2); }
[dir="rtl"] p { line-height: 2; }
.ov-lede { font-size: 17.5px; margin-top: 18px; }
code { display: block; margin-top: 14px; padding: 11px 13px; border: 1px solid var(--o-line); border-radius: 10px; background: var(--o-code); color: var(--vp-c-text-1); font-family: var(--vp-font-family-mono); font-size: 12px; line-height: 1.65; text-align: left; overflow-wrap: anywhere; }
</style>
