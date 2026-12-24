---
title: "FAQ"
h1: "Frequently asked questions"
seo_title: "Stratum FW Frequently Asked Questions"
description: "Is Stratum FW free, what hardware does it run on, how do you move from OPNsense, how do updates work and how do you get support?"
lead: "If your question is not answered here, write to [info@stratumfw.com](mailto:info@stratumfw.com)."
sections:
  - type: faq
    h: "Price and support"
    items:
      - { q: "Does Stratum FW cost anything?", a: "No. It is free to use. There is no subscription, licence key, user limit or paid feature." }
      - { q: "Do you offer paid services?", a: "Yes, they are optional. You can hire us for installation, migration and monthly or yearly maintenance. You do not need a service to use the product." }
      - { q: "Who provides support?", a: "The people who build the product. Reach us by the phone or e-mail on the [contact page](/company/contact/)." }
      - { q: "What language is the panel in?", a: "The panel is in English. The [user manual](/manual/) is available in English and Turkish. AI Assistant replies in the language you write in." }
  - type: faq
    tone: tint
    h: "Installation and hardware"
    items:
      - { q: "Can I see it without installing?", a: "Yes. The [live demo](https://demo.stratumfw.com) opens in your browser." }
      - { q: "What hardware do I need?", a: "A device with a 64-bit x86 processor, at least 2 GB of memory and an 8 GB disk. We recommend 4 GB of memory for DNS lists and Web Filter, and 8 GB or more for Intrusion Detection. See [Hardware](/product/hardware/)." }
      - { q: "Does it run in a virtual machine?", a: "Yes: Proxmox, KVM, VMware ESXi, Hyper-V and VirtualBox." }
      - { q: "Should I download the ISO or the IMG?", a: "The ISO for a virtual machine, the IMG for a USB stick. Both install the same system and work with a screen or over the console port." }
      - { q: "Can I bring my OPNsense settings?", a: "Yes. Interfaces, rules, aliases, NAT, DHCP, DNS and, if you like, OpenVPN are imported. IPsec, WireGuard, the captive portal and plugins are set up again. [Migration guide](/manual/migrating-from-opnsense/)" }
  - type: faq
    h: "Security and VPN"
    items:
      - { q: "Are the security features on after installation?", a: "No, they all come switched off. Turn on what you need, watch it for a few days, then move on to the next. [Recommended order](/manual/security/)" }
      - { q: "Does it open encrypted HTTPS traffic?", a: "Web Filter and DNS Security do not. They only look at the name of the site. Download Control does open the HTTPS connection to inspect downloads, and only on computers where you installed its certificate and set the proxy. Banks and government sites stay on the never-opened list. [Download Control](/manual/firewall-download-control/)" }
      - { q: "Can I build a tunnel with another brand of firewall?", a: "Yes, with IPsec: FortiGate, MikroTik, Cisco and others. [IPsec chapter](/manual/vpn-ipsec/)" }
      - { q: "The filters stop my TV from working. What should I do?", a: "Add it to [Trusted Devices](/manual/security-trusted-devices/). It then reaches the internet without passing through the security filters." }
      - { q: "Is IPv6 supported?", a: "For now only on the main internet line and for the firewall itself. Devices on the internal networks do not get IPv6 in this version." }
  - type: faq
    tone: tint
    h: "Redundancy, updates and records"
    items:
      - { q: "What happens if the device breaks down?", a: "If you set up High Availability with two devices, the standby takes over within seconds. With a single device, load your encrypted backup on a new one and carry on." }
      - { q: "Do updates install themselves?", a: "No. The panel checks for a new version every night and tells you. You choose the time." }
      - { q: "Can I go back if an update causes trouble?", a: "Yes. A copy of the system is made before every update. Pick it from the list to return to it." }
      - { q: "Where do my traffic records go?", a: "They stay on the disk of your own firewall. You can send them to your own syslog server." }
---
