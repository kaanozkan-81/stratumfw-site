---
title: "Stratum Hotspot Panel User Manual"
description: "Complete guide to the Stratum Hotspot management panel at https://hotspot.stratumfw.com — initial RADIUS setup, guest Wi-Fi menus, captive portal customization, and Administrator, Reseller, and Customer permissions."
lead: "Every menu in the Stratum Hotspot panel, how to configure it step by step, and what System Administrator, Reseller, and Customer roles can do."
translationKey: "stratum-hotspot-manual"
chapter_num: "02"
weight: 2
---

This manual explains the Stratum Hotspot management panel at **[https://hotspot.stratumfw.com](https://hotspot.stratumfw.com)**. Below you will find what every menu does, how to set up a new deployment, and what the **System Administrator, Reseller, and Customer** roles are permitted to do.

## Contents

1. Roles and permissions
2. Initial setup workflow
3. Hotspot menu: Overview, Active sessions, Users, Meeting and temporary access, Packages, Allowed MAC list, Welcome screen, Devices, Logs
4. Management menu: Customers, Resellers, Administrator accounts
5. Permissions matrix
6. General usage notes

## 1. Roles and permissions

There are three roles in the panel. Once signed in, your active role is displayed in the bottom-left corner next to your e-mail address.

| Role | Who is it? | What can they see? |
| :--- | :--- | :--- |
| **System administrator** | Stratum team | All resellers, customers, devices, and accounts. Full control over everything. |
| **Reseller** | Partner selling the product | Only **their own customers**. Cannot access customers belonging to other resellers. |
| **Customer** | Organization using the service (hotel, residence, business) | Only **their own organization's** hotspot data. The *Management* menu is not shown at all. |

Core rules:

- Resellers and system administrators **define devices and locations** on behalf of the customer. Customers cannot add devices or locations on their own; they contact their reseller or the Stratum team for these changes.
- Each customer sees only their own data; cross-tenant access to another customer's data is blocked on the server side.
- A reseller can create customer administrator accounts for their own customers (not reseller administrator accounts). Only a system administrator can create system administrator and reseller accounts.
- There is no public self-registration; all accounts are provisioned by authorized administrators.

## 2. Initial setup workflow

Follow these steps in order when onboarding a new customer. Steps 1–4 are performed by a system administrator or reseller.

1. **Create the customer:** *Management → Customers → + New customer*. Optionally create the customer's administrator account (e-mail and password) in the same dialog.
2. **Add a location:** Click *Manage* next to the customer, open the *Devices* page, and click *+ Add location* (for example "Hotel", "Staff Residence", or "Downtown Branch").
3. **Add the device:** Click *+ New device* to register the on-site router or firewall (name, location, device type, and the device's public internet egress IP address). When the dialog closes, **Connection info** opens automatically.
4. **Connect the device to RADIUS:** Enter the RADIUS server address, ports (`1812` and `1813`), and shared secret shown in *Connection info* into your router's RADIUS configuration. Example (MikroTik RouterOS):
   ```routeros
   /radius add service=hotspot address=<RADIUS server> secret=<shared secret> authorization-port=1812 accounting-port=1813
   /ip hotspot profile set [find name=<hotspot profile name>] use-radius=yes radius-accounting=yes
   ```
   Changes to the device list take effect on the server within at most 30 seconds.
5. **Create packages:** Define bandwidth speeds and session durations on the *Packages* page (the customer can also do this).
6. **Customize the welcome screen and upload it to the device:** Configure branding and download the router bundle from the *Welcome screen* page (the customer can also do this).
7. **Create a user or temporary code and test:** Use the *Users* or *Meeting and temporary access* pages to verify guest sign-in (the customer can also do this).

## 3. Hotspot menu

This menu is visible to all three roles. To inspect a specific customer's hotspot pages, a reseller or system administrator first clicks **Manage** next to that customer under *Management → Customers*; the selected customer's name then appears in the top header. A customer account automatically views its own organization.

### 3.1 Overview

A 24-hour operational summary for the selected customer. The page refreshes automatically every 30 seconds.

- **Indicators:** Currently connected users; active temporary codes (along with how many are currently in use); MAC list entries (along with how many are blocked); successful and rejected sign-ins over the last 24 hours; device count (active / total).
- **Quick actions:** One-click shortcuts to create a temporary code, add a new user, manage packages, or open the Allowed MAC list.
- **Temporary access codes:** Most recent codes and their expiration times.
- **Devices:** Each device's location, status, and last seen timestamp (when the server last heard from the device). If "last activity" has not updated for a long time, check the router's internet and RADIUS connectivity.
- **Recent sign-in attempts:** Timestamp, username, result (succeeded / rejected), and originating device.

### 3.2 Active sessions

Lists all guests currently connected to the hotspot network with an open session; refreshes automatically every 30 seconds. Guests connected with a voucher code are marked with a **Temporary** badge, and passwordless MAC-authenticated devices carry a **MAC** badge. Disconnecting an active session directly from the panel will be added in a future release.

### 3.3 Users

Username and password accounts used by guests to sign in to Wi‑Fi—for example one account per hotel room or per registered guest.

- **Prerequisite:** At least one package must exist. If none exists yet, a prompt ("First step: create a package") appears on the page.
- **+ New user** accepts the following fields:
  - *Username:* 3–64 characters; letters, digits, and `. _ @ -` are allowed (e.g., a room number).
  - *Password:* Generated automatically, or enter your own (minimum 4 characters).
  - *Full name / room:* Optional note or description.
  - *Package:* Determines download/upload speed and session duration.
  - *Location:* "All locations" or a single specific location.
  - *Validity:* Unlimited, 1 / 3 / 7 / 30 days, or a custom expiration date.
- After creation, the username and password are displayed in a modal window ready to hand to the guest.
- **Row actions:** *Password* (view current password), *Reset* (generates a new password and invalidates the old one), *Disable / Enable* (blocks sign-in without deleting the account), and *Delete*.
- The search bar at the top filters by username or full name / room description.

### 3.4 Meeting and temporary access

Short-lived voucher codes for visitors or meeting attendees. Codes expire automatically when their time runs out—no permanent user account required.

- **Quick code:** Pick a speed limit (1–100 Mbps, unlimited, or "Custom speed…") and generate a single **1-hour, 2-hour, 4-hour, or 12-hour** code in one click.
- **+ Bulk / custom codes:** Generate multiple codes at once by choosing a duration (from 30 minutes up to 7 days), speed, **number of codes (up to 50)**, location, and an optional batch label (e.g., "Monday board meeting").
- Each code is entered as both the username and the password and can be used on **only one device at a time**. A session never outlasts the code's remaining validity.
- Generated codes can be copied to the clipboard or **printed** as cut-and-hand-out voucher cards.
- The *Generated codes* table shows speed, duration, expiration timestamp, and status. Delete individual codes or click **Clear expired** to remove expired codes in bulk.

### 3.5 Packages

Every package defines an **internet speed** and a **session duration**. Every user account is linked to a package.

- **+ New package:** Package name, download speed (Mbps), upload speed (Mbps), and session duration (unlimited, 1 / 2 / 4 / 8 / 12 hours, or 1 / 3 / 7 / 30 days). Example: "Guest – 10 Mbps – 24 hours".
- When the session duration expires, the guest must sign in again.
- Editing a package applies to users in that package on their **next sign-in**; guests currently connected are not interrupted.
- A package that still has assigned users cannot be deleted. Delete those users or move them to another package first.

### 3.6 Allowed MAC list

A MAC address is the unique hardware identifier of a device's network adapter. This list serves two purposes:

- **Allowed:** Listed devices connect automatically without entering a password (e.g., network printers, smart TVs, staff phones). You can optionally assign an individual speed limit to each allowed device.
- **Blocked:** Listed devices are prevented from signing in to the hotspot.

Usage:

- **+ Add device:** Select the type (allowed / blocked), MAC addresses, description, speed limit, and location. Multiple MAC addresses can be pasted at once (one per line). Formats `AA:BB:CC:DD:EE:FF`, `aa-bb-cc-dd-ee-ff`, `aabb.ccdd.eeff`, and unseparated hex strings are all accepted and normalized automatically. Duplicate addresses already on the list are skipped.
- **Location:** If selected, the rule applies only to routers at that location; otherwise it applies across all locations.
- Filter the list by *All / Allowed / Blocked*, or search by MAC address or description.
- **Tip:** When "Private / Randomized Wi‑Fi Address" is enabled on phones or tablets, the device presents a different MAC address on different networks, causing allowlist entries not to match. Turn off MAC randomization for this Wi‑Fi network on devices you add to the Allowed MAC list.

### 3.7 Welcome screen

The **captive portal sign-in page** guests see when joining Wi‑Fi. Adjust branding and text on the left while watching a **live mobile preview** on the right. In the preview bar you can switch between the sign-in, connected, status, sign-out, and error screens as well as preview each language.

- **Logo:** Uses the Stratum logo by default. Upload your own logo at any time, or revert to the default Stratum logo in one click.
- **Background image:** Optional; defaults to the Stratum dark theme when empty. Landscape high-resolution photos work best. When an image is uploaded, adjust the **dimming overlay** slider to keep text crisp and legible. Images are automatically resized before upload.
- **Primary accent color:** Sets the color of buttons, highlights, and links. Click "Reset to Stratum color" to restore the default accent.
- **Texts:** Brand / business name, heading (if left blank, built-in localized "Welcome" headings are used automatically), per-language welcome message, help / contact line (e.g., "Front desk: dial 100"), and Terms of Use URL (when filled in, a "by connecting you agree to the terms" notice is shown).
- **Languages:** Türkçe, English, Русский, Deutsch. Choose which languages are offered and pick the default language (or *Automatic* to follow the guest's phone language). Guests can also switch languages at the top of the page.
- **Deploy to router:** Clicking *Save and download device package (.zip)* saves your configuration and downloads a `.zip` archive ready to upload to MikroTik. Upload steps (also shown under *How to upload to the device?*):
  1. Download and extract the `.zip` archive.
  2. Open **Files** in Winbox.
  3. Drag `login.html`, `alogin.html`, `status.html`, `logout.html`, and `error.html` into the `flash/hotspot` folder (overwriting existing files).
  4. Upload `css/stratum.css` into `flash/hotspot/css`, and upload the contents of `img` into `flash/hotspot/img`.
  5. Leave `md5.js` untouched; the router's built-in file is used.
  6. Connect to the hotspot Wi‑Fi in a private/incognito mobile browser tab to test the updated welcome page.
- **Recommendation:** Back up your router's existing `flash/hotspot` directory before uploading for the first time. When you later change only a logo or text, re-download the `.zip` package and upload just the updated files.

### 3.8 Devices

Defines the on-site routers and firewalls that broadcast hotspot networks. The page contains two sections: **Devices** and **Locations**.

**In a Customer account:** Lists the customer's own devices (name, location, type, device IP, status) in read-only mode. Contact your reseller or the Stratum team whenever a new device or location needs to be added.

**In Reseller and System Administrator accounts:**

- **Locations:** Represent distinct physical sites belonging to a customer (hotel, staff housing, branch…). Locations can be added, renamed, or deleted. A location that still has devices, users, or MAC entries assigned to it cannot be deleted.
- **+ New device:** Enter the device name, location, device type, and the **device's public internet egress IP address** (the public IPv4 address seen by the server, which you can check from a computer behind that router—or the VPN tunnel IP if connected over a VPN). Every device IP address in the system is unique.
- **Connection info:** Displays the parameters to enter into the router's RADIUS configuration: RADIUS server address, authentication port (`1812`), accounting/session port (`1813`), and the **shared secret**. Share this secret only with the router administrator.
- **Rotate shared secret:** Generates a new shared secret. Sign-ins coming from that router will be rejected until the router's RADIUS secret is updated to match.
- **Edit:** Update the device's name, location, type, or IP address. IP changes propagate to the RADIUS server within at most 30 seconds.
- **Disable / Enable:** Temporarily turns off a device without deleting it.
- **Delete:** Permanently deletes the device; sign-in requests from it are no longer accepted. Cannot be undone.

Resellers can manage devices only for their own customers.

### 3.9 Logs

Inspect **sign-in attempts** and **session history** across your hotspot network.

- **Log type:** *Sign-in attempts* (timestamp, username or MAC, result, device) and *Sessions* (start time, end time, duration, username or MAC, device; sessions may appear open, closed, or missing a stop packet).
- **Device filter:** Click any device name to filter logs to that router only; click *All devices* to clear the filter. When multiple devices share a name, the location name is shown alongside it.
- **Time range:** Last 24 hours, 7, 30, or 90 days, or a custom date range.
- **Search:** Search by username or MAC address (plus framed IP address on the *Sessions* tab).
- **Additional filters:** Filter sign-in attempts by *User logins / MAC attempts / All* and *Succeeded / Rejected*; filter sessions by *All sessions / Open / Closed*.
- **Download CSV:** Exports all records matching your active filters as a UTF‑8 semicolon-delimited `.csv` file that opens directly in Microsoft Excel.
- Timestamps are displayed in your browser's local time zone, paginated at 100 records per page.

## 4. Management menu

**Visible only to system administrators and resellers; hidden in customer accounts.**

### 4.1 Customers

End-user organizations you serve (hotels, residences, businesses…).

- **+ New customer:** Enter the customer name and short slug (lowercase letters, digits, and hyphens; cannot be changed later). Optionally create the customer's **administrator account** (e-mail and a password of at least 12 characters) in the same window; the password is shown only once, so share it securely with the customer.
- **Reseller assignment (system administrator only):** Select the partner reseller if the customer is managed through a reseller, or leave blank for a direct Stratum customer. Customers created by a reseller account are linked to that reseller automatically.
- **Manage:** Opens that customer's hotspot workspace (Overview, Users, Packages, Devices, etc.).
- **Edit:** Change the customer name (and reseller assignment, for system administrators).
- **Suspend / Activate:** Pauses a customer without deleting their data, marking the customer status as "Suspended".
- **Delete:** A customer that still has devices or hotspot users cannot be deleted until those items are removed. When historical logs prevent deletion, suspending the customer is recommended instead.
- Each row shows the customer's administrator account and (for system administrators) sales channel, with filtering by reseller or direct sales.
- Reseller accounts list only their own customers.

### 4.2 Resellers

**Visible only to system administrators.** Manages partner organizations selling Stratum Hotspot. Each reseller creates and views only their own customers.

- **+ New reseller:** Enter the reseller name, immutable short slug, contact e-mail, and optionally an initial reseller administrator account (e-mail and ≥12-character password).
- **Customers:** Lists all customers assigned to the selected reseller.
- **Edit**, **Suspend / Activate**, **Delete:** A reseller with assigned customers cannot be deleted; delete those customers first or reassign them to another reseller or direct sales (by editing each customer). Deleting a reseller also removes its reseller administrator accounts.
- Resellers without an administrator account are flagged with a warning in the list; an account can be added later under *Administrator accounts*.

### 4.3 Administrator accounts

All accounts authorized to sign in to the panel: system administrators, reseller administrators, and customer administrators.

- **List:** Shows e-mail, role, linked customer or reseller, and status. Your own row displays "This is your account"; you cannot edit or delete your own account from this screen.
- **+ New account:** Enter e-mail, role, associated customer or reseller, and password (minimum 12 characters). The password is shown only once right after creation.
  - *Customer administrator:* Can be created by resellers and system administrators; manages the selected customer's hotspot panel.
  - *Reseller administrator:* Can be created only by system administrators.
  - *System administrator (full access):* Can be created only by system administrators. Has full control over every customer, reseller, and account—grant with care.
- **Edit:** Update the e-mail address or set a new password (changing a password immediately signs out all open sessions for that user).
- **Disable / Enable** and **Delete:** Temporarily disable sign-in or permanently remove the account.
- Resellers view and manage accounts belonging only to their own customers.

## 5. Permissions matrix

| Operation | Customer | Reseller | System administrator |
| :--- | :---: | :---: | :---: |
| Overview, Active sessions, Logs | ✔ | ✔ (own customers) | ✔ |
| Manage users, temporary codes, packages, MAC list | ✔ | ✔ | ✔ |
| Customize welcome screen (captive portal) | ✔ | ✔ | ✔ |
| View device list | ✔ (read-only) | ✔ | ✔ |
| Add, edit, or delete devices and locations | ✘ | ✔ (own customers) | ✔ |
| View and rotate device RADIUS shared secret | ✘ | ✔ | ✔ |
| Create, edit, suspend, or delete customers | ✘ | ✔ (own customers) | ✔ |
| Create and manage resellers | ✘ | ✘ | ✔ |
| Create customer administrator accounts | ✘ | ✔ (own customers) | ✔ |
| Create reseller and system administrator accounts | ✘ | ✘ | ✔ |
| View the *Management* menu | ✘ | ✔ | ✔ |

## 6. General usage notes

- **Sign-in and sessions:** Sign in with your e-mail address and password. Sessions close automatically after 8 hours, and repeated failed sign-in attempts are temporarily blocked.
- **Password rules:** Panel administrator accounts require at least 12 characters. Hotspot guest passwords require at least 4 characters and can be generated automatically.
- **Timestamps:** All times in the panel are shown in your browser's local time zone.
- **Deletion vs. suspension:** Deleting a device, user, package, or account cannot be undone. Use *Disable* or *Suspend* whenever you only want to pause access temporarily.
- **Audit trail:** Administrative actions across sign-ins, accounts, devices, and locations are logged with who performed the action and when.
- **Support:** For assistance with the panel, contact your reseller or the Stratum team.
