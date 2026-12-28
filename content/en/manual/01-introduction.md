---
title: "What is Stratum FW?"
seo_title: "01 What is Stratum FW? — Stratum FW User Manual"
description: "Stratum FW is a firewall and router operating system that sits between your network and the internet."
weight: 10
chapter_num: "01"
url: "/manual/introduction/"
aliases:
  - "/manual/00-introduction/"
  - "/manual/01-introduction/"
translationKey: "manual-00-introduction"
---

Stratum FW is a firewall and router operating system that sits between your network and the internet. You install it on a computer, a server, a network appliance or a virtual machine. Every device in your office reaches the internet through it, and it meets every connection that arrives from outside.

Everything is managed from a web panel. You do not need to know the command line. It is free to use: there is no subscription, no licence key and no feature that needs an extra licence.

## What does it do?

| You need to | Stratum FW gives you |
| :--- | :--- |
| Share an internet connection | DHCP, DNS, automatic NAT, several internet lines with failover |
| Keep networks apart | VLANs, interface groups, firewall rules per network |
| Stop harmful sites | DNS Security, blocklists, Web Filter |
| Stop harmful files | Anti Virus, Zero-Day Protection, Download Control |
| See and stop attacks | Intrusion Detection (Suricata) |
| Control applications | Application Control: WhatsApp, YouTube, VPNs, remote desktop and more |
| Work remotely, connect branches | OpenVPN, WireGuard, IPsec |
| Offer guest internet | Captive Portal, bandwidth limits |
| Keep running when a device fails | High Availability: two devices work as one firewall |
| Understand what is going on | Traffic Log, reports, notifications and the AI Assistant |

## What runs underneath?

Stratum FW is built on **FreeBSD 15.1** and its packet filter, **pf**. It uses Unbound for DNS, dnsmasq for DHCP, Suricata for intrusion detection and ClamAV for virus scanning. The system is installed on **ZFS**, so a copy of the whole system is taken before every update and you can go back to it whenever you like.

### Components

| Job | Component |
| :--- | :--- |
| Packet filter, NAT, policy routing | FreeBSD **pf** |
| Bandwidth limits | FreeBSD **dummynet** |
| DNS resolver, DNS blocklists, Web Filter | **Unbound** (or dnsmasq) |
| DHCP server | **dnsmasq** |
| Remote-access VPN | **OpenVPN** and kernel **WireGuard** |
| Site-to-site VPN | **IPsec** (strongSwan) and **WireGuard** |
| Intrusion detection and prevention | **Suricata** |
| Download Control web proxy | **Squid** (port `3128` + magic-byte file checker) |
| Application control and DPI | **stratum-dpi** (nDPI in a FreeBSD Capsicum sandbox) |
| PPPoE | **mpd5** |
| The web panel | **nginx** in front of a Python (FastAPI) application |

## How to read this manual

The manual follows the panel's menu, from the Dashboard to the AI Assistant. For each page it explains what the page is for, how to use it and what to watch out for. If you are in a hurry, go straight to [Common tasks](/manual/common-tasks/).

Buttons, fields and pages are written the way you see them on the screen. **Firewall > Rules** means: open **Firewall** in the menu on the left, then **Rules**.

> **Note:** This manual describes Stratum FW 0.55.14. The screenshots come from the real panel; the devices and addresses in them are examples.
