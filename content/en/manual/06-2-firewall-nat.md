---
title: "Firewall > NAT"
seo_title: "06.2 Firewall > NAT — Stratum FW User Manual"
description: "Port forwards, outbound NAT and 1:1 NAT: publish an internal server safely and choose the public address your networks use."
weight: 110
chapter_num: "06.2"
url: "/manual/firewall-nat/"
aliases:
  - "/manual/06-02-firewall-nat/"
translationKey: "manual-06-02-firewall-nat"
---

### Port Forward

A port forward makes a server on your network reachable from outside.

![Port forwards](/images/manual/v055/nat.png)

1. Press **Add port forward**.
2. **External port** is the port people connect to from outside, for example `8443`.
3. **Target IP address** and **Target port** are the server inside, for example `192.168.1.20` and `5001`.
4. Under **Allowed source**, choose who may connect. Narrow it down if you can.
5. Save and apply. The matching pass rule is made for you.

![A forward that only the branch office can use](/images/manual/v055/nat-new.png)

> **Warning:** Do not open remote desktop (3389), SSH (22) or camera recorders to the whole internet. Bots find an open port within hours. Reach these services over a VPN, or limit the source to fixed addresses.

Test the forward from outside, for example over your phone's mobile data. If devices inside must use the public address too, switch on **NAT reflection** in **System > Settings > Firewall & NAT**.

### Outbound

This decides which public address your networks use on the internet. **Automatic** is right for almost every installation. If a server must leave with its own public address, choose **Hybrid** and add a rule for that server.

### 1:1

This pairs one public address with one server inside. It opens no port by itself. For the ports you need, add pass rules on the WAN tab with the server's **internal** address as destination.

## Details

### Add a port forward

Click **Add port forward**.

| Field | Meaning |
| :--- | :--- |
| **Interface** | Where the traffic arrives - normally WAN. |
| **Destination address** | The interface address, or one of its virtual IPs ([**Interfaces > Virtual IPs**](/manual/interfaces-virtual-ips/)) - so different public addresses can forward the same port to different servers. |
| **Protocol** | TCP, UDP or TCP/UDP. |
| **External port** | **Port or range** (`8443`, `5000:5010`) or **Port alias**: the port the outside world connects to. |
| **Target IP address** | The internal host that receives the traffic. |
| **Target port** | The port on the target. Empty: the same as the external port. For a range, the range is shifted to start here. A target port cannot be combined with a port alias. |
| **Allowed source** | **Any**, a single host or network, an alias or an interface network. **Only ...** allows the chosen source, **Everything except ...** allows everyone else. Restrict it whenever you can: a service open to the whole internet is found by scanners within hours. |
| **Description** | Your note. |
| **Log connections that match** | Log every connection through the forward. |
| **Port forward is enabled** | Switch the forward off without deleting it. |

Example: **External port** `8443`, **Target IP address** `192.168.1.10`, **Target port** `443` - a visitor opening
`https://<your public address>:8443` reaches the web server in the LAN.

Click **Save**, then **Apply changes**.

### Order and separators

The first matching forward wins; move entries with their arrows or drag them by their handle. Separators group
the list without changing anything. Grey entries at the top are redirects Stratum FW writes from other settings:
*Force DNS* - the DNS queries of networks that must use the firewall's DNS (**Services > DNS Resolver**,
[**Diagnostics > Web Activity**](/manual/diagnostics-web-activity/)).

### Restricting the source

A forward with **Allowed source** set to an alias - for example `Office_IPs` with the addresses of your offices
and partners - is reachable only from those addresses; everyone else is blocked as if the port were closed. For a
service that only a few known places need (remote desktop, a recorder, an SSH server), this is the single most
effective protection there is.

### NAT reflection

Devices in the LAN that open the *public* address of a forward (for example `https://cloud.example.com`, which
points to your WAN address) do not reach the server by default. Switch on **NAT reflection: local devices can use
the public address of a port forward** under **System > Settings > Firewall & NAT** to make this work. The better
alternative, when you can, is a DNS override (**Services > DNS Resolver**) that resolves the name to the server's
internal address for local devices.

### Mode

| Mode | Meaning |
| :--- | :--- |
| **Automatic** | The networks of all internal interfaces, and the networks routed behind them ([**Interfaces > Routes**](/manual/interfaces-routes/)), are translated to the address of each WAN they leave through. The default; right for almost every installation. |
| **Hybrid** | Your rules first, then the automatic rules. Use it to make exceptions while keeping everything else automatic. |
| **Manual** | Only your own rules are used. Anything you do not list is not translated - and does not reach the internet. If the list is empty when you switch to Manual, it is filled from the automatic rules, so nothing breaks at once. |
| **Disabled** | No outbound translation at all - for a firewall between networks with public or routed addresses. |

Choose the mode and click **Save mode**. **Default rules (automatic)** below shows what the automatic mode
generates; it is updated on its own when interfaces change.

### Outbound rules (Hybrid and Manual)

| Field | Meaning |
| :--- | :--- |
| **Interface** | The interface the traffic leaves through - normally WAN. |
| **Source**, **Destination** | Any, a single host or network, an alias or an interface network. |
| **Translate to** | **Interface address** - the current address of the interface; **Specific address** - a fixed public address, for example a virtual IP from an additional block. |
| **Description**, **Rule is enabled** | As usual. |

Rules are evaluated from top to bottom; the first match wins.

Typical use: a mail server must send from the address its DNS records name. Add a virtual IP for that address,
switch to **Hybrid**, and add a rule: source the mail server, translate to the virtual IP. All other devices keep
using the WAN address.

### 1:1 NAT

1:1 NAT maps a public address to an internal one in both directions: the internal host goes out with the public
address, and traffic to the public address reaches the host.

| Field | Meaning |
| :--- | :--- |
| **Interface** | The WAN the public address belongs to. |
| **External address** | A single address, or a network the provider routes to you (`203.0.113.16/29`). A single address must be a virtual IP on the WAN. The WAN's own address cannot be used. |
| **Internal address** | A host, or a network of the same size as the external one (`192.168.1.16/29` for `203.0.113.16/29`). |
| **Description**, **Entry is enabled** | As usual. |

The list's **Incoming** column shows how many WAN pass rules lead to the internal address, or *closed* when there are none.

> **Warning:** 1:1 NAT opens nothing by itself. Add pass rules on the WAN with the **internal** address as
> destination, for exactly the ports the host should offer.

Port forwards take precedence for their ports; for its outgoing traffic, the host uses its public address
instead of the WAN address. On a second WAN, the host's outgoing traffic uses the public address only when it
leaves through that WAN - add a gateway (policy routing) to the host's rule on its internal interface.
