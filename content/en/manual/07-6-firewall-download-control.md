---
title: "Security > Download Control"
seo_title: "07.6 Security > Download Control — Stratum FW User Manual"
description: "Download Control checks downloads by file type and can, for example, block programs. It also catches programs that pretend to be a picture."
weight: 220
chapter_num: "07.6"
url: "/manual/firewall-download-control/"
aliases:
  - "/manual/06-09-firewall-download-control/"
translationKey: "manual-06-09-firewall-download-control"
---

Download Control checks downloads by file type and can, for example, block programs. It also catches programs that pretend to be a picture.

![Download Control settings](/images/manual/v055/dlctl.png)

1. Create the **Inspection CA** in **System > Certificates**.
2. Install that certificate on the computers as a trusted root. In a Windows domain, use Group Policy.
3. Set the computers' proxy to the firewall's address and port **3128**.
4. Choose the networks on the **Settings** tab and start with **Monitor**.
5. Look at the results on the **Downloads** tab, add the sites you need to the lists, then choose **Block**.

Banks, government sites and applications that accept only their own certificate must stay in the **Never opened (bypass)** list. The default list covers most of them.

## Details

### How it works

1. **Explicit web proxy on port 3128:** Stratum FW runs **Squid** on the firewall's own address (`<interface IP>:3128`) in the internal networks you tick. Devices use it once configured - for example across a Windows domain with an Active Directory **Group Policy** (the panel lists the exact steps). Devices that are not configured to use the proxy are not checked.
2. **HTTPS inspection with Inspection CA:** To inspect HTTPS downloads, the proxy uses its own dedicated certificate authority under [**System > Certificates > Inspection CA**](/manual/system-certificates/#inspection-ca) - separate from the **Block Page CA**. Download it as `.cer` (Windows / Group Policy) or `.crt` (PEM) and install it on the devices that use the proxy.
3. **True file type from content, not just the name:** Decisions combine three signals - the **file name**, the **MIME type** the server claims, and the **first bytes** of the file itself:
   - **Plain-text content wins over a misleading name:** When a file's name looks like a program, archive or disk image (for example `response.bin` attachments sent as plain JSON by Google's web services) but its content is plainly text, the content wins and it is not treated as a program. `.bin` alone no longer means a program; a real program is still recognised by its first bytes.
   - **Compressed transfers (`gzip`, `deflate`):** A file sent `gzip`- or `deflate`-compressed is opened far enough to see its first bytes, so a compressed program is recognised as a program too.
   - **Web page assets ignored:** Parts of normal web pages (page scripts, inline pictures, compressed web pages) do not count as downloads.
4. **Fail-open safety:** If the file checker stops for any reason, downloads go through uninterrupted while endpoint antivirus software on the PCs keeps doing its own checks.

### File types and disguised programs

| Setting | What is recognised and checked |
| :--- | :--- |
| **Disguised programs** | Recognises executable files hidden under another extension - for example a Windows `.exe` named `invoice.pdf` or `photo.jpg` - from their content bytes. Can be blocked **whatever file types are chosen below**. |
| **Programs and installers** *(default)* | Windows, Linux and macOS programs (`.exe`, `.dll`, ELF, Mach-O), `MSI`, `MSIX`, `APK` and `JAR`. |
| **Scripts and shortcuts** *(default)* | PowerShell, batch, shell, VBScript, JavaScript downloads and shortcuts. |
| **Archives** | `ZIP`, `RAR`, `7z`, `CAB` and common archive formats. |
| **Disk images** | Optical and disk image containers (`.iso`, `.img`, `.dmg`, ...). |
| **Documents** | `PDF` and Microsoft Office files. |
| **Video and audio** | Downloaded video and audio files. |

### Monitor or Block

- **Monitor:** Records every download and marks what *would* have been blocked without blocking anything. **Start with Monitor for a few days** when rolling Download Control out to a network so you can verify business tools and add any needed exceptions first.
- **Block:** Replaces a blocked download with a page in the browser explaining that the download was blocked, using the same visual design as your [**Block page**](/manual/firewall-application-control/#block-page).

### Bypass list and Always allowed

| List | Behaviour | Typical entries |
| :--- | :--- | :--- |
| **Bypass list** | Connections to these sites are **never opened** by the proxy and their files are **not checked**. | Banks, government portals (`gov.tr`), operating system updates, endpoint security / antivirus updates, and applications that accept only their own pinned certificate. A **default bypass list** can be added with **one click**. |
| **Always allowed** | Connections and downloads from these sites **are checked and recorded** in the Downloads tab, **but never blocked**. | Trusted internal software servers, partner portals or vendor download hosts where IT wants audit visibility without blocking installers or scripts. |

### Downloads tab and privacy

The **Downloads** tab lists recorded HTTP and HTTPS downloads newest first:

- **Columns:** **Time**, **Device**, **Site**, **File**, **Type** (including disguised program flags), **Size** and **Result** (*Allowed*, *Always allowed*, *Would block* or *Blocked*).
- **Search and filters:** Filter by result, file type, network or period, or search by file name, domain or device address.
- **Retention:** Records are kept on the firewall for **1 to 365 days** (**30 days** by default).
- **Administrator-only & audited:** Only **Administrators** can open **Security > Download Control**, and every view of the download records is written to [**Diagnostics > System Logs**](/manual/diagnostics-system-logs/).

> **In-stream virus scanning (`ClamAV`):** Enable [**Security > Anti Virus**](/manual/security-anti-virus/) to scan files flowing through Download Control's web proxy with Cisco Talos signatures (updated 12 times a day) before devices receive them. Download Control also verifies Squid's log and `pid` directory ownership before every start and reports any Squid start failure directly on **Apply**.
