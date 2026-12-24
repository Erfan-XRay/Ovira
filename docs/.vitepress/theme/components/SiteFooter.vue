<script setup lang="ts">
import { useData, withBase } from "vitepress";
import { computed } from "vue";
import Brand from "./Brand.vue";

const { lang } = useData();
const fa = computed(() => lang.value === "fa");
const p = computed(() => (fa.value ? "/fa" : ""));
const REPO = "https://github.com/Erfan-XRay/Ovira";
const cols = computed(() =>
  fa.value
    ? [
        { t: "شروع", l: [["نصب پنل", "/start/install-panel"], ["افزودن نود", "/start/add-node"], ["اولین کاربر", "/start/first-client"], ["به‌روزرسانی", "/start/update"]] },
        { t: "مستندات", l: [["کار با پنل", "/use/"], ["پروتکل‌ها", "/protocols/"], ["طرز کار", "/how/"], ["عیب‌یابی", "/reference/troubleshooting"]] },
        { t: "برای توسعه‌دهنده", l: [["API", "/api/"], ["وب‌هوک", "/api/webhooks"], ["ربات فروش", "/api/shop-bot"], ["خط فرمان", "/reference/cli"]] },
      ]
    : [
        { t: "Start", l: [["Install the panel", "/start/install-panel"], ["Add a node", "/start/add-node"], ["Your first client", "/start/first-client"], ["Update", "/start/update"]] },
        { t: "Documentation", l: [["Use the panel", "/use/"], ["Protocols", "/protocols/"], ["How it works", "/how/"], ["Troubleshooting", "/reference/troubleshooting"]] },
        { t: "For developers", l: [["API", "/api/"], ["Webhooks", "/api/webhooks"], ["A shop bot", "/api/shop-bot"], ["Command line", "/reference/cli"]] },
      ],
);
</script>

<template>
  <footer class="foot">
    <div class="in">
      <div class="brand">
        <Brand :size="40" />
        <p class="tag">{{ fa ? "همهٔ مسیرها، از یک گره." : "Every route, from one knot." }}</p>
        <p class="legal">{{ fa ? "© ۲۰۲۶ اویرا. نرم‌افزار انحصاری؛ مستندات برای اشتراک آزاد است." : "© 2026 Ovira. Proprietary software; the documentation is free to share." }}</p>
        <p class="ext">
          <a :href="REPO" target="_blank" rel="noopener">GitHub</a>
          <a :href="REPO + '/releases'" target="_blank" rel="noopener">{{ fa ? "نسخه‌ها" : "Releases" }}</a>
          <a :href="withBase(fa ? '/' : '/fa/')" :lang="fa ? 'en' : 'fa'">{{ fa ? "English" : "فارسی" }}</a>
        </p>
      </div>
      <nav v-for="c in cols" :key="c.t" :aria-label="c.t">
        <h2>{{ c.t }}</h2>
        <a v-for="[name, link] in c.l" :key="link" :href="withBase(p + link)">{{ name }}</a>
      </nav>
    </div>
  </footer>
</template>

<style scoped>
.foot {
  position: relative;
  border-top: 1px solid var(--o-line);
  background: var(--vp-c-bg-alt);
  overflow: hidden;
}
.foot::before {
  content: "";
  position: absolute;
  inset: 0;
  background: var(--o-tile);
  mask: var(--o-khatam) center / 96px, linear-gradient(to top, #000, transparent 80%);
  mask-composite: intersect;
}
.in {
  position: relative;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 36px 24px;
  max-width: 1240px;
  margin: 0 auto;
  padding: 64px 24px calc(48px + env(safe-area-inset-bottom, 0px));
}
.brand { grid-column: 1 / -1; }
.tag {
  margin: 0;
  font-family: var(--o-display);
  font-size: clamp(28px, 3.4vw, 44px);
  font-weight: 750;
  line-height: 1.25;
}
[dir="rtl"] .tag { font-weight: 850; line-height: 1.5; }
.legal { max-width: 34em; margin: 10px 0 0; font-size: 14px; line-height: 1.8; color: var(--vp-c-text-2); }
.ext { display: flex; flex-wrap: wrap; gap: 4px 20px; margin: 10px 0 0; }
a {
  display: inline-flex;
  align-items: center;
  min-height: 40px;
  font-size: 15px;
  font-weight: 500;
  color: var(--vp-c-text-2);
  transition: color 0.2s;
}
a:hover { color: var(--o-live-text); }
.ext a { font-weight: 650; color: var(--vp-c-text-1); }
nav { display: grid; align-content: start; justify-items: start; }
h2 { margin: 0 0 6px; font-size: 14px; font-weight: 700; color: var(--vp-c-text-1); }
@media (min-width: 900px) {
  .in { grid-template-columns: minmax(0, 1.9fr) repeat(3, minmax(0, 1fr)); gap: 40px; padding-top: 84px; }
  .brand { grid-column: auto; }
}
</style>
