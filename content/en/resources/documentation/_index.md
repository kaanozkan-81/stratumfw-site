---
title: "Documentation"
h1: "What do you want to do?"
seo_title: "Stratum FW Documentation: Install, Rules, VPN, HA"
description: "Stratum FW documentation: installation, networks and rules, threat protection, VPN, High Availability, backup, updates and the command line. Also available as a PDF."
lead: "Each heading opens the matching page of the user manual. The manual was written for version 0.55.14."
hide_pages: true
actions:
  - { t: "Download PDF (English)", u: "/docs/Stratum-FW-User-Manual-EN.pdf" }
  - { t: "The whole manual", u: "/manual/" }
sections:
  - type: rows
    h: "Getting started"
    cols: 3
    items:
      - { h: "Installation and first start", d: "Install from ISO or IMG and finish the wizard.", u: "/manual/installation/" }
      - { h: "Get to know the panel", d: "The difference between Save and Apply changes.", u: "/manual/the-panel/" }
      - { h: "Common tasks", d: "Guest network, port forward, VPN user.", u: "/manual/common-tasks/" }
      - { h: "Moving from OPNsense", d: "Importing the config.xml file.", u: "/manual/migrating-from-opnsense/" }
      - { h: "Troubleshooting", d: "No internet, a site will not open, no access to the panel.", u: "/manual/troubleshooting/" }
      - { h: "Console menu", d: "What to do when you cannot reach the panel.", u: "/manual/console-menu/" }
  - type: rows
    tone: tint
    h: "Networks and rules"
    cols: 3
    items:
      - { h: "Ports and VLANs", d: "Separating networks and giving them addresses.", u: "/manual/interfaces-assignments/" }
      - { h: "Several internet lines", d: "Failover, and sending a network over a chosen line.", u: "/manual/interfaces-gateways/" }
      - { h: "Firewall rules", d: "Rule order, countries, schedules.", u: "/manual/firewall-rules/" }
      - { h: "NAT and port forwarding", d: "Opening an internal server to the outside.", u: "/manual/firewall-nat/" }
      - { h: "DHCP and DNS", d: "Handing out addresses, local names.", u: "/manual/services-dhcp-server/" }
      - { h: "Speed limits", d: "For a network or for each device.", u: "/manual/firewall-shaper/" }
  - type: rows
    h: "Protection, VPN and guests"
    cols: 3
    items:
      - { h: "Layers of protection", d: "Which to switch on, and in what order.", u: "/manual/security/" }
      - { h: "Blocklists", d: "Lists of IP addresses and domain names.", u: "/manual/firewall-blocklists/" }
      - { h: "Captive Portal", d: "Guest sign-in page and connection records.", u: "/manual/services-captive-portal/" }
      - { h: "OpenVPN", d: "For people who work remotely.", u: "/manual/vpn-openvpn/" }
      - { h: "WireGuard", d: "A QR code for phones and laptops.", u: "/manual/vpn-wireguard/" }
      - { h: "IPsec", d: "Tunnels with FortiGate, MikroTik and Cisco.", u: "/manual/vpn-ipsec/" }
  - type: rows
    tone: tint
    h: "Management and reference"
    cols: 3
    items:
      - { h: "High Availability", d: "Running two devices as a pair.", u: "/manual/system-high-availability/" }
      - { h: "Backup and restore", d: "Automatic encrypted backup to a NAS.", u: "/manual/system-backup/" }
      - { h: "Update", d: "Online, from a file, and going back.", u: "/manual/system-update/" }
      - { h: "SNMP and MCP", d: "Monitoring systems and AI tools.", u: "/manual/system-settings-snmp-mcp/" }
      - { h: "Traffic Log", d: "Who, where to and how much data.", u: "/manual/log-monitor-traffic-log/" }
      - { h: "Command line and files", d: "stratum-config, file paths.", u: "/manual/command-line/" }
---
