---
title: "High Availability: two devices, one firewall"
date: 2026-12-24T10:00:00+03:00
author: "Stratum Security"
translationKey: "high-availability-two-devices"
description: "Two Stratum FWs can now work as a single firewall. What it is for, how it is set up and what to watch out for."
lead: "The whole office does not have to lose the internet when the firewall is switched off. Add a second device, and it takes over when the first one stops."
---

This was the feature people in the field asked for most. Two Stratum FWs work side by side: one carries the traffic, the other stands ready. If the active device is switched off or loses a cable, the standby takes over within seconds. Open connections and downloads carry on.

![High Availability page](/images/manual/v055/ha.png)

## What do you need?

- Two devices on the same Stratum FW version, with the same ports and VLANs
- Three addresses in every network: one for each device and one they share
- A direct cable between the two devices

Remember that the internet side also needs three addresses. You may have to ask your provider for an IP block.

## What changes in daily use?

You change settings on the first device only. Every **Apply changes** reaches the second one by itself. DHCP addresses are handed out by whichever device is active.

The card on the dashboard tells you the state at a glance:

![High Availability card on the dashboard](/images/manual/v055/dashboard-ha.png)

| Card | Meaning |
| :--- | :--- |
| **Protected** | The standby is ready and its settings are current |
| **Taking over** | The takeover is in progress |
| **Secondary is active** | The second device carries the traffic. If a cable came out, the card says which one. |
| **Not protected** | The other device does not answer, so you have no standby right now |

When the first device returns, it takes its job back by itself.

## What is not covered in this version

Panel users, VPN keys and captive portal users are not sent to the second device. Remote access VPN does not move to the other device during a takeover.

For step-by-step setup, see the [High Availability page of the manual](/manual/system-high-availability/). If you would like to set it up together, [contact us](/company/contact/).
