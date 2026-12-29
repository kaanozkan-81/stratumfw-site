---
title: "Interfaces > Interfaces & VLANs"
seo_title: "05.1 Interfaces > Interfaces & VLANs — Stratum FW User Manual"
description: "Ports, VLANs and the networks on them are on one screen. VLANs are listed under their port; the + sign opens them."
weight: 50
chapter_num: "05.1"
url: "/manual/interfaces-assignments/"
aliases:
  - "/resources/documentation/network-basics/"
  - "/manual/interfaces-vlans/"
  - "/manual/05-02-interfaces-vlans/"
  - "/manual/05-01-interfaces-assignments/"
translationKey: "manual-05-01-interfaces-assignments"
---

Ports, VLANs and the networks on them are on one screen. VLANs are listed under their port; the **+** sign opens them.

![Ports, VLANs and their link state](/images/manual/v055/if-list.png)

- The **Link** column shows the real state. A port without a cable is **Down**.
- To move an interface to another port, choose the new one under **Network port** and press **Save port changes**. The address, rules, DHCP and the VLANs on that port move together.
- The pencil opens the interface's settings.

### Interface settings

![The settings of an internal network](/images/manual/v055/if-edit.png)

**Interface type** says what kind of network it is. **WAN** is an internet line, **LAN** is an internal network with its own devices.

| IPv4 setting | When to choose it |
| :--- | :--- |
| **Static** | You type the address: internal networks and lines with a fixed IP |
| **DHCP** | The address comes from the other side by itself |
| **PPPoE** | The firewall signs in to the provider on a fibre or DSL line (modem in bridge mode) |
| **None** | The port itself has no address, for example when it only carries VLANs |

> **Note:** Every internal network you add starts closed. Its devices reach nothing until you add a rule that allows it.

> **Note:** IPv6 is currently available only on the main WAN and only for the firewall itself. IPv6 traffic of internal networks is blocked.

### Adding a VLAN

1. Press **Add VLAN**.
2. Choose the port that goes to the switch, enter the **VLAN tag** you set on the switch and save.
3. On the page that opens, choose the type **LAN**, enter the address (for example `192.168.20.1/24`) and save.
4. Switch on DHCP for this network in **Services > DHCP Server**.
5. Open the network's tab in **Firewall > Rules** and press **Allow internet access**.
6. Press **Apply changes**.

The switch port must be a *trunk* that carries the same VLAN number.

![Editing a VLAN](/images/manual/v055/vlan-edit.png)

## Details

### Interface fields

Click the pencil on an interface to open its settings.

| Setting | Meaning |
| :--- | :--- |
| **Description** | The name shown everywhere in the panel, up to 40 characters, for example *Guests* or *Fibre*. |
| **Status** | **Interface is enabled**. A disabled interface keeps its settings but carries no traffic; its rules and DHCP server are not used. The WAN is always enabled. |
| **IPv4 configuration** | How the interface gets its address - see below. |
| **MTU** | The largest packet size on this network. Empty means the default: 1500, or 1492 for PPPoE. Allowed: 576 to 9216. Change it only for a reason - a provider's instruction, or jumbo frames on a storage network whose switches support them. |

**IPv4 configuration:**

| Type | Settings | Notes |
| :--- | :--- | :--- |
| **Static** | **IPv4 address / prefix** - the firewall's own address in this network, for example `192.168.20.1/24` (the prefix must be /30 or shorter); for a WAN also the **Gateway**, the provider's router, inside that network. | The usual choice for internal networks. |
| **DHCP** | None. | The address comes from another DHCP server. On an additional WAN, the gateway of its lease is used for failover, replies and policy routing; it never takes over the default route or the DNS servers by itself. |
| **PPPoE** | **Username**, **Password**, **Service name** (only when the provider asks). | WAN type only. The connection appears as a separate `pppoe` interface; rules and NAT follow it. The password is kept in a root-only file and never shown again - leave the field empty to keep it. |
| **None** | None. | No address: for a port that only carries VLANs, or one you prepare for later. |

#### When the network of an interface changes

Changing the address of an internal interface to another network carries its DHCP settings along:

- If the DHCP range no longer fits, it is moved to the new network (to `.100 - .199` in a /24) and the panel says
  so.
- Static DHCP mappings keep their host part (`192.168.1.50` becomes `192.168.20.50`). If a mapping cannot be
  moved, the change is refused - edit or remove the mapping on **Services > DHCP Server** first.
- If the interface no longer has a static address, its DHCP server is switched off.

Firewall rules that use the network of an interface (for example *GUESTS*) follow the new network automatically. Rules or aliases with the
old addresses written out by hand have to be changed by hand.

### IPv6 configuration on the WAN (Ethernet & PPPoE)

The WAN's settings page includes an **IPv6 configuration** section so the firewall itself can connect over IPv6 on fibre, cable, and bridge-mode **PPPoE** lines while keeping every internal network strictly IPv4:

