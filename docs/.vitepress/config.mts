import { defineConfig } from "vitepress";
import type { Plugin } from "postcss";
import postcssRTLCSS from "postcss-rtlcss";

type Item = { text: string; link: string };
type Group = { text: string; collapsed: boolean; items: Item[] };

// Mirrors the default theme for Persian: sidebar on the right, outline on the
// left. Our own styles use logical properties and are left alone.
const mirror = postcssRTLCSS({ ltrPrefix: ':where([dir="ltr"])', rtlPrefix: ':where([dir="rtl"])' }) as Plugin;
const mirrorTheme: Plugin = {
  postcssPlugin: "mirror-vitepress-theme",
  Once(root, helpers) {
    if (/vitepress[\\/]dist/.test(root.source?.input.file ?? "")) return (mirror.Once as NonNullable<Plugin["Once"]>)(root, helpers);
  },
};

// A Persian browser that opens the bare site lands on the Persian home page.
// Links between the two languages are never overridden.
const persianFirst = `(function(){try{var p=location.pathname;if(p!=="/Ovira/"&&p!=="/Ovira/index.html")return;
if(document.referrer&&new URL(document.referrer).origin===location.origin)return;
if(/^fa\\b/i.test(navigator.language||""))location.replace("/Ovira/fa/"+location.hash)}catch(e){}})()`;

// One sidebar for every section, so the reader can move between them.
function sections(prefix: string, t: Record<string, string>): Group[] {
  const p = (s: string) => `${prefix}/${s}`;
  return [
    {
      text: t.start,
      collapsed: true,
      items: [
        { text: t.getStarted, link: p("start/") },
        { text: t.installPanel, link: p("start/install-panel") },
        { text: t.firstSignIn, link: p("start/first-sign-in") },
        { text: t.https, link: p("start/https") },
        { text: t.addNode, link: p("start/add-node") },
        { text: t.sameServer, link: p("start/same-server") },
        { text: t.firstClient, link: p("start/first-client") },
        { text: t.update, link: p("start/update") },
        { text: t.moveServer, link: p("start/move-server") },
        { text: t.uninstall, link: p("start/uninstall") },
      ],
    },
    {
      text: t.use,
      collapsed: true,
      items: [
        { text: t.usingPanel, link: p("use/") },
        { text: t.overview, link: p("use/dashboard") },
        { text: t.clients, link: p("use/clients") },
        { text: t.connections, link: p("use/connections") },
        { text: t.inbounds, link: p("use/inbounds") },
        { text: t.xray, link: p("use/xray-inbounds") },
        { text: t.nodes, link: p("use/nodes") },
        { text: t.routing, link: p("use/routing") },
        { text: t.certs, link: p("use/certificates") },
        { text: t.groups, link: p("use/groups") },
        { text: t.templates, link: p("use/templates") },
        { text: t.admins, link: p("use/admins") },
        { text: t.resellers, link: p("use/resellers") },
        { text: t.subPage, link: p("use/subscription-page") },
        { text: t.notifications, link: p("use/notifications") },
        { text: t.settings, link: p("use/settings") },
        { text: t.backup, link: p("use/backup") },
        { text: t.audit, link: p("use/audit") },
        { text: t.updates, link: p("use/updates") },
        { text: t.license, link: p("use/license") },
      ],
    },
    {
      text: t.protocols,
      collapsed: true,
      items: [
        { text: t.choosing, link: p("protocols/") },
        { text: "OpenVPN", link: p("protocols/openvpn") },
        { text: t.wireguard, link: p("protocols/wireguard") },
        { text: "OpenConnect", link: p("protocols/openconnect") },
        { text: t.ipsec, link: p("protocols/ipsec") },
        { text: t.mtproto, link: p("protocols/mtproto") },
        { text: t.smartdns, link: p("protocols/smart-dns") },
        { text: t.apps, link: p("protocols/apps") },
      ],
    },
    {
      text: t.how,
      collapsed: true,
      items: [
        { text: t.fits, link: p("how/") },
        { text: t.connection, link: p("how/connection") },
        { text: t.traffic, link: p("how/traffic") },
        { text: t.nodePanel, link: p("how/nodes") },
        { text: t.relays, link: p("how/relays") },
      ],
    },
    {
      text: t.api,
      collapsed: true,
      items: [
        { text: t.apiOverview, link: p("api/") },
        { text: t.apiQuickstart, link: p("api/quickstart") },
        { text: t.apiTokens, link: p("api/tokens") },
        { text: t.apiShopBot, link: p("api/shop-bot") },
        { text: t.apiWebhooks, link: p("api/webhooks") },
        { text: t.apiReference, link: p("api/reference/") },
        { text: t.apiClients, link: p("api/reference/clients") },
        { text: t.apiConnections, link: p("api/reference/connections") },
        { text: t.apiInbounds, link: p("api/reference/inbounds") },
        { text: t.apiXray, link: p("api/reference/xray") },
        { text: t.apiGroups, link: p("api/reference/groups") },
        { text: t.apiNodes, link: p("api/reference/nodes") },
        { text: t.apiAdmins, link: p("api/reference/admins") },
        { text: t.apiSettings, link: p("api/reference/settings") },
        { text: t.apiAccount, link: p("api/reference/account") },
        { text: t.apiSubscription, link: p("api/reference/subscription") },
        { text: t.apiOpenapi, link: p("api/openapi") },
      ],
    },
    {
      text: t.reference,
      collapsed: true,
      items: [
        { text: t.cli, link: p("reference/cli") },
        { text: t.files, link: p("reference/files-and-ports") },
        { text: t.trouble, link: p("reference/troubleshooting") },
        { text: t.glossary, link: p("reference/glossary") },
        { text: t.changelog, link: p("reference/changelog") },
      ],
    },
  ];
}

