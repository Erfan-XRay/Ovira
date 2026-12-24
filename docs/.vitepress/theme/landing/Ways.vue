<script setup lang="ts">
import { computed } from "vue";
import { tabKeys, useCopy, way } from "./use";

const { fa, t } = useCopy();
const w = computed(() => t.value.ways);
const pick = (i: number) => (way.value = i);

const CODE = {
  ovpn: ["client", "dev tun", "remote vpn.example.com 1194 udp", "resolv-retry infinite", "nobind", "remote-cert-tls server", "auth-user-pass", "<ca>", "-----BEGIN CERTIFICATE-----", "...", "</ca>"],
  wg: ["[Interface]", "PrivateKey = <client key>", "Address = 10.7.0.2/32", "DNS = 1.1.1.1", "", "[Peer]", "PublicKey = <server key>", "PresharedKey = <shared key>", "Endpoint = vpn.example.com:51820", "AllowedIPs = 0.0.0.0/0, ::/0", "PersistentKeepalive = 25"],
} as const;
const isFile = (k: string): k is keyof typeof CODE => k in CODE;
const kind = (l: string) => (l.startsWith("[") || l.startsWith("<") ? "h" : l.startsWith("-") || l === "..." ? "d" : "");

const fields = computed(
  () =>
    ({
      oc: [[w.value.ocAddress, "vpn.example.com"], [w.value.ocUser, w.value.client.name], [w.value.ocPass, w.value.ocPassVal, 1]],
      ike: [[w.value.ikeType, "IKEv2"], [w.value.ocAddress, "vpn.example.com"], [w.value.ikeRemote, "vpn.example.com"], [w.value.ocUser, w.value.client.name], [w.value.ocPass, w.value.ocPassVal, 1]],
      l2tp: [[w.value.ikeType, "L2TP/IPsec PSK"], [w.value.ocAddress, "vpn.example.com"], [w.value.psk, w.value.ocPassVal, 1], [w.value.ocUser, w.value.client.name], [w.value.ocPass, w.value.ocPassVal, 1]],
      ...w.value.more,
    }) as Record<string, (string | number)[][]>,
);
</script>

<template>
  <section :id="w.id" class="ov-section ways">
    <div class="ov-wrap">
      <header class="ov-head" data-reveal>
        <h2 class="ov-h2">{{ w.title }}</h2>
        <p class="ov-lede">{{ w.lede }}</p>
      </header>

      <div class="grid">
        <div class="tabs" role="tablist" :aria-label="w.tabsLabel" aria-orientation="vertical">
          <button
            v-for="(tb, i) in w.tabs"
            :id="'way-tab-' + tb.key"
            :key="tb.key"
            type="button"
            role="tab"
            class="ov-tab"
            :class="{ on: way === i }"
            :aria-selected="way === i"
            :aria-controls="'way-panel-' + tb.key"
            :tabindex="way === i ? 0 : -1"
            @click="pick(i)"
            @keydown="tabKeys($event, w.tabs.length, way, pick, fa)"
          >{{ tb.name }}</button>
        </div>

        <div class="ov-card box">
          <div v-for="(tb, i) in w.tabs" v-show="way === i" :id="'way-panel-' + tb.key" :key="tb.key" role="tabpanel" :aria-labelledby="'way-tab-' + tb.key" class="panel" tabindex="0">
            <div class="say">
              <h3>{{ tb.name }}</h3>
              <p>{{ tb.text }}</p>
            </div>
            <div class="file">
              <p class="fn" dir="ltr">{{ tb.file }}</p>
              <pre v-if="isFile(tb.key)" dir="ltr"><code><template v-for="(l, j) in CODE[tb.key]" :key="j"><span :class="kind(l)">{{ l || " " }}</span>{{ "\n" }}</template></code></pre>
              <dl v-else>
                <div v-for="f in fields[tb.key]" :key="String(f[0])"><dt>{{ f[0] }}</dt><dd :class="{ dim: f[2] }" :dir="f[2] ? undefined : 'ltr'">{{ f[1] }}</dd></div>
              </dl>
            </div>
          </div>

          <!-- the same account behind all eight -->
          <div class="acct">
            <p class="who"><span aria-hidden="true">{{ w.client.name[0] }}</span>{{ w.client.name }} <small>{{ w.client.example }}</small></p>
            <dl>
              <div><dt>{{ w.client.traffic }}</dt><dd>{{ w.client.trafficVal }}</dd></div>
              <div><dt>{{ w.client.days }}</dt><dd>{{ w.client.daysVal }}</dd></div>
              <div><dt>{{ w.client.devices }}</dt><dd>{{ w.client.devicesVal }}</dd></div>
            </dl>
          </div>
        </div>
      </div>
      <p class="note">{{ w.note }} {{ w.abridged }}</p>
    </div>
  </section>
