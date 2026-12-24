---
title: "System > Update"
seo_title: "10.5 System > Update — Stratum FW User Manual"
description: "Update Stratum FW from the panel or from a file. A copy of the whole system is taken first, so you can go back."
weight: 400
chapter_num: "10.5"
url: "/manual/system-update/"
aliases:
  - "/manual/system-update-power/"
  - "/manual/09-08-system-update-power/"
translationKey: "manual-system-update"
---

![The update page](/images/manual/v055/update.png)

1. **Check now** looks for a new version.
2. **Update to …** first backs up the settings and takes a copy of the whole system (a **boot environment**), then updates.
3. The panel goes away for a few seconds and comes back.

If something goes wrong, choose the earlier copy under **Boot environments** and return to it. For firewalls without internet access, upload the `.sfu` file under **Update from a file**.

## Details

### Checking

The firewall checks for updates **every night** by itself. **Software update** shows the **Installed** and
**Available** version, the **Status** and when it **Last checked**. **Check now** checks at once.

When an update is available, its **Release notes** are shown, and a notification can be sent ([**System > Settings > Notifications**](/manual/system-settings/), event *A software update is available*).

Updates are never installed automatically: you decide when.

### Installing

Click **Update to ...**. The panel asks once more - *A configuration backup and a boot environment are created
first. Install now?* - then shows each step:

1. **Configuration backup** - a copy of the configuration.
2. **Boot environment (system snapshot)** - a snapshot of the whole system, the way back if anything goes wrong.
3. **Install** - fetching, checking integrity, upgrading, extracting.
4. **Restart the web panel**.
5. **Verify the new version**.

The page follows the progress by itself - you may close it and come back. **Show the full log** shows every line.

**While an update runs, do not restart or power off the firewall.** Routing and filtering keep running during an
update; the panel and the Stratum services restart for a moment. Suricata is restarted only when it changed,
because a restart briefly interrupts the traffic of blocking ports. When a new version writes some generated service files differently, the update notes *Apply to activate the update's changes* in the log, on the Dashboard and as a notification.

> **Development deployment:** a system where Stratum FW was copied on rather than installed as a package says
> so on this page; updates are disabled there, checking still works.

### Update from a file

For firewalls without internet access: download the update file (`.sfu`) from stratumfw.com on another computer,
then **Choose file** and **Upload and verify**. Its signature and every package checksum are verified exactly like
an online update; the install then runs the same steps.

### Boot environments - going back

A **boot environment** is a snapshot of the whole system taken before every update. The table shows each with its
**Name**, **State**, **Next boot**, **Created** and **Space**.

To go back to the version before an update: **Boot this** on its boot environment, then confirm *Reboot into this boot
environment now?*. The firewall restarts with that version **and its configuration** as they were at that moment
- changes made after the update are not there.

A boot environment can also be chosen from the **boot menu** on the console, if the panel itself does not start.

The newest five are kept; older ones are removed after an update.
