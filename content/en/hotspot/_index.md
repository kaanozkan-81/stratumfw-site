---
title: "Stratum Hotspot"
description: "Centralized multi-tenant RADIUS and captive portal management panel for hotels, staff housing, campuses, and multi-branch businesses at https://hotspot.stratumfw.com."
lead: "The Stratum Hotspot management panel operates at https://hotspot.stratumfw.com as an integrated cloud service within the official Stratum FW product family."
translationKey: "stratum-hotspot-overview"
weight: 1
---

The Stratum Hotspot management panel operates at **[https://hotspot.stratumfw.com](https://hotspot.stratumfw.com)** as part of the official Stratum FW product family. This page summarizes how the panel integrates with the website and how the service works end to end. For detailed step-by-step instructions on every menu in the panel, see the **[Stratum Hotspot Panel User Manual](/hotspot/user-manual/)**.

## Overview

| Attribute | Value |
| :--- | :--- |
| **Panel URL** | [https://hotspot.stratumfw.com](https://hotspot.stratumfw.com) |
| **Parent website** | `stratumfw.com` (published on a dedicated subdomain) |
| **Connection security** | HTTPS (Let's Encrypt certificate) |
| **Hosting** | Cloud server hosted in an Istanbul, Türkiye data center |
| **Authentication** | E-mail and password; accounts are provisioned exclusively by administrators and resellers |
| **Panel interface language** | Turkish |
| **Guest welcome screen languages** | Türkçe, English, Русский, Deutsch |

## Relationship with the website

- The panel runs on its own subdomain (`hotspot.stratumfw.com`), separate from `stratumfw.com`. This allows the Hotspot service to be updated and scaled independently of the product website.
- Its visual design (logo, color palette, dark theme) follows the exact design language of the Stratum FW product family.
- **There is no public sign-up.** Panel accounts are created by a Stratum system administrator or an authorized reseller, who delivers the sign-in credentials directly to the customer.

## How it works

1. **The hotspot network** (for example guest Wi‑Fi in a hotel, staff residence, or business) is broadcast by a router or firewall on site. Supported router and firewall types appear in the device-type list on the panel's *Devices* page (including **Stratum Firewall** via `Services > Captive Portal` — standing in directly for a MikroTik router with zero server changes, MAC-address sign-in, `Called-Station-Id`, and 5651 connection logging over UDP `5514` — as well as MikroTik RouterOS).
2. When a guest joins the Wi‑Fi network, the router's **welcome screen (captive portal)** opens. Customers customize this welcome page in the panel with their own logo, brand color, and multilingual welcome text.
3. The on-site router queries the central **RADIUS** server to verify credentials (authentication port `1812`, accounting/session port `1813`). The server checks the user account, assigned package (speed and session duration), and the allowed/blocked MAC list defined in the panel before returning an answer.
4. The router also reports session start and stop accounting records back to the server. The panel displays these in real time across **Active sessions**, **Overview**, and **Logs**.
5. Connecting an on-site router requires only entering the RADIUS server address, ports, and the device's unique **shared secret** into the router's RADIUS settings—retrieved from *Devices → Connection info* in the panel. No inbound port forwarding (NAT) is needed on the customer router; the device initiates outbound connections to the server on its own.

## Multi-tenant architecture

A single deployment cleanly isolates and manages multiple organizations side by side:

- **System administrator:** Views and manages all resellers, customers, devices, and accounts.
- **Reseller:** An authorized partner selling the service. Views and manages only their own customers.
- **Customer:** The end-user organization (hotel, residence, business). Views only their own organization's hotspot data.

No customer or reseller can ever access another customer's data. Roles and permissions are covered in detail in the **[Panel User Manual](/hotspot/user-manual/)**.

## Session and access security

- Passwords are stored exclusively as strong cryptographic hashes; a minimum of 12 characters is enforced for panel accounts.
- Panel sessions expire automatically after 8 hours.
- Repeated failed sign-in attempts are temporarily rate-limited and blocked (5 failed attempts for the same e-mail address, or 20 failed attempts from the same IP address within 15 minutes).
- Administrative actions—such as creating accounts, modifying devices, and rotating shared secrets—are recorded in an audit log.
- All panel traffic is encrypted over HTTPS.

## Frequently asked questions

**How do I get an account for the panel?**
Accounts cannot be registered publicly. Your account is created by the Stratum team or your authorized reseller, who sends your sign-in details directly to you.

**What should I do if I need a hotspot at a second location or branch?**
New locations and router definitions are provisioned by the Stratum team or your reseller; simply contact your reseller or Stratum support to have the new branch added.
