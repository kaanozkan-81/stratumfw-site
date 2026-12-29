---
title: "Stratum Analytics"
h1: "How many people really visited your website?"
seo_title: "Stratum Analytics: Real Visitor Counts for Your Website"
description: "Stratum Analytics tells the real people on your website from robots, shows where they came from and what they read, and keeps the records on your own server."
lead: "A large part of the visits to a website can come from search engines and automated programs. Stratum Analytics sets them apart and counts only real people for you."
url: "/web-analytics/"
translationKey: "stratum-analytics"
hero_img: "analytics/overview.webp"
hero_alt: "First screen of Stratum Analytics: number of real people in the chosen period, daily chart and notable visits"
cta_h: "Would you like to see it on your own website?"
cta_p: "Send us the address of your website and where it is hosted. We will check that it fits and plan the setup together."
actions:
  - { t: "Get in touch with us", u: "/company/contact/" }
  - { t: "How does it tell?", u: "#telling" }
sections:
  - type: rows
    h: "Decide about your website with solid numbers"
    p: "Made for the websites of individuals, companies and institutions. The panel speaks plainly, and you do not need to be an expert to read it."
    cols: 3
    items:
      - { h: "How many real people came?", d: "The first line answers for the period you choose. Robots and your own visits are not part of the number." }
      - { h: "Where did they come from?", d: "Google, social media, AI chats or a link on another website. You also see the country, and the city when it is known." }
      - { h: "What did they look at?", d: "See which pages they opened and how long they stayed on each page on average." }
  - type: who
    tone: dark
    id: telling
    h: "Person or robot?"
    p: "Stratum Analytics weighs the traces each visitor leaves together. Pick a visitor and see how it reaches a decision."
    pick: "Sample visitors"
    robot: "Robot"
    unsure: "Unclear"
    person: "Real person"
    visitors:
      - n: "The evening reader"
        d: "Opened four pages, stayed two minutes"
        r: person
        p: 88
        a: "All the evidence points the same way, so the visitor is counted."
        e: [{ ok: true, t: "Came from Google" }, { ok: true, t: "Moved between four pages" }, { ok: true, t: "Was active on the pages for two minutes" }, { ok: true, t: "Mouse or touch movement seen" }]
      - n: "The quick look"
        d: "Opened one page and left"
        r: unsure
        p: 50
        a: "There is not enough evidence, so it is not counted and appears in a separate list."
        e: [{ ok: true, t: "Touch movement seen" }, { ok: true, t: "Time zone matches the country" }, { ok: false, t: "Opened one page and left at once" }]
      - n: "The program dressed as a browser"
        d: "Introduced itself as Chrome"
        r: robot
        p: 14
        a: "It looks like a browser but left no human trace, so it is not counted."
        e: [{ ok: false, t: "Connects from a data centre" }, { ok: false, t: "No mouse, touch or keyboard movement at all" }, { ok: false, t: "Screen size is the default of automated browsers" }, { ok: false, t: "Opened one page and left at once" }]
      - n: "The program looking for holes"
        d: "Tried dozens of addresses in a minute"
        r: robot
        p: 4
        a: "It did not come to read your website but to find its weak spot. It goes to the robot list."
        e: [{ ok: false, t: "Asked for admin pages that do not exist" }, { ok: false, t: "Came by the server's IP address, not by the website's name" }, { ok: false, t: "Never loaded the files that make up the page" }]
  - type: split
    h: "You also see the reason"
    p: "Click a visitor to open, one by one, the reasons that made it a real person, unclear or a robot. The screens show sample data, and the panel is in Turkish today."
    points:
      - "Every page it opened is listed in order, with the time and how long it stayed."
      - "If you disagree, change the decision with one click, or give a name to a visitor you know."
      - "Browsers that open the panel are put in your own group automatically."
    img: "analytics/visitor.webp"
    alt: "Details of a visitor: the reasons it counts as a real person and the pages it opened"
  - type: wide
    tone: tint
    h: "Every visitor on one readable line"
    p: "Where it came from, what it did, when it came and why it is in this group. Search the list by country, source or network."
    img: "analytics/visitors.webp"
    alt: "Visitor list with columns for who, source, activity, last visit and the reason for the group"
  - type: rows
    h: "The records stay with you"
    items:
      - { h: "Runs on your own server", d: "Visitor records are kept on the server of your website. They are not sent to an advertising network or to us." }
      - { h: "Addresses are shortened", d: "The panel opens with shortened IP addresses. Showing them in full is a separate choice." }
      - { h: "Old records are deleted", d: "Records with addresses are kept for 180 days and robot records for 15 days. After that only daily numbers remain." }
      - { h: "Your data is yours to take", d: "Download the data of the period you choose from the panel as a file." }
  - type: steps
    tone: dark
    h: "How does it start on your website?"
    steps:
      - { h: "Write to us", d: "Tell us the address of your website, where it is hosted and what you want to see." }
      - { h: "We look at it together", d: "We check your server and your cookie notice, and settle the scope." }
      - { h: "We set it up and hand it over", d: "We install the panel on your server, fit it to your website and show you how to read it." }
  - type: faq
    h: "Frequently asked questions"
    items:
      - { q: "How can I get Stratum Analytics?", a: "Each setup is made for one website. [Get in touch with us](/company/contact/) and we will work out what you need together." }
      - { q: "I use Google Analytics. Does this replace it?", a: "They can also run together. Stratum Analytics focuses on seeing everyone who reaches your server and telling real people from robots. You do not have to give up the tools you use to measure advertising." }
      - { q: "What kind of hosting do I need?", a: "The panel is installed on the server your website runs on and reads its access logs. On shared hosting this is not always possible. Tell us what you use and we will say whether it fits." }
      - { q: "Do I have to inform my visitors?", a: "Yes. An IP address and browser details can count as personal data. We work out together what to add to your privacy text and cookie notice during setup. Ask your legal adviser about the final wording." }
      - { q: "Are the numbers exact?", a: "No tool can prove for certain that a visitor is a person. That is why the panel shows the reason for each decision and keeps the unclear ones in a group of their own." }
---
