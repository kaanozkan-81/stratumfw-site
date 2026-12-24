---
title: "Common tasks"
seo_title: "14 Common tasks — Stratum FW User Manual"
description: "Step by step: guest Wi-Fi, publishing a web server, VPN for home workers, blocking a site or a country, adding a second internet line."
weight: 540
chapter_num: "14"
url: "/manual/common-tasks/"
translationKey: "manual-common-tasks"
---

## Open a guest Wi-Fi network

1. **Interfaces > Interfaces & VLANs:** Add VLAN 20, make its type LAN, name it GUESTS and give it the address `192.168.20.1/24`.
2. **Services > DHCP Server > GUESTS:** Switch on DHCP.
3. **Firewall > Rules > GUESTS:** Press **Allow internet access**. The button allows only DNS, time, ping and the internet, not your internal networks.
4. **Firewall > Shaper:** Set a speed limit for each device.
5. **Security > Web Filter:** Add a policy for the guest network.
6. Press **Apply changes**. Set up VLAN 20 on the switch and the access point.

## Publish a web server

1. Give the server a fixed address in **Services > DHCP Server**.
2. **Firewall > NAT > Port Forward:** external port `443`, the server's address as target, target port `443`.
3. Apply and test over mobile data.

## VPN for someone working from home

1. **VPN > OpenVPN:** Switch the server on, tick LAN, apply.
2. **System > Users:** Add the user with VPN access only.
3. Download the profile and give it to the user.

## Block or open a site

- **To block:** Enter the domain in **Security > Web Filter > Blocked sites**. The category **Your own list** must be ticked in the policy.
- **To open:** First find out which feature blocks it with **Check a site**. Then add the site to that feature's exceptions.

## The TV's apps do not work

Choose the TV from the list in **Security > Trusted Devices** and apply.

## Shut out a country

1. **Firewall > Aliases:** Create an alias of the type **Countries**.
2. **Firewall > Rules > WAN:** Add a **Block** rule with the alias as source.
3. To let in only one country, choose **Everything except** in the same rule.

## Add a second internet line

1. Add the free port with **Add interface** as type **WAN**.
2. **Interfaces > Gateways:** Enter a separate monitor address for each line, set the priorities and switch on **WAN failover**.
3. Test it by pulling the cable of the first line.
