---
title: "AI Assistant"
h1: "Ask your firewall a question"
seo_title: "AI Assistant for Your Firewall | Stratum FW"
description: "Stratum FW AI Assistant answers from the firewall's live state, prepares rules, and applies nothing without you. Works with Claude, OpenAI, Gemini, DeepSeek, PlusClouds AI or Ollama on your own network."
lead: "AI Assistant answers from the live state of your firewall. It can prepare a change for you, and you save and apply it. It replies in the language you write in."
date: 2026-11-18
translationKey: "product-ai-assistant"
aliases: ["/ai-assistant/"]
actions:
  - { t: "Read how to set it up", u: "/manual/diagnostics-ai-assistant/" }
hero_img: "home/ai.webp"
hero_alt: "AI Assistant has prepared a rule, shows what would change and leaves saving to the administrator"
sections:
  - type: rows
    h: "You can ask things like"
    items:
      - { h: "\"What was blocked in the last hour, and where did it come from?\"", d: "It reads the firewall log and sums it up." }
      - { h: "\"Why can't the computer in accounting reach the internet?\"", d: "It looks at the rules, DHCP and the block records." }
      - { h: "\"Summarise today's intrusion alerts.\"", d: "It tells you whether a device inside is behaving suspiciously." }
      - { h: "\"Forward port 8443 to 192.168.1.20, open only from my office address.\"", d: "It prepares the port forward and asks for your approval." }
  - type: steps
    tone: dark
    h: "How is a change made?"
    steps:
      - { h: "The assistant prepares it", d: "The change is first tested on a copy of the configuration." }
      - { h: "You read it", d: "The What would change box shows the difference, with any warnings." }
      - { h: "You apply it", d: "First Save this change, then Apply changes. The assistant cannot press either button." }
  - type: table
    h: "What can it touch, and what can it not?"
    th: ["Can prepare", "Cannot touch"]
    rows:
      - ["A firewall rule", "Interfaces and VLANs"]
      - ["A port forward", "Users and management access"]
      - ["An alias", "VPN settings"]
    note: "You can switch off the ability to prepare changes altogether. It then only reads and answers."
  - type: rows
    tone: tint
    h: "Which data goes where?"
    items:
      - { h: "To the provider you choose", d: "Your question and the data read for the answer are sent to the AI provider you selected. The provider sets the cost of use." }
      - { h: "Never sent", d: "Passwords, keys and VPN configurations." }
      - { h: "Public IP addresses", d: "Replaced by names such as PUB-1 by default. You still see the real address on screen." }
      - { h: "If nothing may leave your network", d: "Choose Ollama running on your own server. It needs no API key." }
  - type: rows
    h: "You can connect your own AI tool as well"
    p: "With MCP support, an outside tool such as Claude or ChatGPT can put questions to your firewall. This connection is read-only."
    items:
      - { h: "Providers", d: "Anthropic (Claude), PlusClouds AI, OpenAI, DeepSeek, Google Gemini and Ollama." }
      - { h: "You set the limits", d: "Give each tool its own key and switch off any information you do not want to share." }
    more: [{ t: "Setting up MCP", u: "/manual/system-settings-snmp-mcp/" }]
  - type: text
    tone: tint
    h: "AI can be wrong"
    body: "The assistant is a quick starting point and the decision stays with you. Before an important one, open the page in question and check. Only administrators can use the assistant."
---
