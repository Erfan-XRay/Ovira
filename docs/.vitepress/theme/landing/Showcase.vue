<script setup lang="ts">
import { withBase } from "vitepress";
import { computed, ref } from "vue";
import { tabKeys, useCopy } from "./use";

const { fa, t } = useCopy();
const s = computed(() => t.value.show);
const cur = ref(0);
const pick = (i: number) => (cur.value = i);
const src = (key: string, tone: string) => withBase(`/shots/${key}-${fa.value ? "fa" : "en"}-${tone}.webp`);
</script>

<template>
  <section :id="s.id" class="show ov-wrap">
    <div class="bar">
      <div class="tabs" role="tablist" :aria-label="s.label">
        <button
          v-for="(v, i) in s.views"
          :id="'show-tab-' + v.key"
          :key="v.key"
          type="button"
          role="tab"
          class="ov-tab"
          :class="{ on: cur === i }"
          :aria-selected="cur === i"
          aria-controls="show-panel"
          :tabindex="cur === i ? 0 : -1"
          @click="pick(i)"
          @keydown="tabKeys($event, s.views.length, cur, pick, fa)"
        >{{ v.name }}</button>
      </div>
      <p>{{ s.views[cur].text }} <small>{{ s.sample }}</small></p>
    </div>
    <div id="show-panel" class="frame" role="tabpanel" :aria-labelledby="'show-tab-' + s.views[cur].key">
      <template v-for="(v, i) in s.views" :key="v.key">
        <img v-for="tone in ['dark', 'light']" v-show="cur === i" :key="tone" :class="tone" :src="src(v.key, tone)" :alt="tone === 'dark' ? v.alt : ''" width="1440" height="900" loading="lazy" decoding="async" />
      </template>
    </div>
  </section>
</template>

<style scoped>
.show { position: relative; padding-bottom: 24px; scroll-margin-top: 80px; }
.bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 14px 32px;
  margin-bottom: 18px;
}
.tabs { display: flex; flex-wrap: wrap; gap: 8px; }
.bar p { max-width: 34em; margin: 0; font-size: 16px; line-height: 1.75; color: var(--vp-c-text-2); }
.bar small { font-size: 14px; color: var(--vp-c-text-3); }
.frame {
  overflow: hidden;
  border: 1px solid var(--o-line-strong);
  border-radius: 20px;
  background: var(--o-raise);
  box-shadow: 0 50px 100px -50px var(--o-shadow), 0 0 0 7px color-mix(in srgb, var(--o-second) 9%, transparent);
}
img { display: block; width: 100%; height: auto; }
:root:not(.dark) img.dark, :root.dark img.light { display: none; }
@media (max-width: 639px) {
  /* a phone shows the reading side of the screenshot, not a thumbnail of it */
  .frame { border-radius: 14px; }
  img { width: 760px; max-width: none; height: 475px; object-fit: cover; }
  [dir="rtl"] .frame { direction: rtl; }
  .tabs .ov-tab { padding: 0 13px; }
}
</style>
