---
title: "Stratum Firewall: Native Stratum Hotspot Captive Portal, WAN IPv6 over PPPoE & Cloud Edition"
date: 2026-12-12
author: "Stratum Security"
translationKey: "cloud-edition-wan-ipv6-stratum-hotspot"
description: "Stratum Firewall adds drop-in Stratum Hotspot captive portal compatibility (MAC sign-in and 5651 UDP 5514 connection logging), closed-by-default WAN IPv6 including IPv6 over PPPoE (DHCPv6, SLAAC, Static, RFC 7217), and Stratum FW Cloud Edition with zero-touch config-drive provisioning and 22 JSON agent operations."
lead: "Stand in directly for a MikroTik router in front of Stratum Hotspot with MAC authentication and 5651 connection logs, negotiate WAN IPv6 over fibre PPPoE without touching IPv4, and deploy zero-touch cloud firewalls via PlusClouds config drives."
images: ["/images/cloud-ipv6-hotspot-architecture.svg"]
tags: ["firewall", "stratum firewall", "freebsd 15.1", "stratum hotspot", "captive portal", "5651", "ipv6", "pppoe", "dhcpv6", "cloud edition", "plusclouds"]
---

![Stratum Firewall Hotspot Captive Portal, WAN IPv6 over PPPoE and Cloud Edition Architecture](/images/cloud-ipv6-hotspot-architecture.svg)

Three major capabilities are now available across the signed [Stratum Firewall](https://stratumfw.com/) update channels — bringing native **Stratum Hotspot** gateway parity to **Services > Captive Portal**, closed-by-default **WAN IPv6** (including bridge-mode **PPPoE** fibre lines), and a dedicated **Stratum FW Cloud Edition** built for cloud orchestrators.

Full operational guidance is available in [Chapter 07.6 — Services > Captive Portal](/manual/services-captive-portal/), [Chapter 05.1 — Interfaces > Assignments](/manual/interfaces-assignments/), [Chapter 03 — Installation](/manual/installation/), the [Stratum Hotspot Documentation](/hotspot/), and the [Download & Release Archive](/download/#changelog).

### 1. Captive Portal: Native Stratum Hotspot & MikroTik RADIUS Compatibility

**Services > Captive Portal** can now stand right in front of [**Stratum Hotspot**](https://hotspot.stratumfw.com) (or any RADIUS hotspot platform built for MikroTik RouterOS) with **zero server-side changes**:

- **Sign in devices by their MAC address:** When *"Sign in devices by their MAC address"* is enabled on a zone, devices listed in the RADIUS server's allowed MAC list (including headless printers, smart TVs, and IoT terminals that never open a browser) connect automatically without seeing the sign-in screen. Just as on MikroTik, the MAC address (`AA:BB:CC:DD:EE:FF`) is sent as both user name and password; refused MAC addresses are retried after 5 minutes, and unanswered ones after 1 minute.
- **5651 connection log (`UDP 5514`):** Every connection opened by a signed-in device can be streamed to a syslog server (on Stratum Hotspot: UDP port `5514`) in the exact MikroTik firewall-log line format its collector expects — timestamp, device, interface, protocol, inside address and port, MAC address, destination address and port. Repeated first packets of the same connection are logged once, capped at `3000` records per second.
- **Per-zone Hotspot name & dual rate-limit formats:** `Called-Station-Id` can be customized per zone (defaulting to the zone's name), and RADIUS bandwidth limits are applied automatically in both `WISPr-Bandwidth-Max-Up/Down` and `Mikrotik-Rate-Limit` formats.
- **Closed-interface guard:** Because every new interface starts closed by default, **Services > Captive Portal** proactively warns whenever an interface assigned to a zone has no pass rule yet.

### 2. WAN IPv6 & IPv6 over PPPoE — Closed by Default

**Interfaces > WAN** introduces a dedicated **IPv6 configuration** section covering both Ethernet/VLAN WANs and bridge-mode fibre **PPPoE** sessions:

| Mode | Capabilities & Operational Behaviour |
| :--- | :--- |
| **DHCPv6** | Requests an IPv6 address (optional) and a delegated prefix (`/48` to `/64`, typically `/56` or `/60`) from the ISP; supported on both standard WANs and **PPPoE** (`IPv6CP`) |
| **SLAAC** | Configures the WAN IPv6 address from upstream router advertisements; supported on both standard WANs and **PPPoE** (`IPv6CP` + stable `RFC 7217` private addresses) |
| **Static** | Fixed global IPv6 address with a global or `fe80::` link-local gateway (non-PPPoE WANs) |
| **None** *(default)* | Leaves IPv6 completely disabled, preserving legacy IPv4-only behaviour |

- **Strict security isolation:** Even with WAN IPv6 enabled, Stratum FW drops all unsolicited inbound IPv6 traffic except link-local neighbour discovery/router advertisements, DHCPv6 replies, ICMPv6 path-MTU errors, optional WAN ping, and outbound sessions opened by the firewall itself. The web panel, SSH, and internal services remain unreachable over IPv6, internal networks remain IPv4, and IPv6 forwarding stays off.
- **Isolated `dhcpcd` & non-disruptive apply:** The `dhcpcd` client operates strictly on the WAN for IPv6 only — never touching IPv4, `resolv.conf`, the host name, or NTP. Updating IPv6 settings on an Ethernet WAN keeps active IPv4 connections up without restarting the link, and moving a DHCP WAN across virtual NICs (KVM, XenServer, cloud images) automatically ensures the DHCPv4 client is running.

### 3. Stratum FW Cloud Edition & PlusClouds Orchestration

**Stratum FW Cloud Edition** ships as its own cloud installer image (`stratum-fw-cloud-<version>-amd64.iso`) paired with a dedicated signed update channel:

- **10-second zero-touch install & config-drive sync:** Boots into a 10-second automatic disk installation (`Enter` opens the menu instead, and existing Stratum FW disks are never overwritten), skips the interactive setup wizard, and configures WAN (DHCP) plus internal LAN/OPT interfaces (address, prefix, MTU, and DHCP server), host name, and `admin` password at every start by reading the platform's config drive (`cidata`, `pc-meta-data.json`) matched by MAC address — without overwriting customer rules, NAT, VPN, or DHCP customizations, and without holding up DHCP/DNS services at first boot.
- **22 `stratum.*` JSON operations & `plusclouds-agent`:** Managed without web sign-in via 22 structured JSON operations (state, sync, firewall rules, port forwards, DHCP & static mappings, OpenVPN users with `.ovpn` profiles, WAN panel access, and password rotation), backed by the self-healing `plusclouds-agent` daemon (`github.com/kaanozkan-81/stratum.agent`) and clean golden-image sealing (`stratum-cloud seal --yes --poweroff`).

### Upgrade Today

Update any deployed Stratum Firewall in one click under **`System > Update`** (`stratum-update run`) with automatic OpenZFS Boot Environment rollback safety, review the complete release history on [Download](/download/#changelog), or explore [PlusClouds Cloud Infrastructure](/plusclouds/).
