---
title: "Log & Monitor > Traffic Log"
seo_title: "10.8 Log & Monitor > Traffic Log — Stratum FW User Manual"
description: "Recording every allowed and blocked connection through the firewall via pflow: Overview trends, Live sessions and Open now, glowing World map arcs, Interface flows Sankey diagram, retention and administrator-only audit logging."
weight: 1008
chapter_num: "10.8"
url: "/manual/log-monitor-traffic-log/"
aliases:
  - "/manual/10-08-log-monitor-traffic-log/"
translationKey: "manual-10-08-log-monitor-traffic-log"
---

**Log & Monitor > Traffic Log** records every connection through the firewall — both **allowed** and **blocked** — from the day it is switched on.

## How it works and how to switch it on

- **Opt-in by default:** The Traffic Log is **off** until you switch it on under [**System > Settings > Logging**](/manual/system-settings-logging-notifications/); existing firewalls do not change behavior on upgrade.
- **Native `pf` (`pflow`) with zero payload copying:** `pf` reports each connection when it ends via `pflow`. Nothing is ever copied from the traffic payload itself.
- **DNS-derived sites & apps, RIR countries:** Site and application names come from the DNS answers the firewall gave the devices ([**Services > DNS Resolver**](/manual/services-dns-resolver/)), while countries come from the Regional Internet Registries' (RIR) lists.
- **Retention & disk cap:** Detailed connection records are kept for **30 days** by default (adjustable) within a configured disk limit; **hourly and daily totals** are kept permanently.
- **Administrator-only & audited:** Because the data shows who connected where, **only administrators can open Traffic Log, and every look is logged**.

## The four views

| View | What it shows |
| :--- | :--- |
| **Overview** | Connections, data volume, blocked attempts, attackers, and active devices with trends; connections over time; **top devices** (shown by [**Network User**](/manual/firewall-network-users/), **Active Directory**, or **DHCP** name), **top applications**, **top sites**, **countries** (both traffic destinations and attack origins), what was blocked and by which rule, and interface totals. Time ranges span from **1 hour** to **"since start"**. |
| **Live sessions** | Connections stream onto the screen as they end, while **"Open now"** lists the firewall's currently open connections in real time (including long-running downloads). Filter by action or free text; click any row to open the **detail panel** showing who, where, the application, duration, data transferred, country, and the rule that blocked it. |
| **World map** | Real country outlines with glowing arcs to the countries your traffic goes to and from the countries attacks arrive from. |
| **Interface flows** | An interactive **Sankey diagram** showing where each network's traffic goes: application groups, internal networks, servers behind the firewall, and blocked traffic. |
