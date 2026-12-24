---
title: "Education"
h1: "A place for everyone on the school network"
seo_title: "School and Campus Firewall: Web Filter and Speed Limits"
description: "Stratum FW for schools, dormitories and libraries: separate office, teacher and student networks, content filtering, Safe Search and a speed limit per device."
lead: "A student's phone, a teacher's computer and the office server should not follow the same rule. With Stratum FW, each network gets its own filter and speed. The number of students does not change the price."
actions:
  - { t: "Open the live demo", u: "https://demo.stratumfw.com" }
  - { t: "Contact us", u: "/company/contact/" }
sections:
  - type: topo
    h: "An example school network"
    up:
      - { n: "First line", d: "Office, teachers and classrooms" }
      - { n: "Second line", d: "Student Wi-Fi and backup" }
    fw: { n: "Stratum FW", d: "Every network from one panel" }
    down:
      - { n: "Office", d: "Cannot be reached from student networks." }
      - { n: "Teachers", d: "Harmful sites and phishing blocked." }
      - { n: "Computer lab", d: "Strict content filter, Safe Search on." }
      - { n: "Student Wi-Fi", d: "Content filter and a speed limit per device." }
  - type: split
    tone: tint
    h: "A content filter for each network"
    p: "Choose categories such as gambling, adult content, social media, games and VPN services network by network. Nothing is installed on the students' devices."
    points:
      - "Safe Search is enforced: Google, Bing and DuckDuckGo hide explicit results, YouTube opens in restricted mode."
      - "Attempts to get around the filter with another DNS server are closed off."
      - "A site blocked by mistake becomes an exception with one line."
    more: [{ t: "Web Filter", u: "/manual/firewall-web-filter/" }, { t: "DNS Security", u: "/manual/security-dns-security/" }]
    img: "pages/policy.webp"
    alt: "Web Filter policy: the networks it applies to and the Safe Search option"
  - type: split
    flip: true
    h: "One student should not fill the whole line"
    p: "Set the limit for the network as a whole or for each device separately, with different values for download and upload."
    points:
      - "With \"Each device\", every phone gets its own share."
      - "Scheduled rules behave differently during lessons and in the evening."
    more: [{ t: "Speed limits", u: "/manual/firewall-shaper/" }, { t: "Scheduled rules", u: "/manual/firewall-schedules/" }]
    img: "pages/shaper.webp"
    alt: "Bandwidth limits: 20 Mbit download and 10 Mbit upload for each device on the guest network"
  - type: rows
    tone: tint
    h: "Records and personal data"
    items:
      - { h: "Which device looked up which site?", d: "Web Activity shows it. It records only the name of the site, not the content of the page.", u: "/manual/diagnostics-web-activity/" }
      - { h: "Who had this address that day?", d: "The DHCP history keeps which device held an IP address on which date." }
      - { h: "Tying Wi-Fi to a sign-in", d: "With the captive portal, signing in is required and connection records go to a separate log server.", u: "/manual/services-captive-portal/" }
      - { h: "Informing people is up to you", d: "These records are personal data. Set the retention period and inform users according to the law that applies to you." }
---
