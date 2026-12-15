---
title: "Güvenlik > Antivirüs (Anti Virus)"
seo_title: "06.12 Güvenlik > Antivirüs (Security > Anti Virus / ClamAV) — Stratum FW Kullanım Kılavuzu"
description: "Download Control web vekil sunucusu üzerinden indirilen HTTP ve HTTPS dosyalarını ClamAV ile cihazlara ulaşmadan tarama: Block ve Only record it kipleri, taranan dosya türleri ve boyut sınırı, günde 12 kez güncellenen Cisco Talos imzaları, fail-open sürekliliği ve bellek planlaması."
weight: 612
chapter_num: "06.12"
url: "/tr/manual/security-anti-virus/"
aliases:
  - "/tr/manual/06-12-security-anti-virus/"
translationKey: "manual-06-12-security-anti-virus"
---

**Security > Anti Virus**, [**Security > Download Control**](/tr/manual/firewall-download-control/) web vekil sunucusu üzerinden indirilen dosyaları cihazlara ulaşmadan önce **ClamAV** motoruyla tarar. Siz açana kadar **varsayılan olarak kapalıdır** ve cihazların kendi üzerindeki uç nokta antivirüs yazılımlarının yerine geçmek için değil, onların yanında ikinci bir ağ koruma katmanı oluşturmak için tasarlanmıştır.

## Tarama davranışı ve müdahale kipleri

- **Virüs bulunduğunda uygulanacak işlem:**
  - **Block (Engelle):** Cihaza indirilen dosya yerine tespit edilen virüsün adını gösteren bir uyarı sayfası sunulur.
  - **Only record it (Yalnızca kaydet):** Dosya kesilmeden iletilir ve yakalanan virüs yalnızca Antivirüs sayfasındaki kayıtlara işlenir.
- **Taranan dosya türleri ve boyut sınırı:** Varsayılan olarak **programlar, betikler, arşivler ve belgeler** (hangi türlerin taranacağı seçilebilir) **25 MB** boyutuna kadar (**100 MB**'a kadar ayarlanabilir) taranır; daha büyük dosyalar büyük indirmeleri bekletmemek için taranmadan geçirilir.
- **Kesintisiz (*Fail-open*) çalışma:** Tarayıcı herhangi bir nedenle yanıt veremezse dosya bekletilmeden iletilir; **vekil sunucu indirmeleri hiçbir zaman bozmaz**.

## İmza güncellemeleri, tespit ekranı ve bellek planlaması

- **Günde 12 kez Cisco Talos imzaları:** ClamAV'ın kendi resmi veritabanı (**Cisco Talos**) günde **12 kez** otomatik güncellenir.
- **Bellek içi hız ve 8 GB RAM planlaması:** ClamAV paketi (~100 MB; etkinleştirildiğinde diskte ~300 MB imza) yüksek hız için imzaları bellekte tutar (**yaklaşık 1,3 GB RAM**). Hem **Anti Virus** hem de [**Security > DNS Security**](/tr/manual/security-dns-security/) tam tehdit listesi (~850.000 alan adı) birlikte açık kullanılacaksa **8 GB sistem belleği** planlayın.
- **Tek ekranda görünürlük:** Sayfa tarayıcı ve imza durumunu, engellenen toplam virüs sayısını, en sık yakalanan virüsü ve her tespitin ayrıntısını (**cihaz, site, dosya ve virüs adı**) listeler.