const en = {
  start: "Get started", getStarted: "Get started", installPanel: "Install the panel", firstSignIn: "The first sign-in",
  https: "HTTPS for the panel", addNode: "Add a node", sameServer: "This server as a node", firstClient: "Your first client",
  update: "Update Ovira", moveServer: "Move to a new server", uninstall: "Remove Ovira",
  use: "Use the panel", usingPanel: "Using the panel", overview: "Overview", clients: "Clients", connections: "Connections",
  inbounds: "Inbounds", xray: "Xray inbounds", nodes: "Nodes", routing: "Outbound routing", certs: "Certificates", ipsec: "IKEv2 and L2TP/IPsec", groups: "Groups", admins: "Panel accounts", resellers: "Roles and resellers",
  subPage: "The subscription page", settings: "Settings", backup: "Back up and restore", audit: "Activity log",
  updates: "Updates", license: "License", templates: "Templates", notifications: "Notifications and webhooks",
  protocols: "Protocols", choosing: "Choosing a protocol", wireguard: "WireGuard and AmneziaWG", mtproto: "Telegram proxy (MTProto)", smartdns: "Smart DNS", apps: "Client apps",
  how: "How it works", fits: "How Ovira fits together", connection: "The life of a connection",
  traffic: "Traffic, quotas and limits", nodePanel: "A node and its panel", relays: "Relays and connect addresses",
  reference: "Reference", cli: "Command line", files: "Files, services and ports", trouble: "Troubleshooting",
  glossary: "Glossary", changelog: "Changelog",
  api: "API", apiOverview: "API overview", apiQuickstart: "Quickstart", apiTokens: "API tokens",
  apiShopBot: "A shop bot", apiWebhooks: "Webhooks", apiReference: "Endpoint reference", apiClients: "Clients", apiConnections: "Connections",
  apiInbounds: "Inbounds", apiXray: "Xray", apiGroups: "Groups", apiNodes: "Nodes", apiAdmins: "Accounts and roles",
  apiSettings: "Panel settings", apiAccount: "Auth and account", apiSubscription: "Subscription links",
  apiOpenapi: "OpenAPI document",
};

