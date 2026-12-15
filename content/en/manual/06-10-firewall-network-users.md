---
title: "Firewall > Network Users"
seo_title: "06.10 Firewall > Network Users & Active Directory Preview — Stratum FW User Manual"
description: "Defining users and device groups by IP or MAC address, targeting Web Filter policies at individual users or groups, naming devices across Traffic Log, and agentless Active Directory sign-in tracking over encrypted WinRM."
weight: 610
chapter_num: "06.10"
url: "/manual/firewall-network-users/"
aliases:
  - "/manual/06-10-firewall-network-users/"
translationKey: "manual-06-10-firewall-network-users"
---

**Firewall > Network Users** lets you name the people and groups behind the devices on your networks — by IPv4 address or by MAC address — so policies and logs speak in people and teams rather than raw addresses.

## Users and groups of devices

- **Users:** Map one or more devices (for example a laptop's MAC address and a workstation's static IP) to a single named person.
- **Groups:** Collect users or devices into teams or roles — such as *Accounting*, *Teachers*, *Kiosks* or *Managers*.
- **Readable reports everywhere:** Once defined, the user name appears automatically in [**Log & Monitor > Traffic Log**](/manual/log-monitor-traffic-log/) (ahead of DHCP host names) so top-device charts and live session details identify who generated the traffic.

## Per-user and per-group Web Filter policies

Policies under [**Firewall > Web Filter**](/manual/firewall-web-filter/) can target a **Network User** or a **Group** directly, not only an entire interface. That makes it straightforward to give a department or specific staff members tailored site-category access on a shared LAN without moving them onto a separate VLAN.

## Active Directory sign-ins (Preview)

Stratum FW includes an opt-in **Active Directory** integration preview (**off by default** until switched on):

- **Agentless over encrypted WinRM:** The firewall reads who signed in on which domain-joined computer directly from your Windows Domain Controller over **encrypted WinRM** — **nothing is installed on the domain controller**.
- **Step-by-step `Test connection`:** Built-in connection verification walks through reachability, encrypted WinRM authentication, and sign-in event reading step by step so setup problems are easy to fix.
- **Visible in Traffic Log today, Web Filter policies next:** Active Directory user names enrich device identification in [**Log & Monitor > Traffic Log**](/manual/log-monitor-traffic-log/) right away; targeting **Web Filter** policies directly at Active Directory users and groups arrives in the next release.