</template>

<style scoped>
.grid { display: grid; gap: 20px; }
.tabs { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
.tabs .ov-tab { padding-inline: 14px; }
@media (min-width: 640px) and (max-width: 959px) { .tabs { grid-template-columns: repeat(4, minmax(0, 1fr)); } }
@media (min-width: 960px) {
  .grid { grid-template-columns: 250px minmax(0, 1fr); gap: 24px; }
  .tabs { grid-template-columns: 1fr; align-content: stretch; }
  .tabs .ov-tab { min-height: 54px; font-size: 16.5px; }
}

.box { display: flex; flex-direction: column; overflow: hidden; }
.panel { display: grid; flex: 1; gap: 24px; align-items: center; padding: 28px; }
@media (min-width: 760px) { .panel { grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr); gap: 40px; min-height: 390px; padding: 36px; } }
.say h3 { margin: 0; font-size: 32px; line-height: 1.2; }
[dir="rtl"] .say h3 { line-height: 1.5; }
.say p { margin: 12px 0 0; font-size: 16.5px; line-height: 1.75; color: var(--vp-c-text-2); }
[dir="rtl"] .say p { line-height: 2; }

.file { min-width: 0; overflow: hidden; border: 1px solid var(--o-line-strong); border-radius: 14px; background: var(--o-code); }
.fn { margin: 0; padding: 10px 16px; border-bottom: 1px solid var(--o-line); font-family: var(--vp-font-family-mono); font-size: 13px; text-align: left; color: var(--vp-c-text-2); overflow-wrap: anywhere; }
pre { margin: 0; padding: 14px 16px; overflow-x: auto; font-family: var(--vp-font-family-mono); font-size: 13px; line-height: 1.75; }
pre .h { color: var(--o-live-text); }
pre .d { color: var(--vp-c-text-3); }
.file dl { margin: 0; padding: 6px 16px; }
.file dl div { padding: 11px 0; }
.file dl div + div { border-top: 1px solid var(--o-line); }
.file dt { font-size: 13px; color: var(--vp-c-text-2); }
.file dd { margin: 2px 0 0; font-family: var(--vp-font-family-mono); font-size: 14.5px; line-height: 1.6; text-align: start; overflow-wrap: anywhere; }
[dir="rtl"] .file dd[dir="ltr"] { text-align: right; }
.file dd.dim { font-family: var(--vp-font-family-base); color: var(--vp-c-text-2); }

.acct {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 14px 40px;
  padding: 18px 28px;
  border-top: 1px solid var(--o-line);
  background: var(--o-raise-2);
}
.who { display: flex; align-items: center; gap: 10px; margin: 0; font-size: 17px; font-weight: 700; }
.who span { display: grid; place-items: center; width: 40px; height: 40px; background: var(--o-live); clip-path: var(--o-star); color: #001f1c; font-size: 15px; text-transform: uppercase; }
.who small { font-size: 13.5px; font-weight: 500; color: var(--vp-c-text-2); }
.acct dl { display: flex; flex-wrap: wrap; gap: 10px 36px; margin: 0; }
.acct dt { font-size: 13px; color: var(--vp-c-text-2); }
.acct dd { margin: 0; font-size: 16px; font-weight: 700; }
.note { margin: 16px 0 0; font-size: 14px; line-height: 1.8; color: var(--vp-c-text-2); }
</style>
