---
title: "Diagnostics > States"
seo_title: "12.6 Diagnostics > States — Stratum FW User Manual"
description: "The list of connections that are open right now. Kill closes one."
weight: 500
chapter_num: "12.6"
url: "/manual/diagnostics-states/"
translationKey: "manual-diagnostics-states"
---

The list of connections that are open right now. **Kill** closes one. A new blocking rule does not cut connections that are already open; close them here if you need to.

## Details

### States

The **state table**: every connection the firewall tracks now. Each line shows the **Interface** with the
direction, **Protocol**, **Source**, **Destination** (with the address after NAT), **State**, **Age**, **Packets**,
**Bytes** and the **Rule** that allowed it.

**Search** for an address, port, protocol, interface or rule. The page shows the total number of states and the
first 500 matches, refreshed every 10 seconds.

**Kill** ends one connection at once (after a confirmation) - for example a connection that must stop now after
you changed a rule: changed rules apply to new connections, existing ones keep running until they end.

The number of states in use and the maximum are also shown on [**System > Settings > Firewall & NAT**](/manual/system-settings-firewall-networking-tunables/) and on the [Dashboard](/manual/dashboard/).
