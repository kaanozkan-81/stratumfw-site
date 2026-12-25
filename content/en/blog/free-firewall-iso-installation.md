---
title: "Free Firewall ISO: Turn a Spare PC into a Firewall"
date: 2026-12-25T09:00:00+03:00
author: "Stratum Security"
translationKey: "free-firewall-installation"
seo_title: "Free Firewall ISO: Step-by-Step Installation Guide"
description: "Install a free FreeBSD firewall on a spare PC or virtual machine step by step: hardware, ISO and USB image, first start, first settings and common mistakes."
lead: "A 64-bit computer with two network ports is enough. These are the steps to install Stratum FW and put your network behind it."
---

## What do you need?

- **A computer:** a 64-bit x86 processor, at least 2 GB of memory and an 8 GB disk. Allow 4 GB of memory for the web filter and DNS protection, and 8 GB for intrusion detection.
- **Two network ports:** one for the modem, one for your internal network. Add a second network card if the computer has only one.
- **A USB stick**, or the ISO file for a virtual machine.
- **A switch and an access point:** the firewall does not replace them, it stands in front of them.

> **Note:** The installation erases all data on the disk you choose. Do not use a computer that holds your files.

## 1. Download the installer

On the [download page](/download/), take the **ISO** for a virtual machine or the **IMG** for a USB stick. No registration is needed. Compare the SHA-256 value with the one on the page.

Write the IMG file to the stick with Rufus or balenaEtcher. If Rufus asks, choose **DD image**.

## 2. Install

1. Start the computer from the USB stick.
2. Choose **1) Install Stratum FW**, select the disk and type `yes`.
3. Enter the **root** password. It is for the console, not for the web panel.
4. When the installation is finished, remove the stick and restart.

## 3. The first-start wizard

The wizard asks which port is the internet (WAN) and which is the internal network (LAN). If you are not sure, type `a` and plug in the cable when asked. The port is found automatically.

Answer **No** when asked whether the panel should be reachable from the internet. In the last step you set the **admin** password of the web panel.

## 4. Open the panel

On a computer connected to the LAN, open the address shown on the screen, for example `https://192.168.1.1/`. The certificate warning in the browser is normal, because the firewall makes its own certificate.

![Sign-in page](/images/manual/v055/login.png)

## 5. On the first day

1. Switch on two-factor sign-in.
2. Set up backups under **System > Backup**.
3. Connect notifications to Telegram or e-mail.
4. Block harmful domains with **Security > DNS Security**.
5. Move the guest Wi-Fi to its own VLAN.

Switch on the protections one at a time and test the network after each. If you switch on everything together, it is hard to tell why a site does not open.

## Common mistakes

- **The internal network has the same addresses as the modem:** if the modem hands out `192.168.1.x` too, change the LAN address of Stratum FW to a different network, such as `192.168.10.1/24`.
- **Port forwards do not work behind the modem:** the modem is routing as well. If your provider allows it, put the modem in bridge mode.
- **No internet in a virtual machine:** add two separate network cards and connect them to the right networks.

To look before you install, open the [live demo](https://demo.stratumfw.com). The [installation chapter](/manual/installation/) covers every screen. If you use OPNsense, you can [bring your settings with you](/opnsense-migration/).
