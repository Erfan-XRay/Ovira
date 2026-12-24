<script setup lang="ts">
import { computed } from "vue";
import { withBase } from "vitepress";
import { fd, LINKS, RELEASE_URL } from "./copy";
import { useCopy } from "./use";

const { fa, t, prefix } = useCopy();
const n = computed(() => t.value.news);
const tag = (v: string) => `https://github.com/Erfan-XRay/Ovira/releases/tag/v${v}.0`;
</script>

<template>
  <section :id="n.id" class="ov-section news">
    <div class="ov-wrap grid">
      <header data-reveal>
        <h2 class="ov-h2">{{ n.title }}</h2>
        <p class="ov-lede">{{ n.lede }}</p>
        <p class="links">
          <a class="ov-btn" :href="RELEASE_URL" target="_blank" rel="noopener">{{ n.notes }}</a>
          <a class="ov-link" :href="withBase(prefix + LINKS.changelog)">{{ n.more }}</a>
        </p>
      </header>
      <ol>
        <li v-for="c in n.items" :key="c.title">
          <a :href="tag(c.v)" target="_blank" rel="noopener">
            <b>{{ fa ? fd(c.v).replace(".", "٫") : c.v }}</b>
            <div>
              <h3>{{ c.title }}</h3>
              <p>{{ c.text }}</p>
            </div>
          </a>
        </li>
      </ol>
    </div>
  </section>
</template>

<style scoped>
.grid { display: grid; gap: 40px; }
@media (min-width: 960px) {
  .grid { grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr); gap: 72px; align-items: start; }
  header { position: sticky; top: 112px; }
}
.links { display: flex; flex-wrap: wrap; align-items: center; gap: 12px 24px; margin: 28px 0 0; }
ol { margin: 0; padding: 0; list-style: none; }
li { margin: 0; border-top: 1px solid var(--o-line-strong); }
li:last-child { border-bottom: 1px solid var(--o-line-strong); }
li a { display: grid; grid-template-columns: 64px minmax(0, 1fr); gap: 8px 20px; padding: 22px 0; color: inherit; }
@media (min-width: 640px) { li a { grid-template-columns: 92px minmax(0, 1fr); } }
b { font-family: var(--o-display); font-size: 30px; font-weight: 750; line-height: 1.15; color: var(--vp-c-text-3); transition: color 0.2s; }
[dir="rtl"] b { font-weight: 800; line-height: 1.3; }
li a:hover :is(b, h3) { color: var(--o-live-text); }
h3 { margin: 0; font-size: 21px; line-height: 1.45; transition: color 0.2s; }
li p { margin: 4px 0 0; font-size: 16px; line-height: 1.75; color: var(--vp-c-text-2); }
[dir="rtl"] li p { line-height: 1.95; }
</style>
