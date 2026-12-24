<script setup lang="ts">
import { computed } from "vue";
import { withBase } from "vitepress";
import Star from "../components/Star.vue";
import { fd, LINKS } from "./copy";
import { useCopy } from "./use";
import Command from "./Command.vue";

const { fa, t, prefix } = useCopy();
const s = computed(() => t.value.start);
const stepLinks = [LINKS.install, LINKS.nodes, LINKS.how];
</script>

<template>
  <section :id="s.id" class="ov-section start deep">
    <div class="ov-wrap">
      <header class="ov-head" data-reveal>
        <h2 class="ov-h2">{{ s.title }}</h2>
      </header>

      <ol class="steps">
        <li v-for="(st, i) in s.steps" :key="i">
          <Star class="no">{{ fa ? fd(i + 1) : i + 1 }}</Star>
          <div class="body">
            <h3>{{ st.title }}</h3>
            <p>{{ st.text }}</p>
            <Command v-if="st.cmd" :cmd="st.cmd" :title="st.title" />
            <a class="ov-link" :href="withBase(prefix + stepLinks[i])">{{ st.link }}</a>
          </div>
        </li>
      </ol>

      <div class="plans">
        <h3>{{ s.plansTitle }}</h3>
        <p>{{ s.plansLede }}</p>
        <ul>
          <li v-for="p in s.plans" :key="p.name">
            <b>{{ p.name }}</b>
            <em>{{ p.price }}</em>
            <span>{{ p.clients }}</span>
            <span>{{ p.nodes }}</span>
            <span>{{ "note" in p ? p.note : "" }}</span>
          </li>
        </ul>
        <a class="ov-btn" :href="withBase(prefix + LINKS.plans)">{{ s.plansLink }}</a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.ov-wrap { position: relative; }
.steps { display: grid; margin: 0; padding: 0; list-style: none; }
.steps li { position: relative; display: flex; gap: 22px; margin: 0; padding-bottom: 40px; }
/* the thread through the three knots */
.steps li:not(:last-child)::before { content: ""; position: absolute; top: 56px; bottom: 6px; inset-inline-start: 27px; width: 2px; background: linear-gradient(var(--o-live), var(--o-second)); }
.no { --s: 56px; font-family: var(--o-display); font-size: 21px; font-weight: 800; color: var(--o-live-text); }
.body { flex: 1; min-width: 0; }
h3 { margin: 6px 0 6px; font-size: 27px; line-height: 1.35; }
[dir="rtl"] h3 { line-height: 1.6; }
.body p, .plans > p { max-width: 40em; margin: 0 0 16px; font-size: 16.5px; line-height: 1.75; color: var(--vp-c-text-2); }
[dir="rtl"] .body p, [dir="rtl"] .plans > p { line-height: 2; }
.body :deep(.cmdbox) { max-width: 720px; margin-bottom: 14px; }
@media (min-width: 1000px) {
  .steps { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 40px; }
  .steps li { flex-direction: column; gap: 14px; padding: 0; }
  .steps li:not(:last-child)::before { top: 27px; bottom: auto; inset-inline: 72px -26px; width: auto; height: 2px; background: linear-gradient(to right, var(--o-live), var(--o-second)); }
  [dir="rtl"] .steps li:not(:last-child)::before { background: linear-gradient(to left, var(--o-live), var(--o-second)); }
}

.plans { margin-top: 72px; }
.plans h3 { margin-top: 0; }
.plans ul { margin: 20px 0 24px; padding: 0; overflow: hidden; border: 1px solid var(--o-line-strong); border-radius: 20px; background: var(--o-raise); list-style: none; }
.plans li { display: grid; grid-template-columns: 1fr auto; gap: 3px 16px; margin: 0; padding: 20px 24px; font-size: 15.5px; }
.plans li + li { border-top: 1px solid var(--o-line); }
.plans b { font-family: var(--o-display); font-size: 22px; line-height: 1.4; }
.plans em { align-self: center; font-style: normal; font-weight: 700; color: var(--o-live-text); }
.plans span { grid-column: 1 / -1; color: var(--vp-c-text-2); }
.plans span:empty { display: none; }
@media (min-width: 800px) {
  .plans li { grid-template-columns: 1.1fr 1.1fr 1fr 1fr 1.1fr; align-items: center; }
  .plans span { grid-column: auto; }
  .plans span:empty { display: block; }
}
</style>
