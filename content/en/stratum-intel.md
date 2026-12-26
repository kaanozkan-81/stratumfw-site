---
title: "Stratum Intel"
h1: "Block harmful Turkish content with a list renewed every day"
seo_title: "Block Harmful Content and Betting Sites: Stratum Intel"
description: "Stratum Intel reviews the sites visited in Türkiye and sorts them into categories. It blocks betting and adult sites together with the copies that change their number."
lead: "Foreign lists often miss Turkish betting and adult sites, together with the copies that keep changing their name. Stratum Intel is our own list that fills this gap, and Web Filter receives it by itself every day."
url: "/stratum-intel/"
translationKey: "stratum-intel"
actions:
  - { t: "Download Stratum FW", u: "/download/" }
  - { t: "How does it work?", u: "#how" }
sections:
  - type: rows
    h: "Why do we make our own list?"
    p: "Figures as of 26 December 2026."
    cols: 3
    items:
      - { h: "69% were not in the ready-made lists", d: "The share of the 7,340 betting and adult sites we checked that were missing from the lists we use." }
      - { h: "61,443 names that can be blocked", d: "The sites on the list together with their next numbers." }
      - { h: "350,000 sites in the queue", d: "The review goes on, and the list is renewed every day." }
  - type: steps
    id: how
    tone: dark
    h: "How does a site get on the list?"
    steps:
      - { h: "It is chosen", d: "The sites people in Türkiye really visit are taken from Google's public Chrome UX Report data." }
      - { h: "It is read", d: "Two separate AI models read the page of the site. If they do not agree, the site does not enter that category." }
      - { h: "It is signed and delivered", d: "Your firewall takes the list by itself every day. It does not use a list with a wrong signature." }
  - type: rows
    h: "Two measures against sites that change their number"
    items:
      - { h: "The next numbers are blocked in advance", d: "If name1234.com is on the list, name1235.com and the ones after it are blocked too." }
      - { h: "A new address is recognised by its name", d: "About 450 betting families are recognised by name. With **Catch new betting addresses by their name** on, the first visit may open, and the site is blocked a few seconds later." }
  - type: rows
    tone: tint
    h: "Start with a ready-made policy"
    cols: 3
    items:
      - { h: "You choose a policy", d: "Office, Office strict, Basic or Guest Wi-Fi. One page covers every network, user and group. Nothing is blocked until you switch it on." }
      - { h: "Not only betting", d: "There are categories for adult sites, piracy, games, dating, shopping and more. You choose Allow or Block next to each." }
      - { h: "You stop attempts to avoid it", d: "With **Devices cannot go around the filter** on, a browser with encrypted DNS goes through the filter too." }
    more: [{ t: "Web Filter chapter", u: "/manual/firewall-web-filter/" }, { t: "Release notes", u: "/download/#changelog" }]
  - type: rows
    h: "Against wrong blocking and interruptions"
    items:
      - { h: "Public bodies are protected", d: "Public bodies and the best-known clean sites cannot get into a dangerous category." }
      - { h: "The list stays if the connection fails", d: "If a new list cannot be fetched, the last good one keeps working." }
      - { h: "Browsing data does not reach us", d: "Your firewall only downloads the list. Visited sites and user data are not sent." }
      - { h: "No list knows every site", d: "A newly opened site may open until it is on the list. Tell us about a site that was missed or wrongly blocked.", u: "/company/contact/" }
  - type: text
    tone: tint
    h: "Next: a hunter for newly opened harmful sites"
    body: "Fraud sites often live for only a few days. The hunter we are building watches new site certificates and newly registered domain names. It looks for sites that imitate banks, public services, carriers and shops.\n\n**It is in its observation phase and does not block yet.** We are verifying what it finds. Today, harmful sites are blocked by [DNS Security](/manual/security-dns-security/)."
  - type: faq
    h: "Frequently asked questions"
    items:
      - { q: "Which version has it?", a: "Stratum FW 0.55.25 and later. Update an installed device under **System > Update**." }
      - { q: "Do I have to install anything on the computers?", a: "No. Blocking happens on the firewall, by the name of the site. A certificate on the devices is needed only if you want an explanation page in the browser." }
      - { q: "Does it work on a small device?", a: "We recommend 4 GB of memory for Web Filter. If a category does not fit, it is loaded without our additions instead of being left out." }
      - { q: "What if someone opens a blocked site through a VPN?", a: "Web Filter looks at the name of a site and cannot see inside a VPN tunnel. You can block VPN sites with Web Filter and VPN applications with [Application Control](/manual/firewall-application-control/)." }
---
