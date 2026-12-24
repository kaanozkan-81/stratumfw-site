---
title: "Installation and first sign-in"
seo_title: "02 Installation and first sign-in — Stratum FW User Manual"
description: "Install Stratum FW from the ISO or IMG, run the first-start wizard, sign in to the web panel and secure the firewall before it goes into service."
weight: 20
chapter_num: "02"
url: "/manual/installation/"
aliases:
  - "/resources/documentation/building-from-source/"
  - "/resources/documentation/initial-configuration/"
  - "/resources/documentation/installation/"
  - "/manual/01-installation/"
  - "/manual/03-installation/"
  - "/manual/initial-configuration/"
  - "/manual/02-initial-configuration/"
translationKey: "manual-01-installation"
---

## What you need

| Resource | Minimum | Recommended |
| :--- | :--- | :--- |
| Processor | 64-bit x86 | One with AES-NI (faster VPN) |
| Memory | 2 GB | 4 GB for DNS lists and the Web Filter, 8 GB or more for Intrusion Detection |
| Disk | 8 GB | SSD of 32 GB or more |
| Network ports | 1 | At least 2: one for the internet (WAN), one for your network (LAN) |

It also runs in a virtual machine: Proxmox, KVM, VMware ESXi, Hyper-V and VirtualBox. Add at least two network cards to the machine before you install.

## Installing

1. Download the installer from [stratumfw.com](https://stratumfw.com/download/). Use the **ISO** for a virtual machine and the **IMG** for a USB stick.
2. Write the IMG to a USB stick with Rufus or balenaEtcher. If Rufus asks, choose *DD image*.
3. Start the machine from the stick and choose **1) Install Stratum FW**.
4. Choose the disk and type `yes` to confirm.
5. Set the **root** password. It is for the console and SSH, not for the web panel.
6. When the installation is done, remove the stick and restart.

> **Warning:** Everything on the disk you choose is erased.

Appliances without a screen are installed through their console port. The serial settings are 115200 baud, 8N1.

## The first-start wizard

At the first start a short wizard runs on the console:

1. **Ports:** Choose which port is WAN and which is LAN. If you are not sure, type `a` and plug in the cable when asked; the wizard finds the port.
2. **Addresses:** DHCP or a fixed address for WAN, and the firewall's own address for LAN. The suggested LAN address is `192.168.1.1/24` with DHCP on.
3. **Management from WAN:** Whether the panel can be opened from the internet. The recommended answer is **No**.
4. **Time zone and password:** The last step sets the **admin** password of the web panel.

When the wizard is done, the panel's address is shown on the screen, for example `https://192.168.1.1/`.

## Signing in

Open that address on a computer connected to the LAN. The browser warns about the certificate the first time, because the firewall made it itself. Continue through the advanced options and sign in as **admin**.

![The sign-in page](/images/manual/v055/login.png)

After 5 wrong passwords within 5 minutes, the address is blocked for 15 minutes. You can change these numbers in **System > Settings > Admin Access**.

## After your first sign-in

1. **Switch on two-factor sign-in.** Click your name at the top right, type your password and press **Set up two-factor sign-in**. Scan the QR code with an authenticator app on your phone. Save the recovery codes; they are shown only once.
2. **Check the name and time zone:** **System > Settings > General**.
3. **Set up notifications:** **System > Settings > Notifications**. Telegram or e-mail tells you when a line goes down or the disk fills up.
4. **Switch on backups:** **System > Backup**. Backups are encrypted and sent to your NAS or server by themselves.
5. **Check for updates:** the update button at the top right of the Dashboard.

![Your account: password and two-factor sign-in](/images/manual/v055/account.png)

## Details

### Download and verify

The installers are published on the stratumfw.com [**Download**](/download/) page, together with a checksum file
(`SHA256SUMS-<version>`):

| File | Use it for |
| :--- | :--- |
| `stratum-fw-<version>-amd64.iso` | Virtual machines, and physical machines that boot from a CD/DVD or an ISO mounted by the server's management card (IPMI, iDRAC, iLO). |
| `stratum-fw-<version>-amd64.img` | A USB stick, for physical machines. |

Both images contain the same system and both work with a screen and keyboard **and** with a serial console
at the same time (115200 baud, 8N1, the first serial port). Appliances without a screen - most network
appliances - are installed over their console port with a serial or USB console cable. The installed firewall
keeps the same consoles.

Always check that the download is complete and unmodified. Compare the result with the line for your file in
`SHA256SUMS-<version>` (and on the Download page):

```bash
# Linux
sha256sum stratum-fw-amd64.img

# macOS / FreeBSD
shasum -a 256 stratum-fw-amd64.img

# Windows (PowerShell)
Get-FileHash .\stratum-fw-amd64.img -Algorithm SHA256
```

