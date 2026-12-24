---
title: "Firewall > Network Users"
seo_title: "06.4 Firewall > Network Users — Stratum FW User Manual"
description: "Describe people and groups by their devices (IP or MAC address) and give them their own Web Filter policy."
weight: 130
chapter_num: "06.4"
url: "/manual/firewall-network-users/"
aliases:
  - "/manual/06-10-firewall-network-users/"
translationKey: "manual-06-10-firewall-network-users"
---

Here you describe a person by their devices (IP or MAC address). You can then give a Web Filter policy to that person or their group instead of a whole network. Accounting, for example, can have a different filter from the rest of the office.

![A user and their devices](/images/manual/v055/netusers.png)

The **Active Directory** tab reads from your domain controller which Windows user is signed in on which computer. Nothing is installed on the server. It currently shows the sign-ins; filtering by AD group is not part of this version.

> **Note:** Phones may use a random MAC address for each Wi-Fi network. Enter the one the phone shows for this network.

## Details

### Users and groups of devices

- **Users:** Map one or more devices (for example a laptop's MAC address and a workstation's static IP) to a single named person.
- **Groups:** Collect users or devices into teams or roles — such as *Accounting*, *Teachers*, *Kiosks* or *Managers*.
- **Readable reports everywhere:** Once defined, the user name appears automatically in [**Log & Monitor > Traffic Log**](/manual/log-monitor-traffic-log/) (ahead of DHCP host names) so top-device charts and live session details identify who generated the traffic.

### Per-user and per-group Web Filter policies

Policies under [**Security > Web Filter**](/manual/firewall-web-filter/) can target a **Network User** or a **Group** directly, not only an entire interface. That makes it straightforward to give a department or specific staff members tailored site-category access on a shared LAN without moving them onto a separate VLAN.

### Active Directory sign-ins

Stratum FW includes an opt-in **Active Directory** integration (**off by default** until switched on):

- **Agentless over encrypted WinRM:** The firewall reads who signed in on which domain-joined computer directly from your Windows Domain Controller over **encrypted WinRM** — **nothing is installed on the domain controller**.
- **Step-by-step `Test connection`:** Built-in connection verification walks through reachability, encrypted WinRM authentication, and sign-in event reading step by step so setup problems are easy to fix.
- **Visible in the Traffic Log:** Active Directory user names appear next to the devices in [**Log & Monitor > Traffic Log**](/manual/log-monitor-traffic-log/). Web Filter policies by AD user or group are not part of this version.
