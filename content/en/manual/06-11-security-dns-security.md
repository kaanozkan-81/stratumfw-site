---
title: "Security > DNS Security"
seo_title: "06.11 Security > DNS Security — Stratum FW User Manual"
description: "Checking every DNS lookup on protected networks against threat intelligence before devices connect: threat categories, HaGeZi and NoCoin feeds, Quad9 online check, DoH/DoT bypass blocking, DGA and DNS-tunneling infected device detection, warning page and audited logs."
weight: 611
chapter_num: "06.11"
url: "/manual/security-dns-security/"
aliases:
  - "/manual/06-11-security-dns-security/"
translationKey: "manual-06-11-security-dns-security"
---

**Security > DNS Security** checks every domain name that devices on your protected networks look up against threat intelligence **before** they connect. It works transparently in the background with nothing to install on client devices, and stays **off by default** until you switch it on.

## Threat categories and intelligence sources

Each threat category can be switched on or off independently:

- **Malware, phishing & botnets**
- **Scams & fake shops**
- **Cryptomining**
- **Abused hosting & dynamic DNS**
- **Ads & trackers** *(optional)*

**Commercially clean feeds & memory-aware sizing:** Sources are chosen specifically for open licences permitting commercial product use (**HaGeZi**, `GPL-3.0`; **NoCoin**, `MIT`) and are downloaded automatically by the firewall every **6 hours**:

| Appliance Memory | Loaded Threat List |
| :--- | :--- |
| **6 GB RAM or more** | **Full list** — approximately **850,000** threat domain names *(plan **8 GB RAM** if running alongside [**Security > Anti Virus**](/manual/security-anti-virus/))* |
| **Below 6 GB RAM** | **Standard list** — approximately **290,000** threat domain names |

## Online check with Quad9 (optional)

When **Online check** *(off by default)* is enabled, domain names that appear in none of the local lists are checked live by **Quad9**, a non-profit DNS service combining threat intelligence from more than 20 security partners. **Only the domain name is sent — never which internal device asked.**

## Stop filter bypass, DGA detection and Warning page

- **Stop filter bypass:** Every port-53 DNS query from protected networks is answered by the firewall regardless of which external server a device asks, while known **DNS over HTTPS (DoH)** servers and **DNS over TLS (`port 853`)** are blocked automatically.
- **Infected devices (`DGA` & DNS tunneling):** A device that looks up algorithmically generated names (**DGA**) or tunnels data through DNS is flagged on the **Overview** and reported via [**System > Settings > Notifications**](/manual/system-settings-logging-notifications/). Antivirus and reputation lookups are excluded automatically, and **nothing is cut off**.
- **Warning page:** When the **Block Page CA** ([**System > Certificates**](/manual/system-certificates/)) is installed on client devices, a blocked site displays a clear warning page showing why it was blocked and the kind of threat; without the CA, the domain simply does not resolve.

## Overview, Threat log, Threat sources and Exceptions

- **Overview:** Queries answered, threats blocked, devices that asked for threats, bypass attempts stopped, threats over time and by type, most blocked threats, and devices needing attention.
- **Threat log:** Time-ordered threat detections across protected networks.
- **Threat sources:** Feed status, counts, and **Update now**.
- **Exceptions:** **Never block** / **Always block** lists plus a live domain check tool.
- **Administrator-only & audited:** Because **Overview** and **Threat log** show which device asked for which name, **only administrators can open them, and every look is logged**.
