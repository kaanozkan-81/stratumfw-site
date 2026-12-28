---
title: "Security Guard"
h1: "Seven layers of protection, and the right order to switch them on"
seo_title: "Security Guard: DNS Security, Web Filter, IPS, Anti Virus"
description: "DNS Security, Web Filter, Application Control, Intrusion Detection, Download Control, Anti Virus and Zero-Day Protection: what each does, the order to start and the memory they need."
lead: "Security Guard is the threat protection part of Stratum FW. All seven layers are included, and you turn on the ones you need. There is no separate subscription."
date: 2026-11-18
translationKey: "product-security-guard"
aliases: ["/security-guard/"]
actions:
  - { t: "Explore it in the live demo", u: "https://demo.stratumfw.com" }
  - { t: "Security chapter of the manual", u: "/manual/security/" }
sections:
  - type: layers
    h: "Each layer catches a different threat"
    p: "The screens come from the 0.55.14 panel. The devices and addresses in them are examples."
  - type: steps
    tone: dark
    h: "A good start for most offices"
    p: "Do not switch everything on in one day. More lists do not mean more protection: sites that should work stop opening, and memory fills up."
    steps:
      - { h: "DNS Security", d: "Switch it on for every network with the default categories. Nothing is installed on the devices.", a: "How to set it up", u: "/manual/security-dns-security/" }
      - { h: "Web Filter", d: "Start with one of the ready-made policies, on the guest network first. The report shows what was blocked.", a: "How to set it up", u: "/manual/firewall-web-filter/" }
      - { h: "Intrusion Detection", d: "Start in Watch mode. Follow the alerts for a few days, then move to Block.", a: "How to set it up", u: "/manual/services-intrusion-detection/" }
      - { h: "Application Control", d: "Recognition only at first, then Monitor only rules, and blocking last.", a: "How to set it up", u: "/manual/firewall-application-control/" }
  - type: table
    h: "Where does the protection data come from, and how often is it refreshed?"
    th: ["Layer", "Source", "Refreshed"]
    rows:
      - ["DNS Security", "HaGeZi and NoCoin lists", "Every 6 hours"]
      - ["Stratum Threat Hunter (in DNS Security, on trial)", "New phishing and scam sites found by [our own hunter](/stratum-intel/#hunter)", "Once an hour"]
      - ["Anti Virus", "Official ClamAV database (Cisco Talos)", "12 times a day"]
      - ["Intrusion Detection", "52 rule categories for Suricata", "Scheduled, automatic"]
      - ["Web Filter", "International lists and [Stratum Intel](/stratum-intel/) for Türkiye", "The Stratum Intel list every day"]
      - ["Zero-Day Protection", "Uses no signatures, examines the structure of the file", "Not needed"]
  - type: split
    tone: tint
    h: "If the filters break your smart TV: Trusted Devices"
    p: "A device on this list goes to the internet without passing through the security filters. It is meant for smart TVs, game consoles and devices managed by another company."
    points:
      - "Its access to your internal networks still depends on your rules."
      - "Intrusion Detection keeps watching it."
      - "We do not recommend it for computers and phones. If a site will not open, make an exception for the site, not the device."
    more: [{ t: "Trusted Devices", u: "/manual/security-trusted-devices/" }]
    img: "pages/trusted.webp"
    alt: "A meeting room TV on the Trusted Devices list"
  - type: rows
    h: "Limits you should know about"
    items:
      - { h: "File scanning goes through the proxy", d: "Anti Virus needs Download Control, and Zero-Day Protection needs Anti Virus. All three scan only the downloads of computers where you set the proxy and installed the certificate. By default, files over 25 MB pass without a scan." }
      - { h: "It does not replace antivirus on the computer", d: "Scanning at the gateway is a second layer. Use both." }
      - { h: "Memory decides what you can run", d: "We recommend 4 GB for DNS lists and Web Filter, and 8 GB or more for Intrusion Detection. Lists use at most 40% of the memory. A list that does not fit is not loaded, and the page says so." }
      - { h: "The \"blocked\" page needs a certificate", d: "To show an explanation in the browser, the firewall's certificate has to be installed on the devices. Without it the site simply does not open." }
---
