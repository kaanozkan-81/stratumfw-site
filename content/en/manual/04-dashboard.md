---
title: "Dashboard"
seo_title: "04 Dashboard — Stratum FW User Manual"
description: "The Control center opens after you sign in and shows the state of your firewall at a glance. It refreshes itself every few seconds."
weight: 40
chapter_num: "04"
url: "/manual/dashboard/"
aliases:
  - "/manual/04-dashboard/"
translationKey: "manual-04-dashboard"
---

The **Control center** opens after you sign in and shows the state of your firewall at a glance. It refreshes itself every few seconds. Most cards are links to the page behind them.

![The Control center](/images/manual/v055/dashboard.png)

The two labels at the top right are the shortest summary. One says whether the version is up to date, the other gives the overall state: **All systems normal**, **Check the warnings** or **Attention needed**.

| Section | What it shows |
| :--- | :--- |
| **High Availability** | With two devices: both firewalls, which one is working and whether the other is ready |
| **System** | Processor, memory, bandwidth, open connections, services and ports |
| **Threat protection** | Viruses, suspicious files, blocked DNS threats and attacks in the last 24 hours |
| **Traffic insight** | Visited sites, application categories, blocked connections and the most blocked sources |
| **User & device insights** | Active devices, devices that look infected, VPN users, blocked sign-ins |
| **Active firewall rules** | How many rules are in use and which ones match most |
| **WAN traffic** | Internet traffic of the last hour |
| Right column | Latest messages, VPN connections, WAN state, version, temperature and last backup |

The card of a feature that is off has a **Switch it on** link that opens the feature's page.

**Notifications** are behind the bell at the top right: a WAN line going down, blocked sign-ins, a new version, a failed backup and similar events. Each user marks or clears their own list.
