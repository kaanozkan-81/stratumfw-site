---
title: "Stratum Firewall: Unified Security Menu, DNS Security with DGA Detection, ClamAV Proxy Anti Virus & Smart Apply"
date: 2026-12-15
author: "Stratum Security"
translationKey: "security-menu-dns-security-clamav-antivirus-smart-apply"
description: "Stratum Firewall brings all seven protection engines under a dedicated Security menu, introduces DNS Security (850k threat intelligence domains, privacy-preserving Quad9 online check, DoH/DoT bypass blocking, and DGA/DNS-tunneling detection) and ClamAV proxy Anti Virus (Cisco Talos signatures updated 12x daily), streamlines Apply so the 120-second Keep step is asked only when access can be cut, and adds WAN SSH flood blocking."
lead: "Manage seven security engines from one Security menu, block malware, phishing, scams, and DGA command-and-control at the DNS layer before connections open, scan HTTP/HTTPS downloads in stream with ClamAV, and apply everyday firewall rules immediately without waiting on a Keep countdown."
images: ["/images/security-menu-dns-security-antivirus-architecture.svg"]
tags: ["firewall", "stratum firewall", "freebsd 15.1", "dns security", "clamav", "antivirus", "quad9", "dga", "doh", "cisco talos", "threat intelligence", "ssh security"]
---

![Stratum Firewall Unified Security Menu, DNS Security Threat Intelligence, ClamAV Proxy Anti Virus and Smart Apply Architecture](/images/security-menu-dns-security-antivirus-architecture.svg)

All network threat controls on [Stratum Firewall](https://stratumfw.com/) now live together under a dedicated **`Security`** menu — joined by two major new protection layers (**`Security > DNS Security`** and **`Security > Anti Virus`**), a faster **Smart Apply** workflow that asks for the 120-second **Keep** confirmation only when a change could cut off management access, and automatic **WAN SSH flood blocking**.

Administrator guides are live in [Chapter 06.11 — Security > DNS Security](/manual/security-dns-security/), [Chapter 06.12 — Security > Anti Virus](/manual/security-anti-virus/), [Chapter 06.9 — Security > Download Control](/manual/firewall-download-control/), [Chapter 01 — Introduction](/manual/introduction/), [Chapter 09.1 — Admin Access & SSH](/manual/system-settings-general-access/), and the [Download & Release Archive](/download/#changelog).

### 1. Security in One Place: The New `Security` Menu

**DNS Security**, **Web Filter**, **Application Control**, **Anti Virus**, **Download Control**, **Intrusion Detection**, and **Blocklists** are now organized together under the top-level **`Security`** menu (keeping all existing page layouts and URLs intact).

### 2. New: `Security > DNS Security` — Pre-Connection Threat Intelligence & DGA Detection

Every domain looked up by devices on your protected networks is checked against continuously updated threat intelligence **before** a connection is opened — with nothing to install on client devices:

- **Five toggleable threat categories:** **Malware, phishing & botnets** · **Scams & fake shops** · **Cryptomining** · **Abused hosting & dynamic DNS** · **Ads & trackers** *(optional)*.
- **Commercially clean feeds & RAM-aware list sizing:** Curated from openly licensed feeds (**HaGeZi**, `GPL-3.0`; **NoCoin**, `MIT`) and updated automatically every **6 hours**. Appliances with **6 GB or more RAM** load the **full list (~850,000 names)**, while smaller systems load the **standard list (~290,000 names)**.
- **Privacy-first `Online check` via Quad9 *(optional, off by default)*:** Domains absent from local lists can be checked live against **Quad9** (aggregating threat intelligence from 20+ security partners). Only the domain name is queried — **never which internal device asked**.
- **Stop filter bypass (`DoH` & `DoT`):** Protected networks have all port-53 DNS answered by the firewall regardless of which external server a device targets, while known **DNS over HTTPS (DoH)** endpoints and **DNS over TLS (`port 853`)** are blocked automatically.
- **Infected-device detection (`DGA` & DNS tunneling):** Devices querying algorithmically generated domains (**DGA**) or tunneling data over DNS are flagged on the **Overview** and reported via notifications (excluding legitimate antivirus/reputation lookups, without cutting the device off).
- **Warning page & audited governance:** With the **Block Page CA** installed, blocked sites display an explanatory threat warning page; otherwise they fail to resolve cleanly. Because **Overview** and **Threat log** show which device queried which domain, **only administrators can open them and every view is logged** — alongside **Threat sources** (*Update now*) and **Exceptions** (*never / always block* + domain tester).

### 3. New: `Security > Anti Virus` — In-Stream ClamAV Proxy Scanning

Working alongside **Download Control**'s HTTP/HTTPS proxy, **Security > Anti Virus** scans downloaded files with **ClamAV** before devices receive them:

| Capability | Operational Behaviour |
| :--- | :--- |
| **Enforcement Modes** | **Block** (replaces the infected download with a browser warning page naming the detected virus) or **Only record it** (delivers the file while logging the detection) |
| **Scanned Types & Size Cap** | Scans **programs, scripts, archives, and documents** by default (customizable) up to **25 MB** (adjustable up to **100 MB**); larger files pass straight through without holding up big downloads |
| **Cisco Talos Signatures** | Official ClamAV (**Cisco Talos**) signatures updated **12 times a day** and held in memory (~**1.3 GB** RAM) for low-latency scanning |
| **Fail-Open Continuity** | If the scanner is busy or unavailable, files are handed on uninterrupted so the proxy never breaks downloads; serves as a network layer alongside endpoint antivirus |

### 4. Smart Apply, Cleaner Port Selectors & WAN SSH Flood Protection

- **Keep step only when access is at risk:** The 120-second **Keep changes** countdown now runs **only** for changes that could cut management access or alter core system plumbing — **interfaces, VLANs, virtual IPs, gateways, routes, admin access, system settings, tuning, the anti-lockout rule, and updates** (indicated clearly on the apply bar). Everyday firewall rules and security policies apply **at once**, reverting automatically if any validation or activation step fails.
- **Exclusive port lists:** A physical port or VLAN already assigned to one interface is no longer offered to other interfaces in port dropdowns.
- **WAN SSH flood shield & Cloud Edition SSH:** When SSH is enabled on WAN, any source opening **more than 10 concurrent SSH connections** or **more than 8 per minute** is blocked across **all WAN ports for 1 hour** without affecting other addresses. On **Stratum FW Cloud Edition**, first boot also opens WAN SSH (`port 22`) for `root` with the platform's password and SSH public keys.
- **Operational hardening:** **Download Control** verifies Squid log/`pid` directory ownership before every start and reports startup failures directly on Apply; system updates also restart the **Traffic Log collector**, **block page server**, and **download checker** cleanly with the updated code. *(Both DNS Security and Anti Virus remain off until enabled; plan **8 GB RAM** when running both the full 850k DNS Security list and ClamAV Anti Virus.)*

### Upgrade Today

Upgrade any Stratum Firewall appliance in one click under **`System > Update`** (`stratum-update run`) with automatic OpenZFS Boot Environment rollback protection, or browse the complete release history on [Download](/download/#changelog).