const fa = {
  start: "شروع کار", getStarted: "شروع کار", installPanel: "نصب پنل", firstSignIn: "اولین ورود",
  https: "HTTPS برای پنل", addNode: "افزودن نود", sameServer: "همین سرور به‌عنوان نود", firstClient: "اولین کاربر شما",
  update: "به‌روزرسانی اویرا", moveServer: "انتقال به سرور جدید", uninstall: "حذف اویرا",
  use: "کار با پنل", usingPanel: "استفاده از پنل", overview: "نمای کلی", clients: "کاربران", connections: "اتصال‌ها",
  inbounds: "اینباندها", xray: "اینباندهای Xray", nodes: "نودها", routing: "مسیریابی خروجی", certs: "گواهی‌ها", ipsec: "IKEv2 و L2TP/IPsec", groups: "گروه‌ها", admins: "حساب‌های پنل", resellers: "نقش‌ها و نماینده‌های فروش",
  subPage: "صفحهٔ اشتراک", settings: "تنظیمات", backup: "پشتیبان‌گیری و بازگردانی", audit: "گزارش فعالیت",
  updates: "به‌روزرسانی‌ها", license: "لایسنس", templates: "قالب‌ها", notifications: "اعلان‌ها و وب‌هوک",
  protocols: "پروتکل‌ها", choosing: "انتخاب پروتکل", wireguard: "WireGuard و AmneziaWG", mtproto: "پروکسی تلگرام (MTProto)", smartdns: "Smart DNS", apps: "برنامه‌های کاربران",
  how: "طرز کار", fits: "اجزای اویرا و ارتباطشان", connection: "چرخهٔ عمر یک اتصال",
  traffic: "ترافیک، سهمیه و محدودیت‌ها", nodePanel: "نود و پنلش", relays: "رله‌ها و آدرس‌های اتصال",
  reference: "مرجع", cli: "خط فرمان", files: "فایل‌ها، سرویس‌ها و پورت‌ها", trouble: "عیب‌یابی",
  glossary: "واژه‌نامه", changelog: "تاریخچهٔ تغییرات",
  api: "API", apiOverview: "نمای کلی API", apiQuickstart: "شروع سریع", apiTokens: "توکن‌های API",
  apiShopBot: "ربات فروش", apiWebhooks: "وب‌هوک", apiReference: "مرجع API", apiClients: "کاربران", apiConnections: "اتصال‌ها",
  apiInbounds: "اینباندها", apiXray: "Xray", apiGroups: "گروه‌ها", apiNodes: "نودها", apiAdmins: "حساب‌ها و نقش‌ها",
  apiSettings: "تنظیمات پنل", apiAccount: "ورود و حساب", apiSubscription: "لینک‌های اشتراک",
  apiOpenapi: "سند OpenAPI",
};

const enGuide = sections("", en);
const faGuide = sections("/fa", fa);
const sectionDirs = ["start", "use", "protocols", "how", "api", "reference", "guide"];
const sidebarFor = (prefix: string, groups: Group[]) =>
  Object.fromEntries(sectionDirs.map((d) => [`${prefix}/${d}/`, groups]));