If the values differ, download the file again. Never install from an image whose checksum does not match.

### Write the USB stick

Everything on the stick is erased.

- **Windows, macOS, Linux:** use **balenaEtcher** or **Rufus**. In Rufus, choose *DD image* mode when it asks.
- **Linux command line** - replace `/dev/sdX` with your stick (check with `lsblk`; choosing the wrong device
  erases that disk):

```bash
sudo dd if=stratum-fw-amd64.img of=/dev/sdX bs=4M status=progress conv=fsync
```

- **macOS command line** - find the stick with `diskutil list`, then:

```bash
diskutil unmountDisk /dev/diskN
sudo dd if=stratum-fw-amd64.img of=/dev/rdiskN bs=4m
```

### Connect to the console

- **Screen and keyboard:** connect them and boot from the stick or the ISO (the boot menu key is usually
  <kbd>F11</kbd>, <kbd>F12</kbd> or <kbd>Esc</kbd>; on servers, the management card can mount the ISO).
- **Serial console:** connect the console cable and open a terminal at **115200 baud, 8 data bits, no parity,
  1 stop bit, no flow control**:

```bash
# Linux / macOS (the device name depends on the cable)
screen /dev/ttyUSB0 115200
```

  On Windows use PuTTY: *Serial*, the cable's COM port, speed 115200.

### The installer

The machine boots into the **Welcome to Stratum FW** boot menu, which continues by itself after a few seconds,
and then into the installer:

```
==============================================================
  Stratum FW - Installer
==============================================================

  1) Install Stratum FW
  2) Shell
  3) Reboot
  4) Power off
```

Choose **1) Install Stratum FW**.

#### 1. Choose the disk

The installer lists the disks it found, with their size and model. The stick or CD you booted from is not
listed.

```
Available disks:
  1) ada0       128 GB  KINGSTON SA400S37128G
  2) da1         32 GB  SanDisk Ultra

Select target disk [1]:
```

Type the number of the disk and press <kbd>Enter</kbd>. Disks smaller than 8 GB are refused.

#### 2. Confirm

```
  !!! ALL DATA ON ada0 (128 GB) WILL BE ERASED !!!
  Type 'yes' to continue:
```

Type `yes` in full. Anything else returns to the menu without touching the disk.

#### 3. Set the root password

```
Root password (console and SSH, min. 8 characters):
Repeat password:
```

This is the password of the system's `root` account, used to sign in over SSH. It is **not** the web panel
password - that is set in the setup
wizard on the first boot. Use a long, unique password and keep it safe.

#### 4. Installation

The installer now works on its own; nothing is downloaded, everything comes from the installation media:

```
Installing Stratum FW to ada0 (log: /tmp/stratum-install.log)

  Partitioning ada0                              ok
  Creating ZFS pool                              ok
  Installing FreeBSD base (offline)              ok
  Configuring system                             ok
  Installing Stratum FW packages                 ok
  Stratum system integration                     ok
  Setting root password                          ok
  Installing boot loaders (BIOS + UEFI)          ok
  Finalizing                                     ok

Installation complete. Remove the install media before rebooting.
Reboot now? [Y/n]:
```

It takes a few minutes. Remove the stick (or eject the ISO), then press <kbd>Enter</kbd> to reboot.

Only one installation can run at a time (if both screen and serial consoles are open, the second console waits until the first installation finishes). If any step fails — such as partitioning a disk or creating the ZFS pool — installation stops immediately at that step, shows **Installation FAILED at:** with the reason and the last lines of its log,
and returns to the menu. **2) Shell** lets you read the full log (`/tmp/stratum-install.log`) before you try
again. The most common causes are a failing disk and a disk that is still in use by another system's RAID or
ZFS pool.

#### What the installer creates

| Partition | Size | Purpose |
| :--- | :--- | :--- |
| `freebsd-boot` | 512 KB | Boot code for BIOS (legacy) machines |
| `efi` | 260 MB | Boot loader for UEFI machines |
| `freebsd-swap` | 2 GB | Swap |
| `freebsd-zfs` | the rest | The ZFS pool `zroot` (compressed) |

The disk boots on both BIOS and UEFI machines. The system lives in the boot environment
`zroot/ROOT/default`; every later update adds a new boot environment beside it (see the chapter on
**System > Update**).

### First boot: the setup wizard

On the first start, every console shows:

```
Welcome to Stratum FW

This wizard assigns network ports, sets IP addresses, WAN access
and the web panel administrator password.

Press Enter to start the setup wizard...
```

Press <kbd>Enter</kbd> on the console you are using. If the machine has both a screen and a serial console,
the wizard runs on the one where <kbd>Enter</kbd> was pressed first; the other one waits until it has finished.

#### Step 1 - Assign interfaces

The wizard lists the network ports with their MAC address, link state and speed:

