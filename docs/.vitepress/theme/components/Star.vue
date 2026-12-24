<script setup lang="ts">
// The eight-pointed star (khatam): two squares, one turned by 45 degrees.
</script>

<template>
  <span class="star" aria-hidden="true">
    <svg viewBox="0 0 48 48">
      <path d="M24 1.5l6.6 6.6h9.3v9.3L46.5 24l-6.6 6.6v9.3h-9.3L24 46.5l-6.6-6.6H8.1v-9.3L1.5 24l6.6-6.6V8.1h9.3Z" stroke-linejoin="round" />
    </svg>
    <span v-if="$slots.default"><slot /></span>
  </span>
</template>

<style>
.star {
  --s: 14px;
  display: inline-grid;
  flex: none;
  place-items: center;
  width: var(--s);
  height: var(--s);
}
.star > * { grid-area: 1 / 1; }
.star > svg { width: 100%; height: 100%; overflow: visible; }
.star > svg path {
  fill: var(--o-live-wash);
  stroke: var(--o-live);
  stroke-width: 1.5;
  vector-effect: non-scaling-stroke;
}
.star > span { display: grid; place-items: center; line-height: 1; }
</style>
