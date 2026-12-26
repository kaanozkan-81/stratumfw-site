---
title: "Firewall > Rules"
seo_title: "06.1 Firewall > Rules — Stratum FW User Manual"
description: "How firewall rules are read, how to add one, what the system rules do, and good practice for guest and WAN rules."
weight: 100
chapter_num: "06.1"
url: "/manual/firewall-rules/"
aliases:
  - "/resources/documentation/firewall-rules/"
  - "/resources/documentation/pf-rules/"
  - "/manual/06-01-firewall-rules/"
translationKey: "manual-06-01-firewall-rules"
---

> **From 0.55.15:** the interface is chosen in the rule form, a country can be chosen directly, and default rules can be changed on this page. The screens below are from version 0.55.14.

Rules decide which traffic may pass. Every network has its own tab. A rule belongs on the tab of the network the traffic **comes from**: internet access for guests is on the **GUESTS** tab, traffic arriving from the internet on the **WAN** tab.

![Rules of a guest network](/images/manual/v055/rules.png)

Rules are read from top to bottom. **The first rule that matches decides**; the ones below it are not checked. Traffic that no rule matches is blocked.

- **Grey rules** are made by the system (DHCP, panel access, port forwards). The white ones are yours.
- Move a rule with the arrows or drag it by its handle. The switch on the left turns a rule off without deleting it.
- **Hits** shows how often a rule has matched. Hold the mouse over the **Pass** or **Block** label for a detailed summary.
- **Add separator** divides the list with headings. It does not change what the rules do.

### Adding a rule

![The rule form](/images/manual/v055/rule-new.png)

| Field | Meaning |
| :--- | :--- |
| **Action** | **Pass** allows. **Block** drops silently. **Reject** drops and tells the sender. Use Reject on internal networks and Block on the WAN. |
| **Protocol** | TCP, UDP, Ping (ICMP), all of them, or a ready-made **Service / group** such as HTTPS, RDP or Web Access |
| **Source** and **Destination** | Where the traffic comes from and goes to: anywhere, one address, an alias, a network, the firewall itself or only the internet |
| **Only … / Everything except …** | Turns the choice around. For "everywhere but Türkiye", choose the country's alias and tick **Everything except**. |
| **Schedule** | The hours in which the rule works |
| **Gateway** | The line the traffic leaves through, when you have more than one |
| **Log packets that match this rule** | Writes matching packets to the Firewall Log |

> **Tip:** Put special cases first and the general permission last. "Guests may not reach internal networks" must stand above "guests may reach the internet".

### The WAN side

Every connection started from the internet is blocked by default. On the WAN, a **Block** or **Reject** rule with a source runs first: it also stops port forwards, the panel, SSH and ping. This is how you shut out a country or an attacker completely. If you manage the firewall from the WAN, make sure you do not block your own address.

## Details

### How rules are evaluated

- **Rules apply to traffic arriving on an interface.** A rule on the *LAN* tab looks at packets that come in
  from the LAN - devices in the LAN opening connections. To control what the guests may reach, write rules on
  the guests' tab, not on the tab of the network they want to reach.
- **From top to bottom, first match wins.** The first rule whose conditions match decides; the rules below it
  are not checked.
- **Answers are allowed automatically.** The firewall keeps track of every connection it lets through (a
  *state*); the replies of an allowed connection pass without a rule of their own.
- **Everything else is blocked.** At the end of every list stands the *Default deny*: traffic no rule allows is
  blocked and logged.
- **Order of the lists:** system rules first, then the rules of the groups the interface belongs to, then the
  interface's own rules, then the default deny.

```
Packet arrives on GUESTS (member of group Vlans)
  1. system rules (grey)            anti-lockout, DHCP, port forwards ...
  2. rules of group Vlans           <- your shared rules
  3. rules of GUESTS                <- your rules for this network
  4. default deny                   blocked and logged
```

#### System rules (grey)

