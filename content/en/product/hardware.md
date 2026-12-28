---
title: "Hardware"
h1: "Hardware requirements and choosing a device"
seo_title: "Stratum FW Hardware Requirements: Mini PC, Server, VM"
description: "Choosing the processor, memory, disk and network cards for Stratum FW. Mini PC, network appliance, server, Proxmox, KVM, VMware ESXi, Hyper-V and VirtualBox."
lead: "Stratum FW is not tied to a hardware brand. It installs on a server, a network appliance, a virtual machine or a small device in a branch. What decides the size is which protection you plan to switch on."
translationKey: "product-hardware"
actions:
  - { t: "Download the installer", u: "/download/" }
  - { t: "Help me choose hardware", u: "/company/contact/" }
sections:
  - type: table
    h: "Memory for what you plan to run"
    th: ["Use", "Memory", "Disk", "Network ports"]
    rows:
      - ["Firewall, NAT, DHCP and VPN", "2 GB", "8 GB", "At least 2 recommended"]
      - ["With DNS lists and Web Filter", "4 GB", "32 GB SSD", "At least 2 recommended"]
      - ["With Intrusion Detection", "8 GB or more", "32 GB SSD or more", "At least 2 recommended"]
      - ["High Availability", "The same in both devices", "The same in both devices", "One more free port for sync"]
    note: "A processor with AES-NI makes the VPN faster. If you plan to keep the Traffic Log for a long time, choose a bigger disk."
  - type: rows
    tone: tint
    h: "Where can it be installed?"
    items:
      - { h: "Server", d: "You can also attach the ISO through iDRAC, iLO or IPMI." }
      - { h: "Virtual machine", d: "Proxmox, KVM, VMware ESXi, Hyper-V and VirtualBox. Add at least two network cards before you start." }
      - { h: "Network appliance or mini PC", d: "Suitable for a branch or a small office. Without a video output, install it over the console port (115200 baud, 8N1)." }
      - { h: "PlusClouds cloud", d: "Stratum FW Cloud Edition, the separate version for your cloud servers, comes ready on PlusClouds.", u: "/plusclouds/" }
  - type: split
    h: "Ports and VLANs"
    p: "The panel calls the ports Port0, Port1 and Port2, and you give each network its own name. With a managed switch, a single port can carry several networks."
    points:
      - "Two ports are enough for most offices: one for the internet, one for the internal network. Guests and cameras become VLANs."
      - "Add another port for a second internet line."
    more: [{ t: "Port and VLAN settings", u: "/manual/interfaces-assignments/" }]
    img: "pages/networks.webp"
    alt: "Ports and VLANs in the same list"
  - type: steps
    tone: dark
    h: "Installation"
    steps:
      - { h: "Prepare the media", d: "Download the ISO for a virtual machine or the IMG for a USB stick. Write the IMG with Rufus or balenaEtcher.", a: "Download page", u: "/download/" }
      - { h: "Install", d: "Start the device from the stick, choose the disk and the root password. All data on that disk is erased." }
      - { h: "Follow the wizard", d: "Choose which port is the internet and which is the internal network, and set the panel password. The address of the panel appears on screen.", a: "Installation chapter", u: "/manual/installation/" }
---
