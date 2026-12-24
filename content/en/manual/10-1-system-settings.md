---
title: "System > Settings"
seo_title: "10.1 System > Settings — Stratum FW User Manual"
description: "General, admin access, logging and notification settings of Stratum FW, with SSH, sign-in protection, syslog, Telegram and e-mail."
weight: 360
chapter_num: "10.1"
url: "/manual/system-settings/"
aliases:
  - "/manual/system-settings-general-access/"
  - "/manual/09-01-system-settings-general-access/"
  - "/manual/system-settings-logging-notifications/"
  - "/manual/09-03-system-settings-logging-notifications/"
translationKey: "manual-system-settings"
---

| Tab | What is in it? |
| :--- | :--- |
| **General** | Device name, local domain, time zone, sign-in notice, start-up sound |
| **Admin Access** | Panel port, who may manage the firewall, sign-in protection, SSH |
| **Firewall & NAT** | Blocking behaviour, WAN protection, connection limit, NAT reflection |
| **Logging** | Log size, Traffic Log, remote syslog server |
| **Notifications** | Telegram and e-mail |
| **Networking** | Network card offloading, CPU power, ARP |
| **Tunables** | Advanced system values (sysctl) |
| **SNMP** | Read-only access for monitoring systems |
| **MCP** | Read-only access for outside AI tools |

### Admin Access

![Who may manage the firewall?](/images/manual/v055/set-access.png)

- Leave **Allow management from WAN** off. If you must manage from outside, connect over a VPN. If you open it anyway, enter your own fixed addresses under **Only from these addresses or networks**.
- Leave **Anti-lockout** on. It keeps the panel reachable from the LAN in every case.
- If you use SSH, **Key only** is the safest choice.

> **Warning:** With management from WAN on and the address list empty, the whole internet can see your sign-in page.

### Notifications

![Events to report](/images/manual/v055/set-notify.png)

**Telegram:** Create a bot with @BotFather, paste its token, send the bot a message and fill in **Chat ID**. **E-mail:** Enter the SMTP details of your mail server. Try both with **Send test message**.

### Logging

**Record every connection through the firewall** feeds the [Traffic Log](/manual/log-monitor-traffic-log/). If you must keep records for a long time, set up a syslog server.

### Firewall & NAT, Networking, Tunables

Every field of these tabs is described on [a page of its own](/manual/system-settings-firewall-networking-tunables/).

### SNMP and MCP

**SNMP** lets monitoring systems such as Zabbix, LibreNMS and PRTG read the firewall. **MCP** lets an AI tool such as Claude or ChatGPT ask it questions. Both only read; neither can change anything. Setup and client examples: [SNMP and MCP](/manual/system-settings-snmp-mcp/).

## Details

### General

| Setting | Meaning |
| :--- | :--- |
| **Hostname** | The firewall's name, shown at the top of every page and in the console menu. Give each firewall a distinct name, for example `fw-office`. Default `stratum`. |
| **Local domain** | The domain of your internal networks (default `lan`). Devices are reachable as `name.<domain>`. The same setting as on [**Services > DNS Resolver**](/manual/services-dns-resolver/). |
| **Time zone** | Used for logs, graphs and schedules. The time servers are on [**Services > NTP**](/manual/services-ntp/). |
| **Sign-in notice** | A text shown on the sign-in page, for example a legal notice - *Authorised access only. All activity is logged.* Up to 1000 characters; empty for none. Takes effect immediately. |
| **Play a sound at start-up and shutdown** | A short tune on the firewall's PC speaker when it has started, and its closing version when it shuts down or restarts - handy in a server room to know the firewall is up. Tunes: *Stratum*, *Classic beep*, *Chime (Westminster)*, *Ode to Joy*, *Für Elise*, *Arcade*. **Test** plays it on the firewall, not in the browser. Machines without a speaker stay silent. |

Host name, local domain and time zone become active after **Apply changes**; the host name changes without a
reboot.

#### Web panel

| Setting | Meaning |
| :--- | :--- |
| **HTTPS port** | Default 443. When it changes, the apply bar shows the new address. Ports used by services (DNS, DHCP, NTP ...) are refused. |
| **Sign out after inactivity** | 15 or 30 minutes, 1, 4 (default) or 8 hours, or 1 day. Pages that refresh themselves (the Dashboard) do not count as activity. Takes effect immediately. |
| **Answer plain HTTP (port 80) with a redirect to the panel** | `http://firewall` leads to `https://firewall`. On by default. |

The panel's certificate is on [**System > Certificates**](/manual/system-certificates/).

#### Who may manage the firewall

| Setting | Meaning |
| :--- | :--- |
| **From internal networks** | **All internal networks** - the firewall rules of each interface decide (default); or **Only the selected interfaces** - the panel and SSH are refused from every other interface, whatever its rules allow. Use this to keep guests and IoT networks away from the panel. |
| **Anti-lockout: always allow the panel and SSH from LAN** | A rule before all others that keeps LAN able to manage the firewall, even if you make a mistake in the LAN rules. On by default; leave it on until you are sure of your rules. |
| **Allow management from WAN (the internet)** | Off by default. |
| **Only from these addresses or networks** | With WAN access on: the addresses that may connect, one per line. **Strongly recommended** - a panel open to the whole internet is scanned within minutes. Better still: leave WAN access off and use the VPN. |

The page shows the **ports in use**. VPN clients reach the panel according to the VPN settings (the networks they
may reach).

#### Sign-in protection