Above your rules, grey lines show the rules Stratum FW writes from other settings. They cannot be edited here;
the description says where they come from. Depending on the interface:

| System rule | Comes from |
| :--- | :--- |
| Anti-lockout: web panel and SSH from LAN | **System > Settings > Admin Access** (LAN only) |
| Management access / No management access from this interface | **System > Settings > Admin Access** |
| Management access from WAN | **System > Settings > Admin Access** |
| DHCP server, NTP server | **Services > DHCP Server**, **Services > NTP** |
| SNMP agent | **System > Settings > SNMP** |
| Block broadcast and multicast | Noise that is never forwarded (logged or not: **System > Settings > Firewall & NAT**) |
| Block bogon (reserved) networks, Block private networks | **System > Settings > Firewall & NAT** (WAN-type interfaces) |
| Ping (echo request) | **System > Settings > Firewall & NAT** (WAN-type interfaces) |
| Port forward: ... | [**Firewall > NAT**](/manual/firewall-nat/) - every port forward gets its pass rule automatically |
| VPN and captive portal rules | The VPN pages and [**Services > Captive Portal**](/manual/services-captive-portal/) |

### Starting closed and "Allow internet access"

On a new installation (or after a factory reset), **every interface starts closed**: like zone-based firewalls, neither LAN nor any VLAN can reach the internet or another internal network until a rule allows it (the web panel stays reachable from LAN via the anti-lockout rule and DHCP keeps working; existing installations keep their rules).

When you open the tab of an interface that has no custom rules yet, Stratum FW shows a note and an **Allow internet access** button that adds two rules in one click:

1. **This firewall** — allows DNS, NTP and ping to the firewall itself.
2. **Internet (not private networks)** — allows traffic to the public internet while keeping `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16` and `100.64.0.0/10` (all other internal VLANs) unreachable.

### Address objects, built-in services and broadcasts

- **Interface address objects:** Every interface automatically provides a subnet address object — such as **`"LAN address"`** — that follows the interface automatically whenever its subnet changes.
- **Built-in services and service groups:** Common protocols (**`HTTP`**, **`HTTPS`**, **`DNS`**, **`SSH`**, **`RDP`**, **`SMB`**, …) and curated service groups (**`Web Access`**, **`Email Access`**, **`Windows AD`**, **`Remote Access`**) are built right in and usable directly in rules without creating manual port aliases first.
- **Per-interface broadcast / multicast rule:** Each interface has a dedicated broadcast / multicast setting: **`Block`** *(default)*, **`Pass`**, or **off**.

### Good practice

- **Specific above general.** An exception (*allow the printer to reach the print server*) must stand above the
  general rule it is an exception to (*block the guests from the LAN*).
- **Block internal networks before allowing the internet.** A typical guest network:

  | # | Action | Source | Destination | Port | Description |
  | :--- | :--- | :--- | :--- | :--- | :--- |
  | 1 | Pass | GUEST net | This firewall | 53 (TCP/UDP) | DNS from the firewall |
  | 2 | Reject | GUEST net | RFC1918 (alias: `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`) | any | No access to internal networks |
  | 3 | Pass | GUEST net | any | any | Internet |

  Rule 2 keeps the guests away from every internal network - also from networks added later - and rule 3 lets
  everything else out to the internet.
- **Keep "This firewall" in mind.** A guest rule that passes *any* also passes the firewall's own addresses -
  including the panel, unless **Admin Access** limits which networks may reach it.
- **Use aliases** for addresses and ports that appear in several rules: change the alias once instead of every
  rule.
- **Use groups** for rules that many interfaces share ([**Interfaces > Groups**](/manual/interfaces-groups/)).
- **Check with the hit counters and the log.** A rule that never gets a hit may be in the wrong place or have
  the wrong source; [**Diagnostics > Firewall Log**](/manual/diagnostics-firewall-log/) shows which rule blocked a packet.
