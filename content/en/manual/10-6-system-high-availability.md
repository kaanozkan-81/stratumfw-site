---
title: "System > High Availability"
seo_title: "10.6 System > High Availability — Stratum FW User Manual"
description: "Two Stratum FW devices work as one firewall. If the working one stops or loses a cable, the other takes over within seconds."
weight: 410
chapter_num: "10.6"
url: "/manual/system-high-availability/"
translationKey: "manual-system-high-availability"
---

Two firewalls work as one device. One (**MASTER**) carries the traffic, the other (**BACKUP**) waits. If the working one stops or loses a cable, the other takes over within seconds. Open connections and downloads go on.

![The High Availability card on the Dashboard: protected](/images/manual/v055/dashboard-ha.png)

### What you need

- Two devices with the same Stratum FW version and the same interfaces and VLANs
- Three addresses on every network: one for the first device, one for the second, and one they share
- A cable straight between the two devices (the sync link)

### Setting it up

1. **Shared addresses:** On both devices, add a **CARP** address for the WAN and every internal network in **Interfaces > Virtual IPs**. **VHID** and password are the same on both. **Skew** is 0 on the first and 100 on the second.
2. **Sync link:** Connect a free port of each device with a cable. Give these ports a small network, for example `10.99.0.1/30` and `10.99.0.2/30`.
3. **Connection sync:** On both devices, switch on **Sync connection states** in **System > High Availability**, choose the sync port and enter the other device's address.
4. **Settings sync:** Switch on **Sync settings**. Make the first device **Primary** and the second **Secondary**. Make a key on the first with **Generate** and paste it on the second.
5. Apply both devices.

![The High Availability page](/images/manual/v055/ha.png)

From then on, change settings **only on the first device**. Every Apply reaches the second by itself. The working device also hands out DHCP addresses, so keep both devices' own addresses outside the DHCP range.

### What does the Dashboard card say?

| Card | Meaning |
| :--- | :--- |
| **Protected** | The backup is ready and has the latest settings |
| **Taking over** | A takeover is under way |
| **Secondary is active** | The second device carries the traffic. If a cable is out, the card names the interface. |
| **Not protected** | The other device does not answer: it is off or the sync link is broken. You have no backup right now. |

When the first device comes back, it takes the traffic back by itself.

### VPN and users

With 0.55.31, remote-access VPN comes back by itself after a takeover, without asking for the password again. OpenVPN answers from the shared WAN address, and VPN users get the shared address as DNS server too.

- **Sent to the second device:** panel and VPN users, OpenVPN certificates, WireGuard keys, and the certificates of the Block Page and Download Control. They are sent encrypted, within a minute after a change.
- **Not sent yet:** IPsec and site-to-site keys, the panel's own web certificate and captive portal users.

> **Note:** In 0.55.27 and earlier, panel users and VPN keys are not sent and VPNs do not move to the other device. Update both devices.
