---
title: "WAN Failover for Small Business: How a Backup Internet Line Works"
date: 2026-09-13
lastmod: 2026-12-25
updated: 2026-12-25
author: "Stratum Security"
seo_title: "WAN Failover for Small Business: Dual-WAN Setup Guide"
description: "Dual-WAN failover with two internet lines: how the switch works, which backup line to choose, what limits to set, and how to set it up on Stratum FW."
lead: "When the fibre line fails, traffic moves to the second line by itself. There are three things to get right."
tags: ["multi-wan", "failover", "business-continuity", "networking"]
---

## What is WAN failover?

A WAN is the line that connects your network to the internet. Failover means that traffic moves to a backup line by itself when the main line stops working, and returns when the main line is back.

For a business, an outage is more than "no internet". The card terminal, the phone system, cloud accounting and the VPN of people working from home all stop together.

## How do you choose the backup line?

If both lines come from the same provider through the same cable, they can fail together. Choose a backup that takes a different path:

| Main line | Suitable backup | Why? |
| :--- | :--- | :--- |
| Fibre | 4G/5G modem | It works even if the cable in the street is cut, and there is no installation to wait for. |
| Fibre | DSL or cable from another provider | No data allowance to worry about. |
| DSL | 4G/5G modem | A fault at the exchange does not affect it. |

If the mobile line has a data allowance, plan to pause large backups while you are on it.

## How does the firewall know a line is broken?

The most common mistake is to look only at the cable. The modem's lights can be on while the internet is gone. So the firewall pings the far end of the line regularly and measures loss and latency.

- **Too sensitive:** a short hiccup makes you jump between lines.
- **Too relaxed:** the line is unusable and nothing switches.
- **Checking only the provider's modem:** the modem answers, but there is no internet behind it. Check an address on the internet instead.

## What happens to open connections?

The backup line has a different public IP address, so most open connections break when the switch happens. Web pages and most applications reconnect by themselves, and a video call may drop for a moment. No product can hide this completely.

## How do you set it up on Stratum FW?

1. Connect the second line to a port and define it as a WAN under **Interfaces**.
2. Under **Interfaces > Gateways**, give each line a different **Monitor address**, for example `1.1.1.1` for one and `8.8.8.8` for the other.
3. Keep the **Priority** value of the main line lower. The smaller number is preferred.
4. Switch on the setting in the **WAN failover** card and click **Apply**. It is off after installation.
5. Pull the cable of the main line and test it. You can also be told about the switch by Telegram or e-mail.

![State, latency and loss of the lines](/images/manual/v055/gateways.png)

The lines are probed every second, and the decision is based on the last 30 seconds:

| Setting | Default |
| :--- | :--- |
| Packet loss at which a line counts as down | 20 % |
| Latency at which a line counts as down | 500 ms |
| Wait before returning to the main line | 60 seconds |

If a satellite or mobile line has naturally high latency, raise the latency limit.

## Using both lines at the same time

The backup line does not have to sit idle. Choose the second line in the **Gateway** field of a rule to send the guest network or large backups through it. In the same rule you decide whether that traffic moves to the other line or stops when its own line is down.

All settings are in the [Gateways chapter](/manual/interfaces-gateways/) of the manual. For an example office layout, see the [small business page](/solutions/smb/).
