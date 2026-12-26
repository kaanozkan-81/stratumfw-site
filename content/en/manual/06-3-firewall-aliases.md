---
title: "Firewall > Aliases"
seo_title: "06.3 Firewall > Aliases — Stratum FW User Manual"
description: "An alias is a name for a group of addresses or ports. You use the name in rules, and when you change the list, every rule that uses it follows."
weight: 120
chapter_num: "06.3"
url: "/manual/firewall-aliases/"
aliases:
  - "/manual/06-03-firewall-aliases/"
translationKey: "manual-06-03-firewall-aliases"
---

> **From 0.55.15:** country lists have a page of their own: **Firewall > Countries**. The screens below are from version 0.55.14.

An alias is a name for a group of addresses or ports. You use the name in rules, and when you change the list, every rule that uses it follows.

![Aliases](/images/manual/v055/aliases.png)

| Type | Example |
| :--- | :--- |
| **Hosts** | Single addresses: `192.168.1.10` |
| **Networks** | Networks: `10.0.0.0/8` |
| **Ports** | `443` or `8000:8010` |
| **Host names** | `update.example.com`; the firewall looks it up every 5 minutes |
| **Countries** | All addresses of a country |
| **Service**, **Service group** | Your own services, for example TCP 8080, or several services together |

Every internal network has a ready-made alias such as "LAN address". It follows the network when its address changes.

## Details

### Alias types

The firewall keeps **Host names** and **Countries** up to date by itself:

- **Host names** are resolved by the firewall every 5 minutes. An address stays in the alias for an hour after it
  was last seen, so services whose addresses rotate (cloud services, CDNs) keep working. Up to 200 names per
  alias.
- **Countries** contain all address blocks registered to those countries, from the five regional internet
  registries (ARIN, RIPE NCC, APNIC, LACNIC, AFRINIC), updated every week. No account or licence key is needed.
  Up to 100 countries per alias.

**Update now** on the list refreshes the host names and countries at once - for example right after you created
such an alias.

### Typical aliases

| Alias | Type | Use |
| :--- | :--- | :--- |
| `RFC1918` | Networks: `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16` | *Reject guests to RFC1918* - keeps a network away from all internal networks, including ones added later. |
| `Office_IPs` | Hosts or networks: the public addresses of your offices and partners | The allowed source of port forwards and WAN rules for remote desktop, SSH, cameras. |
| `Web_Ports` | Ports: `80`, `443` | One rule for web traffic instead of two. |
| `Turkiye` | Countries: Türkiye | *Only Türkiye may reach the booking server's port forward*: the alias as the forward's allowed source. |
| `Backup_Server` | Host names: `backup.example.com` | A rule that follows the server when its address changes. |

> **Tip:** Country aliases are a coarse filter - an attacker can use a server in any country, and some legitimate
> users travel. Use them to cut down noise and exposure, not as the only protection of a service.

### Change, rename or delete

- **Rename:** changing the name updates every rule and NAT entry that uses the alias.
- **Type:** cannot be changed while the alias is in use - *The type of an alias that is in use cannot be changed.*
- **Delete:** an alias in use cannot be deleted; the panel lists where it is used, for example *Alias Office_IPs is
  in use: WAN rule #2, Port forward #1*. The edit page shows the same list under **Used by**.