| Mode | Settings & Supported WAN Types | Notes |
| :--- | :--- | :--- |
| **None** *(default)* | None. | IPv6 stays completely off, exactly as on an IPv4-only deployment. |
| **DHCPv6** | Delegated prefix size (`/48` to `/64`, typically `/56` or `/60`) and whether to request an IPv6 address. | Supported on standard Ethernet/VLAN WANs and **PPPoE** WANs (`IPv6CP`). |
| **SLAAC** | None. | Obtains an IPv6 address from upstream router advertisements. Supported on standard WANs and **PPPoE** WANs (`IPv6CP`). |
| **Static** | **IPv6 address / prefix** and **Gateway** (global address or `fe80::` link-local router address). | Supported on non-PPPoE WANs (static IPv6 is not offered on PPPoE). |

- **What WAN IPv6 enables:** The firewall receives an IPv6 address and default route, records any delegated prefix, and displays both on **Interfaces > Interfaces & VLANs** and on the **Dashboard** WAN card. Internal networks remain IPv4 and no internal traffic is routed over IPv6.
- **IPv6 over PPPoE (`IPv6CP` & `RFC 7217`):** On a PPPoE WAN (such as a fibre ONT/modem in bridge mode), `DHCPv6` or `SLAAC` is negotiated directly inside the PPPoE session via `IPv6CP` using a stable private IPv6 interface identifier (`RFC 7217`) rather than a MAC-derived EUI-64 address, and sets itself up automatically after every PPPoE reconnect. Toggling IPv6 on or off on a PPPoE WAN reconnects the PPPoE session once; when IPv6 is `None`, PPPoE works without reconnecting on updates.
- **Closed-by-default IPv6 security:** Even with IPv6 enabled on the WAN, Stratum FW drops every unsolicited inbound IPv6 packet except link-local neighbour discovery and router advertisements, DHCPv6 client traffic, inbound ICMPv6 errors (path MTU discovery), WAN ping (only when WAN ping is allowed), and outbound connections opened by the firewall itself. The web panel, SSH, and every other service remain unreachable over IPv6, and IPv6 forwarding stays off.
- **Isolated `dhcpcd` & live IPv4 continuity:** The `dhcpcd` client runs strictly on the WAN for IPv6 only — it never modifies IPv4, `resolv.conf`, the host name, or NTP servers. Changing IPv6 settings on a non-PPPoE WAN does not restart the WAN interface (keeping active IPv4 connections up, including on rollback).

### Move an interface to another port

Each line has a **Network port** selector. Choose another port, click **Save port changes**, then **Apply changes**. The whole configuration of the interface - address, firewall rules, DHCP server - moves with it.
Each port can be used by one interface only.

Typical uses: a port failed, the appliance was replaced by a model with other port names, or a network moves
from a physical port to a VLAN.

> **Warning:** Moving the interface you are connected through cuts your connection until the cable is in the new
> port. Move the cable right away, or make the
> change from another interface or from the console (menu option **1) Assign interfaces**).

On virtual network cards (KVM, XenServer, cloud images) where moving a DHCP WAN to another port does not drop link carrier, Stratum FW automatically ensures the DHCP client is started on the new port.

### Remove an interface

Interfaces other than WAN and LAN can be removed with the bin icon on their line. The
interface's own firewall rules and DHCP server go with it. The port becomes free again.

The panel refuses to remove an interface that something else still uses, and lists what: for example
a LAN rule or a port forward. Change or delete those first. WAN and LAN cannot be
removed; they can only be moved to another port.

### How a VLAN fits together

```
                       trunk: tags 10, 20, 30
 [ Stratum FW Port1 ] ========================== [ managed switch ]
     VLAN 10  STAFF       10.10.10.1/24              port 1-8   untagged VLAN 10
     VLAN 20  GUESTS      10.20.0.1/22               access points: tagged 20 (+ 10 for management)
     VLAN 30  CAMERAS     10.30.0.1/24               port 20-24 untagged VLAN 30
```

### The switch side

The firewall sends and expects VLAN traffic *tagged*. On the switch:

- The port connected to the firewall: **trunk** / **tagged** for every VLAN the firewall should serve. If the
  parent port is also used untagged, that network is the port's untagged (native/PVID)
  VLAN.
- Ports of ordinary devices (PCs, cameras, printers): **access** / **untagged** in their VLAN.
- Wi-Fi access points with several SSIDs: tagged for every SSID's VLAN, untagged (or tagged) for their own
  management network - as the access point's manual says.

The names differ between vendors (Cisco *trunk*/*access*, HP/Aruba *tagged*/*untagged*, MikroTik bridge VLAN
filtering), but the idea is the same.

### When a VLAN does not work

| Symptom | Check |
| :--- | :--- |
| **Link** is **Down** | The parent port has no link: cable, switch port, speed. A VLAN that has carried no traffic for 2 minutes is shown as **Down** too. |
| Devices in the VLAN get no address | The DHCP server is switched on for that interface (**Services > DHCP Server**); the switch port of the device is untagged in the right VLAN; the trunk to the firewall carries the tag. |
| Devices get an address but reach nothing | A LAN-type interface has no rules until you add them (**Firewall > Rules**, its tab). [**Diagnostics > Firewall Log**](/manual/diagnostics-firewall-log/) shows what is blocked. |
| Traffic arrives in the wrong network | The tags on the switch and on the firewall differ, or the switch's native VLAN on the trunk is wrong. **Diagnostics > Packet Capture** on the parent port shows the tags that arrive. |
