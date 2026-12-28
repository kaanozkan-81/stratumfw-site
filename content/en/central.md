---
title: "Stratum Central"
h1: "All your firewalls on one screen"
seo_title: "Stratum Central: Central Firewall Monitoring and Updates"
description: "Stratum Central shows the Stratum FW devices in your branches in one list: online or not, which version, how busy. Updates and restarts start from there too."
lead: "Stratum Central brings your Stratum FW devices in different places into one list. See which ones are running, which version they have and how busy they are, and start updates from there."
url: "/central/"
translationKey: "stratum-central"
hero_img: "central/devices.webp"
hero_alt: "Stratum Central device list with status, customer, version, public IP, CPU and memory columns"
cta_h: "More than one location?"
cta_p: "Tell us how many devices you have and where they run, and we will connect them to Central together."
actions:
  - { t: "Create an account", u: "https://central.stratumfw.com/signup" }
  - { t: "How do I connect?", u: "#how" }
sections:
  - type: rows
    h: "Start the day with one look"
    cols: 3
    items:
      - { h: "Which device is down?", d: "A device that has been silent for 90 seconds shows as **Offline** and joins the **Needs attention** list on the first page." }
      - { h: "Which one runs an old version?", d: "The list shows the Stratum FW version of every device, so you find the one to update without searching." }
      - { h: "Which one is struggling?", d: "CPU and memory use is renewed once a minute, and a device under load stands out in the list." }
  - type: central
    tone: dark
    id: command
    h: "Manage branches without opening a port"
    p: "Every firewall opens the connection itself, outwards and encrypted. A branch needs no port forward and no static IP address. Pick an operation and watch the command travel to the warehouse and back."
    top: "Collects the status, signs the command"
    ops_label: "Operation to try"
    allow: "The device in the warehouse allows remote management"
    online: "Online"
    offline: "Offline"
    idle: "Pick an operation. The drawing is an example and is not connected to real devices."
    refused: "The firewall refuses the command: remote management is off. Monitoring carries on."
    ops:
      - { t: "Check connection", r: ["Central signs the command and sends it to the warehouse.", "The firewall verifies the signature and answers.", "The result is recorded: the device answered, with the time it took."] }
      - { t: "Install update", r: ["After you confirm, Central signs the command and sends it to the warehouse.", "The firewall verifies the signature, then downloads and installs the new version itself.", "The result is recorded with the new version number."] }
      - { t: "Reboot", r: ["You confirm by typing the device name, and Central signs the command.", "The firewall verifies the signature and restarts.", "The result is recorded once the device is back."] }
    sites:
      - { n: "Head office", v: "0.55.31" }
      - { n: "Warehouse", v: "0.55.31", target: true }
      - { n: "Store", v: "0.55.29", off: true }
      - { n: "Hotel", v: "0.55.31" }
      - { n: "School", v: "0.55.31" }
  - type: split
    h: "Update a branch without going there"
    p: "The page of a device has four operations: check the connection, check for updates, install the update and reboot. The screens show sample data."
    points:
      - "An update goes through its own confirmation page. To reboot, you type the name of the device."
      - "The **Operations** tab shows who asked for each operation, when, and how it ended."
      - "Only one operation runs on a device at a time."
    img: "central/device.webp"
    alt: "Page of a device: remote management operations, device details, CPU and memory use"
  - type: steps
    id: how
    tone: dark
    h: "Connect a firewall in three steps"
    steps:
      - { h: "Create your account", d: "Confirm your email address and set up two-factor sign-in.", a: "Create an account", u: "https://central.stratumfw.com/signup" }
      - { h: "Get a code on the firewall", d: "Open **System > Stratum Central** and press **Register with approval**.", a: "Read in the manual", u: "/manual/system-stratum-central/" }
      - { h: "Approve the code in Central", d: "The device appears in the list within a few seconds.", a: "Sign in", u: "https://central.stratumfw.com" }
  - type: split
    flip: true
    h: "The device has the last word"
    p: "Remote management is allowed, and taken back, only from the firewall's own panel."
    points:
      - "With it off, Central only monitors and every command is refused."
      - "Commands are signed and valid for 60 seconds. The device never accepts a shell command."
      - "The key of the device is created on the device and never leaves it."
    img: "pages/central.webp"
    alt: "Stratum Central page of the firewall: permission for remote management and the register buttons"
  - type: wide
    tone: tint
    h: "If you look after several customers"
    p: "Group devices by customer and see them all on one first page. Each customer account sees only its own devices. For a reseller account, [get in touch with us](/company/contact/)."
    img: "central/overview.webp"
    alt: "Stratum Central first page: numbers of online and offline devices, devices that need attention and recent activity"
  - type: faq
    h: "Frequently asked questions"
    items:
      - { q: "Do I lose the internet if Central cannot be reached?", a: "No. The firewall works on its own, with its rules and records on the device. When the connection returns, it reconnects to Central by itself." }
      - { q: "Does Central see the traffic on my network?", a: "No. The device reports only its name, version, IP address, uptime, CPU and memory use. Visited sites and traffic records are not sent." }
      - { q: "Can I change rules from Central?", a: "Not in this version. Rules and settings are managed in the panel of each device. Today Central monitors, updates and restarts." }
      - { q: "Which Stratum FW version do I need?", a: "0.44.0 or later. The current installer is on the [download page](/download/)." }
      - { q: "I have one device. Is it useful for me?", a: "Yes. While you are away you can see whether your device is running and start its update." }
---
