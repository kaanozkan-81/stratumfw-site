---
title: "Product"
h1: "Firewall, VPN and threat protection in one product"
seo_title: "What Is Stratum FW? A Free Firewall with VPN"
description: "Stratum FW is a firewall you install on your own hardware or virtual machine. What it is for, what it does and what runs underneath."
lead: "Stratum FW sits between your network and the internet. Every device in your organisation goes out through it, and it is the first to receive every connection from outside. All of it is managed from a web panel."
actions:
  - { t: "Open the live demo", u: "https://demo.stratumfw.com" }
  - { t: "All features", u: "/product/features/" }
hero_img: "pages/overview.webp"
hero_alt: "Traffic Log overview: connections, data, blocked attempts and the devices that use the most data"
sections:
  - type: rows
    h: "Which part does which job?"
    items:
      - { h: "Keep networks apart", d: "Split guests, cameras and servers with VLANs, then write rules for what may pass between them.", u: "/manual/interfaces-assignments/" }
      - { h: "Stop harmful sites", d: "DNS Security and Web Filter cut off a harmful address before a connection is made.", u: "/product/security-guard/" }
      - { h: "Stop harmful files", d: "Download Control, Anti Virus and Zero-Day Protection examine a download before it reaches the computer.", u: "/product/security-guard/" }
      - { h: "See and stop attacks", d: "Intrusion Detection compares traffic with known attack patterns. Watch first, block later.", u: "/manual/services-intrusion-detection/" }
      - { h: "Work remotely, connect branches", d: "Staff connect with OpenVPN or WireGuard. Branches join over WireGuard or IPsec.", u: "/product/features/#vpn" }
      - { h: "Keep running", d: "Two internet lines back each other up, and so can two firewalls.", u: "/product/features/#high-availability" }
      - { h: "Give guests internet", d: "A sign-in page with your own logo, plus time and speed limits.", u: "/manual/services-captive-portal/" }
      - { h: "Understand what happened", d: "Traffic Log records every connection. AI Assistant answers questions from the firewall's live state.", u: "/product/ai-assistant/" }
  - type: split
    tone: dark
    h: "More than one firewall? See them all in Stratum Central"
    p: "Watch the firewalls at head office and in the branches on one screen: whether they are online, their version, CPU and memory."
    points:
      - "The firewall opens the connection outwards, so you never open a port."
      - "If you allow it, Central can install updates and restart the firewall. If not, it only watches."
    more: [{ t: "About Stratum Central", u: "/manual/system-stratum-central/" }]
    img: "pages/central.webp"
    alt: "The Stratum Central page in the panel: registering the firewall with an approval code"
  - type: table
    h: "What runs underneath?"
    p: "Open source components that have been in use for years. Stratum FW brings them together in one panel. The panel, Stratum Intel and Zero-Day Protection are our own work."
    th: ["Job", "Component"]
    rows:
      - ["Operating system and file system", "FreeBSD 15.1, ZFS"]
      - ["Firewall and NAT", "pf"]
      - ["DNS and DHCP", "Unbound, dnsmasq"]
      - ["VPN", "OpenVPN, WireGuard, strongSwan (IPsec)"]
      - ["Intrusion detection, virus scanning", "Suricata, ClamAV"]
      - ["Application recognition", "nDPI"]
    more: [{ t: "The architecture in detail", u: "/product/architecture/" }]
  - type: rows
    tone: tint
    h: "Product pages"
    items:
      - { h: "Stratum Intel", d: "A daily list for harmful Turkish content and the copies that change their number.", u: "/stratum-intel/" }
      - { h: "Features", d: "Networking, VPN, protection, guest network and management in full.", u: "/product/features/" }
      - { h: "Security Guard", d: "Seven layers of protection, the order to switch them on, and their limits.", u: "/product/security-guard/" }
      - { h: "AI Assistant", d: "What you can ask, what it may change and what it never sends.", u: "/product/ai-assistant/" }
      - { h: "Hardware", d: "Which device and how much memory is enough.", u: "/product/hardware/" }
---
