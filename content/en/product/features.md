---
title: "Features"
h1: "What can you do with Stratum FW?"
seo_title: "Stratum FW Features: VLAN, Multi-WAN, VPN, Web Filter, HA"
description: "VLANs, several internet lines, NAT, OpenVPN, WireGuard, IPsec, seven layers of protection, High Availability, captive portal, Traffic Log and migration from OPNsense."
lead: "Everything below comes in the same installation. The software is free: there is no licence key and no user limit. If you need help, [get in touch](/support/)."
actions:
  - { t: "Open the live demo", u: "https://demo.stratumfw.com" }
  - { t: "Download the manual (PDF)", u: "/docs/Stratum-FW-User-Manual-EN.pdf" }
sections:
  - type: rows
    id: "stratum-intel"
    tone: tint
    h: "Stratum Intel: a daily site list for Türkiye"
    cols: 3
    items:
      - { h: "Harmful Turkish content", d: "Our own list adds the betting and adult sites that foreign lists miss. It is renewed every day." }
      - { h: "Copies that change their number", d: "The next numbers of a site on the list are blocked too." }
      - { h: "Ready-made policies", d: "Office, Office strict, Basic and Guest Wi-Fi. Give them to a network, user or group." }
    more: [{ t: "How does Stratum Intel work?", u: "/stratum-intel/" }]
  - type: split
    id: "networks"
    h: "Separate your networks, see every port on one screen"
    p: "Physical ports and the VLANs under them share one list. When you change a port, its VLANs move with it."
    points:
      - "DHCP, DNS and rules of its own for every network"
      - "Interface groups, to manage similar networks with one rule"
      - "Several public IP addresses, static routes, PPPoE"
    more: [{ t: "Interfaces and VLANs", u: "/manual/interfaces-assignments/" }]
    img: "pages/networks.webp"
    alt: "Interfaces screen: WAN, LAN, GUESTS, CAMERAS and SERVERS networks"
  - type: split
    id: "multi-wan"
    flip: true
    tone: tint
    h: "If one internet line fails, the other takes over"
    p: "Each line is probed every second and its latency and loss are measured. When a line goes down, traffic moves to the next one and you hear about it on Telegram or by e-mail."
    points:
      - "Send guests out over the second line, or make any similar choice rule by rule."
      - "Rules can match destination, country, service and time of day."
      - "The number of times each rule matched is shown next to it."
    more: [{ t: "Internet lines", u: "/manual/interfaces-gateways/" }, { t: "Firewall rules", u: "/manual/firewall-rules/" }]
    img: "pages/rules.webp"
    alt: "Firewall rules of the guest network"
  - type: split
    id: "vpn"
    h: "VPN for remote staff and branches"
    p: "Staff connect with OpenVPN or WireGuard. You tick the networks they may reach, and everything else stays closed."
    points:
      - "WireGuard: a QR code for the phone, a file for the computer"
      - "OpenVPN: a personal profile, user name and password. When someone leaves, their certificate is revoked at once."
      - "WireGuard between branches, IPsec with other brands: FortiGate, MikroTik, Cisco"
    more: [{ t: "VPN chapter", u: "/manual/vpn/" }]
    img: "pages/wireguard.webp"
    alt: "WireGuard device list: connection status, data and QR code button"
  - type: rows
    id: "protection"
    tone: tint
    h: "Seven layers of protection"
    p: "All of them come switched off. Turn on what you need, watch the results, then move on to the next."
    items:
      - { h: "DNS Security", d: "One switch each for dangerous sites, attacker addresses and ads", u: "/manual/security-dns-security/" }
      - { h: "Web Filter", d: "Blocking by category, with a daily list for Türkiye", u: "/stratum-intel/" }
      - { h: "Application Control", d: "Recognises and blocks WhatsApp, YouTube, VPNs and remote desktop", u: "/manual/firewall-application-control/" }
      - { h: "Intrusion Detection", d: "Attack detection and blocking with Suricata", u: "/manual/services-intrusion-detection/" }
      - { h: "Download Control", d: "Tells the type of a download from its content", u: "/manual/firewall-download-control/" }
      - { h: "Anti Virus", d: "Scans files with ClamAV before they reach the computer", u: "/manual/security-anti-virus/" }
      - { h: "Zero-Day Protection", d: "Recognises harmful files without a signature by their structure", u: "/manual/security-zero-day-protection/" }
    more: [{ t: "See them with screenshots", u: "/product/security-guard/" }]
  - type: split
    id: "high-availability"
    tone: dark
    h: "Two devices, one firewall"
    p: "If the active device is switched off or loses a cable, the standby takes over within seconds. Open connections and downloads carry on."
    points:
      - "Rules and settings travel from the first device to the second by themselves."
      - "When the first device returns, it takes its job back."
      - "Remote access VPN comes back by itself after a takeover. IPsec, site-to-site keys and captive portal users are not sent to the standby yet."
    more: [{ t: "Setting up High Availability", u: "/manual/system-high-availability/" }]
    img: "ha"
  - type: split
    id: "guest"
    h: "Give guests a network of their own"
    p: "Guests first see the page you prepared. It can be shown in Turkish, English, Russian and German. To manage several buildings in one place there is a separate product, [Stratum Hotspot](/hotspot/)."
    points:
      - "Sign in by accepting the terms, with a local account or through your RADIUS server"
      - "A time limit, and a speed limit per device"
      - "Connection records can be sent to a separate log server"
    more: [{ t: "Captive Portal", u: "/manual/services-captive-portal/" }, { t: "Speed limits", u: "/manual/firewall-shaper/" }]
    img: "pages/portal.webp"
    alt: "Phone preview of the captive portal sign-in page"
  - type: split
    id: "visibility"
    flip: true
    tone: tint
    h: "Traffic records and reports for later"
    p: "Traffic Log records every connection: who, where to, when and how much data. A blocked line names the rule that blocked it."
    points:
      - "Detailed records stay on your own disk for 30 days, and you can change that."
      - "Web Activity shows which sites the devices looked up."
      - "Only administrators can open these pages, and every view is recorded."
    more: [{ t: "Traffic Log", u: "/manual/log-monitor-traffic-log/" }, { t: "Web Activity", u: "/manual/diagnostics-web-activity/" }]
    img: "home/tl-flows.webp"
    alt: "Interface flows: where each network's traffic goes"
  - type: cols
    id: "management"
    h: "Day-to-day management"
    cols:
      - { h: "Users", l: ["Administrator, operator and read-only roles", "Two-factor sign-in", "Accounts that may only use the VPN", "Addresses blocked after failed sign-ins"] }
      - { h: "Backup and update", l: ["Encrypted automatic backup to a NAS or server", "Return to any of the last 30 configurations", "A copy of the system before every update", "An .sfu file for firewalls without internet"] }
      - { h: "Monitoring", l: ["Telegram and e-mail notifications", "SNMP for Zabbix, LibreNMS and PRTG", "Remote syslog server", "Packet capture, ping, traceroute"] }
      - { h: "Several firewalls", l: ["One list in Stratum Central", "Remote update and restart", "Connects without an open port"] }
  - type: table
    id: "migration"
    tone: tint
    h: "Coming from OPNsense? You do not start from scratch"
    p: "Upload the OPNsense config.xml file, see in the preview how everything will be converted, then apply it."
    th: ["Imported", "Set up again"]
    rows:
      - ["Interfaces, VLANs, gateways, virtual IPs, routes", "IPsec and WireGuard tunnels"]
      - ["Rules, aliases, port forwards, outbound NAT", "Captive portal"]
      - ["DHCP and DNS settings", "Link aggregation (LAGG) and bridges"]
      - ["OpenVPN: certificates and users. The profile on users' computers stays the same.", "Plugins and panel administrators"]
    more: [{ t: "Migration guide", u: "/manual/migrating-from-opnsense/" }]
---
