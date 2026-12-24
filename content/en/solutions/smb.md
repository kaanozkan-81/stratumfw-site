---
title: "Small business"
h1: "A safe office network with a single device"
seo_title: "Small Business Firewall: Free, Dual Internet and VPN"
description: "Stratum FW for small businesses: two internet lines, separate guest Wi-Fi, VPN for home workers, protection from harmful sites and files. Free to use."
lead: "A firewall you can manage without a security team. It is free to use and does not charge per user."
actions:
  - { t: "Open the live demo", u: "https://demo.stratumfw.com" }
  - { t: "Contact us", u: "/company/contact/" }
sections:
  - type: topo
    h: "An example office network"
    p: "You can build this with a mini PC, a managed switch and an access point that supports VLANs."
    up:
      - { n: "Fibre line", d: "Main connection" }
      - { n: "4G/5G modem", d: "Backup connection" }
    fw: { n: "Stratum FW", d: "One device, 4 GB of memory or more" }
    down:
      - { n: "Office", d: "Computers and printer. DNS Security on." }
      - { n: "Cameras", d: "No access to the internet or other networks." }
      - { n: "Guests", d: "Internet only. A speed limit per device." }
      - { n: "Server", d: "Reached from the office and over VPN." }
  - type: rows
    tone: tint
    h: "What does this layout give you?"
    items:
      - { h: "Work goes on without the main line", d: "Lines are probed every second. If the fibre fails, traffic moves to mobile and you are told.", u: "/manual/interfaces-gateways/" }
      - { h: "Guests cannot see company files", d: "The guest network is a separate VLAN. One rule closes access to the internal networks.", u: "/manual/common-tasks/" }
      - { h: "Home workers connect safely", d: "Instead of opening the file server to the internet, hand out a QR code for the phone or a file for the computer.", u: "/manual/vpn-wireguard/" }
      - { h: "Harmful sites do not open", d: "DNS Security blocks phishing and malware addresses without installing anything on the devices.", u: "/manual/security-dns-security/" }
  - type: split
    h: "Hear about it on your phone"
    p: "You get a Telegram message or an e-mail when a line drops, the disk fills up, a backup fails or a device looks infected."
    points:
      - "Your settings are encrypted and sent to your NAS automatically."
      - "If an update goes wrong, you return to the previous system."
    more: [{ t: "Notifications", u: "/manual/system-settings/" }, { t: "Backup", u: "/manual/system-backup/" }]
    img: "home/dashboard.webp"
    alt: "Control center: the state of the firewall on one page"
  - type: steps
    tone: dark
    h: "How do you start?"
    steps:
      - { h: "Look at the demo", d: "Walk through the real screens of the panel. There is nothing to install.", a: "Open the live demo", u: "https://demo.stratumfw.com" }
      - { h: "Try it", d: "Install it on a virtual machine or a spare computer.", a: "Hardware advice", u: "/product/hardware/" }
      - { h: "Plan the move with us", d: "If you would rather leave installation and maintenance to us, write or call.", a: "Contact", u: "/company/contact/" }
---
