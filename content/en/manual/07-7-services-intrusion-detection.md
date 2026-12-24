---
title: "Security > Intrusion Detection"
seo_title: "07.7 Security > Intrusion Detection — Stratum FW User Manual"
description: "Suricata compares traffic with known attack patterns: malware calling home, vulnerability scans, attack tools."
weight: 230
chapter_num: "07.7"
url: "/manual/services-intrusion-detection/"
aliases:
  - "/manual/07-05-services-intrusion-detection/"
translationKey: "manual-07-05-services-intrusion-detection"
---

Suricata compares traffic with known attack patterns: malware calling home, vulnerability scans, attack tools.

![Intrusion alerts](/images/manual/v055/ids.png)

Each interface has three modes: **Off**, **Watch** (alerts only) and **Block** (stops the traffic).

![Interfaces and rule updates](/images/manual/v055/ids-settings.png)

1. Switch it on in **Settings** and set LAN and WAN to **Watch**.
2. Pick the suggested categories with **Recommended selection**.
3. Watch the **Alerts** tab for a few days.
4. Turn off rules that alert on normal traffic with **Disable rule**.
5. Set a few categories you trust, and the interface, to **Block**.

The **Port closed** label means the attack hit a port that is closed anyway. That is the ordinary noise of the internet. A **High** alert from a device inside your network is worth looking at right away.

> **Note:** It uses about 1-2 GB of memory with the recommended categories, and twice that when Watch and Block are used together.

## Details

### Rule categories

There are 52 categories in three groups:

| Group | Contains |
| :--- | :--- |
| **Threats** (26) | Malware, mobile malware, exploits and exploit kits, current events, phishing, attack responses, coin miners, scans, denial of service, shellcode, worms, web server, web application and web client attacks, SQL injection, malicious DNS, suspicious user agents, botnet command-and-control, compromised and known-attacker address lists ... |
| **Protocols and services** (15) | Rules for particular protocols and services: FTP, SMTP, IMAP, POP3, SNMP, Telnet, TFTP, NetBIOS, RPC, VoIP, SCADA, ICMP, dynamic DNS, ActiveX and others. |
| **Policy and information** (11, noisy) | Rules that describe *what* is used rather than attacks - info, policy, hunting, chat, games, P2P, file sharing, inappropriate content, remote access, abused services, Tor. Useful for auditing, noisy for daily alerts. |

**Recommended selection** selects the 24 categories that are on by default - the threat categories. Each
category has a **Block** mark that decides whether it drops traffic on blocking interfaces.

**Categories take effect at once when saved, without Apply**: the rules are tested first and Suricata reloads
them without a gap.

> **Tip - avoid double work:** the categories *ciarmy*, *dshield*, *drop* and *compromised* are lists of bad
> addresses. If the IP blocklists ([**Security > Blocklists**](/manual/firewall-blocklists/)) are on with similar lists, these addresses are
> dropped before Suricata sees them, and the categories only add alerts and memory use. Consider switching them
> off.

### Starting to block

Start with **Watch** everywhere for a week or two, look at the alerts, and disable the rules that alert on your
normal traffic. Then switch the local networks to **Block** with a few threat categories whose alerts you already
trust - for example **malware**, **botnet command-and-control** and **exploit kits** - and add more over time.

### How blocking works

- Blocking interfaces go through **netmap**, as in OPNsense. A blocking VLAN or PPPoE interface is inspected on its
  physical port, so the VLANs of one port share its mode, and hardware offloading is switched off on it.
- Watch and Block together run **two Suricata engines** (one blocking, one reading copies), as pfSense does. The
  rules are loaded twice, so memory use is about twice as high.
- **Fail open:** if Suricata stops, traffic flows unfiltered instead of stopping. A restart interrupts the traffic
  of the blocking ports for a few seconds.
- Memory use is about 1-2 GB with the recommended categories. On systems with less than 8 GB the page warns
  that each engine gets smaller limits - keep the categories few there.

Switching on and the interface modes need **Apply changes**.

### Rule updates

| Setting | Meaning |
| :--- | :--- |
| **Automatic rule updates** | Every hour, 6 hours, 12 hours, daily, weekly, or off. Daily is a good choice: ET Open is published daily. |
| **On**, **At** | Day and time. |

**Update rules now** updates at once; the **Update log** shows the result. A failed update keeps the previous rules.

### Disable a noisy rule

Some rules alert on normal traffic in your network - a backup program that looks like data theft, a device with
an unusual user agent. **Disable rule** on the alert switches that one rule off. The change takes effect at once,
and the list of disabled rules is kept across rule updates.

Disabled rules are listed on the **Settings** tab under **Disabled rules**, each with **Enable again**.

### Reading an alert

- **Source outside, destination inside, port closed:** a scan that the firewall already dropped. Nothing to do.
- **Source inside, destination outside:** a device in your network did something a rule describes - for example
  contacting a known command-and-control server. Look at that device first.
- **The same rule again and again on normal traffic:** a false positive - disable the rule.

The AI Assistant ([**Diagnostics > AI Assistant**](/manual/diagnostics-ai-assistant/)) can summarise and explain the alerts of a period.

### Notifications

High-severity alerts can be sent by Telegram or e-mail (**System > Settings > Notifications**, event *Intrusion
detection*). Alerts for ports that are closed on the firewall are left out by default; a separate event switches
them on.