```
 Port     MAC                Link         Media                   Assigned
 igb0     00:90:0b:aa:bb:01  active       Ethernet autoselect     
 igb1     00:90:0b:aa:bb:02  no carrier   Ethernet autoselect     
 igb2     00:90:0b:aa:bb:03  no carrier   Ethernet autoselect     

WAN interface (name or 'a' for auto-detect):
```

For each role, type the port name - or `a` to let the wizard find it: unplug the cable of that port if it is
plugged in, then plug it in within 30 seconds; the port whose link comes up is chosen.

| Role | Required | What it is |
| :--- | :--- | :--- |
| **WAN** | yes | The internet side: towards the modem, the provider's router or the upstream network. |
| **LAN** | no (press <kbd>Enter</kbd> to skip) | Your internal network. The web panel is reached from here. |
| **OPT1**, **OPT2** ... | no | Further networks (guests, servers, cameras ...) or a second internet line. The wizard keeps asking until you press <kbd>Enter</kbd> without a name. |

> **Warning:** Without a LAN, the firewall can only be managed from the console until you open management
> access from the WAN. Assign a LAN unless you have a reason not to.

The wizard shows the assignment and asks **Proceed?** - answer `y` (or press <kbd>Enter</kbd>).

You can change all of this later: more ports and VLANs are added in the panel under **Interfaces > Interfaces & VLANs**.

#### Step 2 - IP addresses

The wizard then asks for each assigned interface in turn.

**WAN**

```
Configure WAN IPv4 via DHCP? [Y/n]:
```

- **Yes** (the default) when the WAN receives its address automatically - a modem in router mode, the
  provider's router or a company network.
- **No** for a fixed address: enter it with its prefix (for example `203.0.113.10/29`), then the gateway, which
  must be inside that network.

