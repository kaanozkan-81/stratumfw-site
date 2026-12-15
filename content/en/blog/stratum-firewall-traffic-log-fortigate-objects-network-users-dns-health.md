---
title: "Stratum Firewall: Traffic Log with World Map & Sankey Flows, Unified Ports, FortiGate-Style Objects, Per-User Web Filtering & DNS Health Check"
date: 2026-12-15
author: "Stratum Security"
translationKey: "traffic-log-fortigate-objects-network-users-dns-health"
description: "Driven by customer and partner field requests, Stratum Firewall introduces Log & Monitor > Traffic Log (Overview, Live sessions, World map, Interface flows Sankey), a unified Sophos-style Interfaces & VLANs screen (Port0, Port1 VLAN 10), FortiGate-style firewall objects and service groups, per-user Web Filtering with agentless WinRM Active Directory preview, and a DNS Resolver health check."
lead: "Inspect every allowed and blocked connection through native pflow telemetry, manage ports and VLANs on a single Port0/Port1 screen, write clean rules with FortiGate-style objects and built-in service groups, apply per-user Web Filter policies, and diagnose upstream DNS issues automatically."
images: ["/images/traffic-log-objects-users-architecture.svg"]
tags: ["firewall", "stratum firewall", "freebsd 15.1", "traffic log", "pflow", "sankey", "interfaces", "vlan", "fortigate objects", "network users", "active directory", "winrm", "web filter", "dnssec"]
---

![Stratum Firewall Traffic Log, FortiGate-Style Objects, Unified Interfaces, Network Users and DNS Health Architecture](/images/traffic-log-objects-users-architecture.svg)

Shaped directly by field requests from customers and partners, the latest signed [Stratum Firewall](https://stratumfw.com/) update delivers a brand-new **Traffic Log**, a unified **Sophos-style Interfaces & VLANs** screen, **FortiGate-style firewall objects and built-in service groups**, **per-user and per-group Web Filtering** (with an agentless **Active Directory** sign-in preview), a **DNS Resolver health check**, and a cleaner **tree navigation menu**.

Step-by-step administrator documentation is live in [Chapter 10.8 — Log & Monitor > Traffic Log](/manual/log-monitor-traffic-log/), [Chapter 06.10 — Firewall > Network Users](/manual/firewall-network-users/), [Chapter 05.1 — Interfaces](/manual/interfaces-assignments/), [Chapter 06.1 — Firewall > Rules](/manual/firewall-rules/), [Chapter 07.3 — Services > DNS Resolver](/manual/services-dns-resolver/), and the [Download & Release Archive](/download/#changelog).

### 1. New: Traffic Log (`Log & Monitor > Traffic Log`)

Once enabled under **System > Settings > Logging**, **Log & Monitor > Traffic Log** records every connection through the firewall — both allowed and blocked — without copying anything from the traffic payload itself:

- **Overview (`1 hour` to `"since start"`):** Tracks connections, data volume, blocked attempts, attackers, and active devices with trend indicators; time-series connection charts; top devices (labeled automatically by **Network User**, **Active Directory**, or **DHCP** name), top applications, top sites, countries (traffic and attacks), what was blocked and by which rule, and interface breakdowns.
- **Live sessions & `"Open now"`:** Connections stream in as they finish, while **"Open now"** inspects the firewall's currently open connections in real time (including long-running downloads). Filter by action or free text, and click any entry for a detail drawer showing who, where, the application, duration, data transferred, country, and the blocking rule.
- **World map & Interface flows (Sankey):** Real country outlines render glowing arcs to destination countries and from attacking countries, paired with an interactive **Sankey diagram** mapping how each network's traffic flows toward application groups, internal networks, internal servers, or blocked rules.
- **Zero payload inspection & audited privacy:** `pf` reports each connection at completion via `pflow`; site and application names come from the DNS answers the firewall gave devices, and countries come from Regional Internet Registry (RIR) lists. Detailed records are retained for **30 days** (adjustable within a disk cap) while hourly and daily totals are kept permanently. Because the log shows who connected where, **only administrators can open it, and every look is logged**.

### 2. Sophos-Style Unified Interfaces & Clean Port Naming

Interfaces and VLANs now live together on **one unified screen**:

- **Human-readable port names:** Physical ports are named **`Port0`**, **`Port1`**, **`Port2`**, … and VLANs display clearly as **`"Port1 VLAN 10"`** — eliminating raw kernel driver names (`igb0`) and generic slot labels (`OPT1`) from the panel.
- **True physical & VLAN link state:** A physical port without a cable shows **`Down`**, and a VLAN that has carried no traffic for **2 minutes** also reports **`Down`** so trunk or switch-tag mismatches stand out immediately.

### 3. FortiGate-Style Firewall Objects, Built-In Services & Live Hover Cards

Writing and auditing policies under **Firewall > Rules** is faster and cleaner:

| Capability | How It Simplifies Rule Management |
| :--- | :--- |
| **Interface Address Objects** | Automatic FortiGate-style address object per interface subnet (such as **`"LAN address"`**) that follows the interface automatically whenever its subnet changes |
| **Built-In Services & Groups** | Ready-to-use services (**`HTTP`**, **`HTTPS`**, **`DNS`**, **`SSH`**, **`RDP`**, **`SMB`**, …) and service groups (**`Web Access`**, **`Email Access`**, **`Windows AD`**, **`Remote Access`**) selectable directly in rules |
| **Rule Summary Hover Card** | Hovering any **`Pass`** or **`Block`** badge reveals live hits, packets, bytes transferred, and currently open connections for that rule |
| **Broadcast / Multicast Control** | Per-interface broadcast and multicast rule configurable as **`Block`** *(default)*, **`Pass`**, or **off** |

### 4. Network Users, Per-User Web Filtering & Agentless Active Directory Preview

- **`Firewall > Network Users` & Per-User Web Filter:** Group workstations, phones, and IoT endpoints into named **users** and **groups** by IP or MAC address, and target **Firewall > Web Filter** policies directly at specific users or groups.
- **Preview — Agentless Active Directory Sign-Ins (`WinRM`):** Stratum FW can read who signed in on which domain computer directly from the Windows Domain Controller over **encrypted WinRM**, with **nothing installed on the controller** and a guided step-by-step **Test connection** check (Web Filter policy targeting for AD users and groups arrives in the next release).

### 5. DNS Resolver Health Check & Tree Navigation Menu

- **Actionable DNS diagnostics:** Whenever names cannot be resolved, **Services > DNS Resolver** and the panel's notification alerts explain the exact cause — **DNSSEC failing upstream**, **DNS intercepted or blocked by the upstream network**, **upstream servers not answering**, or **no internet** — along with what to do.
- **Tree menu & conservative defaults:** The panel sidebar is now organized as a clean collapsible **tree** where clicking the **Stratum FW logo** opens the **Dashboard**. Both **Traffic Log** and **Active Directory** stay off until you switch them on, so existing firewalls upgrade with zero unexpected behavior changes.

### Upgrade Today

Update any deployed Stratum Firewall in one click under **`System > Update`** (`stratum-update run`) with automatic OpenZFS Boot Environment rollback protection, or review the complete release history on [Download](/download/#changelog).
