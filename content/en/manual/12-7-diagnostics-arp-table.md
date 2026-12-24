---
title: "Diagnostics > ARP Table"
seo_title: "12.7 Diagnostics > ARP Table — Stratum FW User Manual"
description: "IP and MAC addresses of the devices on your networks. Wake-on-LAN on the same page starts a computer that is switched off."
weight: 510
chapter_num: "12.7"
url: "/manual/diagnostics-arp-table/"
translationKey: "manual-diagnostics-arp-table"
---

IP and MAC addresses of the devices on your networks. **Wake-on-LAN** on the same page starts a computer that is switched off.

![ARP table and Wake-on-LAN](/images/manual/v055/arp.png)

## Details

### ARP Table

The devices the firewall has seen recently in its networks: **IP address**, **MAC address**, **Name** (from DHCP),
**Interface** and when the entry **Expires**. **Search** for an address, MAC, name or interface.

**Delete** removes an entry; the device is looked up again on its next packet - useful after a device was replaced
and took over an address.

ARP changes (an address moving to another MAC address) are logged - see [**System > Settings > Networking**](/manual/system-settings-firewall-networking-tunables/).

#### Wake-on-LAN

Switch on a computer over the network:

- **Wake** next to a device in the ARP table or in **Devices with a DHCP reservation**, or
- **Wake a device**: choose the **Interface**, enter the **MAC address** and click **Send wake-up**.

The device must have Wake-on-LAN switched on (BIOS / network card) and be connected by cable.
