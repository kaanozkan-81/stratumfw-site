---
title: "Stratum Hotspot"
h1: "Manage guest Wi‑Fi from one panel"
seo_title: "Stratum Hotspot: Guest Wi-Fi Management for Hotels and Businesses"
description: "A central hotspot panel for hotels, staff housing, campuses and businesses with several sites: welcome screen, users, temporary codes, speed packages and records."
lead: "Stratum Hotspot is a cloud panel for hotels, staff housing, campuses and businesses with several sites. The devices on site connect to it, and you manage guest sign-ins in one place."
translationKey: "stratum-hotspot-overview"
weight: 1
actions:
  - { t: "Request a hotspot", u: "/company/contact/" }
  - { t: "Sign in to the panel", u: "https://hotspot.stratumfw.com" }
sections:
  - type: rows
    h: "Less work for reception and IT"
    items:
      - { h: "Your own welcome screen", d: "Your logo, colour and text. Guests see it in Turkish, English, Russian or German." }
      - { h: "Accounts for rooms or people", d: "Give each room or guest a user name and password, and set how long they are valid." }
      - { h: "Temporary codes for meetings", d: "Create codes valid from 30 minutes to 7 days, then print them as cards to hand out." }
      - { h: "Speed and time packages", d: "Use a package to decide how fast and for how long a guest is connected." }
      - { h: "Active sessions and records", d: "See who is connected now, sign-in attempts and past sessions." }
      - { h: "Allowed devices", d: "Let devices such as TVs or cash registers connect by MAC address, without a password." }
  - type: steps
    tone: dark
    h: "How does it work?"
    steps:
      - { h: "A guest connects", d: "The Stratum FW or MikroTik device in the building opens the welcome screen." }
      - { h: "The panel decides", d: "The sign-in is checked with the central RADIUS server: user, package and device list." }
      - { h: "It is recorded", d: "The start and end of the session are written to the panel. The device connects to the server itself, so you open no port." }
  - type: table
    h: "Everyone sees only their own data"
    th: ["Role", "What can they see and do?"]
    rows:
      - ["Customer", "Manages the users, codes and records of their own organisation only."]
      - ["Reseller", "Sets up their own customers and devices. Cannot see the customers of other resellers."]
      - ["Stratum team", "Manages the resellers and the system."]
    note: "There is no public sign-up. The Stratum team or your reseller opens your account. The panel itself is in Turkish."
    more: [{ t: "Panel manual", u: "/hotspot/user-manual/" }]
  - type: rows
    tone: tint
    h: "Which one suits you?"
    items:
      - { h: "One building: Captive Portal inside Stratum FW", d: "No extra server. The sign-in page, local accounts and speed limits come with the firewall.", u: "/manual/services-captive-portal/" }
      - { h: "Several buildings or customers: Stratum Hotspot", d: "Every site in one panel, with separate roles. Write to us for details and setup.", u: "/company/contact/" }
---
