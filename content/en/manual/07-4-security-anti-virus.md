---
title: "Security > Anti Virus"
seo_title: "07.4 Security > Anti Virus — Stratum FW User Manual"
description: "Anti Virus scans files with ClamAV before they reach the computer. It scans downloads that go through the web proxy, so set up Download Control first."
weight: 200
chapter_num: "07.4"
url: "/manual/security-anti-virus/"
aliases:
  - "/manual/06-12-security-anti-virus/"
translationKey: "manual-06-12-security-anti-virus"
---

Anti Virus scans files with ClamAV before they reach the computer. It scans downloads that go through the web proxy, so set up [Download Control](/manual/firewall-download-control/) first.

![Anti Virus](/images/manual/v055/antivirus.png)

With **Block the file**, the user sees a page naming the virus instead of the file. Files above the size limit (25 MB by default) pass without a scan. Signatures are updated 12 times a day.

> **Note:** This does not replace the antivirus on your computers. It is a second layer.

## Details

### How scanning works

- **Action when a virus is found:**
  - **Block:** The device receives a browser warning page naming the detected virus in place of the file.
  - **Only record it:** The file passes through while the detection is logged on the Anti Virus page.
- **Scanned file kinds & size limit:** **Programs, scripts, archives, and documents** are scanned by default (you can choose which kinds to scan) up to **25 MB** by default (adjustable up to **100 MB**). Larger files pass unscanned so big downloads are not held up.
- **Fail-open reliability:** Whenever the scanner cannot answer, the file is handed on immediately — **the proxy never breaks downloads**.

### Signatures, detections and memory planning

- **Cisco Talos signatures (12x daily):** Uses ClamAV's official signature database (**Cisco Talos**), updated automatically **12 times a day**.
- **In-memory performance & RAM sizing:** ClamAV (~100 MB package, plus ~300 MB of signatures on disk when enabled) keeps its signatures in memory (**about 1.3 GB RAM**) for fast scanning. When running both **Anti Virus** and the full 850,000-domain [**Security > DNS Security**](/manual/security-dns-security/) list, **plan for 8 GB of system memory**.
- **Visibility on one page:** Displays scanner health, signature freshness, total viruses blocked, the most frequently detected virus, and a full detection log (**device, site, file, and virus name**).
