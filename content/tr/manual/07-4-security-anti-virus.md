---
title: "Security > Anti Virus"
seo_title: "07.4 Security > Anti Virus — Stratum FW Kullanım Kılavuzu"
description: "Dosyaları bilgisayara ulaşmadan ClamAV ile tarar. Tarama, web vekil sunucusundan geçen indirmelerde yapılır. Bu yüzden önce Download Control kurulmalıdır."
weight: 200
chapter_num: "07.4"
url: "/tr/manual/security-anti-virus/"
aliases:
  - "/tr/manual/06-12-security-anti-virus/"
translationKey: "manual-06-12-security-anti-virus"
---

Dosyaları bilgisayara ulaşmadan ClamAV ile tarar. Tarama, web vekil sunucusundan geçen indirmelerde yapılır. Bu yüzden önce [Download Control](/tr/manual/firewall-download-control/) kurulmalıdır.

![Anti Virus](/images/manual/v055/antivirus.png)

Virüs bulunduğunda **Block the file** seçiliyse kullanıcı dosya yerine virüsün adını yazan bir sayfa görür. Belirlenen boyuttan büyük dosyalar (varsayılan 25 MB) taranmadan geçer. İmzalar günde 12 kez güncellenir.

> **Not:** Bu, bilgisayarlardaki antivirüsün yerine geçmez; ikinci bir katmandır.

## Ayrıntılar

### Tarama davranışı ve müdahale kipleri

- **Virüs bulunduğunda uygulanacak işlem:**
  - **Block (Engelle):** Cihaza indirilen dosya yerine tespit edilen virüsün adını gösteren bir uyarı sayfası sunulur.
  - **Only record it (Yalnızca kaydet):** Dosya kesilmeden iletilir ve yakalanan virüs yalnızca Antivirüs sayfasındaki kayıtlara işlenir.
- **Taranan dosya türleri ve boyut sınırı:** Varsayılan olarak **programlar, betikler, arşivler ve belgeler** (hangi türlerin taranacağı seçilebilir) **25 MB** boyutuna kadar (**100 MB**'a kadar ayarlanabilir) taranır; daha büyük dosyalar büyük indirmeleri bekletmemek için taranmadan geçirilir.
- **Kesintisiz (*Fail-open*) çalışma:** Tarayıcı herhangi bir nedenle yanıt veremezse dosya bekletilmeden iletilir; **vekil sunucu indirmeleri hiçbir zaman bozmaz**.

### İmza güncellemeleri, tespit ekranı ve bellek planlaması

- **Günde 12 kez Cisco Talos imzaları:** ClamAV'ın kendi resmi veritabanı (**Cisco Talos**) günde **12 kez** otomatik güncellenir.
- **Bellek içi hız ve 8 GB RAM planlaması:** ClamAV paketi (~100 MB; etkinleştirildiğinde diskte ~300 MB imza) yüksek hız için imzaları bellekte tutar (**yaklaşık 1,3 GB RAM**). Hem **Anti Virus** hem de [**Security > DNS Security**](/tr/manual/security-dns-security/) tam tehdit listesi (~850.000 alan adı) birlikte açık kullanılacaksa **8 GB sistem belleği** planlayın.
- **Tek ekranda görünürlük:** Sayfa tarayıcı ve imza durumunu, engellenen toplam virüs sayısını, en sık yakalanan virüsü ve her tespitin ayrıntısını (**cihaz, site, dosya ve virüs adı**) listeler.
