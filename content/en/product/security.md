---
title: "Product security"
h1: "How is the firewall itself protected?"
seo_title: "Stratum FW Product Security and Vulnerability Reporting"
description: "Signed updates, management access, two-factor sign-in, roles and encrypted backups in Stratum FW, and where to report a vulnerability."
lead: "You need to be able to trust the device you put in front of your network. Here is how updates are verified, who can enter the panel and what to do if you find a vulnerability."
translationKey: "product-security"
aliases: ["/security/"]
sections:
  - type: rows
    h: "Management access"
    items:
      - { h: "Closed from the internet", d: "The recommended setting at installation keeps the panel closed on the WAN side. To manage it from outside, use a VPN.", u: "/manual/system-settings/" }
      - { h: "Two-factor sign-in", d: "Works with the authenticator app on your phone. Recovery codes are shown once." }
      - { h: "Failed sign-in protection", d: "An address that enters 5 wrong passwords in 5 minutes is blocked for 15 minutes. You can change these values." }
      - { h: "Roles", d: "Administrator, operator and read-only. Pages with personal data open only for administrators.", u: "/manual/system-users/" }
  - type: rows
    tone: tint
    h: "Updates and secrets"
    items:
      - { h: "Signed packages", d: "Online updates and .sfu files are signed. The signature and checksums are verified before installation.", u: "/manual/system-update/" }
      - { h: "Keys and passwords", d: "Kept in files only root can read, and never shown in the panel again after you save them." }
      - { h: "Backups", d: "Encrypted with AES-256 and your own password. Without it, we cannot open them either.", u: "/manual/system-backup/" }
      - { h: "Stratum Central", d: "The firewall opens the connection outwards. Commands are signed, and shell commands are not accepted.", u: "/manual/system-stratum-central/" }
  - type: rows
    h: "Records are personal data"
    p: "Traffic Log and Web Activity show who connected where. Both come switched off."
    items:
      - { h: "Where are they kept?", d: "On the disk of your own firewall. You can send them to your own syslog server." }
      - { h: "What is recorded?", d: "Both ends of the connection, its time and its size. The content of packets is not recorded." }
      - { h: "Who sees them?", d: "Administrators only. Every time the page is opened, the audit log notes it." }
      - { h: "Your part", d: "Inform your staff and set the retention period according to the law that applies to you." }
  - type: text
    id: "report"
    tone: dark
    h: "Report a vulnerability"
    body: "If you find a vulnerability in Stratum FW, the installation files or this site, write to [security@stratumfw.com](mailto:security@stratumfw.com). The affected version and the steps to reproduce it are enough. Please keep the details private until a fix is published. Our policy is also announced in [security.txt](/.well-known/security.txt)."
---
