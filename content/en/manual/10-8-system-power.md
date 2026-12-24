---
title: "System > Power"
seo_title: "10.8 System > Power — Stratum FW User Manual"
description: "Restart or switch off the device here. Reset to factory defaults returns everything to the state of a new installation. Take a backup first."
weight: 430
chapter_num: "10.8"
url: "/manual/system-power/"
translationKey: "manual-system-power"
---

Restart or switch off the device here. **Reset to factory defaults** returns everything to the state of a new installation. You must type the device's name so it does not happen by accident. Take a backup first.

## Details

### Restart or power off

**Restart** takes about a minute; the network is interrupted meanwhile. After **Power off**, the firewall has to
be switched on at the device. Both ask for a second click to confirm.

The console menu has the same: **9) Reboot system** and **10) Halt system**.

### Reset to factory defaults

Returns the firewall to the settings of a new installation - for a firewall that is given a new task, or when a
configuration cannot be repaired. **Download a backup first** if the configuration may be needed again.

| Option | Meaning |
| :--- | :--- |
| **Keep the panel users** | On: all accounts stay. Off: all users except `admin` are removed, and you set a **new password for "admin"** (at least 12 characters). |
| **Erase certificates, keys and secrets** | OpenVPN, WireGuard, IPsec, RADIUS, AI Assistant, Block Page CA, notifications, SNMP, MCP tokens, backup credentials and SSH key, panel certificate, configuration history, SSH keys. |
| **Erase logs and statistics** | Web Activity, Application Control usage and blocks, intrusion alerts, downloaded lists, traffic counters, firewall and DNS logs. |
| **Type the host name to confirm** | The firewall's host name, to make sure you are on the right firewall. |

**Reset and restart**.

What the factory defaults are - chosen so that **a firewall far away comes back reachable**:

- the reset uses the **ports in use now**: the WAN gets its address by DHCP; the LAN is `192.168.1.1/24` with a DHCP
  server (`.100`-`.199`) and may reach the internet;
- other interfaces, VLANs, rules, NAT, VPNs and services are removed;
- the panel listens on port 443 on the internal networks only; SSH uses its default settings;
- the time zone, the installed version and the update settings stay.

The reset is applied without the usual time limit (nobody could confirm it from the old address), and the
firewall restarts.