**Block an address after** *5* **failed sign-ins within** *5* **minutes, for** *15* **minutes** (the defaults;
3-20 attempts, 1-60 and 1-1440 minutes). It applies to the web panel - and to MCP tokens - and takes effect
immediately. A blocked address can be reported by Telegram or e-mail ([**Notifications**](/manual/system-settings/), event *An address was
blocked after failed sign-ins*).

Users can also protect their own account with two-factor authentication ([**System > Users**](/manual/system-users/)).

#### SSH

| Setting | Meaning |
| :--- | :--- |
| **Enable SSH** | Console access over the network, user `root`. On by default; type `stratum-menu` after sign-in for the [console menu](/manual/console-menu/). |
| **Port** | Default 22. |
| **Sign in with** | **Password or key**, or **Key only (recommended)**. |
| **Authorised public keys** | One public key per line - the contents of `id_ed25519.pub` (or another `.pub` file). **Never paste a private key.** |

To use a key: on your computer run `ssh-keygen -t ed25519`, paste the contents of `~/.ssh/id_ed25519.pub` here,
save and apply, check that `ssh root@<firewall>` works with the key, and only then switch to **Key only**.

- **WAN SSH flood protection:** Whenever SSH is open on WAN, an external address that opens **more than 10 SSH connections at once**, or **more than 8 per minute**, is blocked on WAN for **an hour across all ports** (other addresses are unaffected).

**Save** saves every section on the page.

#### Logs on this firewall

**Firewall log: start a new file at** *5* **MB and keep** *3* **old files** (compressed). Raise both if you want
more history on the firewall itself; the disk usage is shown on the [dashboard](/manual/dashboard/).

The logs are read on [**Diagnostics > System Logs**](/manual/diagnostics-system-logs/) and [**Diagnostics > Firewall Log**](/manual/diagnostics-firewall-log/).

#### Traffic Log retention and activation

Switch on [**Log & Monitor > Traffic Log**](/manual/log-monitor-traffic-log/) here under **System > Settings > Logging** (it stays off by default until enabled). Detailed connection records are kept for **30 days** by default (adjustable) within a configured disk space limit, while **hourly and daily totals** are kept permanently.

#### Send logs to a syslog server

For a NAS or a log server that keeps logs for a long time - for example **records that must be kept for legal
reasons**, such as for hotel and other public guest networks. Up to two servers.

For each server:

| Field | Meaning |
| :--- | :--- |
| **Server** | IP address or host name. |
| **Port** | Default 514 (UDP). The server must accept syslog on this port. |
| **What to send** | **System** (all services, notice and above); **Sign-ins** (panel, SSH, VPN); **Firewall log** (every logged packet); **DHCP and DNS** (leases, queries). |

**Send test message** works at once, before Apply: it proves that the server receives syslog from the firewall.
The other changes take effect with **Apply changes**.

On the server, the firewall log arrives as one readable line per packet with the tag `filterlog` (facility
`local5`); DHCP and DNS with facility `local6`. The logs on the firewall are kept as before.

> **Tip - captive portal and web activity:** for a guest network, send **Sign-ins**, **Firewall log** and **DHCP
> and DNS**. Together they record which device (IP and MAC address) had which address, who signed in on the portal,
> and which connections it made.

#### Telegram

1. In Telegram, talk to **@BotFather**, create a bot (`/newbot`) and copy its **token**.
2. Send any message to your new bot once (a bot cannot write to you first).
3. Get your **chat ID**, for example from **@userinfobot**. For a group: add the bot to the group; group IDs start
   with `-100`. A channel can be given as `@channelname`.
4. Switch on **Send notifications with a Telegram bot**, enter **Bot token** and **Chat ID**, and click **Send test
   message**.

#### E-mail

| Field | Meaning |
| :--- | :--- |
| **Mail server (SMTP)**, **Port** | For example `smtp.office365.com`, 587. |
| **Security** | **STARTTLS (587)**, **TLS (465)**, or **None (25, local relay)**. |
| **User name**, **Password** | Empty when the server needs no sign-in. |
| **Sender address**, **Recipients** | One or more recipients. |

**Send test message** checks the settings at once.

The bot token and the mail password are stored on the firewall only (readable by root) and are never shown again.
Leave the field empty to keep the saved one.

#### What to report

| Event | On by default |
| :--- | :--- |
| A software update is available | yes |
| Applying the configuration failed | yes |
| Changes were reverted automatically (console changes that were not confirmed) | yes |
| WAN connection down, up again, or new address | yes |
| An address was blocked after failed sign-ins | yes |
| The panel certificate expires within 21 days | yes |
| IP or DNS blocklist downloads fail | yes |
| Disk almost full - at **90** % | yes |
| CPU temperature high - at **85** °C | yes |
| High-severity intrusion detection alerts (from inside, to inside hosts, or to a port the firewall opens) | yes |
| ... also those against WAN ports the firewall does not open (scans it drops anyway) | no |
| The automatic backup to the server (SFTP or SMB) failed | yes |
| DNS Security: a device looks infected (made-up names, DNS tunnel) | yes |
| The DNS resolver stopped answering and was restarted automatically | yes |
| High Availability: this firewall became MASTER or BACKUP | yes |

The firewall checks WAN, disk, temperature, certificate, blocklists and updates every 5 minutes; failed applies,
automatic rollbacks and blocked sign-ins are reported at once. The same problem is reported again only after a
pause (disk and blocklists daily, temperature every 6 hours); WAN changes every time they happen.

**Save** takes effect at once.