export default defineConfig({
  base: "/Ovira/",
  title: "Ovira",
  description: "Self-hosted VPN panel for Linux servers: OpenVPN, WireGuard, OpenConnect, IKEv2, L2TP/IPsec, Xray (VLESS, VMess, Trojan, Shadowsocks), Telegram proxy, Smart DNS and outbound routing",
  appearance: "dark",
  cleanUrls: true,
  lastUpdated: true,
  markdown: {
    // Tables scroll inside a frame of their own; steps that start later than 1
    // hand their number to the counter in style.css. A
    // "::: warning" without a title gets an English one from VitePress.
    config(md) {
      const titles: Record<string, string> = { tip: "نکته", info: "توضیح", warning: "هشدار", danger: "خطر", details: "جزئیات" };
      md.renderer.rules.table_open = () => '<div class="table" tabindex="0"><table>';
      md.renderer.rules.table_close = () => "</table></div>";
      md.core.ruler.push("step-start", (state) => {
        for (const token of state.tokens) {
          const start = token.type === "ordered_list_open" && Number(token.attrGet("start"));
          if (start) token.attrSet("style", `--from: ${start - 1}`);
        }
      });
      md.core.ruler.push("persian-containers", (state) => {
        if (!state.env.relativePath?.startsWith("fa/")) return;
        for (const token of state.tokens) {
          const kind = token.type.match(/^container_(\w+)_open$/)?.[1];
          if (kind && titles[kind] && token.info.trim() === kind) token.info = ` ${kind} ${titles[kind]}`;
        }
      });
    },
  },
  head: [
    [
      "link",
      {
        rel: "icon",
        type: "image/svg+xml",
        href: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='9' fill='%232ee6d2'/%3E%3Cg transform='translate(4 4) scale(.24)' fill='none' stroke='%23001f1c' stroke-width='12' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='50' cy='57' r='33'/%3E%3Cpath d='M24.07 17.9 37.36 42.55' stroke='%232ee6d2' stroke-width='18' stroke-linecap='butt'/%3E%3Cpath d='M19 8.5 50 66 81 8.5'/%3E%3Cpath d='M55.6 24.48A33 33 0 0 1 79.07 41.39' stroke='%232ee6d2' stroke-width='18' stroke-linecap='butt'/%3E%3Cpath d='M55.6 24.48A33 33 0 0 1 79.07 41.39' stroke-linecap='butt'/%3E%3C/g%3E%3C/svg%3E",
      },
    ],
    ["meta", { name: "theme-color", content: "#080d22" }],
    ["script", {}, persianFirst],
  ],
  vite: { css: { postcss: { plugins: [mirrorTheme] } } },
  themeConfig: {
    // The name and the mark come from theme/components/Brand.vue.
    siteTitle: false,
    socialLinks: [{ icon: "github", link: "https://github.com/Erfan-XRay/Ovira" }],
    search: {
      provider: "local",
      options: {
        locales: {
          fa: {
            translations: {
              button: { buttonText: "جستجو", buttonAriaLabel: "جستجو در مستندات" },
              modal: {
                displayDetails: "نمایش جزئیات",
                resetButtonTitle: "پاک کردن",
                backButtonTitle: "بستن جستجو",
                noResultsText: "نتیجه‌ای پیدا نشد برای",
                footer: { selectText: "باز کردن", navigateText: "جابه‌جایی", closeText: "بستن", selectKeyAriaLabel: "Enter", navigateUpKeyAriaLabel: "بالا", navigateDownKeyAriaLabel: "پایین", closeKeyAriaLabel: "Esc" },
              },
            },
          },
        },
      },
    },
  },
  locales: {
    root: {
      label: "English",
      lang: "en",
      themeConfig: {
        nav: [
          { text: "Get started", link: "/start/" },
          { text: "Docs", link: "/use/" },
          { text: "API", link: "/api/" },
          { text: "Protocols", link: "/protocols/" },
          { text: "License", link: "/use/license" },
          { text: "Releases", link: "https://github.com/Erfan-XRay/Ovira/releases" },
        ],
        sidebar: sidebarFor("", enGuide),
        notFound: { title: "Page not found", quote: "It moved, or it never existed. Try the search, or start from the home page.", linkText: "Go home", linkLabel: "Go home" },
      },
    },
    fa: {
      label: "فارسی",
      lang: "fa",
      dir: "rtl",
      title: "اویرا",
      description: "پنل VPN روی سرورهای لینوکس خودتان: OpenVPN، WireGuard، OpenConnect، IKEv2، L2TP/IPsec، Xray (‏VLESS، VMess، Trojan، Shadowsocks)، پروکسی تلگرام، Smart DNS و مسیریابی خروجی",
      themeConfig: {
        nav: [
          { text: "شروع کار", link: "/fa/start/" },
          { text: "مستندات", link: "/fa/use/" },
          { text: "API", link: "/fa/api/" },
          { text: "پروتکل‌ها", link: "/fa/protocols/" },
          { text: "لایسنس", link: "/fa/use/license" },
          { text: "نسخه‌ها", link: "https://github.com/Erfan-XRay/Ovira/releases" },
        ],
        sidebar: sidebarFor("/fa", faGuide),
        outline: { label: "در این صفحه" },
        docFooter: { prev: "قبلی", next: "بعدی" },
        lastUpdated: { text: "آخرین به‌روزرسانی", formatOptions: { dateStyle: "long", forceLocale: true } },
        returnToTopLabel: "بازگشت به بالا",
        sidebarMenuLabel: "فهرست",
        darkModeSwitchLabel: "حالت تیره",
        darkModeSwitchTitle: "رفتن به حالت تیره",
        lightModeSwitchTitle: "رفتن به حالت روشن",
        langMenuLabel: "تغییر زبان",
        notFound: { title: "صفحه پیدا نشد", quote: "این صفحه جابه‌جا شده یا دیگر وجود ندارد. از جستجو کمک بگیرید یا به خانه برگردید.", linkText: "بازگشت به خانه", linkLabel: "بازگشت به خانه" },
      },
    },
  },
});
