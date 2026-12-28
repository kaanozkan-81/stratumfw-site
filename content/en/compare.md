---
title: "Comparison"
h1: "Stratum FW, or something else?"
seo_title: "Stratum FW vs OPNsense, pfSense, FortiGate and Sophos"
description: "How Stratum FW differs from OPNsense, pfSense, FortiGate and Sophos Firewall in licensing, subscriptions and features. When to choose Stratum FW, and when not to."
lead: "All of these products do their job. The difference mostly shows in the licensing model and in daily use. We have also written down where we fall short."
translationKey: "firewall-comparison"
aliases:
  - /opnsense-alternative/
  - /pfsense-alternative/
  - /freebsd-firewall/
  - /fortigate-alternative/
  - /sophos-utm-alternative/
  - /watchguard-alternative/
sections:
  - type: table
    h: "How is it licensed, and what if the subscription ends?"
    th: ["Product", "Price model", "If the subscription ends"]
    rows:
      - ["Stratum FW", "Free. A monthly or yearly maintenance agreement for those who want it.", "There is no subscription, so features keep working."]
      - ["OPNsense", "Community Edition is free and open source. Business Edition is licensed.", "It affects the extra features and update repository of Business Edition."]
      - ["pfSense", "CE and Plus merge with version 26.10, and almost every feature becomes free.", "Online upgrades to new major versions need a subscription or Netgate hardware."]
      - ["FortiGate", "The device plus FortiGuard subscriptions.", "The firewall works. Category-based web filtering stops, and IPS continues with the last downloaded signatures."]
      - ["Sophos Firewall", "A base licence plus protection modules.", "The protection of an expired module is no longer enforced."]
    note: "Checked in December 2026 against vendor documentation and press reports. The sources are at the bottom of the page. Ask the vendor for current information before you buy."
  - type: cols
    tone: tint
    h: "Which one suits you?"
    cols:
      - { h: "Choose Stratum FW", l: ["If you do not want a subscription", "If you want every layer of protection in one panel, without plugins", "If you want support from the people who build the product", "[If you are bringing your OPNsense settings](/opnsense-migration/)"] }
      - { h: "Choose OPNsense or pfSense", l: ["If you need a product with fully open code (OPNsense)", "If you need a wide choice of plugins", "If you use IPv6 on your internal networks"] }
      - { h: "Choose FortiGate or Sophos", l: ["If you want a ready-made appliance and a global support contract from the vendor", "If web filtering by Active Directory group is a must", "If you need a sandbox that runs files in the cloud to examine them"] }
  - type: rows
    h: "What Stratum FW does not have today"
    p: "So that you know before you decide. If one of these is a must for you, write to us and we will tell you where it stands."
    items:
      - { h: "IPsec and site-to-site VPN during a takeover", d: "High Availability covers rules, settings, open connections and remote access VPN. IPsec and site-to-site keys are not sent to the standby yet." }
      - { h: "Filtering by Active Directory group", d: "You can see the signed-in user, but a policy cannot be given to an AD group. It can be given to people and device groups." }
      - { h: "IPv6 on internal networks", d: "IPv6 is only for the main internet line and the firewall itself." }
      - { h: "Cloud sandbox", d: "Zero-Day Protection examines the structure of a file on the firewall. It does not run the file to test it." }
  - type: text
    tone: tint
    h: "Sources"
    body: "- Fortinet: [License expiration](https://docs.fortinet.com/document/fortigate/7.4.3/administration-guide/289376/license-expiration) and [features that keep working after a subscription expires](https://community.fortinet.com/fortigate-3/technical-tip-list-of-features-that-will-still-continue-to-work-if-fortigate-subscription-is-expired-126476)\n- Sophos: [Firewall license expiration](https://docs.sophos.com/central/customer/help/en-us/LicensingGuide/ProductLicenses/FirewallLicenses/LicenseExpiration/)\n- OPNsense: [opnsense.org](https://opnsense.org/) and [differences between Community and Business Edition](https://www.thomas-krenn.com/en/wiki/OPNsense_Business_Edition)\n- pfSense: [merger of CE and Plus, Cybernews, November 2026](https://cybernews.com/security/pfsense-merges-ce-plus-editions-and-announce-changes/)\n\nProduct names are trademarks of their owners. If something here is out of date, [write to us](mailto:info@stratumfw.com) and we will correct it."
---
