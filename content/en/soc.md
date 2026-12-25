---
title: "Stratum SOC"
h1: "What is happening at your servers' door?"
seo_title: "Stratum SOC: AI-Assisted Security Monitoring for Servers"
description: "Stratum SOC watches sign-ins and attacks on your servers, alerts you to suspicious sign-ins and explains in plain language what to do."
lead: "Stratum SOC watches the attacks and sign-ins on your servers. When a sign-in looks suspicious, it alerts you and explains in plain language what happened and what to do."
url: "/soc/"
translationKey: "stratum-soc"
hero_img: "soc/durum-en.webp"
hero_alt: "Stratum SOC status screen: a question about an unknown login and a chart of the attempts in the last 24 hours"
cta_h: "See Stratum SOC on your servers"
cta_p: "Tell us how many servers you have and where they run, and we will agree on the scope and price together."
actions:
  - { t: "Ask about SOC", u: "/company/contact/" }
  - { t: "How does it work?", u: "#how" }
sections:
  - type: rows
    h: "It answers three questions"
    p: "Every server on the internet is probed all the time. On 23 December 2026 our trial gateway blocked 78,712 connection attempts from 5,586 different addresses in 24 hours. You do not need a security team to read these records."
    cols: 3
    items:
      - { h: "Who is trying my door?", d: "Which address, from which country, is trying which port on which server." }
      - { h: "Did anyone get in?", d: "Sign-ins from an unknown address, or after a large number of attempts." }
      - { h: "What should I do now?", d: "The steps to take, in order, and a ready report for the firewall." }
  - type: steps
    id: how
    tone: dark
    h: "What happens when a sign-in looks suspicious?"
    steps:
      - { h: "It notices", d: "Records from your servers are read about every 20 seconds. A sign-in from an address never seen before opens an incident." }
      - { h: "It asks you", d: "You get the question **Was it you?** by Telegram and e-mail, usually within a minute. Ordinary attempts do not send a message." }
      - { h: "It guides you", d: "If it was not you, the incident becomes critical. You see the steps in order, and a firewall report is prepared." }
  - type: split
    h: "One question, two buttons"
    p: "The incident page tells you in two sentences what happened and asks whether the login was yours."
    points:
      - "**Yes, it was me**: the address is remembered and you are not asked again."
      - "**No, it was not me**: the steps to take and the firewall report are prepared."
    img: "soc/olay-en.webp"
    alt: "Incident page with the buttons Yes, it was me and No, it was not me"
  - type: wide
    tone: tint
    h: "Which countries do the attempts come from?"
    p: "For each country you see the number of attempts, blocked connections and different addresses, with the ports tried most."
    img: "soc/ulkeler-en.webp"
    alt: "Countries page with country, attempts, blocked, addresses and ports"
  - type: table
    h: "What do you see in the panel?"
    th: ["Section", "What is in it?"]
    rows:
      - ["Attacks", "SSH, HTTP, HTTPS, RDP, SNMP, ping and other ports. Each address is one row: how many attempts, on which server, and whether it was blocked."]
      - ["Countries", "How many attempts came from which country, and to which port."]
      - ["Web", "Searches for hidden files, password attempts and SQL attempts in nginx records. If your server really handed out a hidden file, you get an alert."]
      - ["Breaches and measures", "Cases where someone got in or that wait for your answer, with a list of steps."]
      - ["Journal", "What happened day by day, in plain sentences. Kept for 90 days, can be downloaded for Excel."]
      - ["AI Assistant", "Answers questions such as \"How many attacks were there today?\" and prepares PDF and Excel reports."]
      - ["Notifications", "Immediate alerts, a daily summary on Telegram and a daily PDF report by e-mail."]
    note: "The panel is in Turkish and English. Attack details are kept for 14 days. The screenshots are from our own servers, with addresses and names hidden."
  - type: table
    tone: tint
    h: "The firewall is the lock, SOC is the camera"
    p: "Someone who comes through an open door with a stolen password is an allowed connection for the firewall. SOC notices that the address has never been seen before and asks you."
    th: ["", "Stratum FW", "Stratum SOC"]
    rows:
      - ["Its job", "Manages and blocks traffic", "Watches, explains and alerts"]
      - ["The question it answers", "Who may pass?", "Who tried, who got in, what to do?"]
      - ["Together", "Learns from the SOC report which address to block", "Also shows what the firewall blocked"]
    note: "SOC also works without Stratum FW."
    more: [{ t: "Stratum FW features", u: "/product/features/" }]
  - type: rows
    h: "AI explains, rules decide"
    items:
      - { h: "Fixed rules decide", d: "Rules decide what counts as an incident and how serious it is. The list of measures is written in advance too." }
      - { h: "Names are replaced", d: "Server names, IP addresses and private account names are replaced with aliases before they are sent to the AI." }
      - { h: "It works without AI too", d: "If PlusClouds AI cannot be reached, monitoring, alerts and measures continue." }
      - { h: "Records stay on your server", d: "Every customer has their own SOC server. SOC does not sign in to the servers it watches or change anything on them." }
  - type: faq
    tone: tint
    h: "Frequently asked questions"
    items:
      - { q: "Does Stratum SOC block attacks itself?", a: "No. It watches, alerts and advises. Blocking is the firewall's job, so you manage the rules in one place." }
      - { q: "Where is it installed?", a: "On a separate server running Debian 13. A small monitoring program is also installed on the servers to be watched." }
      - { q: "Does your team watch the records?", a: "No. Stratum SOC is monitoring software that runs on your own server. Alerts come directly to you." }
      - { q: "What does it not watch?", a: "It does not scan for viruses or watch file changes inside the server." }
      - { q: "How can I get it?", a: "[Write to us](/company/contact/). Tell us how many servers you have and where they run, and we will agree on the scope together." }
---
