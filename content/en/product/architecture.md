---
title: "Architecture"
h1: "What runs behind the panel?"
seo_title: "Stratum FW Architecture: FreeBSD 15.1, pf and ZFS"
description: "The components of Stratum FW, how a setting travels from the panel to the running system, and how updates and rollback work."
lead: "Stratum FW is built on FreeBSD 15.1 and its packet filter, pf. This page is for the network and system administrators who evaluate it."
actions:
  - { t: "Command line reference", u: "/manual/command-line/" }
sections:
  - type: table
    h: "Components"
    p: "Each job is given to a component known for it. The panel generates their settings from a single configuration."
    th: ["Job", "Component"]
    rows:
      - ["Packet filtering, NAT, policy routing", "FreeBSD pf"]
      - ["Speed limits", "FreeBSD dummynet"]
      - ["DNS, DNS blocking, Web Filter", "Unbound"]
      - ["DHCP server", "dnsmasq"]
      - ["Remote access VPN", "OpenVPN, and WireGuard in the kernel"]
      - ["Site-to-site VPN", "WireGuard and strongSwan (IPsec)"]
      - ["Intrusion detection and prevention", "Suricata"]
      - ["Application recognition", "nDPI, in a FreeBSD Capsicum sandbox"]
      - ["File inspection", "Squid proxy and ClamAV"]
      - ["High Availability", "CARP and pfsync"]
      - ["Web panel", "Python (FastAPI) behind nginx"]
  - type: steps
    tone: dark
    h: "How does a setting take effect?"
    steps:
      - { h: "Save", d: "The change is written to a single configuration file and does not run yet. You can collect changes from several pages." }
      - { h: "Apply changes", d: "The settings files of the services are generated from that configuration, and the change takes effect at once." }
      - { h: "History", d: "The last 30 configurations are kept. This is how you go back to \"it worked yesterday\".", a: "Backup and history", u: "/manual/system-backup/" }
  - type: split
    h: "If an update goes wrong, you return to the old system"
    p: "The system runs on ZFS. Before an update, your settings are backed up and the whole operating system is copied. That copy is called a boot environment."
    points:
      - "Updates never install themselves. You choose the time."
      - "Packages and .sfu files are signed. If the signature does not match, nothing is installed."
      - "Traffic keeps flowing during an update. Only the panel closes for a moment."
    more: [{ t: "Update", u: "/manual/system-update/" }]
    img: "pages/update.webp"
    alt: "Update page: installed version 0.55.14, update from a file and the list of boot environments"
  - type: rows
    tone: tint
    h: "If one part stops, the network should not"
    items:
      - { h: "Application recognition", d: "It reads a copy of the traffic and does not sit in its path. If the engine stops, traffic goes on." }
      - { h: "Virus scanning", d: "If the scanner does not answer, the file is passed on without waiting." }
      - { h: "DNS", d: "If the resolver stops answering, it is restarted automatically and you are told." }
      - { h: "Access to the panel", d: "The anti-lockout rule protects access from the LAN in every case. The console menu is there as well." }
---
