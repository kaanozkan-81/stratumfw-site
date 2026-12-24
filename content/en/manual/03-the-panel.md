---
title: "Getting to know the panel"
seo_title: "03 Getting to know the panel — Stratum FW User Manual"
description: "The layout of the Stratum FW panel, how Save and Apply changes work, and what each user role may do."
weight: 30
chapter_num: "03"
url: "/manual/the-panel/"
aliases:
  - "/resources/documentation/panel-tour/"
translationKey: "manual-the-panel"
---

## The layout

![Menu on the left, notifications and your account at the top, the page in the middle](/images/manual/v055/menu.png)

- The sections of the **menu** open and close. Opening one closes the others.
- The **logo** at the top left takes you to the Dashboard from any page.
- At the top right are the **notifications**, the **theme** (dark, light or system), the device's name, your account and the sign-out button.
- Most forms have a short help box on the right that explains the page.

The panel calls the ports **Port0, Port1, Port2**. A VLAN is written together with its port, for example "Port1 VLAN 20".

## Save first, then Apply changes {#save-and-apply}

This is the one rule to remember in Stratum FW: **Save** stores a setting, **Apply changes** puts it to work. When something is saved but not yet running, a green bar appears at the top of the page.

![The bar for pending changes](/images/manual/v055/applybar.png)

- **Apply changes** activates everything you have saved. You can edit several pages and apply them all at once.
- **Discard** drops everything saved since the last Apply.

Apply checks the new settings first. If it finds an error, it changes nothing and shows the reason in the bar. If a step fails while the settings are being activated, the firewall returns to the previous ones by itself. The full output is in **Diagnostics > System Logs > Configuration**.

> **Warning:** Check twice before you apply settings that affect how you reach the panel (LAN address, panel port, management access). If you lose access, **6) Management access** in the console menu resets the access settings to their defaults.

Some settings work at once, without Apply: notifications, automatic backups, Web Filter exceptions and intrusion detection categories, for example. Their pages say "Takes effect at once".

## User roles

| Role | What can they do? |
| :--- | :--- |
| **Administrator** | Everything. |
| **Operator** | Sees most pages, uses the diagnostic tools and manages captive portal users. Cannot change settings. |
| **Read-only** | Sees most pages, changes nothing. |

Users, backups, updates, the AI Assistant and reports with personal data (Web Activity, blocked sites, packet capture) are open to administrators only.

## Details

### One configuration

Everything you set in the panel - interfaces, rules, VPNs, services - is stored in one file,
`/usr/local/etc/stratum/config.json`. The system's own configuration files (`/etc/pf.conf`, the DNS and DHCP
configuration, the VPN configuration and so on) are **generated** from it. Do not edit those files by hand: the
next Apply writes them again.

Secrets are the exception: passwords, private keys, preshared keys, RADIUS secrets and API keys are kept in
separate files that only the system can read. They are never stored in `config.json` and never sent back to
the browser - a page shows that a secret is saved, never the secret itself.

### Changes that take effect at once

Some settings only concern the panel itself or run on a schedule, and they work as soon as they are saved,
without Apply: the session timeout and the sign-in notice, notifications, automatic backups, MCP access, the
update schedules of the blocklists, the Web Filter and intrusion detection, and the intrusion detection
categories and switched-off rules. **Discard** leaves them as they are.

The same goes for operational actions and account lists - closing connections, disconnecting a captive portal
device, captive portal user accounts and logos, Application Control block page settings, and Web Filter exceptions and keyword actions. Pages that work this way say so next to the setting.
