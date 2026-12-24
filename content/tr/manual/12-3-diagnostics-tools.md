---
title: "Diagnostics > Ping / Traceroute / DNS"
seo_title: "12.3 Diagnostics > Ping / Traceroute / DNS — Stratum FW Kullanım Kılavuzu"
description: "Güvenlik duvarının kendisinden sınama yapar. Source interface ile testin hangi ağdan çıkacağını seçebilirsiniz."
weight: 470
chapter_num: "12.3"
url: "/tr/manual/diagnostics-tools/"
aliases:
  - "/tr/manual/diagnostics-tools-states-arp/"
  - "/tr/manual/10-03-diagnostics-tools-states-arp/"
translationKey: "manual-diagnostics-tools"
---

Güvenlik duvarının kendisinden sınama yapar. **Source interface** ile testin hangi ağdan çıkacağını seçebilirsiniz.

## Ayrıntılar

### Ping / Traceroute / DNS

Bu araçlar doğrudan **güvenlik duvarının üzerinde** çalışır - güvenlik duvarının kendisinin nereye ulaşabildiğini gösterir; bu da bir sorunun güvenlik duvarında mı, internet hattında mı yoksa istemci cihazda mı olduğunu ayırt etmenin en hızlı yoludur.

Üç sekme bulunur:

| Araç | Alanlar |
| :--- | :--- |
| **Ping** | **Target** (IP adresi veya alan adı), **Source interface**, **Count** (`1`-`10`, varsayılan `4`). |
| **Traceroute** | **Target**, **Source interface**, **Maximum hops** (`1`-`30`, varsayılan `20`). |
| **DNS lookup** | **Target** (bir alan adı, örneğin `freebsd.org` veya `nas.lan`), **Record type** (`A`, `AAAA`, `MX`, `TXT`, `NS`, `CNAME`, `SOA`, `PTR`), **DNS server** (boş bırakılırsa bu güvenlik duvarı). |

**Source interface** - **Automatic (routing table)** veya kaynak adresi kullanılacak belirli bir arayüz. Belirli bir WAN hattını tek başına sınamak ya da **bir VPN tünelinin içinden** test yapmak için kullanın: kaynak olarak LAN arayüzünü seçip karşı şubedeki bir IP adresine ping attığınızda paket tıpkı içerideki cihazların trafiği gibi noktadan noktaya VPN tünelinden geçer.

**Run** çıktıyı geldikçe canlı gösterir; **Stop** işlemi durdurur. Operatör rolündeki kullanıcılar da bu araçları kullanabilir.

Tipik tanılama kontrolleri:

| Soru | Yapılacak test |
| :--- | :--- |
| Güvenlik duvarı internete çıkıyor mu? | `1.1.1.1` adresine Ping atın. |
| Alan adları çözülüyor mu? | `freebsd.org` için DNS sorgusu yapın. DNS çalışıyor ama `1.1.1.1` ping yanıtlamıyorsa internet hattı kesiktir; ping çalışıyor ama DNS yanıtlamıyorsa sorun DNS ayarlarındadır. |
| WAN 2 hattı tek başına çalışıyor mu? | Kaynak arayüz olarak WAN 2 seçip `1.1.1.1` adresine Ping atın. |
| Şube VPN tüneli çalışıyor mu? | Kaynak arayüz olarak LAN seçip karşı şubedeki bir cihaza Ping atın. |
| Paketler yol üzerinde nerede kesiliyor? | Hedefe **Traceroute** çalıştırın. |
