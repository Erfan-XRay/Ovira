<script setup lang="ts">
import { onUnmounted, ref } from "vue";
import { useCopy } from "./use";

const props = defineProps<{ cmd: string; title: string; note?: string }>();
const { t } = useCopy();
const done = ref(false);
const failed = ref(false);
let timer: ReturnType<typeof setTimeout> | undefined;

async function copy() {
  if (timer) clearTimeout(timer);
  failed.value = false;
  try {
    await navigator.clipboard.writeText(props.cmd);
    done.value = true;
    timer = setTimeout(() => (done.value = false), 1800);
  } catch {
    failed.value = true;
  }
}
onUnmounted(() => timer && clearTimeout(timer));
</script>

<template>
  <div class="cmdbox">
    <div class="top">
      <span>{{ title }}</span>
      <button type="button" :class="{ done }" :aria-label="t.hero.copyLabel" @click="copy">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path v-if="done" d="m5 12.5 4.5 4.5L19 7.5" />
          <template v-else><rect x="9" y="9" width="11" height="11" rx="2.5" /><path d="M5 15V6a2 2 0 0 1 2-2h9" /></template>
        </svg>
        {{ done ? t.hero.copied : t.hero.copy }}
      </button>
    </div>
    <code dir="ltr">{{ cmd }}</code>
    <p v-if="note || failed" class="note">{{ failed ? t.hero.copyFailed : note }}</p>
    <p class="sr" role="status">{{ failed ? t.hero.copyFailed : done ? t.hero.copiedStatus : "" }}</p>
  </div>
</template>

<style scoped>
.cmdbox {
  max-width: 600px;
  overflow: hidden;
  border: 1px solid var(--o-line-strong);
  border-radius: 16px;
  background: var(--o-raise);
  box-shadow: inset 0 1px 0 var(--o-edge);
}
.top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding-inline: 16px 6px;
  font-size: 14px;
  font-weight: 650;
  color: var(--vp-c-text-2);
}
button {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  min-height: 44px;
  padding: 0 12px;
  border-radius: 10px;
  color: var(--o-live-text);
  font-size: 14px;
  font-weight: 650;
}
button:hover { text-decoration: underline; text-underline-offset: 5px; }
svg { width: 17px; height: 17px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
code {
  display: block;
  padding: 12px 16px 14px;
  border-top: 1px solid var(--o-line);
  background: var(--o-code);
  color: var(--vp-c-text-1);
  font-family: var(--vp-font-family-mono);
  font-size: 13px;
  line-height: 1.7;
  text-align: left;
  overflow-wrap: anywhere;
  user-select: all;
}
.note {
  margin: 0;
  padding: 9px 16px 10px;
  border-top: 1px solid var(--o-line);
  font-size: 13.5px;
  line-height: 1.7;
  color: var(--vp-c-text-2);
}
.sr { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip-path: inset(50%); }
</style>
