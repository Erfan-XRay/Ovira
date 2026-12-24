<div align="center">

<a href="https://erfan-xray.github.io/Ovira/"><img src="assets/hero.webp" alt="Ovira, a VPN panel for your own servers: the overview page on a desktop and a client's subscription page on a phone" width="100%"></a>

<br>

[![Release](https://img.shields.io/github/v/release/Erfan-XRay/Ovira?style=for-the-badge&color=14c2b2&labelColor=0b1230&label=release)](https://github.com/Erfan-XRay/Ovira/releases/latest) [![Downloads](https://img.shields.io/github/downloads/Erfan-XRay/Ovira/total?style=for-the-badge&color=7f97ff&labelColor=0b1230)](https://github.com/Erfan-XRay/Ovira/releases) [![Platform](https://img.shields.io/badge/linux-amd64%20%C2%B7%20arm64-14c2b2?style=for-the-badge&labelColor=0b1230)](#install) [![Free plan](https://img.shields.io/badge/free%20plan-5%20clients%20%C2%B7%202%20nodes-7f97ff?style=for-the-badge&labelColor=0b1230)](#plans)

**[Website & docs](https://erfan-xray.github.io/Ovira/)** &nbsp;·&nbsp; **[مستندات فارسی](https://erfan-xray.github.io/Ovira/fa/)** &nbsp;·&nbsp; **[README فارسی](README.fa.md)** &nbsp;·&nbsp; **[Releases](https://github.com/Erfan-XRay/Ovira/releases)**

</div>

<br>

**Ovira** is a self-hosted VPN panel for Linux servers: one binary with the web UI built in. Create clients with traffic and time limits, hand each one a single subscription link, and run **OpenVPN, WireGuard / AmneziaWG, OpenConnect, IKEv2, L2TP/IPsec, Xray (VLESS, VMess, Trojan, Shadowsocks, Hysteria 2), a Telegram proxy and Smart DNS** on the panel's own server and on as many nodes as your plan allows. Send traffic out through other servers with **outbound routing**. No Docker, no database to set up, no config files to edit.

> **Ovira 2.8 is out**, with a new look for the whole panel, easier forms, Persian as the first language and Xray 26.11.9. See [what's new](#whats-new).

<table>
<tr>
<td width="33%" valign="top">

### One command
A single script installs the panel (or a node), gets an HTTPS certificate and prints your login. Then `ovira` on the server is your control menu.

</td>
<td width="33%" valign="top">

### Many servers
Add nodes in minutes. A client works on all of them, and its device limit counts across every server and every protocol.

</td>
<td width="33%" valign="top">

### Clients love it
Each client gets a page with remaining traffic, days left, one-tap import and ready-made setup files, in English and Persian.

</td>
</tr>
</table>

## Install

On a fresh server running **Ubuntu 22.04 or newer** (22.04, 24.04, 26.04), as root:

```bash
bash <(curl -fsSL https://raw.githubusercontent.com/Erfan-XRay/Ovira/main/install.sh)
```

The script downloads Ovira itself, so there is nothing to copy over first, and it asks what to install:

| Choose | What it is |
|---|---|
| **Panel** | The web panel. It asks for the panel port (default `2053`), an optional separate subscription port, whether this server is also a node, and how to get HTTPS: a Let's Encrypt certificate for your domain, for the server's IP, or none. Then it prints the address and your password. |
| **Node** | An extra VPN server for a panel running elsewhere. In the panel, **Nodes → Connect a node** shows the exact command, ready to copy. |

Downloads are checked against the release checksums, and against the release signature when the server has OpenSSL 3. Prefer no questions? Everything can be passed as options, see the [install guide](https://erfan-xray.github.io/Ovira/start/install-panel).

<details>
<summary><b>Install a node, an empty panel, or script it</b></summary>

<br>

```bash
# a node, answering only your panel
bash <(curl -fsSL https://raw.githubusercontent.com/Erfan-XRay/Ovira/main/node.sh) --panel-ip PANEL_IP

# a panel only, it manages other nodes
bash <(curl -fsSL https://raw.githubusercontent.com/Erfan-XRay/Ovira/main/install.sh) panel --panel-only

# no questions at all, subscription links on their own port
bash <(curl -fsSL https://raw.githubusercontent.com/Erfan-XRay/Ovira/main/install.sh) panel --yes \
  --port 8443 --sub-port 2096 --ssl domain --domain panel.example.com --email you@example.com
```

The installer creates no inbounds; create them in the panel under **Inbounds** and attach them to a node. A panel-only server can become a node later with `ovira local-node enable`.

</details>

## What's new

**Ovira 2.8**

| | |
|---|---|
| **New look** | A new design, logo and sign-in page. The menu is grouped, one button creates anything, and phones get a tab bar at the bottom. |
| **Smoother pages** | Pages move in the direction of the menu, and you see the shape of a page while its data loads. Animations can be switched off. |
| **Easier forms** | A client, a node or an inbound is created in short steps. A client can be created from the first step. |
| **Persian first** | New installs start in Persian; installed panels keep their language. English is one click away. |
| **Xray 26.11.9** | The updated Xray core, and the panel shows which version each server runs. |

**Since 2.0**

| | |
|---|---|
| **2.7** | The Persian calendar, card-to-card payment in toman, and node updates with step-by-step progress |
| **2.6** | Hysteria 2 for Xray inbounds, and your own subscription link, UUID and password for a client |
| **2.5** | Average usage per client and a daily speed limit |
| **2.3** | Move from Marzban, PasarGuard or 3x-ui, a wallet for resellers, and reports |
| **2.2** | Support tickets inside the panel |
| **2.1** | A shop name, logo and support links for each account |

Update the panel and its nodes together. The full list is in the [changelog](https://erfan-xray.github.io/Ovira/reference/changelog).

## See it

These are real screens with sample data. They follow your GitHub theme: the panel has a dark and a light look.

<picture><source media="(prefers-color-scheme: light)" srcset="docs/public/shots/overview-en-light.webp"><img src="docs/public/shots/overview-en-dark.webp" alt="The overview page with live connections, traffic and client status" width="100%"></picture>

<picture><source media="(prefers-color-scheme: light)" srcset="docs/public/shots/clients-en-light.webp"><img src="docs/public/shots/clients-en-dark.webp" alt="The client list with traffic, status and expiry" width="100%"></picture>

<picture><source media="(prefers-color-scheme: light)" srcset="docs/public/shots/nodes-en-light.webp"><img src="docs/public/shots/nodes-en-dark.webp" alt="The nodes page with servers, their health and their inbounds" width="100%"></picture>

<p align="center"><img src="assets/subscription.webp" alt="A client's subscription page in English and Persian, dark and light" width="100%"></p>

The panel in Persian, right to left:

<picture><source media="(prefers-color-scheme: light)" srcset="docs/public/shots/overview-fa-light.webp"><img src="docs/public/shots/overview-fa-dark.webp" alt="The overview page in Persian, right to left" width="100%"></picture>

## The `ovira` command

After installing, `ovira` opens a menu on the server, and every entry is also a command.

<p align="center"><img src="assets/terminal.webp" alt="The ovira menu in a terminal" width="100%"></p>

| Command | What it does |
|---|---|
| `ovira status` | Version, panel address, license, running services; tells you when an update is out |
| `ovira update` | Install the newest release (stable or `--beta`) |
| `ovira password` | New password for a panel admin: your own, or a strong random one |
| `ovira license` | License and machine ID |
| `ovira ssl` | HTTPS certificate for a domain or an IP |
| `ovira local-node enable` | Make the panel's own server a node too (`disable` to undo) |
| `ovira logs` · `restart` · `backup` · `uninstall` | Exactly what they say |

## What you get

### Eight inbound types, one client

| Protocol | Apps |
|---|---|
| **OpenVPN** (UDP / TCP) | OpenVPN Connect and other OpenVPN apps |
| **WireGuard / AmneziaWG** | WireGuard, AmneziaVPN |
| **OpenConnect** | Cisco Secure Client, OpenConnect apps |
| **IKEv2** | Built into iOS, macOS, Windows, Android 11+, strongSwan |
| **L2TP/IPsec** | Built into iOS, macOS and Windows |
| **Xray** (VLESS, VMess, Trojan, Shadowsocks, Hysteria 2) | Happ, v2rayNG, Hiddify and other proxy apps |
| **Telegram proxy** (MTProto) | Telegram itself, with a personal link and QR code |
| **Smart DNS** | No app: set the node's address as the device's DNS for services that block Iranian addresses |

### Everything else

<table>
<tr>
<td width="50%" valign="top">

### Clients
Traffic allowance, an end date or a clock that starts at first use, devices at once, speed limits, periodic resets (including Persian calendar cycles), fixed IPs, ready-made **templates** and bulk creation. Put clients in **groups** to decide which inbounds they get.

</td>
<td width="50%" valign="top">

### Panel accounts and resellers
Give resellers their own login with a traffic pool, an end date and a client limit, and choose which groups, inbounds and templates they can hand out.

</td>
</tr>
<tr>
<td width="50%" valign="top">

### Subscription pages
Your own name, logo and accent colour, a support button, English and Persian, protocol tabs you can reorder or rename. Remaining traffic, days left, usage chart, one-tap import and setup files.

</td>
<td width="50%" valign="top">

### Outbound routing
Per node, choose which inbounds are routed and where their traffic leaves: directly, through an outbound, or blocked. Ready-made presets such as *Gemini via outbound* and *Iran direct*; DNS and private addresses always stay direct.

</td>
</tr>
<tr>
<td width="50%" valign="top">

### Nodes and relays
Connect more servers to one panel. Each node has its own traffic multiplier and connect addresses, so relays in front of it become profiles clients can pick. Protocols install on a node from the panel when you attach the first inbound.

</td>
<td width="50%" valign="top">

### Node health
Uptime bars and charts for every node, Prometheus metrics, and a command palette on Ctrl+K.

</td>
</tr>
<tr>
<td width="50%" valign="top">

### Updates that tell you
A banner appears in the panel when a new version is out; one click installs it. Stable and beta channels, automatic updates, nodes updated together with the panel.

</td>
<td width="50%" valign="top">

### Notifications
A bell in the panel, Telegram messages for admins and resellers, and webhooks for your own bot or shop.

</td>
</tr>
<tr>
<td width="50%" valign="top">

### Certificates
The panel's HTTPS certificate and every OpenConnect and IKEv2 certificate on one page, with expiry and automatic renewal.

</td>
<td width="50%" valign="top">

### Secure by default
Argon2id passwords, two-factor sign-in, a secret panel path (everything else answers *404*), automatic HTTPS, signed releases, scheduled backups to Telegram, S3 or SFTP, and an API with scoped tokens.

</td>
</tr>
</table>

## How the pieces fit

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

The panel never carries your clients' traffic unless you let its own server be a node too. Nodes hold the tunnels and apply the routing rules; the panel holds the clients, limits and licenses.

## Plans

The free plan allows **5 active clients, 2 remote nodes and 1 panel account**. Paid plans add more clients, nodes and panel accounts for resellers. Default paid plans start at **$1 a month**. Buy inside the panel using a currently enabled payment method; activation follows confirmed payment.

| Plan | Active clients | Nodes | Panel accounts | Monthly |
|---|---|---|---|---|
| **Free** | 5 | 2 | 1 | $0 |
| **Starter** | 200 | 3 | 2 | $1 |
| **Pro** | 800 | 10 | 5 | $3 |
| **Business** | unlimited | unlimited | unlimited | $10 |

Each license runs on one panel at a time, on every plan. To move it to another server, uninstall Ovira on the old server (`ovira uninstall`) or press **Remove license** there; the license is free at once. If the old server is gone, the license frees itself 72 hours after that panel last reached the license service.

Every protocol and outbound routing are on every plan, including Free. These are default plans; check **License** in the panel for current offers, payment methods and limits. See the [license guide](https://erfan-xray.github.io/Ovira/use/license).

## Documentation

| | |
|---|---|
| [Install the panel](https://erfan-xray.github.io/Ovira/start/install-panel) | Requirements, options, ports, what the script does |
| [Your first client](https://erfan-xray.github.io/Ovira/start/first-client) | Your first client and subscription link |
| [Choosing a protocol](https://erfan-xray.github.io/Ovira/protocols/) | OpenVPN, WireGuard, OpenConnect, IKEv2, L2TP/IPsec, Xray, Telegram proxy, Smart DNS |
| [Xray inbounds](https://erfan-xray.github.io/Ovira/use/xray-inbounds) | VLESS, VMess, Trojan, Shadowsocks and Hysteria 2 for proxy apps |
| [Notifications and webhooks](https://erfan-xray.github.io/Ovira/use/notifications) | The bell, Telegram messages and webhooks |
| [Outbound routing](https://erfan-xray.github.io/Ovira/use/routing) | Outbounds, WARP, NordVPN, rules and tests |
| [Nodes](https://erfan-xray.github.io/Ovira/use/nodes) | More servers, multipliers, connect addresses |
| [Certificates](https://erfan-xray.github.io/Ovira/use/certificates) | Let's Encrypt for nodes and the panel |
| [API](https://erfan-xray.github.io/Ovira/api/) | Tokens, endpoints and a shop-bot example |
| [Troubleshooting](https://erfan-xray.github.io/Ovira/reference/troubleshooting) | Common problems and fixes |

Every page is also available [in Persian](https://erfan-xray.github.io/Ovira/fa/).

## License

Ovira is proprietary software: the binaries are free to use under the free plan, and paid plans need a license key. See [LICENSE](LICENSE).

<div align="center">
<br>
<sub>Made with care by <a href="https://github.com/Erfan-XRay">Erfan-XRay</a> &nbsp;·&nbsp; <a href="https://github.com/Erfan-XRay/Ovira/releases">Releases</a> &nbsp;·&nbsp; <a href="https://erfan-xray.github.io/Ovira/">Docs</a></sub>
</div>
