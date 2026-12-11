# Choosing a protocol

An [inbound](/reference/glossary#inbound) is one VPN server with its own port and tunnel network, and every inbound runs exactly one protocol: OpenVPN, WireGuard, OpenConnect, IKEv2, L2TP/IPsec or Xray, or one of two app-free services, a Telegram proxy (MTProto) or Smart DNS. This page compares them so you can decide which inbounds to create. The pages that follow cover each protocol in detail.

All of them are available on every plan, including Free. Clients, groups, traffic limits, end dates, device limits, node multipliers and the **Connections** list work the same way whichever protocol a client uses.

## At a glance

| | OpenVPN | WireGuard | AmneziaWG | OpenConnect | IKEv2 | L2TP/IPsec |
|---|---|---|---|---|---|---|
| Transport | UDP or TCP | UDP | UDP | TCP, plus UDP (DTLS) on the same port number | UDP 500 and 4500 | UDP 500, 4500 and 1701 |
| Port the form suggests | 1194 | 51820 | 51820 | 443 | fixed | fixed |
| Sign-in | Certificate, certificate and password, or password only | None; the device holds its own key | None; the device holds its own key | Client name and password | Client name and password | Shared key, then name and password |
| What a client imports | A profile file | A `.conf` file or QR code, one per device | A `.conf` file or QR code, one per device | A server address, typed into the app | A setup file, or settings typed in | A setup file, or settings typed in |
| Apps | OpenVPN Connect and other OpenVPN apps | WireGuard | AmneziaVPN, AmneziaWG | Cisco Secure Client, OpenConnect apps | Built into the device; strongSwan | Built into Apple devices and Windows |
| Needs on the machine | OpenVPN 2.5 or newer | TUN (`/dev/net/tun`) | TUN (`/dev/net/tun`) | `ocserv`, installed from the panel | strongSwan on Ubuntu, installed from the panel | strongSwan and PPP, installed from the panel |
| Details | [OpenVPN](./openvpn) | [WireGuard and AmneziaWG](./wireguard) | [WireGuard and AmneziaWG](./wireguard) | [OpenConnect](./openconnect) | [IKEv2](./ipsec) | [L2TP/IPsec](./ipsec) |

AmneziaWG is not a fourth protocol in the **New inbound** form. It is a WireGuard inbound with **Amnezia obfuscation** switched on, and it appears as its own tab on the subscription page.

## Xray

An Xray inbound serves proxy apps such as Happ, v2rayNG and Hiddify with **VLESS**, **VMess**, **Trojan**, **Shadowsocks** or **Hysteria 2**, using Reality, TLS and the common transports. It has no setup file: the client copies the subscription link into the app, which shows traffic, expiry and a support button. Pick a scenario in **New inbound** (direct, behind a CDN, behind a relay, and others) and the panel fills in the rest. Speed and device limits work as on the other protocols, and Xray inbounds can use outbounds and routing rules. Details are in [Xray inbounds](/use/xray-inbounds).

## Telegram proxy and Smart DNS

Two more inbound types need no app and no tunnel.

- **Telegram proxy (MTProto)** gives each client a personal proxy link for Telegram, with an **Open in Telegram** button and a QR code on the subscription page. Telegram voice calls do not go through it, and outbound routing does not apply. Details are in [Telegram proxy](./mtproto).
- **Smart DNS** lets a client reach services that block Iranian addresses, such as game launchers, developer tools and AI services, by setting the node's address as the device's DNS. It needs ports 53, 80 and 443 on the server. Details are in [Smart DNS](./smart-dns).

Both run on nodes and on the panel's own server, and their traffic counts toward the client's traffic limit like any other.

## What they have in common

- A client is created once and can be allowed on inbounds of any protocol. Which inbounds a client gets is decided by its [groups](/use/groups).
- The device limit counts a client's connections across every inbound, every node and every protocol together. See [The life of a connection](/how/connection).
- Traffic is counted in both directions and multiplied by the [node's traffic multiplier](/how/traffic).
- The client's subscription page shows one tab for each protocol the client has access to: OpenVPN, WireGuard, AmneziaWG, Cisco, IKEv2, L2TP/IPsec, proxy apps. A Telegram proxy and Smart DNS appear as their own sections below the tabs. The owner can reorder, hide or rename tabs in **Settings**. See [Subscription page](/use/subscription-page).

## What differs

| | OpenVPN | WireGuard | OpenConnect |
|---|---|---|---|
| Profile | One profile per client, used on all devices | One configuration per device | No file; address plus name and password |
| Counting devices | Every open tunnel counts | Every device that completed a handshake in the last three minutes counts | Every open tunnel counts |
| Client certificate | Yes, unless the inbound uses password sign-in | No | No |
| Looks like | VPN traffic | VPN traffic | Ordinary HTTPS, usually on port 443 |
| Behind a relay | Yes, per [connect address](/how/relays) | Yes, the relay must forward UDP | Yes, but a trusted certificate does not match the relay's name |

## How to choose

- Start with OpenVPN if you do not know your customers' networks. Its apps exist on every platform and it can fall back to TCP when UDP is blocked.
- Add WireGuard for customers who want speed and light battery use on phones. Give each device its own configuration.
- Add an Amnezia-mode WireGuard inbound on a second port for networks that block plain WireGuard. Plain WireGuard apps cannot connect to it.
- Add OpenConnect on port 443 for networks that block OpenVPN but let HTTPS through, or for customers who already use the Cisco app.
- Add IKEv2 for customers who want no app at all: it is built into iPhones, Macs, Windows and recent Android. Add L2TP/IPsec only for devices that cannot use IKEv2.
- Add Xray for customers who use proxy apps such as Happ or v2rayNG, or where plain VPN protocols are blocked. See [Xray inbounds](/use/xray-inbounds).
- Add a [Telegram proxy](./mtproto) for customers who only need Telegram, or [Smart DNS](./smart-dns) for customers who need game launchers, developer tools or AI services that block Iranian addresses. Neither needs an app.
- Send traffic out through another server on any of them with [outbound routing](/use/routing).
- Run more than one. A client allowed on several protocols sees them all on its subscription page and picks whichever works on its current network.

::: warning One port, one inbound
Two inbounds cannot use the same port and protocol on one node. OpenConnect on TCP 443 conflicts with an OpenVPN inbound on TCP 443. The attach dialog on **Nodes** checks this and tells you before anything starts.
:::

## Related pages

- [OpenVPN](./openvpn): sign-in modes, network and routing, advanced options.
- [WireGuard and AmneziaWG](./wireguard): devices, Amnezia mode and the `.conf` files.
- [OpenConnect](./openconnect): certificates, camouflage and the Cisco app.
- [IKEv2 and L2TP/IPsec](./ipsec): built-in device VPNs, setup files and certificates.
- [Xray inbounds](/use/xray-inbounds): VLESS, VMess, Trojan, Shadowsocks and Hysteria 2 for proxy apps.
- [Telegram proxy (MTProto)](./mtproto): a personal proxy link for Telegram.
- [Smart DNS](./smart-dns): DNS for services that block Iranian addresses.
- [Client apps](./apps): which app to install on which platform.
- [Inbounds](/use/inbounds): the panel page where all of this is configured.