A PPPoE connection (fibre or DSL straight from the provider's modem in bridge mode) is not set here: choose DHCP
for now and set PPPoE in the panel afterwards (**Interfaces > Interfaces & VLANs**, the WAN interface).

**LAN and OPT interfaces**

```
LAN IPv4 address with prefix (e.g. 192.168.1.1/24) [192.168.1.1/24]:
Enable DHCP server on LAN? [Y/n]:
DHCP range start [192.168.1.100]:
DHCP range end [192.168.1.199]:
```

- The address is the firewall's own address in that network, and the gateway of the devices in it. The LAN
  suggests `192.168.1.1/24`; if that network is already used upstream (for example by the provider's modem on
  the WAN side), choose another one, such as `10.10.10.1/24`.
- The DHCP server hands out addresses to the devices in the network. It is suggested for the LAN and off for
  OPT interfaces. The range must be inside the network and must not contain the firewall's own address.

#### Step 3 - Management access from the WAN

```
Management access from WAN
Allows the web panel (HTTPS) and SSH to be reached from the WAN side.
Recommended: No - manage the firewall from LAN.
Allow web panel and SSH access from WAN? [y/N]:
```

Answer **No** unless the firewall is in a lab or behind another firewall and has no LAN. You can open it later -
limited to the addresses you choose - under **System > Settings > Admin Access**, or from the console menu.

#### Step 4 - Time zone

```
Timezone or part of a name [Europe/Istanbul]:
```

Type the zone, or part of a city name (`berlin`, `new_york`, `istanbul`); the wizard lists the matches when
there are several. Logs, schedules and reports use this time zone.

#### Step 5 - Web panel administrator

```
Web panel administrator
New password for 'admin' (min. 10 characters):
Repeat password:
```

This is the password of the panel user `admin`, with the **Administrator** role. More users are added later in
the panel (**System > Users**).

#### Step 6 - Apply and keep

The wizard applies the settings and asks you to confirm: the configuration is checked, activated, and then you have 120 seconds to keep it:

```
New settings are active. If you do not answer within 120 seconds they are reverted automatically.
Keep the new settings? (n restores the previous settings) [Y/n]:
```

Press <kbd>Enter</kbd> to keep them. If the check fails, nothing is changed and the wizard lists the reasons;
correct them with the [console menu](/manual/console-menu/).

### Sign in

From a computer in the LAN, open the address shown on the console as **Web panel**, for example
`https://192.168.1.1/`.

**The certificate warning.** On a new installation the panel uses a certificate the firewall created for
itself, so the browser shows a warning such as *Your connection is not private*. This is expected: choose
*Advanced* and continue to the address. The warning goes away when you install a certificate of your own under
**System > Certificates** (or tell your browser to trust this one).

Sign in with the user `admin` and the password you set in the setup wizard.

- **Invalid username or password.** The user name or the password is wrong. User names are case-sensitive.
- **Too many failed attempts from this address. Try again later.** Sign-in protection has blocked your address:
  by default 5 failed attempts within 5 minutes block it for 15 minutes. Wait, or unblock the address from
  another computer under **System > Settings > Admin Access**. Blocks can also be sent as notifications.
- If two-factor sign-in is on for the user, a second page asks for the **Code** from the authenticator app.

A text set under **System > Settings > General > Sign-in notice** - for example a legal notice - is shown on
the sign-in page.

### Check that everything works

1. **From a computer in the LAN:** it should receive an address from the DHCP range, with the firewall as
   gateway and DNS server. Open a few web sites.
2. **On the Dashboard:** the WAN card shows the line as up.
3. **From the firewall:** **Diagnostics > Ping / Traceroute / DNS** - ping `1.1.1.1` (the connection) and look up
   a name such as `stratumfw.com` (DNS).
4. **The time:** the times in [**Diagnostics > System Logs**](/manual/diagnostics-system-logs/) match your clock. A wrong clock breaks certificates,
   two-factor codes and logs.

If the LAN has no internet: check the WAN address on [**Interfaces > Interfaces & VLANs**](/manual/interfaces-assignments/), then
[**Diagnostics > Firewall Log**](/manual/diagnostics-firewall-log/) for blocked packets, then the DNS lookup on the diagnostics page. The chapter
[**Troubleshooting**](/manual/troubleshooting/) goes through this step by step.

### Before the firewall goes into service

A short checklist - each item has its own chapter:

| | Item | Where |
| :--- | :--- | :--- |
| ☐ | Two-factor sign-in for every administrator | [**Your account**](/manual/system-users/) |
| ☐ | A personal account for every person who manages the firewall - no shared `admin` password | [**System > Users**](/manual/system-users/) |
| ☐ | Install the latest version | [**System > Update**](/manual/system-update/) |
| ☐ | Download a backup, and set up automatic encrypted backups to your own server | [**System > Backup**](/manual/system-backup/) |
| ☐ | Notifications by Telegram or e-mail (WAN down, failed backups, blocked sign-ins ...) | [**System > Settings > Notifications**](/manual/system-settings/) |
| ☐ | Restrict who may reach the panel and SSH; SSH with keys only | [**System > Settings > Admin Access**](/manual/system-settings/) |
| ☐ | Rules for each internal network: what it may reach, instead of "allow to any" | [**Firewall > Rules**](/manual/firewall-rules/) |
| ☐ | A certificate of your own for the panel (optional) | [**System > Certificates**](/manual/system-certificates/) |

### Stratum FW Cloud Edition

For cloud providers (such as [**PlusClouds**](/plusclouds/)), **Stratum FW Cloud Edition** is distributed as its own dedicated installer image (`stratum-fw-cloud-<version>-amd64.iso`) with its own signed update channel (the standard edition never receives Cloud Edition packages, while both channels carry the same release cycle):

- **Zero-touch installation:** Booting the Cloud ISO installs Stratum FW automatically onto the first disk after a 10-second countdown (pressing <kbd>Enter</kbd> opens the installer menu instead) and restarts straight into the installed system. A disk that already holds Stratum FW is never overwritten, and the interactive setup wizard never runs.
- **Self-configuration at every start (`cidata`):** At boot, the firewall reads the cloud platform's config drive (`cidata`, `pc-meta-data.json`) and matches network cards by MAC address — configuring the public interface as **WAN (DHCP)** and private networks as **LAN / OPT** (with the platform's address, prefix, MTU, and an automatic DHCP server), alongside the host name and `admin` password. Only settings changed by the platform are updated; your own firewall rules, NAT, VPNs and DHCP customizations are never overwritten, and startup finishes immediately without holding up DHCP or DNS services.
- **First-start WAN panel & SSH access:** At the first start on Cloud Edition, the web panel is reachable from the WAN and **SSH is open on WAN port `22` for `root`** with the platform's password and the platform's SSH public keys added; as soon as you restrict or close WAN access, your choice stays in place.
- **Platform agent & 22 JSON operations (`plusclouds-agent`):** Cloud platforms manage the appliance without signing in to the web panel through 22 structured `stratum.*` JSON operations (state, sync, firewall rules, port forwards, DHCP and static mappings, OpenVPN users with certificates and `.ovpn` profiles, WAN panel access, and password rotation). Invalid requests change nothing, and secrets or keys are never written to logs. The `plusclouds-agent` service (`github.com/kaanozkan-81/stratum.agent`) starts at boot, restarts automatically after 30 seconds if interrupted, and rotates its logs daily.
- **Sealing golden cloud templates:** Run `stratum-cloud seal --yes --poweroff` before turning a VM into a cloud template to erase every per-machine secret (web panel certificate, SSH host keys, VPN certificate authority, cached config-drive state, logs, and panel users other than `admin`) so every cloned instance generates fresh cryptographic identities.
