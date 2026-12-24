<script setup lang="ts">
import { computed, useId } from "vue";
import { useData } from "vitepress";
import { star } from "../landing/knot";

// The mark (a V tied through a ring) and the name; the dots of its letters are khatam stars.
defineProps<{ size?: number }>();
const { lang } = useData();
const fa = computed(() => lang.value === "fa");
const dots = computed(() => (fa.value ? [[-125, 1360, 108], [125, 1360, 108]] : [[1305, 468, 125]]));
const id = useId();
const RING = "M50 90A33 33 0 1 1 50.01 90Z";
const VEE = "M19 8.5 50 66 81 8.5";
</script>

<template>
  <span class="brandmark" :class="{ fa }" role="img" :aria-label="fa ? 'اویرا' : 'Ovira'">
    <svg class="mk" viewBox="0 0 100 100" :width="size ?? 32" :height="size ?? 32" aria-hidden="true">
      <mask :id="id + 'r'" maskUnits="userSpaceOnUse" x="0" y="0" width="100" height="100">
        <path d="M0 0H100V100H0Z" fill="#fff" />
        <path class="cut" d="M24.07 17.9 37.36 42.55" />
      </mask>
      <mask :id="id + 'v'" maskUnits="userSpaceOnUse" x="0" y="0" width="100" height="100">
        <path d="M0 0H100V100H0Z" fill="#fff" />
        <path class="cut" d="M55.6 24.48A33 33 0 0 1 79.07 41.39" />
      </mask>
      <g class="ring" :mask="`url(#${id}r)`"><path class="st" :d="RING" /><path class="run" :d="RING" pathLength="100" /></g>
      <g class="vee" :mask="`url(#${id}v)`"><path class="st" :d="VEE" /><path class="run" :d="VEE" pathLength="100" /></g>
    </svg>
    <span class="word" aria-hidden="true">{{ fa ? "اوىرا" : "Ovıra" }}<svg viewBox="0 0 1000 1000"><path v-for="d in dots" :key="d[0]" :d="star(d[0], d[1], d[2])" /></svg></span>
  </span>
</template>

<style scoped>
.brandmark { display: inline-flex; align-items: center; gap: 10px; }
.mk { flex: none; overflow: visible; }
.mk g path { fill: none; stroke-width: 11; stroke-linecap: round; stroke-linejoin: round; }
.mk .cut { fill: none; stroke: #000; stroke-width: 17; }
.ring { stroke: var(--o-second); }
.vee { stroke: color-mix(in srgb, var(--o-live) 62%, var(--o-live-text)); }
.st { transition: opacity 0.3s; }
.run { opacity: 0; stroke-dasharray: 34 66; transition: opacity 0.3s; }
@media (prefers-reduced-motion: no-preference) {
  a:hover > .brandmark .st { opacity: 0.26; }
  a:hover > .brandmark .run { opacity: 1; animation: run 1.7s linear infinite; }
  a:hover > .brandmark .ring .run { animation-direction: reverse; }
}
@keyframes run { to { stroke-dashoffset: -100; } }

.word { position: relative; line-height: 1.7; white-space: nowrap; direction: ltr; font-family: var(--o-display); font-size: 22px; font-weight: 800; letter-spacing: -0.05em; }
.fa .word { direction: rtl; font-size: 24px; font-weight: 900; letter-spacing: 0; }
/* one unit of the drawing is a thousandth of the font size */
.word svg { position: absolute; top: 0; left: 0; width: 1em; height: 1em; overflow: visible; fill: color-mix(in srgb, var(--o-live) 62%, var(--o-live-text)); pointer-events: none; }
.fa .word svg { left: calc(100% - 0.985em); }
</style>
