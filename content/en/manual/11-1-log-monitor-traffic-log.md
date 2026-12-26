---
title: "Log & Monitor > Traffic Log"
seo_title: "11.1 Log & Monitor > Traffic Log — Stratum FW User Manual"
description: "The Traffic Log records every connection through the firewall: who, where to, when and how much data."
weight: 440
chapter_num: "11.1"
url: "/manual/log-monitor-traffic-log/"
aliases:
  - "/manual/10-08-log-monitor-traffic-log/"
translationKey: "manual-10-08-log-monitor-traffic-log"
---

> **From 0.55.15:** the Traffic Log also shows which rule allowed an open connection.

The Traffic Log records every connection through the firewall: who, where to, when and how much data. Switch it on in **System > Settings > Logging**; it records from that day on.

![Traffic Log overview](/images/manual/v055/tl-overview.png)

**Overview** sums up the period you choose: the devices, applications, sites and countries with the most data, and what was blocked.

**Live sessions** shows connections as they happen. Click a row to see every detail on the right, including the rule that blocked it. **Open now** lists the connections that are open at this moment.

![Live connections](/images/manual/v055/tl-live.png)

**World map** shows the countries of your traffic and of blocked attempts.

![World map](/images/manual/v055/tl-map.png)

**Interface flows** draws where each network's traffic goes.

![Where does each network's traffic go?](/images/manual/v055/tl-flows.png)

> **Note:** Connections are recorded when they end. A large download in progress stays under **Open now** until it is done.

## Details

### How it works and how to switch it on

- **Opt-in by default:** The Traffic Log is **off** until you switch it on under [**System > Settings > Logging**](/manual/system-settings/); existing firewalls do not change behavior on upgrade.
- **Native `pf` (`pflow`) with zero payload copying:** `pf` reports each connection when it ends via `pflow`. Nothing is ever copied from the traffic payload itself.
- **DNS-derived sites & apps, RIR countries:** Site and application names come from the DNS answers the firewall gave the devices ([**Services > DNS Resolver**](/manual/services-dns-resolver/)), while countries come from the Regional Internet Registries' (RIR) lists.
- **Retention & disk cap:** Detailed connection records are kept for **30 days** by default (adjustable) within a configured disk limit; **hourly and daily totals** are kept permanently.
- **Administrator-only & audited:** Because the data shows who connected where, **only administrators can open Traffic Log, and every look is logged**.

### The four views

| View | What it shows |
| :--- | :--- |
| **Overview** | Connections, data volume, blocked attempts, attackers, and active devices with trends; connections over time; **top devices** (shown by [**Network User**](/manual/firewall-network-users/), **Active Directory**, or **DHCP** name), **top applications**, **top sites**, **countries** (both traffic destinations and attack origins), what was blocked and by which rule, and interface totals. Time ranges span from **1 hour** to **"since start"**. |
| **Live sessions** | Connections stream onto the screen as they end, while **"Open now"** lists the firewall's currently open connections in real time (including long-running downloads). Filter by action or free text; click any row to open the **detail panel** showing who, where, the application, duration, data transferred, country, and the rule that blocked it. |
| **World map** | Real country outlines with glowing arcs to the countries your traffic goes to and from the countries attacks arrive from. |
| **Interface flows** | An interactive **Sankey diagram** showing where each network's traffic goes: application groups, internal networks, servers behind the firewall, and blocked traffic. |
