---
title: "Diagnostics > Ping / Traceroute / DNS"
seo_title: "12.3 Diagnostics > Ping / Traceroute / DNS — Stratum FW User Manual"
description: "These tests run from the firewall itself. Source interface chooses the network the test leaves from."
weight: 470
chapter_num: "12.3"
url: "/manual/diagnostics-tools/"
aliases:
  - "/manual/diagnostics-tools-states-arp/"
  - "/manual/10-03-diagnostics-tools-states-arp/"
translationKey: "manual-diagnostics-tools"
---

These tests run from the firewall itself. **Source interface** chooses the network the test leaves from.

## Details

### Ping / Traceroute / DNS

These tools run **on the firewall** - they show what the firewall itself can reach, which is often the quickest
way to tell whether a problem is on the firewall, on the internet side or on a device.

Three tabs:

| Tool | Fields |
| :--- | :--- |
| **Ping** | **Target** (address or name), **Source interface**, **Count** (1-10, default 4). |
| **Traceroute** | **Target**, **Source interface**, **Maximum hops** (1-30, default 20). |
| **DNS lookup** | **Target** (a name, for example `freebsd.org` or `nas.lan`), **Record type** (A, AAAA, MX, TXT, NS, CNAME, SOA, PTR), **DNS server** (empty: this firewall). |

**Source interface** - **Automatic (routing table)**, or an interface whose address is used as source. Use it to
test a particular WAN, or to test **through a VPN tunnel**: a ping with a LAN as source to an address at the other
site goes through the site-to-site tunnel, as the devices' traffic does.

**Run** shows the output as it comes; **Stop** ends it. Operators can use these tools too.

Typical checks:

| Question | Test |
| :--- | :--- |
| Does the firewall reach the internet? | Ping `1.1.1.1`. |
| Do names resolve? | DNS lookup of `freebsd.org`. Works, but ping to `1.1.1.1` does not? The internet is down. Ping works, but the lookup does not? DNS is the problem. |
| Does WAN 2 work on its own? | Ping `1.1.1.1` with WAN 2 as source interface. |
| Does the tunnel to the branch work? | Ping a device at the branch with the LAN as source. |
| Where does the path break? | Traceroute to the target. |
