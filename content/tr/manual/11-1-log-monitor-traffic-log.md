---
title: "Log & Monitor > Traffic Log"
seo_title: "11.1 Log & Monitor > Traffic Log — Stratum FW Kullanım Kılavuzu"
description: "Güvenlik duvarından geçen her bağlantının kaydıdır: kim, nereye, ne zaman, ne kadar veri."
weight: 440
chapter_num: "11.1"
url: "/tr/manual/log-monitor-traffic-log/"
aliases:
  - "/tr/manual/10-08-log-monitor-traffic-log/"
translationKey: "manual-10-08-log-monitor-traffic-log"
---

> **0.55.15 ve sonrası:** Traffic Log, açık bağlantıya hangi kuralın izin verdiğini de gösterir.

Güvenlik duvarından geçen her bağlantının kaydıdır: kim, nereye, ne zaman, ne kadar veri. **System > Settings > Logging** sayfasından açılır ve açıldığı günden itibaren kaydeder.

![Traffic Log özeti](/images/manual/v055/tl-overview.png)

**Overview** seçtiğiniz dönemin özetidir: en çok veri kullanan cihazlar, uygulamalar, siteler, ülkeler ve nelerin engellendiği.

**Live sessions** bağlantıları gerçekleştikçe gösterir. Bir satıra tıklayınca sağda bütün ayrıntı ve engellendiyse hangi kuralın engellediği çıkar. **Open now** o an açık olan bağlantıları listeler.

![Canlı bağlantılar](/images/manual/v055/tl-live.png)

**World map** trafiğin ve saldırı denemelerinin ülkelerini haritada gösterir.

![Dünya haritası](/images/manual/v055/tl-map.png)

**Interface flows** her ağın trafiğinin nereye aktığını çizer.

![Ağların trafiği nereye gidiyor?](/images/manual/v055/tl-flows.png)

> **Not:** Bağlantılar bittiğinde kaydedilir. Süren büyük bir indirme, bitene kadar **Open now** listesinde görünür.

## Ayrıntılar

### Çalışma mimarisi ve etkinleştirme

- **Varsayılan olarak kapalı (isteğe bağlı):** Trafik Günlüğü siz [**System > Settings > Logging**](/tr/manual/system-settings/) altından açana kadar kapalıdır; mevcut güvenlik duvarlarında güncelleme sonrasında kendiliğinden devreye girmez.
- **Paket içeriği kopyalamayan yerel `pf` (`pflow`):** `pf`, her bağlantıyı sonlandığında `pflow` üzerinden raporlar; trafiğin kendi içeriğinden hiçbir veri kopyalanmaz.
- **DNS yanıtlarından site/uygulama ve RIR ülke tespiti:** Siteler ve uygulamalar güvenlik duvarının cihazlara verdiği DNS yanıtlarından ([**Services > DNS Resolver**](/tr/manual/services-dns-resolver/)), ülke bilgileri ise bölgesel internet kayıt kuruluşlarının (RIR) adres listelerinden eşleştirilir.
- **Saklama süresi ve disk sınırı:** Ayrıntılı bağlantı kayıtları belirlenen disk sınırı dahilinde varsayılan olarak **30 gün** (ayarlanabilir) tutulur; **saatlik ve günlük toplamlar** ise kalıcı olarak saklanır.
- **Yalnızca yöneticilere özel ve denetim kayıtlı:** Kayıtlar kimin nereye bağlandığını gösterdiği için bu ekranı **yalnızca yöneticiler (*administrators*) açabilir ve her görüntüleme işlemi denetim günlüğüne yazılır**.

### Dört analiz görünümü

| Görünüm | Gösterdiği bilgiler |
| :--- | :--- |
| **Overview (Genel Bakış)** | Bağlantı sayısı, veri hacmi, engellenen girişimler, saldırganlar ve aktif cihazlar (eğilim göstergeleriyle); zamana göre bağlantı grafiği; **en yoğun cihazlar** ([**Ağ Kullanıcısı**](/tr/manual/firewall-network-users/), **Active Directory** veya **DHCP** adıyla), **en çok kullanılan uygulamalar**, **en çok ziyaret edilen siteler**, **ülkeler** (giden trafik ve gelen saldırılar), nelerin hangi kuralla engellendiği ve arayüz dağılımı. Zaman aralığı **1 saatten** **"başlangıçtan beri"** (*since start*) seçeneğine kadar seçilebilir. |
| **Live sessions (Canlı Oturumlar)** | Bağlantılar sonlandıkça ekrana akar; **"Open now"** seçeneği ise uzun indirmeler dahil o anda açık olan canlı bağlantıları gösterir. İşleme veya metne göre süzülebilir; bir satıra tıklandığında açılan **ayrıntı paneli** kim, nereye, uygulama, süre, veri miktarı, ülke ve engelleyen kural bilgilerini sunar. |
| **World map (Dünya Haritası)** | Gerçek ülke sınırları üzerinde trafiğinizin gittiği ülkelere ve saldırıların geldiği ülkelerden güvenlik duvarına uzanan ışıklı yaylar. |
| **Interface flows (Arayüz Akışları)** | Her ağın trafiğinin nereye gittiğini gösteren etkileşimli **Sankey diyagramı**: uygulama grupları, iç ağlar, güvenlik duvarı arkasındaki sunucular ve engellenen trafik. |
