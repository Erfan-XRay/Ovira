<div align="center">

<a href="https://erfan-xray.github.io/Ovira/fa/"><img src="assets/hero-fa.webp" alt="اویرا، پنل VPN روی سرورهای خودتان: نمای کلی روی دسکتاپ و صفحهٔ اشتراک کاربر روی گوشی" width="100%"></a>

<br>

[![Release](https://img.shields.io/github/v/release/Erfan-XRay/Ovira?style=for-the-badge&color=14c2b2&labelColor=0b1230&label=release)](https://github.com/Erfan-XRay/Ovira/releases/latest) [![Downloads](https://img.shields.io/github/downloads/Erfan-XRay/Ovira/total?style=for-the-badge&color=7f97ff&labelColor=0b1230)](https://github.com/Erfan-XRay/Ovira/releases) [![Platform](https://img.shields.io/badge/linux-amd64%20%C2%B7%20arm64-14c2b2?style=for-the-badge&labelColor=0b1230)](#نصب) [![Free plan](https://img.shields.io/badge/free%20plan-5%20clients%20%C2%B7%202%20nodes-7f97ff?style=for-the-badge&labelColor=0b1230)](#پلنها)

**[سایت و مستندات](https://erfan-xray.github.io/Ovira/fa/)** &nbsp;·&nbsp; **[Documentation](https://erfan-xray.github.io/Ovira/)** &nbsp;·&nbsp; **[English README](README.md)** &nbsp;·&nbsp; **[Releases](https://github.com/Erfan-XRay/Ovira/releases)**

</div>

<br>

<div dir="rtl">

**اویرا** (Ovira) یک پنل VPN برای سرورهای لینوکسی خودتان است: یک فایل اجرایی که رابط وب هم داخلش است. کاربر بسازید با محدودیت حجم و زمان، به هر کدام یک لینک اشتراک بدهید و **OpenVPN، WireGuard / AmneziaWG، OpenConnect، IKEv2، L2TP/IPsec، Xray (‏VLESS، VMess، Trojan، Shadowsocks، Hysteria 2)، پروکسی تلگرام و Smart DNS** را روی سرور خود پنل و روی هر تعداد نودی که پلنتان اجازه می‌دهد اجرا کنید. با **مسیریابی خروجی** ترافیک را از سرورهای دیگر بیرون بفرستید. بدون داکر، بدون راه‌اندازی دیتابیس، بدون ویرایش فایل تنظیمات.

> **اویرا ۲٫۸ منتشر شد**؛ با ظاهر تازه برای همهٔ پنل، فرم‌های ساده‌تر، فارسی به‌عنوان زبان اول و Xray نسخهٔ 26.11.9. [تازه‌ها](#تازهها) را ببینید.

<table dir="rtl">
<tr>
<td width="33%" valign="top">

### یک دستور
یک اسکریپت پنل (یا نود) را نصب می‌کند، گواهی HTTPS می‌گیرد و اطلاعات ورود را چاپ می‌کند. بعد از آن دستور `ovira` روی سرور، منوی کنترل شماست.

</td>
<td width="33%" valign="top">

### چند سرور
در چند دقیقه نود اضافه کنید. یک کاربر روی همهٔ آن‌ها کار می‌کند و سقف دستگاهش روی همهٔ سرورها و همهٔ پروتکل‌ها با هم شمرده می‌شود.

</td>
<td width="33%" valign="top">

### کاربران دوستش دارند
هر کاربر صفحه‌ای دارد با حجم باقی‌مانده، روزهای مانده، اتصال با یک لمس و فایل‌های آمادهٔ تنظیم، به فارسی و انگلیسی.

</td>
</tr>
</table>

## نصب

روی یک سرور تازه با **اوبونتو 22.04 یا جدیدتر** (22.04، 24.04، 26.04) و با دسترسی root:

</div>

```bash
bash <(curl -fsSL https://raw.githubusercontent.com/Erfan-XRay/Ovira/main/install.sh)
```

<div dir="rtl">

اسکریپت خودش اویرا را می‌گیرد، پس لازم نیست چیزی از قبل کپی کنید، و می‌پرسد چه چیزی نصب شود:

| انتخاب | چیست |
|---|---|
| **پنل** | پنل وب. پورت پنل (پیش‌فرض `2053`)، پورت جداگانهٔ اختیاری برای ساب، اینکه این سرور خودش هم نود باشد یا نه، و روش HTTPS را می‌پرسد: گواهی Let's Encrypt برای دامنه، برای آی‌پی سرور، یا هیچ. بعد آدرس و رمز را چاپ می‌کند. |
| **نود** | یک سرور VPN اضافه برای پنلی که جای دیگر اجرا می‌شود. در پنل، **نودها ← اتصال نود** دستور دقیق را آمادهٔ کپی نشان می‌دهد. |

دانلودها با چک‌سام نسخه، و اگر سرور OpenSSL 3 داشته باشد با امضای نسخه هم، بررسی می‌شوند. سؤال نمی‌خواهید؟ همه‌چیز را می‌شود به‌صورت گزینه داد؛ [راهنمای نصب](https://erfan-xray.github.io/Ovira/fa/start/install-panel) را ببینید.

</div>

<details>
<summary><b>نصب نود، پنل خالی یا اسکریپتی</b></summary>

<br>

```bash
# یک نود که فقط به پنل شما جواب می‌دهد
bash <(curl -fsSL https://raw.githubusercontent.com/Erfan-XRay/Ovira/main/node.sh) --panel-ip PANEL_IP

# پنل خالی که فقط نودها را مدیریت می‌کند
bash <(curl -fsSL https://raw.githubusercontent.com/Erfan-XRay/Ovira/main/install.sh) panel --panel-only

# بدون هیچ سؤالی، لینک‌های ساب روی پورت جدا
bash <(curl -fsSL https://raw.githubusercontent.com/Erfan-XRay/Ovira/main/install.sh) panel --yes \
  --port 8443 --sub-port 2096 --ssl domain --domain panel.example.com --email you@example.com
```

<div dir="rtl">

نصب‌کننده هیچ اینباندی نمی‌سازد؛ اینباندها را در پنل، بخش «اینباندها»، بسازید و به یک نود وصل کنید. سرور فقط‌پنل را بعداً با `ovira local-node enable` می‌شود نود هم کرد.

</div>

</details>

<div dir="rtl">

## تازه‌ها

**اویرا ۲٫۸**

| | |
|---|---|
| **ظاهر تازه** | طراحی، لوگو و صفحهٔ ورود تازه. منو دسته‌بندی شده، برای ساختن هر چیزی یک دکمه هست و روی گوشی نوار پایین صفحه اضافه شده. |
| **صفحه‌های روان‌تر** | صفحه‌ها هم‌جهت با منو حرکت می‌کنند و تا رسیدن اطلاعات، طرح کلی صفحه را می‌بینید. انیمیشن‌ها را می‌شود خاموش کرد. |
| **فرم‌های ساده‌تر** | ساخت کاربر، نود و اینباند در چند قدم کوتاه انجام می‌شود. کاربر را از همان قدم اول هم می‌شود ساخت. |
| **اول فارسی** | نصب‌های جدید با فارسی شروع می‌شوند و زبان پنل‌های نصب‌شده عوض نمی‌شود. |
| **Xray نسخهٔ 26.11.9** | هستهٔ Xray به‌روز شد و پنل نشان می‌دهد هر سرور کدام نسخه را اجرا می‌کند. |

**از ۲٫۰ تا امروز**

| | |
|---|---|
| **۲٫۷** | تقویم شمسی، پرداخت کارت‌به‌کارت، و به‌روزرسانی نودها با نمایش مرحله به مرحله |
| **۲٫۶** | Hysteria 2 برای اینباندهای Xray، و لینک اشتراک، UUID و رمز دلخواه برای کاربر |
| **۲٫۵** | میانگین مصرف هر کاربر و محدودیت سرعت روزانه |
| **۲٫۳** | انتقال از Marzban، PasarGuard و 3x-ui، کیف پول نماینده و گزارش‌ها |
| **۲٫۲** | تیکت پشتیبانی داخل پنل |
| **۲٫۱** | نام فروشگاه، لوگو و لینک پشتیبانی جدا برای هر حساب |

پنل و نودها را با هم به‌روزرسانی کنید. فهرست کامل در [تاریخچهٔ تغییرات](https://erfan-xray.github.io/Ovira/fa/reference/changelog) است.

## ببینید

این‌ها صفحه‌های واقعی پنل با دادهٔ نمونه‌اند. پنل حالت تیره و روشن دارد و عکس‌ها با پوستهٔ گیت‌هاب شما عوض می‌شوند.

</div>

<picture><source media="(prefers-color-scheme: light)" srcset="docs/public/shots/overview-fa-light.webp"><img src="docs/public/shots/overview-fa-dark.webp" alt="نمای کلی با اتصال‌های زنده، ترافیک و وضعیت کاربران" width="100%"></picture>

<picture><source media="(prefers-color-scheme: light)" srcset="docs/public/shots/clients-fa-light.webp"><img src="docs/public/shots/clients-fa-dark.webp" alt="فهرست کاربران با حجم، وضعیت و تاریخ پایان" width="100%"></picture>

<picture><source media="(prefers-color-scheme: light)" srcset="docs/public/shots/nodes-fa-light.webp"><img src="docs/public/shots/nodes-fa-dark.webp" alt="صفحهٔ نودها با سرورها، سلامت و اینباندهایشان" width="100%"></picture>

<p align="center"><img src="assets/subscription-fa.webp" alt="صفحهٔ اشتراک کاربر، فارسی و انگلیسی، تیره و روشن" width="100%"></p>

<div dir="rtl">

## دستور `ovira`

بعد از نصب، `ovira` روی سرور یک منو باز می‌کند و هر گزینه یک دستور هم هست.

<p align="center"><img src="assets/terminal.webp" alt="منوی ovira در ترمینال" width="100%"></p>

| دستور | کار |
|---|---|
| `ovira status` | نسخه، آدرس پنل، لایسنس، سرویس‌های در حال اجرا؛ خبر نسخهٔ جدید را هم می‌دهد |
| `ovira update` | نصب جدیدترین نسخه (پایدار یا `--beta`) |
| `ovira password` | رمز جدید برای یک ادمین: خودتان بنویسید یا یک رمز تصادفی قوی |
| `ovira license` | لایسنس و شناسهٔ دستگاه |
| `ovira ssl` | گواهی HTTPS برای دامنه یا آی‌پی |
| `ovira local-node enable` | سرور خود پنل را هم نود کنید (`disable` برای برگشت) |
| `ovira logs` · `restart` · `backup` · `uninstall` | همان‌طور که اسمشان می‌گوید |

## چه چیزی می‌گیرید

### هشت نوع اینباند، یک کاربر

| پروتکل | برنامه‌ها |
|---|---|
| **OpenVPN** (UDP / TCP) | OpenVPN Connect و برنامه‌های OpenVPN |
| **WireGuard / AmneziaWG** | WireGuard، AmneziaVPN |
| **OpenConnect** | Cisco Secure Client، برنامه‌های OpenConnect |
| **IKEv2** | داخلی در iOS، macOS، ویندوز، اندروید ۱۱ به بعد، strongSwan |
| **L2TP/IPsec** | داخلی در iOS، macOS و ویندوز |
| **Xray** (‏VLESS، VMess، Trojan، Shadowsocks، Hysteria 2) | Happ، v2rayNG، Hiddify و برنامه‌های پراکسی دیگر |
| **پروکسی تلگرام** (MTProto) | خود تلگرام، با لینک اختصاصی و کد QR |
| **Smart DNS** | بدون برنامه: آدرس نود را به‌عنوان DNS دستگاه وارد کنید تا سرویس‌هایی که IP ایران را می‌بندند باز شوند |

### بقیهٔ امکانات

<table dir="rtl">
<tr>
<td width="50%" valign="top">

### کاربران
سهمیهٔ حجم، تاریخ پایان یا ساعتی که از اولین استفاده شروع می‌شود، دستگاه هم‌زمان، محدودیت سرعت، ریست دوره‌ای (از جمله شمسی)، آی‌پی ثابت، **قالب**‌های آماده و ساخت گروهی. کاربران را در **گروه** بگذارید تا تعیین شود کدام اینباندها را می‌گیرند.

</td>
<td width="50%" valign="top">

### حساب‌های پنل و نمایندگان
به نماینده‌ها ورود جدا با سهمیهٔ ترافیک، تاریخ پایان و سقف کاربر بدهید و تعیین کنید کدام گروه‌ها، اینباندها و قالب‌ها را بفروشند.

</td>
</tr>
<tr>
<td width="50%" valign="top">

### صفحهٔ اشتراک
نام، لوگو و رنگ خودتان، دکمهٔ پشتیبانی، فارسی و انگلیسی، تب‌های پروتکل با ترتیب و نام دلخواه. حجم باقی‌مانده، روزهای مانده، نمودار مصرف، اتصال با یک لمس و فایل‌های تنظیم.

</td>
<td width="50%" valign="top">

### مسیریابی خروجی
برای هر نود انتخاب کنید کدام اینباندها مسیریابی شوند و ترافیکشان از کجا خارج شود: مستقیم، از طریق یک خروجی، یا مسدود. الگوهای آماده مثل «Gemini از خروجی» و «ایران مستقیم»؛ DNS و آدرس‌های خصوصی همیشه مستقیم می‌روند.

</td>
</tr>
<tr>
<td width="50%" valign="top">

### نودها و سرورهای واسط
سرورهای بیشتری به یک پنل وصل کنید. هر نود ضریب ترافیک و آدرس‌های اتصال خودش را دارد، پس سرور واسطِ جلوی آن به پروفایل‌هایی تبدیل می‌شود که کاربر انتخاب می‌کند. پروتکل‌ها با وصل کردن اولین اینباند از خود پنل روی نود نصب می‌شوند.

</td>
<td width="50%" valign="top">

### سلامت نودها
نوار uptime و نمودار برای هر نود، متریک Prometheus و پالت فرمان با Ctrl+K.

</td>
</tr>
<tr>
<td width="50%" valign="top">

### به‌روزرسانی که خبر می‌دهد
وقتی نسخهٔ جدید بیاید یک بنر در پنل ظاهر می‌شود و با یک کلیک نصب می‌شود. کانال پایدار و بتا، به‌روزرسانی خودکار، نودها همراه پنل.

</td>
<td width="50%" valign="top">

### اعلان‌ها
زنگوله در پنل، پیام تلگرام برای ادمین‌ها و نماینده‌ها، و وب‌هوک برای ربات یا فروشگاه خودتان.

</td>
</tr>
<tr>
<td width="50%" valign="top">

### گواهی‌ها
گواهی HTTPS پنل و همهٔ گواهی‌های OpenConnect و IKEv2 در یک صفحه، با تاریخ انقضا و تمدید خودکار.

</td>
<td width="50%" valign="top">

### امن به‌صورت پیش‌فرض
رمزها با Argon2id، ورود دومرحله‌ای، مسیر مخفی پنل (هر چیز دیگر *404* می‌دهد)، HTTPS خودکار، نسخه‌های امضاشده، پشتیبان‌گیری زمان‌بندی‌شده در تلگرام، S3 یا SFTP و API با توکن‌های محدود.

</td>
</tr>
</table>

## اجزا چطور کنار هم قرار می‌گیرند

</div>

```mermaid
%%{init: {"theme":"base","themeVariables":{"fontFamily":"system-ui, sans-serif","primaryColor":"#0f1633","primaryTextColor":"#e9edff","primaryBorderColor":"#7f97ff","lineColor":"#14a89a","clusterBkg":"#162043","clusterBorder":"#435bd0","titleColor":"#e9edff","edgeLabelBackground":"#0f1633","tertiaryTextColor":"#e9edff"}}}%%
flowchart LR
    C["Clients<br/>OpenVPN · WireGuard · Cisco · IKEv2 · L2TP · Xray · Telegram · DNS"]
    P["Panel<br/>web UI · clients · licenses"]
    subgraph S["Your servers"]
        direction TB
        N1["Node"]
        N2["Node"]
        L["Panel's own server<br/>(optional)"]
    end
    O["Outbounds<br/>WARP · NordVPN · VLESS · …"]
    I(("Internet"))
    C -- "subscription link" --> P
    P -- "manages over TLS,<br/>key-pinned API" --> S
    C == "VPN tunnels" ==> S
    S -- "routing rules" --> O
    S -- "direct" --> I
    O --> I
    classDef live fill:#14c2b2,stroke:#0b7f75,color:#001a17
    class P live
```

<div dir="rtl">

پنل ترافیک کاربران شما را عبور نمی‌دهد، مگر اینکه بگذارید سرور خودش هم نود باشد. تونل‌ها و قوانین مسیریابی روی نودهاست؛ کاربران، محدودیت‌ها و لایسنس‌ها پیش پنل.

## پلن‌ها

پلن رایگان **۵ کاربر فعال، ۲ نود راه دور و ۱ حساب پنل** دارد. پلن‌های پولی کاربر، نود و حساب پنل بیشتری برای نمایندگان می‌دهند و از **۱ دلار در ماه** شروع می‌شوند. خرید داخل پنل با یکی از روش‌های پرداخت فعال انجام می‌شود و پس از تأیید پرداخت فعال‌سازی صورت می‌گیرد.

| پلن | کاربر فعال | نود | حساب پنل | ماهانه |
|---|---|---|---|---|
| **رایگان** | ۵ | ۲ | ۱ | ۰ دلار |
| **Starter** | ۲۰۰ | ۳ | ۲ | ۱ دلار |
| **Pro** | ۸۰۰ | ۱۰ | ۵ | ۳ دلار |
| **Business** | نامحدود | نامحدود | نامحدود | ۱۰ دلار |

هر لایسنس در همه‌ی پلن‌ها فقط روی یک پنل فعال می‌شود. برای انتقال به سرور دیگر، Ovira را روی سرور قبلی حذف کنید (`ovira uninstall`) یا آنجا «حذف لایسنس» را بزنید؛ لایسنس همان لحظه آزاد می‌شود. اگر سرور قبلی دیگر در دسترس نیست، لایسنس ۷۲ ساعت بعد از آخرین اتصال آن پنل به‌طور خودکار آزاد می‌شود.

همهٔ پروتکل‌ها و مسیریابی خروجی در همهٔ پلن‌ها، حتی رایگان، هستند. این‌ها پلن‌های پیش‌فرض‌اند؛ پیشنهادها، روش‌های پرداخت و سقف‌های فعلی را در صفحهٔ **لایسنس** پنل ببینید. [راهنمای لایسنس](https://erfan-xray.github.io/Ovira/fa/use/license) را بخوانید.

## مستندات

| | |
|---|---|
| [نصب پنل](https://erfan-xray.github.io/Ovira/fa/start/install-panel) | پیش‌نیازها، گزینه‌ها، پورت‌ها، کار اسکریپت |
| [اولین کاربر](https://erfan-xray.github.io/Ovira/fa/start/first-client) | اولین کاربر و لینک اشتراک |
| [اینباندهای Xray](https://erfan-xray.github.io/Ovira/fa/use/xray-inbounds) | ‏VLESS، VMess، Trojan، Shadowsocks و Hysteria 2 برای برنامه‌های پراکسی |
| [اعلان‌ها و وب‌هوک](https://erfan-xray.github.io/Ovira/fa/use/notifications) | زنگوله، پیام تلگرام و وب‌هوک |
| [انتخاب پروتکل](https://erfan-xray.github.io/Ovira/fa/protocols/) | OpenVPN، WireGuard، OpenConnect، IKEv2، L2TP/IPsec، Xray، پروکسی تلگرام، Smart DNS |
| [مسیریابی خروجی](https://erfan-xray.github.io/Ovira/fa/use/routing) | خروجی‌ها، WARP، NordVPN، قوانین و تست |
| [نودها](https://erfan-xray.github.io/Ovira/fa/use/nodes) | سرورهای بیشتر، ضریب، آدرس‌های اتصال |
| [گواهی‌ها](https://erfan-xray.github.io/Ovira/fa/use/certificates) | Let's Encrypt برای نودها و پنل |
| [API](https://erfan-xray.github.io/Ovira/fa/api/) | توکن‌ها، endpointها و نمونهٔ ربات فروش |
| [عیب‌یابی](https://erfan-xray.github.io/Ovira/fa/reference/troubleshooting) | مشکل‌های رایج و راه‌حل |

## مجوز

اویرا نرم‌افزار اختصاصی است: فایل‌های اجرایی با پلن رایگان آزادانه قابل استفاده‌اند و پلن‌های پولی کلید لایسنس می‌خواهند. [LICENSE](LICENSE) را ببینید.

</div>

<div align="center">
<br>
<sub>ساخته‌شده با دقت توسط <a href="https://github.com/Erfan-XRay">Erfan-XRay</a> &nbsp;·&nbsp; <a href="https://github.com/Erfan-XRay/Ovira/releases">Releases</a> &nbsp;·&nbsp; <a href="https://erfan-xray.github.io/Ovira/fa/">مستندات</a></sub>
</div>
