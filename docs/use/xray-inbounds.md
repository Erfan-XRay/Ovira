# Xray inbounds

An Xray inbound serves clients from proxy apps such as Happ, v2rayNG and Hiddify. It sits next to OpenVPN, WireGuard and OpenConnect inbounds: the same clients, groups, quotas and subscription links.

## Choose a scenario

Press **New inbound** and pick **Xray**. Each scenario fills in the rest for you.

| Scenario | Use it when |
|---|---|
| **Direct connection** (recommended) | Clients connect straight to the node. Nothing to enter. |
| **Behind a CDN (Cloudflare)** | Clients reach the node through a domain on Cloudflare. |
| **Behind a relay or tunnel server** | Clients reach the node through a relay, for example a server in Iran. |
| **Half tunnel** | Uploads go through your tunnel and downloads come straight from the exit server. |
| **Classic VMess** | You need VMess for older apps. |
| **Trojan** | You need Trojan. |
| **Shadowsocks** | You need Shadowsocks. |
| **Hysteria 2** | Fast connections over UDP on lossy networks. It does not work where UDP is blocked. |
| **Manual (advanced)** | You want to choose every setting yourself. |

## Create one

1. Pick the scenario.
2. Fill in what it asks for, if anything.
3. Press **Create**, then attach the inbound to a node as for any other inbound.

The port and the other settings are chosen for you, and you can change them afterwards.

- **Direct** needs nothing else.
- **CDN** needs a domain on Cloudflare that points to the node.
- **Relay** needs the IP addresses of your relay servers. Once set, only the relays can connect, so direct connections stop working. The panel shows example configurations for the relay servers.
- **Half tunnel** needs the address of the entry server, for example the one in Iran.
- **Hysteria 2** works without a domain. Add one to use a trusted certificate. Optional: obfuscation, a bandwidth limit for the server, and port hopping (a UDP port range that clients jump between).

## Half tunnel {#half-tunnel}

With a half tunnel, the client uploads through your entry server and downloads straight from the exit server. The tunnel then carries only the uploads.

Besides the scenario, you can turn it on under **Connect addresses**, for each address, on a VLESS or Trojan inbound over XHTTP with TLS or Reality. Give clients both links or only the half tunnel one. The download address is the public address of the server the inbound runs on, unless you type another.

- Clients must be able to reach the exit server directly, and they can see its address.
- Downloads count as international traffic for the client.
- The client's app must be based on Xray 24.11 or newer and support `downloadSettings`.
- It does not work together with PROXY protocol or the CDN lock.

## Clients

Clients on an Xray inbound follow the same speed and device limits as on other inbounds. A client's page shows their Xray links and a QR code for each, and you can replace a client's links from the client's page.

The Xray engine is installed on a node automatically when you attach an Xray inbound to it.

## Related pages

- [Inbounds](/use/inbounds): the list and the other protocols.
- [The subscription page](/use/subscription-page): proxy apps and subscription links.
- [Xray API](/api/reference/xray)
