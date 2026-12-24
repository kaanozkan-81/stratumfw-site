---
title: "Troubleshooting"
seo_title: "15 Troubleshooting — Stratum FW User Manual"
description: "What to check when the panel does not open, there is no internet, DNS or a port forward fails, a site is blocked or the network is slow."
weight: 550
chapter_num: "15"
url: "/manual/troubleshooting/"
aliases:
  - "/manual/13-01-troubleshooting/"
translationKey: "manual-13-01-troubleshooting"
---

## The panel does not open

| Check | How? |
| :--- | :--- |
| Is the address right? | The top of the console menu shows the panel's addresses |
| Are you blocked after wrong passwords? | Wait 15 minutes or try another device |
| Has the panel stopped? | Console: **4) Restart web panel** |
| Is a management setting wrong? | Console: **6) Management access > 2** |
| Lost the password or the phone? | Console: **3) Reset admin password** |

## No internet

1. **Dashboard:** Is the WAN **up**? If not, check the cable, the modem and the provider.
2. **Diagnostics > Ping:** Does `1.1.1.1` answer? Then the firewall itself is online.
3. **DNS lookup:** Try a site's name. If it fails, read the warning in **Services > DNS Resolver**.
4. Does the device have an address from the right network, with the firewall as gateway?
5. **Firewall > Rules:** Is there a rule that allows the device's network?
6. **Firewall Log:** Search for the device's address.

## A site or application does not open

Check in this order: **Web Filter > Check a site**, **Blocklists > Check a domain**, **DNS Security > Exceptions > Check a domain**, **Application Control > Blocked**, **Firewall Log**. When you find what blocks it, make an exception for that site only.

## A port forward does not work

1. Are you testing from outside?
2. Does **Allowed source** cover the address you are testing from?
3. Does the Firewall Log show a packet for that port? If not, the traffic does not reach you: the modem in front may be routing too.
4. Is this firewall the server's gateway? Does the server's own firewall allow the port?

## It is slow

Look at processor and memory on the Dashboard, at whether the line is full in **Traffic Graphs**, and at who uses it in the **Traffic Log**. Intrusion Detection in **Block** mode and a large number of lists need the most resources.

## When you ask for help

Give the version number, what you did and what happened, with the relevant log lines. **Hide public IP addresses and user names before you share anything.** Never share passwords, keys or backup files.

## Details

### DNS does not work

| Symptom | Check |
| :--- | :--- |
| No name resolves, from the firewall either | [**Services > Service Status**](/manual/services-service-status/): the resolver runs? [**Services > DNS Resolver**](/manual/services-dns-resolver/): upstream servers reachable (ping them)? With *Resolver* mode, the WAN must allow DNS to the internet's servers. |
| The firewall resolves, devices do not | The devices use the firewall as DNS server ([**Services > DHCP Server**](/manual/services-dhcp-server/): DNS servers empty). The interface's rules allow DNS to the firewall. Networks behind a router ([**Interfaces > Routes**](/manual/interfaces-routes/)) are not answered by Unbound yet - give them another DNS server for now. |
| One site does not resolve | [**Security > Blocklists**](/manual/firewall-blocklists/) and [**Security > Web Filter**](/manual/firewall-web-filter/) (including **Keywords** / *Your own list*) each have a check: is the name blocked, and by which list or category? If it resolves to `198.18.0.1`, an [**Application Control**](/manual/firewall-application-control/#block-page) rule is showing the block page. |
| Internal names do not resolve | [**Services > DNS Resolver**](/manual/services-dns-resolver/): host overrides, the local domain; for Active Directory a domain override to the domain controller. |
| Old answer after a change | Devices cache answers for minutes - `ipconfig /flushdns` on Windows. |

### VPN does not connect

See the troubleshooting tables in [**VPN > OpenVPN**](/manual/vpn-openvpn/), [**VPN > WireGuard S2S**](/manual/vpn-wireguard-s2s/) and [**VPN > IPsec**](/manual/vpn-ipsec/). In short:

- the external address and port are reachable (and forwarded on the provider's modem);
- **System Logs > Authentication** (OpenVPN sign-ins), the **IPsec log**, WireGuard's last handshake;
- the networks reachable by VPN clients are ticked; the VPN network does not overlap the user's home network.

### A site or an app is blocked

1. [**Security > Web Filter**](/manual/firewall-web-filter/) (**Check a site** and the **Keywords** tab) and [**Security > Blocklists**](/manual/firewall-blocklists/) (**Check**): which category, keyword match (*Your own list*) or DNS list blocks the domain? Add an **Exception** (or allow-list entry), or switch off the category or list.
2. [**Security > Application Control > Blocked**](/manual/firewall-application-control/): is an Application Control rule cutting the application's TLS / QUIC handshake or showing the `198.18.0.1` block page? Add the device as an exception on the rule, or switch the rule to **Monitor only**. If `https://` shows a certificate warning instead of the block page, install the **Block Page CA** ([**System > Certificates**](/manual/system-certificates/#block-page-ca)).
3. [**Diagnostics > Firewall Log**](/manual/diagnostics-firewall-log/): is the connection blocked by an IP blocklist or a firewall rule?
4. [**Security > Intrusion Detection > Alerts**](/manual/services-intrusion-detection/): blocked by Suricata on a blocking interface? Disable the rule if it is a false positive.

### The firewall is slow

| Check | Where |
| :--- | :--- |
| CPU, memory, temperature | [**Dashboard**](/manual/dashboard/) |
| A full line | [**Diagnostics > Traffic Graphs**](/manual/diagnostics-traffic-graphs/) - peaks at the line's speed |
| Which device uses it | [**Diagnostics > States**](/manual/diagnostics-tools/), [**Web Activity**](/manual/diagnostics-web-activity/) |
| Too many connections | [**System > Settings > Firewall & NAT**](/manual/system-settings-firewall-networking-tunables/): states in use against the maximum |
| Intrusion detection in Block mode | Suricata needs CPU: fewer categories, or Watch on busy interfaces |
| Throughput lower than the line | [**System > Settings > Networking**](/manual/system-settings-firewall-networking-tunables/): switch off LRO, then TSO |

#### A website or file download fails when Download Control is enabled

- **HTTPS certificate errors on proxied computers:** Devices configured to use the proxy on port `3128` must trust the [**Inspection CA**](/manual/system-certificates/#inspection-ca) (`System > Certificates > Inspection CA`, separate from the Block Page CA).
- **Banking, government (`gov.tr`) or certificate-pinned apps fail to connect:** Add the domain to the **Bypass list** under [**Security > Download Control**](/manual/firewall-download-control/) (or click the 1-click default bypass list) so the proxy never opens its TLS connection.
- **Legitimate installer or script from a trusted vendor is blocked:** Add the vendor's domain to **Always allowed** so downloads remain checked and recorded in the **Downloads** tab without being blocked. Plain-text data attachments with binary-looking names (such as `response.bin` JSON payloads from Google web services) automatically pass as text.
