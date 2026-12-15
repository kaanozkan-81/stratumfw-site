---
title: "Stratum Firewall: Dünya Haritalı ve Sankey Akışlı Trafik Günlüğü, Birleşik Arayüz Ekranı, FortiGate Tarzı Nesneler, Kullanıcı Bazlı Web Filtresi ve DNS Sağlık Denetimi"
date: 2026-12-15
author: "Stratum Security"
translationKey: "traffic-log-fortigate-objects-network-users-dns-health"
description: "Müşterilerden ve iş ortaklarından gelen saha talepleri doğrultusunda Stratum Firewall; Log & Monitor > Traffic Log (Genel Bakış, Canlı Oturumlar, Dünya Haritası, Arayüz Akışları Sankey diyagramı), Sophos tarzı birleşik Arayüz ve VLAN ekranı (Port0, Port1 VLAN 10), FortiGate tarzı adres ve servis nesneleri, kullanıcı bazlı Web Filtresi, ajansız WinRM Active Directory önizlemesi ve DNS sağlık denetimini sunuyor."
lead: "pflow tabanlı yeni Trafik Günlüğü ile izin verilen ve engellenen her bağlantıyı izleyin, fiziksel portları ve VLAN'ları Port0/Port1 düzeninde tek ekrandan yönetin, FortiGate tarzı nesneler ve hazır servis gruplarıyla kuralları sadeleştirin, kullanıcı bazlı Web Filtresi uygulayın ve DNS sorunlarının kök nedenini anında görün."
images: ["/images/traffic-log-objects-users-architecture.svg"]
tags: ["firewall", "stratum firewall", "freebsd 15.1", "trafik günlüğü", "traffic log", "pflow", "sankey", "arayüzler", "vlan", "fortigate", "ağ kullanıcıları", "active directory", "winrm", "web filtresi", "dnssec"]
---

![Stratum Firewall Trafik Günlüğü, FortiGate Tarzı Nesneler, Birleşik Arayüzler, Ağ Kullanıcıları ve DNS Sağlık Mimarisi](/images/traffic-log-objects-users-architecture.svg)

