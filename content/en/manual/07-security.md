---
title: "Security"
seo_title: "07 Security — Stratum FW User Manual"
description: "Everything in this section is off at first. Switch on what you need, watch it for a few days, then move on to the next."
weight: 160
chapter_num: "07"
url: "/manual/security/"
translationKey: "manual-security"
---

Everything in this section is off at first. Switch on what you need, watch it for a few days, then move on to the next.

> **Warning:** Do not tick every list and category at once. More lists do not mean more protection: sites that should work stop opening, and memory fills up. The panel shows how much memory your choice needs and warns you when it is too much.

**In which order?** A good start for most offices:

1. Choose **Unbound** in **Services > DNS Resolver**. DNS Security, blocklists, the Web Filter and Web Activity need it.
2. **DNS Security** for all networks, with the default categories.
3. **Web Filter**, first for the guest network and with a few categories.
4. **Intrusion Detection**, first in **Watch** mode.
5. **Application Control**, first only identifying, then with **Monitor only** rules.
