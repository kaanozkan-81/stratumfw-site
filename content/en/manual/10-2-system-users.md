---
title: "System > Users"
seo_title: "10.2 System > Users — Stratum FW User Manual"
description: "Give each person their own account, so the logs show who did what."
weight: 370
chapter_num: "10.2"
url: "/manual/system-users/"
aliases:
  - "/manual/09-05-system-users/"
translationKey: "manual-09-05-system-users"
---

Give each person their own account, so the logs show who did what.

![Adding a user](/images/manual/v055/users.png)

- Passwords need at least 10 characters.
- Disabling an account ends its sessions at once and keeps its history.
- If a user loses their phone, an administrator can switch off their two-factor sign-in here.

## Details

### Add or edit a user

**Add user**:

| Field | Meaning |
| :--- | :--- |
| **User name** | 2-32 characters, starting with a letter; letters, digits, `.`, `_` and `-`. Cannot be changed later. |
| **Full name / description** | For example *Front desk - night shift*. |
| **Role** | See below. |
| **Account enabled** | A disabled user cannot sign in and existing sessions end immediately. The account and its history are kept. |
| **May sign in to the web panel** | Off for a VPN-only account. |
| **May connect with OpenVPN** | Issues a personal certificate. Needs the OpenVPN server to be on ([**VPN > OpenVPN**](/manual/vpn-openvpn/)). |
| **Fixed VPN address** | Optional: the same VPN address at every connection - for firewall rules that name this user's address. |
| **Password**, **Repeat password** | At least 10 characters. When editing, leave empty to keep the current password. |

#### Roles

| Role | May |
| :--- | :--- |
| **Administrator** | Everything. |
| **Operator** | View the pages and use the diagnostics - ping and traceroute, killing connections, Wake-on-LAN, clearing ARP entries - and do front-desk work: disconnect captive portal devices and manage captive portal users. No configuration changes. |
| **Read-only** | View only. |

Some pages are for administrators only, because they show who did what or give access to secrets: **Users**,
**Backup**, **Update**, **Power**, the **Admin Access**, **SNMP** and **MCP** settings, **Web Activity**, the
Web Filter report, the blocklists' **Blocked** report, **Packet Capture**, the IPsec log, the **AI Assistant**,
and the downloads of OpenVPN profiles and WireGuard configurations.

The panel refuses changes that would leave no enabled administrator with panel access, and you cannot disable,
delete, demote or remove panel access from your own account - ask another administrator.

#### VPN-only accounts

For staff who only need the VPN: switch off **May sign in to the web panel** and switch on **May connect with
OpenVPN**. The user then signs in to the VPN with the user name, password and their personal profile (`.ovpn`),
but cannot open the panel.

Download the profile from the users list or from [**VPN > OpenVPN**](/manual/vpn-openvpn/). **Removing VPN access, disabling or deleting
the user revokes the certificate at once** - old profiles stop working.

### Your account

The user name at the top right of every page opens **Your account**, where everyone - whatever their role - can:

- see their user name and role (the role and description are managed by an administrator);
- **change their password** - with the current password; you stay signed in here and are signed out on every
  other device;
- set up **two-factor sign-in**.

#### Set it up

1. **Your account > Set up two-factor sign-in**, enter your password.
2. Scan the QR code with the authenticator app (or type the key).
3. Enter the 6-digit code the app shows and click **Switch on**.
4. **Save the 10 recovery codes** that appear - they are shown only once. Each code signs in one time when the
   phone is not at hand. Store them in a password manager or print them.
5. Click **I have saved them**.

Switching it on signs you out on every other device.

#### Later

- **Your account** shows how many recovery codes are left. **New recovery codes** replaces them all (with your
  password and a current code).
- **Switch off** with your password and a current code.
- **Phone lost and no recovery code left:** an administrator opens the user on **System > Users** and clicks
  **Switch off two-factor sign-in**. The user signs in with the password and sets it up again.

> **Locked out as the only administrator?** On the console, menu option **3) Reset admin password** sets a new
> password for the panel.