Müşterilerimizden ve saha iş ortaklarımızdan gelen geri bildirimlerle şekillenen yeni imzalı [Stratum Firewall](https://stratumfw.com/tr/) güncellemesi; yepyeni **Trafik Günlüğü (*Traffic Log*)**, Sophos tarzı **birleşik Arayüz ve VLAN ekranı**, **FortiGate tarzı adres nesneleri ve yerleşik servis grupları**, **kullanıcı ve grup bazlı Web Filtreleme** (ajansız **Active Directory** oturum okuma önizlemesiyle), **DNS Çözümleyici sağlık denetimi** ve daha sade bir **ağaç menü** yapısını bir araya getiriyor.

Adım adım yönetici rehberleri [Bölüm 10.8 — Günlük ve İzleme > Trafik Günlüğü](/tr/manual/log-monitor-traffic-log/), [Bölüm 06.10 — Güvenlik Duvarı > Ağ Kullanıcıları](/tr/manual/firewall-network-users/), [Bölüm 05.1 — Arayüzler](/tr/manual/interfaces-assignments/), [Bölüm 06.1 — Güvenlik Duvarı > Kurallar](/tr/manual/firewall-rules/), [Bölüm 07.3 — Servisler > DNS Çözümleyici](/tr/manual/services-dns-resolver/) ve [İndir ve Sürüm Arşivi](/tr/download/#changelog) sayfalarında yayında.

### 1. Yeni: Trafik Günlüğü (`Log & Monitor > Traffic Log`)

**System > Settings > Logging** altından açıldığı andan itibaren güvenlik duvarından geçen izin verilmiş ve engellenmiş her bağlantı, trafiğin içeriğinden hiçbir veri kopyalanmadan kaydedilir:

- **Genel Bakış (`1 saat` ile `"başlangıçtan beri"` arası):** Bağlantılar, veri hacmi, engellenen girişimler, saldırganlar ve aktif cihazlar (eğilim göstergeleriyle); zamana göre bağlantı grafiği; en yoğun cihazlar (**Ağ Kullanıcısı**, **Active Directory** veya **DHCP** adıyla), en çok kullanılan uygulamalar, en çok ziyaret edilen siteler, ülkeler (trafik ve saldırılar), nelerin hangi kuralla engellendiği ve arayüz dağılımı.
- **Canlı Oturumlar (*Live sessions*) ve `"Open now"`:** Bağlantılar sonlandıkça ekrana akar; **"Open now"** görünümü ise uzun süren indirmeler dahil o an açık olan tüm bağlantıları canlı listeler. İşleme veya metne göre filtreleyebilir, herhangi bir satıra tıklayarak kim, nereye, hangi uygulama, süre, veri hacmi, ülke ve engelleyen kural ayrıntılarını inceleyebilirsiniz.
- **Dünya Haritası ve Arayüz Akışları (*Sankey*):** Gerçek ülke sınırları üzerinde trafiğinizin gittiği ülkelere ve saldırıların geldiği noktalara uzanan ışıklı yaylar ile her ağın trafiğinin uygulama gruplarına, iç ağlara, iç sunuculara ve engellenen kurallara nasıl dağıldığını gösteren etkileşimli **Sankey diyagramı**.
- **Sıfır paket kopyalama ve denetim kayıtlı gizlilik:** `pf`, her bağlantıyı sonlandığında `pflow` üzerinden raporlar; site ve uygulama adları güvenlik duvarının verdiği DNS yanıtlarından, ülke bilgileri ise RIR listelerinden eşleştirilir. Ayrıntılı kayıtlar belirlenen disk sınırı dahilinde **30 gün** (ayarlanabilir), saatlik ve günlük toplamlar ise kalıcı olarak saklanır. Veriler kimin nereye bağlandığını gösterdiği için **yalnızca yöneticiler açabilir ve her bakış denetim günlüğüne kaydedilir**.

### 2. Sophos Tarzı Birleşik Arayüz Ekranı ve `Port0` / `VLAN` Adlandırması

Arayüzler ve VLAN'lar artık **tek bir ekranda** yönetiliyor:

- **Sade port isimleri:** Fiziksel portlar **`Port0`**, **`Port1`**, **`Port2`**, … olarak, VLAN'lar ise **`"Port1 VLAN 10"`** biçiminde gösterilir; panelde artık `igb0` veya `OPT1` gibi teknik sürücü ve yuva adları görünmez.
- **Gerçek hat durumu:** Kablosu takılı olmayan fiziksel port **`Down`** görünür; **2 dakika** boyunca hiçbir trafik taşımayan bir VLAN da **`Down`** durumuna geçerek switch veya trunk etiket hatalarını anında görünür kılar.

### 3. FortiGate Tarzı Adres Nesneleri, Yerleşik Servisler ve Canlı Kural Kartı

**Firewall > Rules** altında kural yazmak ve izlemek çok daha pratik hale geldi:

| Yetenek | Kural Yönetimine Katkısı |
| :--- | :--- |
| **Arayüz Adres Nesneleri** | Her arayüz alt ağı için otomatik oluşturulan **`"LAN address"`** tarzı nesneler, arayüzün IP bloğu değiştiğinde yeni alt ağı kendiliğinden takip eder |
| **Yerleşik Servisler ve Gruplar** | **`HTTP`**, **`HTTPS`**, **`DNS`**, **`SSH`**, **`RDP`**, **`SMB`** gibi hazır servisler ve **`Web Access`**, **`Email Access`**, **`Windows AD`**, **`Remote Access`** servis grupları kurallarda doğrudan seçilebilir |
| **Kural Özet Kartı (*Hover*)** | Herhangi bir kuraldaki **`Pass`** veya **`Block`** rozetinin üzerine gelindiğinde canlı eşleşme (*hits*), paket, veri miktarı ve açık bağlantı sayısı anında görüntülenir |
| **Broadcast / Multicast Kuralı** | Arayüz bazında yayın ve çoklu yayın trafiği **`Block`** *(varsayılan)*, **`Pass`** veya **kapalı** olarak seçilebilir |

### 4. Ağ Kullanıcıları, Kullanıcı Bazlı Web Filtresi ve Ajansız Active Directory Önizlemesi

- **`Firewall > Network Users` ve Kullanıcı Bazlı Web Filtresi:** Cihazları IP veya MAC adresine göre kullanıcılar ve gruplar altında toplayabilir, **Firewall > Web Filter** politikalarını doğrudan belirli bir kullanıcıya veya gruba uygulayabilirsiniz.
- **Önizleme — Ajansız Active Directory Oturumları (`WinRM`):** Güvenlik duvarı, Windows etki alanı denetleyicisine (*Domain Controller*) hiçbir ajan kurmadan **şifreli WinRM** üzerinden hangi bilgisayarda kimin oturum açtığını okur ve adım adım çalışan **Test connection** doğrulama aracını sunar (AD kullanıcı ve grupları için Web Filtresi politikaları bir sonraki sürümde eklenecektir).

### 5. DNS Çözümleyici Sağlık Denetimi ve Ağaç Menü

- **Kök neden gösteren DNS tanılaması:** Alan adları çözülemediğinde hem **Services > DNS Resolver** sayfası hem de panel bildirimleri sorunun nedenini (**üst sunucuda DNSSEC hatası**, **üst ağ tarafından araya girilen veya engellenen DNS**, **yanıt vermeyen üst DNS sunucuları** veya **internet kesintisi**) ve çözüm adımını açıkça bildirir.
- **Ağaç menü ve güvenli varsayılanlar:** Sol menü anlaşılır bir **ağaç yapısına** kavuşturuldu; sol üstteki **Stratum FW logosu** doğrudan **Kontrol Panelini (*Dashboard*)** açar. **Trafik Günlüğü** ve **Active Directory** yönetici tarafından açılana kadar kapalıdır; mevcut güvenlik duvarları hiçbir sürpriz değişiklik olmadan güncellenir.

### Hemen Yükseltin

Mevcut Stratum Firewall kurulumlarınızı **`System > Update`** (`stratum-update run`) üzerinden OpenZFS Önyükleme Ortamı geri dönüş güvencesiyle tek tıkla yükseltebilir veya tüm sürüm geçmişini [İndir](/tr/download/#changelog) sayfasında inceleyebilirsiniz.
