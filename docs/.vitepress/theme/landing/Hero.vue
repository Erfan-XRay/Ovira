<script setup lang="ts">
import { withBase } from "vitepress";
import { INSTALL_CMD, LINKS, RELEASE_URL } from "./copy";
import { useCopy } from "./use";
import Command from "./Command.vue";
import Knot from "./Knot.vue";

const { t, prefix } = useCopy();
</script>

<template>
  <section class="hero ov-wrap">
    <div class="text">
      <p class="what">{{ t.hero.eyebrow }}</p>
      <h1>{{ t.hero.title }}</h1>
      <p class="ov-lede">{{ t.hero.lede }}</p>
      <div class="cmd"><Command :cmd="INSTALL_CMD" :title="t.hero.ticketKicker" :note="t.hero.ticketNote" /></div>
      <div class="cta">
        <a class="ov-btn primary" :href="withBase(prefix + LINKS.install)">{{ t.hero.primary }}</a>
        <a class="ov-link" :href="RELEASE_URL" target="_blank" rel="noopener">{{ t.hero.release }}</a>
      </div>
    </div>
    <div class="pic"><Knot /></div>
  </section>
</template>

<style scoped>
.hero {
  display: grid;
  gap: 24px;
  padding-block: 36px 64px;
}
.text { min-width: 0; }
.what {
  margin: 0 0 14px;
  font-size: 17px;
  font-weight: 650;
  color: var(--o-live-text);
}
h1 {
  margin: 0;
  font-family: var(--o-display);
  font-size: clamp(44px, 5.5vw, 78px);
  font-weight: 780;
  line-height: 0.98;
  letter-spacing: -0.05em;
  text-wrap: balance;
}
[dir="rtl"] h1 { font-size: clamp(44px, 6.2vw, 88px); font-weight: 900; line-height: 1.32; }
.ov-lede { max-width: 33em; margin-top: 22px; }
.cmd { margin-top: 28px; }
.cta { display: flex; flex-wrap: wrap; align-items: center; gap: 14px 26px; margin-top: 22px; }

/* the words settle into place once; they are readable from the first frame */
.text > * { animation: settle 0.9s var(--o-out) backwards; }
.text > :nth-child(2) { animation-delay: 0.05s; }
.text > :nth-child(3) { animation-delay: 0.1s; }
.text > :nth-child(n + 4) { animation-delay: 0.15s; }
@keyframes settle { from { transform: translateY(18px); } }

.pic { min-width: 0; margin-inline: -8px; }

@media (min-width: 1024px) {
  .hero {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.08fr);
    align-items: center;
    gap: 16px;
    min-height: min(860px, calc(100svh - var(--vp-nav-height)));
    padding-block: 24px 48px;
  }
  .pic { margin-inline: 0; margin-inline-end: -56px; }
}
@media (min-width: 640px) and (max-width: 1023px) {
  .pic { width: min(100%, 620px); margin-inline: auto; }
}
</style>
