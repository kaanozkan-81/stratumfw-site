---
title: "Moving from OPNsense"
h1: "Move from OPNsense and bring your rules with you"
seo_title: "OPNsense Migration: Import config.xml, Firewall Rules and OpenVPN"
description: "Import your OPNsense config.xml into Stratum FW: interfaces, firewall rules, NAT, DHCP, DNS and OpenVPN. What is not carried over, and how to go back."
lead: "Upload the config.xml you downloaded from OPNsense and see the result on screen first. The profiles on your OpenVPN users' computers stay the same."
url: "/opnsense-migration/"
aliases:
  - "/resources/documentation/opnsense-migration/"
translationKey: "opnsense-migration-page"
actions:
  - { t: "Download Stratum FW", u: "/download/" }
  - { t: "Plan the move with us", u: "/company/contact/" }
sections:
  - type: table
    h: "What is carried over?"
    th: ["Setting", "How does it arrive?"]
    rows:
      - ["Interfaces and VLANs", "Mapped to the ports of the new device. Static addresses, DHCP and PPPoE (with user name and password)."]
      - ["Firewall rules", "Both the newer and the older rule model. Rules with a gateway keep using that line."]
      - ["Port forwards and outbound NAT", "The source of a forward is taken from the WAN rule that let it in."]
      - ["Aliases", "Hosts, networks and ports. Host names and country lists are converted too."]
      - ["DHCP and DNS", "Ranges, static mappings, host and domain overrides."]
      - ["Gateways, virtual IPs and routes", "With line priorities and monitor addresses."]
      - ["OpenVPN (optional)", "Certificates, the TLS key, and the VPN users with their passwords."]
  - type: steps
    tone: dark
    h: "How does the migration work?"
    steps:
      - { h: "Download the file", d: "On OPNsense, open **System > Configuration > Backups** and download the configuration without encryption. It contains secret keys, so keep it safe." }
      - { h: "Upload and map", d: "On Stratum FW, choose the file under **System > Backup > Import from OPNsense**. Say which port on the new device replaces each old port." }
      - { h: "Preview, then apply", d: "Read what was carried over, what changed and what was left out. Nothing changes until you click **Apply**." }
  - type: cols
    tone: tint
    h: "Know what stays behind"
    p: "The preview report lists these one by one for your own file."
    cols:
      - { h: "Set up again", l: ["IPsec and WireGuard tunnels", "Captive portal", "Panel users", "LAGG and bridges", "Plugins"] }
      - { h: "Arrives switched off", l: ["Rules with a schedule: add the schedule, then switch them on", "Port forwards that no rule allowed"] }
      - { h: "Left out", l: ["IPv6 rules", "Rules in the \"out\" direction", "Rules with a source port", "Several interfaces in one rule"] }
  - type: rows
    cols: 3
    h: "Keep the interruption short and the way back open"
    items:
      - { h: "Prepare it on the desk", d: "Install the new device before connecting it to your network, import, and compare the rules with the old one." }
      - { h: "Move the cables at a quiet time", d: "Test the internet, DHCP, DNS, the port forwards and one VPN connection." }
      - { h: "Keep the old device", d: "Leave it as it is for a few days. If something goes wrong, moving the cables back is enough." }
  - type: faq
    tone: tint
    h: "Frequently asked questions"
    items:
      - { q: "Do my OpenVPN users need new profiles?", a: "No. The existing profiles connect once the new device has the old firewall's address. If certificates were revoked on OPNsense, revoke them again." }
      - { q: "Can I migrate only the firewall rules?", a: "The import brings interfaces, rules, NAT, aliases, DHCP and DNS together. Rules depend on interfaces and aliases, so they are not taken on their own." }
      - { q: "Is my config.xml stored?", a: "No. The file is only read, and the report shows no passwords or keys." }
      - { q: "Can I import a pfSense file too?", a: "No, the import is for OPNsense only. pfSense settings have to be entered by hand." }
      - { q: "When is it better to stay with OPNsense?", a: "If you need a product with fully open code, a wide choice of plugins, or IPv6 on your internal networks. The [comparison page](/compare/) has the details." }
    more: [{ t: "Migration chapter in the manual", u: "/manual/migrating-from-opnsense/" }]
---
