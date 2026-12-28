---
title: "Security > DNS Security"
seo_title: "07.1 Security > DNS Security — Stratum FW User Manual"
description: "DNS Security stops malware, phishing and scam sites before a device connects. Nothing is installed on the devices."
weight: 170
chapter_num: "07.1"
url: "/manual/security-dns-security/"
aliases:
  - "/manual/06-11-security-dns-security/"
translationKey: "manual-06-11-security-dns-security"
---

> **From 0.55.21:** the Blocklists page has been merged into this one. There is one switch each for dangerous sites, attacker addresses and ads, and the firewall chooses the lists. 0.55.27 added the category [Stratum Threat Hunter](/stratum-intel/#hunter), which comes switched off. The screens below are from version 0.55.14.

Before a device connects to a site, it asks for the site's address. DNS Security compares the name with threat lists and stops the connection before it starts if the site is harmful. Nothing is installed on the devices.

![DNS Security overview](/images/manual/v055/dnssec.png)

Switch it on with the switch on the **Protection** tab.

![Protection settings](/images/manual/v055/dnssec-prot.png)

- **Protect these networks:** The networks to protect. When all are selected, new networks join by themselves.
- **Block these threats:** Malware and phishing, scams, cryptomining, abused hosting. Blocking ads is optional.
- **Stop filter bypass:** Prevents devices from getting around the filter with another DNS server or encrypted DNS.
- **Spot infected devices:** Finds devices that ask for random-looking names or leak data through DNS, and tells you. It does not cut them off.
- **Threat list size:** Leave it on **Automatic**; it follows the firewall's memory.

If the **Overview** marks a device as "Possibly infected", scan that device for malware. If a site is blocked by mistake, add it to **Never block** on the **Exceptions** tab. It opens within a minute, without Apply.

## Details

### Threat categories and intelligence sources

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

### Online check with Quad9 (optional)

When **Online check** *(off by default)* is enabled, domain names that appear in none of the local lists are checked live by **Quad9**, a non-profit DNS service combining threat intelligence from more than 20 security partners. **Only the domain name is sent — never which internal device asked.**

### Stop filter bypass, DGA detection and Warning page

- **Stop filter bypass:** Every port-53 DNS query from protected networks is answered by the firewall regardless of which external server a device asks, while known **DNS over HTTPS (DoH)** servers and **DNS over TLS (`port 853`)** are blocked automatically.
- **Infected devices (`DGA` & DNS tunneling):** A device that looks up algorithmically generated names (**DGA**) or tunnels data through DNS is flagged on the **Overview** and reported via [**System > Settings > Notifications**](/manual/system-settings/). Antivirus and reputation lookups are excluded automatically, and **nothing is cut off**.
- **Warning page:** When the **Block Page CA** ([**System > Certificates**](/manual/system-certificates/)) is installed on client devices, a blocked site displays a clear warning page showing why it was blocked and the kind of threat; without the CA, the domain simply does not resolve.

### Overview, Threat log, Threat sources and Exceptions

- **Overview:** Queries answered, threats blocked, devices that asked for threats, bypass attempts stopped, threats over time and by type, most blocked threats, and devices needing attention.
- **Threat log:** Time-ordered threat detections across protected networks.
- **Threat sources:** Feed status, counts, and **Update now**.
- **Exceptions:** **Never block** / **Always block** lists plus a live domain check tool.
- **Administrator-only & audited:** Because **Overview** and **Threat log** show which device asked for which name, **only administrators can open them, and every look is logged**.
