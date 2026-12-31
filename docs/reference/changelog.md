# Changelog

What changed in each minor release, newest first. Patch releases are folded into the minor release they belong to. The full notes are on the [GitHub releases page](https://github.com/Erfan-XRay/Ovira/releases). Update from the panel or with `ovira update`; see [Update the panel and nodes](/start/update).

## 2.9

December 31, 2026. **Half tunnel** for [Xray inbounds](/use/xray-inbounds#half-tunnel): uploads go through your tunnel and downloads come straight from the exit server, so the tunnel carries much less traffic. IKEv2 and L2TP pass traffic behind a tunnel that ends on the same server. The **License** page shows how long each payment method takes to approve. Editing a server's address in an inbound that runs on several servers keeps the address's other settings. Update the panel and its nodes together.

## 2.8

December 24, 2026. **A new look** for the whole panel: a new design, logo and sign-in page, a grouped menu, one button to create anything and a tab bar on phones. Pages move in the direction of the menu and show their shape while data loads. Creating a client, a node or an inbound takes a few short steps. New installs start in Persian; installed panels keep their language. **Xray 26.11.9**, with the version of each server shown in the panel; after a new Xray is installed on a node, its inbounds move to it right away. Update the panel and its nodes together.

## 2.7

December 19, 2026. The **Persian calendar** in the panel and on the subscription page, chosen under [Settings](/use/settings). Plans can be paid in toman by card transfer, when the seller has turned it on. Updating several nodes shows progress step by step and keeps going when you leave the page. L2TP without IPsec for old modems (off by default, not encrypted). New cards on the overview, and a switch that turns animations off.

## 2.6

December 11, 2026. **Hysteria 2** for [Xray inbounds](/use/xray-inbounds), with port hopping, optional obfuscation and a speed limit per client. You can choose a client's subscription link, UUID and password yourself, in the panel and through the API. WireGuard fixes, including sites and apps that did not open on some devices.

## 2.5

December 10, 2026. **Average usage** per day and per month for each client, on the client page, the overview and the reports. A **daily speed limit** that slows a client down after a set amount and starts again at midnight, panel time. Xray inbounds no longer drop connections every few minutes.

## 2.4

December 5, 2026. On the [subscription page](/use/subscription-page), an inbound that runs on several servers has one named config per server. The importer accepts older 3x-ui versions. A new sign-in page.

## 2.3

December 4, 2026. **Move from another panel**: bring clients from Marzban, PasarGuard or 3x-ui with their usage and expiry, and keep their old links working. A **wallet for resellers** with a price per plan, or per GB and per day. Speed tiers by usage, a CSV export of clients, and sales and usage reports for any period.

## 2.2

December 2, 2026. **Support tickets** inside the panel, with screenshots and replies in your notifications.

## 2.1

November 29, 2026. **A shop for each account**: every admin and reseller can have their own shop name, logo and support links on the subscription page. Installing the panel no longer installs OpenVPN; each protocol is installed when an inbound needs it, and its version is updated from the node's **Protocols** tab.

## 2.0.1

November 20, 2026. Each license runs on one panel at a time, on every plan. `ovira uninstall` now frees the license, so it can be activated on another server at once. The **License** page explains the rule and, when a key is active on another panel, shows when that panel was last seen and when the license frees itself. See [License](/use/license).

## 2.0

November 19, 2026. **Xray inbounds** with VLESS, VMess, Trojan and Shadowsocks, Reality, TLS and the common transports, from a full settings form with templates; see [Xray inbounds](/use/xray-inbounds). Xray inbounds work with [outbound routing](/use/routing), and the same subscription link works in Happ, v2rayNG, Hiddify and similar apps. [Notifications](/use/notifications): a bell in the panel, Telegram messages for admins and resellers, and webhooks. [Templates](/use/templates) and more bulk actions, speed and device limits per client, new reset cycles (yearly, every N days, and by the Persian calendar) with a time zone setting, several subscription domains, scheduled [backups](/use/backup) to S3 and SFTP, node health with uptime and Prometheus metrics, and a command palette on Ctrl+K. Every license now runs on one panel at a time; see [License](/use/license). Update the panel and its nodes together. Once these features are in use, the panel cannot be downgraded below 1.3.0.

## 1.0

November 8, 2026. The first stable 1.0. **Outbound routing**: send clients' traffic out through another server, per node, from the new [Routing](/use/routing) page, with VLESS, VMess, Trojan, Shadowsocks, Hysteria2, WireGuard, SOCKS and HTTP outbounds added field by field or from a link, Cloudflare WARP and NordVPN in one click, rules by site list, domain, IP, port or inbound, and a test that shows latency and the exit IP. **IKEv2 and L2TP/IPsec** inbounds on the panel's server and on nodes, with setup files for Apple devices, Android and Windows; see [IKEv2 and L2TP/IPsec](/protocols/ipsec). The [Certificates](/use/certificates) page requests Let's Encrypt certificates for nodes and the main server. The Nodes page became a list with a details panel, installs and removes protocols, and updates every node at once. The panel port can be chosen at install and changed in **Settings**, and subscription links can have their own port. Panel accounts are limited only by the plan's account count. Update the panel and its nodes together.

## 0.9

October 30, 2026. Inbounds are no longer tied to a node when you create them. **New inbound** has no node field, and a new inbound waits under **Not on a node**. You run it from **Nodes → Attach inbound**, which checks the port, network and certificate against that node first. Inbounds can be detached or moved to another node, and removing a node keeps its inbounds. A new panel starts with no inbounds, and the installer asks whether the panel's own server should also be a node. Let's Encrypt certificates for a server's IP address were fixed. Panels with hundreds of online users save traffic much faster and no longer hang connections. Nodes do not need to be updated for 0.9. The 0.9 patch releases added Telegram backups, API tokens with a public API, one inbound shared by several nodes and protocols installed on demand.

## 0.8

October 30, 2026. Panel accounts with roles: give resellers a traffic pool, an end date and a client limit, and choose which groups and inbounds they can hand out. The subscription page has a new look and protocol tabs for OpenVPN, WireGuard, AmneziaWG and Cisco, which you can reorder, hide or rename in **Settings**. "Servers" became "Inbounds". **Connections** gained search, filters and a per-client view that flags clients using more devices than allowed. You can choose a colour for the admin panel. The `ovira` menu was redesigned with arrow-key navigation and a status header, and nodes got their own install command, `node.sh`.

## 0.7

October 29, 2026. WireGuard inbounds on the panel's own server and on nodes, on every plan. Each inbound runs in plain mode for the official WireGuard apps, or in Amnezia mode for networks that block WireGuard. Every device gets its own configuration and QR code on the subscription page. WireGuard needs nothing installed beyond TUN. When you create an inbound you can give it to existing groups and clients at once.

## 0.6

October 29, 2026. OpenConnect inbounds, which work with Cisco Secure Client and OpenConnect apps, on the panel's own server and on nodes, on every plan. Clients, traffic limits, device limits and groups work the same as for OpenVPN. Nodes install OpenConnect themselves after updating.

## 0.5

October 29, 2026. More reliable panel and node updates, English and Persian update progress, mobile layout fixes and display of the server's time zone. Plan limits are applied the same way everywhere in the panel, so a panel that already exceeds its plan after upgrading has the extras refused.

## 0.4

October 28, 2026. Burrow is now Ovira, with a new logo and this documentation site. New installations use `ovira` for the command, services and folders. Existing installations keep their file and service names, so an update moves nothing, and the `ovira` command appears next to `burrow`. Installs through the script now need OpenSSL 3 or newer.

## 0.3

October 27, 2026. The first release with nodes: connect more servers to one panel, with the device limit counted across all of them. Each node has a traffic multiplier, and connect addresses let you put relays in front of it. Plans and payments moved into the panel, with a free plan of 5 active clients and 2 nodes. The panel can update itself from stable and beta channels, with release notes and automatic installs. HTTPS with Let's Encrypt for a domain or the server's IP. The subscription page gained three looks, an accent colour, and a shop name with support and channel links. Two devices on one profile no longer disconnect each other.
