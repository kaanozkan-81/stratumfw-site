---
translationKey: "what-is-stratum-fw"
title: "What is Stratum Firewall (Stratum FW)? A Free FreeBSD Firewall"
date: 2026-11-06
updated: 2026-12-28
description: "What is Stratum Firewall (Stratum FW) and what is it for? The features of this free FreeBSD firewall, the hardware it runs on and how support works."
tags: ["Stratum Firewall", "Stratum FW", "FreeBSD", "Firewall", "free", "AI"]
categories: ["Security", "Product"]
author: "Stratum Security"
---

**Stratum FW** (Stratum Firewall) is a free firewall that stands between your network and the internet and runs on FreeBSD 15.1 and pf. You install it on your own server, network appliance or virtual machine and manage all of it from a web panel.

## What does it do?

- **Separates networks:** VLANs, rules per network, NAT, DHCP and DNS.
- **Stops threats:** DNS Security, Web Filter, Application Control, Intrusion Detection (Suricata), Download Control, Anti Virus and Zero-Day Protection. [The seven layers in detail](/product/security-guard/)
- **Connects remote staff and branches:** OpenVPN and WireGuard, with WireGuard and IPsec between sites.
- **Prepares for failures:** Several internet lines, and [High Availability](/product/features/#high-availability) with two devices.
- **Keeps records:** Traffic Log shows who connected where and when, and which rule blocked a connection.
- **Answers questions:** The [AI Assistant](/product/ai-assistant/) looks at the live state of the device and can prepare a change. The administrator decides whether to apply it.

## Open source or free?

Stratum FW is **free**: there is no licence key, user limit or feature that needs an extra licence. The components underneath, such as FreeBSD, pf, Suricata, Unbound, OpenVPN and WireGuard, are open source. The source code of the panel has not been published, so we do not call the product as a whole open source.

If you need help with installation, migration or maintenance, [get in touch](/support/).

## Who is it for?

We prepared [example networks](/solutions/) for small businesses, organisations with several sites and schools. If you need IPv6 on internal networks or filtering by Active Directory group, look at the [comparison page](/compare/) first: it lists what is not available today.

## How do you try it?

The [live demo](https://demo.stratumfw.com) opens in your browser. To try it in your own environment, [download the installer](/download/) and follow the [installation article](/blog/free-firewall-iso-installation/).
