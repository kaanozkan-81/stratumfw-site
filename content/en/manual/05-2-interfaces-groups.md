---
title: "Interfaces > Groups"
seo_title: "05.2 Interfaces > Groups — Stratum FW User Manual"
description: "Group interfaces so you do not have to write the same rule for many networks. A group has its own tab in Firewall > Rules."
weight: 60
chapter_num: "05.2"
url: "/manual/interfaces-groups/"
aliases:
  - "/manual/05-03-interfaces-groups/"
translationKey: "manual-05-03-interfaces-groups"
---

Group interfaces so you do not have to write the same rule for many networks. A group has its own tab in **Firewall > Rules**. Its rules run before the members' own rules.

## Details

### How group rules are evaluated

A group gets its own tab on **Firewall > Rules**. Its rules are evaluated **before** the members' own rules,
in the order they are listed - the same as in pfSense and OPNsense. The first rule that matches decides.

```
Packet arrives on CAMERAS (a member of group Vlans)
  1. rules of group Vlans      <- checked first
  2. rules of CAMERAS itself   <- only if no group rule matched
  3. default: blocked
```

So put shared **block** rules on the group (they stop the traffic before any member's own "allow" rule), and
keep the rules that differ per network on the interfaces themselves.

> **Note:** A rule on a group written as *the network of LAN* or *the address of GUESTS* still means exactly those
> networks - not "the network of each member". To match each member's own network, use a source of *any* on the
> group, or an alias containing all the member networks.

### Create or change a group

Click **Add group** (or **Edit** on a group).

| Setting | Meaning |
| :--- | :--- |
| **Name** | 1 to 15 letters, digits or `_`, starting with a letter - for example `Vlans` or `Guest_Nets`. It is the name of the group's tab on **Firewall > Rules**. It cannot be the name of an interface (`lan`, `opt2` ...) or of an alias. |
| **Description** | Optional note, up to 80 characters. |
| **Members** | The interfaces in the group - at least one. An interface can be in several groups. |

Save, then add the group's rules on **Firewall > Rules**, the group's tab, and **Apply changes**.

When an interface is removed, it simply drops out of the groups it was in.

### Delete a group

A group that still has rules cannot be deleted: *The group has 2 rule(s). Delete them on Firewall > Rules >
Vlans first.* This is on purpose - deleting the group would silently drop those rules, and with them, for
example, the block that keeps your guests away from the management network.

### Limits

- At most 32 groups.
- A rule that sends traffic through a chosen WAN (policy routing) can be used on a group only if every member is
  an internal (LAN-type) interface.
