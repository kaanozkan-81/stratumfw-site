---
title: "Diagnostics > Web Activity"
seo_title: "12.5 Diagnostics > Web Activity — Stratum FW User Manual"
description: "This page shows which sites your devices look up. It needs Unbound and is switched on from its Settings tab."
weight: 490
chapter_num: "12.5"
url: "/manual/diagnostics-web-activity/"
aliases:
  - "/manual/10-05-diagnostics-web-activity/"
translationKey: "manual-10-05-diagnostics-web-activity"
---

This page shows which sites your devices look up. It needs Unbound and is switched on from its **Settings** tab.

![Web activity by device](/images/manual/v055/webact.png)

**DHCP history** keeps which device used an address and when.

> **Warning:** These records are personal data. Tell your staff about them and set how long they are kept according to the law that applies to you.

## Details

### How it works

Every device asks the firewall's DNS resolver for the name of a site before it connects. Web Activity counts these
lookups per device and day: which names, how often, first and last time.

- It records **names**, not pages: `www.example.com`, not what was read there. Connections by address only, without
  a lookup, are not seen.
- It needs the **Unbound** resolver ([**Services > DNS Resolver**](/manual/services-dns-resolver/)); the page says so if dnsmasq is in use.
- Devices that use another DNS server, or DNS over HTTPS built into an app, are not seen - see **Send all DNS to
  the firewall** below.

### Settings

| Setting | Meaning |
| :--- | :--- |
| **Record which sites the devices look up** | Switches Web Activity on. Off by default. |
| **Send all DNS of the internal networks to the firewall and block DNS over TLS (port 853)** | Catches devices set to another DNS server (8.8.8.8 and the like): their queries are answered by the firewall without them noticing. It also tells Firefox not to use its own DNS over HTTPS (`use-application-dns.net`). Other browsers and apps with DNS over HTTPS built in cannot be seen this way. This is **Force DNS** ([**Services > DNS Resolver**](/manual/services-dns-resolver/)) for every internal network at once. |
| **Keep the records (days)** | 1-730, default 30. Applies to the sites and the DHCP history; older records are removed. |

Takes effect after **Apply**.

> **Public networks:** hotels, cafés and other public networks may be required by law to keep address
> assignments for a set period - in Turkey by law no. 5651. Set **Keep the records** accordingly, and consider
> sending the logs to a syslog server as well ([**System > Settings > Logging**](/manual/system-settings/)).

### Devices

Every device that looked something up in the period: **Device** (host name and MAC address), **Address**, number of
**Sites**, **Lookups** and **Last seen**.

- Period: **Today**, **Last 7 days**, **Last 30 days**, **Last 90 days** or **Last year** (within the retention).
- **All networks** or one; **Search** for an address, name or MAC address.

Click a device to see **its sites**: **Site**, the **Names looked up** in it (for example `www.`, `api.`,
`cdn.`), **Lookups**, **First** and **Last**. The page says which device held the address - *Held by ...* - and
whether other devices held it before in the period.

### Sites

The same the other way round: every site with the number of **Devices**, **Lookups** and **Last seen**. **Search
site** finds one. Click a site to see **which devices** looked it up, with **Lookups**, **First** and **Last**.

Names are grouped into sites by their registrable domain - `www.example.com` and `cdn.example.com` are both
*example.com*, `news.bbc.co.uk` is *bbc.co.uk*.

### DHCP history

Which device (**MAC address**, **Host name**) held each **Address** and when - **From** and **Until**. Search by
**Address** or **MAC address**.

It also covers devices with a fixed address that never ask DHCP: they are recorded from the ARP table.

This is the record to answer *"who had 192.168.20.57 on 3 March at 21:15?"*.

### Typical questions

| Question | Where |
| :--- | :--- |
| A device contacts a suspicious site (an IDS alert, a blocklist hit) - which one? | **Sites** > the site > its devices |
| What does this device do? Is it a camera calling home to a cloud? | **Devices** > the device |
| Who had this address at that time? | **DHCP history**, then the device on **Devices** |
| Which sites use most lookups in the guest network? | **Sites**, filtered by the network |

To block sites or applications, use [**Security > Web Filter**](/manual/firewall-web-filter/) (categories and **Keywords** — note that **Keywords** works even when Web Activity is switched off, watching DNS queries for keywords without recording any browsing history), [**Security > Application Control**](/manual/firewall-application-control/) (per-application and category traffic inspection and blocking), or [**Security > Blocklists**](/manual/firewall-blocklists/) (DNS lists).
