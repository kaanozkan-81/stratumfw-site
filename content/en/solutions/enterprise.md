---
title: "Enterprise"
h1: "A redundant firewall for head office and branches"
seo_title: "Enterprise Firewall: High Availability, IPsec, Branch VPN"
description: "Stratum FW for organisations with several sites: High Availability, IPsec with FortiGate, MikroTik and Cisco, Stratum Central, roles, SNMP, syslog and audit records."
lead: "Two devices at head office back each other up, branches connect through tunnels, and you watch them all in one list. We are [here to help](/support/) with installation and maintenance."
actions:
  - { t: "Get in touch", u: "/company/contact/" }
  - { t: "Open the live demo", u: "https://demo.stratumfw.com" }
sections:
  - type: split
    id: "high-availability"
    h: "Redundancy at head office"
    p: "With High Availability, two Stratum FWs work as one firewall. If one is switched off, the other takes over within seconds and open connections carry on."
    points:
      - "You change settings on the first device only."
      - "The dashboard tells you whether the standby is ready and which cable has come out."
      - "Remote access VPN comes back by itself after a takeover. Panel and VPN users are sent to the standby, encrypted."
    more: [{ t: "Setup and requirements", u: "/manual/system-high-availability/" }]
    img: "pages/ha.webp"
    alt: "High Availability page: state of the device, synchronised connections and settings"
  - type: topo
    tone: tint
    h: "Example: head office and three branches"
    p: "The device in a branch does not have to be a Stratum FW. IPsec works with other brands of firewall too. Branch tunnels do not move to the second device by themselves yet: IPsec and site-to-site VPN keys are not sent to the standby. [What is synchronised?](/manual/system-high-availability/)"
    up:
      - { n: "Branch A", d: "Stratum FW, WireGuard tunnel" }
      - { n: "Branch B", d: "FortiGate, IPsec tunnel" }
      - { n: "Branch C", d: "MikroTik, IPsec tunnel" }
    fw: { n: "Head office", d: "Two Stratum FWs in High Availability" }
    down:
      - { n: "Servers", d: "Reached only from the networks you allow." }
      - { n: "Staff", d: "Web Filter, Application Control and Intrusion Detection." }
      - { n: "Management", d: "The panel opens only from this network." }
      - { n: "Remote staff", d: "OpenVPN, a fixed address per person." }
  - type: rows
    h: "What the IT team and the auditor will ask"
    items:
      - { h: "Who can change what?", d: "There are administrator, operator and read-only roles. An operator runs diagnostics but cannot change settings.", u: "/manual/system-users/" }
      - { h: "Who did what?", d: "Everyone gets an account of their own. Sign-ins and changes are logged.", u: "/manual/diagnostics-system-logs/" }
      - { h: "Where are the records?", d: "On the disk of the firewall. For long retention, send them to your own syslog server.", u: "/manual/system-settings/" }
      - { h: "Does it fit our monitoring system?", d: "Zabbix, LibreNMS, PRTG and similar tools read it over SNMP.", u: "/manual/system-settings-snmp-mcp/" }
      - { h: "Can it see Active Directory?", d: "It shows which Windows user is at which computer. Site filtering by AD group is not in this version.", u: "/manual/firewall-network-users/" }
      - { h: "Does it work on a closed network?", d: "Yes. Updates are installed from a signed .sfu file.", u: "/manual/system-update/" }
  - type: split
    flip: true
    tone: tint
    h: "Every device in one list: Stratum Central"
    p: "See whether each firewall is online, its version, and its CPU and memory. The firewall opens the connection outwards, so no port is opened in the branches."
    points:
      - "If you allow remote management, updates and restarts are done from Central."
      - "That permission is given and withdrawn on each firewall's own panel."
    more: [{ t: "Stratum Central", u: "/manual/system-stratum-central/" }]
    img: "pages/central.webp"
    alt: "Registering with Stratum Central"
  - type: steps
    tone: dark
    h: "How would we work together?"
    steps:
      - { h: "We talk about your network", d: "The number of sites, the lines, your current firewall and its rules.", a: "Get in touch", u: "/company/contact/" }
      - { h: "We set up a trial", d: "On a virtual machine or a spare device, without touching your live network.", a: "Moving from OPNsense", u: "/manual/migrating-from-opnsense/" }
      - { h: "We go live and maintain it", d: "With a monthly or yearly maintenance agreement and a written scope.", a: "Support", u: "/support/" }
---
