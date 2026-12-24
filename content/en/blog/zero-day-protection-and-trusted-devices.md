---
title: "Zero-Day Protection and Trusted Devices"
date: 2026-12-24T09:00:00+03:00
author: "Stratum Security"
translationKey: "zero-day-and-trusted-devices"
description: "Zero-Day Protection recognises harmful files without a signature by their structure. Trusted Devices is for equipment that the filters stop from working."
lead: "One makes protection tighter. The other keeps protection from getting in the way where it should not."
---

## Zero-Day Protection: files without a signature

Antivirus catches the files it knows. A harmful file written yesterday has no signature yet. Zero-Day Protection looks at the structure of the file instead of its name or signature:

- Office documents with macros
- Archives protected by a password
- Programs with a broken structure
- Hidden PowerShell commands
- Misleading names such as `invoice.pdf.exe`

![Zero-Day Protection page](/images/manual/v055/zeroday.png)

The feature works together with Anti Virus and examines the downloads of computers set up for Download Control. We suggest starting with **Only record it** for the first weeks. Go through the list, and once you see that your normal files pass, choose **Block the file**.

[Zero-Day Protection in the manual](/manual/security-zero-day-protection/)

## Trusted Devices: why will the TV not work?

With the filters on, apps on some smart TVs, game consoles or devices managed by another company may stop working. Instead of loosening protection for the whole network, add just that device to **Trusted Devices**.

![Trusted Devices list](/images/manual/v055/trusted.png)

A device on the list reaches the internet without passing through the security filters. Its access to internal networks still depends on your rules, and Intrusion Detection keeps watching it.

Do not add computers and phones to this list. If a site will not open, make an exception for the site, not the device.

[Trusted Devices in the manual](/manual/security-trusted-devices/)
