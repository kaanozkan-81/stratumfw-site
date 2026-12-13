---
title: "Stratum Firewall: Stratum Hotspot Uyumlu Captive Portal, PPPoE Üzerinde WAN IPv6 ve Cloud Edition"
date: 2026-12-12
author: "Stratum Security"
translationKey: "cloud-edition-wan-ipv6-stratum-hotspot"
description: "Stratum Firewall; Stratum Hotspot ile sunucu değişikliği gerektirmeden doğrudan çalışan Captive Portal (MAC ile otomatik giriş ve UDP 5514 üzerinden 5651 bağlantı kaydı), PPPoE dahil varsayılan kapalı WAN IPv6 desteği ve PlusClouds bulut orkestrasyonuna özel Stratum FW Cloud Edition yeteneklerini sunuyor."
lead: "Stratum Hotspot önünde MikroTik yerine doğrudan Stratum FW kullanarak MAC doğrulaması ve 5651 bağlantı kaydı üretin, köprü modundaki fiber PPPoE hatlarda IPv4 trafiğini kesmeden WAN IPv6 alın ve bulutta sıfır dokunuşla güvenlik duvarı devreye alın."
images: ["/images/cloud-ipv6-hotspot-architecture.svg"]
tags: ["firewall", "stratum firewall", "freebsd 15.1", "stratum hotspot", "captive portal", "5651", "ipv6", "pppoe", "dhcpv6", "cloud edition", "plusclouds"]
---

![Stratum Firewall Hotspot Captive Portal, PPPoE Üzerinde WAN IPv6 ve Cloud Edition Mimarisi](/images/cloud-ipv6-hotspot-architecture.svg)

[Stratum Firewall](https://stratumfw.com/tr/) imzalı güncelleme kanallarında yayınlanan yeni yetenekler; **Services > Captive Portal** katmanına doğrudan **Stratum Hotspot** uyumluluğu, köprü (bridge) kipindeki fiber **PPPoE** hatları da kapsayan güvenli **WAN IPv6** desteği ve bulut veri merkezleri için otonom **Stratum FW Cloud Edition** mimarisini getiriyor.

Tüm teknik ayrıntılar [Bölüm 07.6 — Servisler > Captive Portal](/tr/manual/services-captive-portal/), [Bölüm 05.1 — Arayüzler > Atamalar](/tr/manual/interfaces-assignments/), [Bölüm 03 — Kurulum](/tr/manual/installation/), [Stratum Hotspot Dokümantasyonu](/tr/hotspot/) ve [İndir ve Sürüm Arşivi](/tr/download/#changelog) sayfalarında yayında.

### 1. Captive Portal: Stratum Hotspot ve MikroTik RADIUS Altyapılarıyla Doğrudan Uyum

**Services > Captive Portal**, artık [**Stratum Hotspot**](https://hotspot.stratumfw.com) (veya MikroTik RouterOS için yapılandırılmış herhangi bir RADIUS hotspot servisi) önünde **sunucu tarafında tek bir ayar değiştirmeden** doğrudan MikroTik yönlendirici yerine görev yapabiliyor:

- **MAC adresiyle otomatik oturum açma:** Bölge ayarlarında *"Sign in devices by their MAC address"* açıldığında, RADIUS sunucusunun izinli MAC listesindeki cihazlar (tarayıcı açmayan ağ yazıcıları, akıllı televizyonlar ve sabit uç cihazlar dahil) karşılama ekranına takılmadan doğrudan bağlanır. Tıpkı MikroTik'te olduğu gibi kullanıcı adı ve parola olarak MAC adresi (`AA:BB:CC:DD:EE:FF`) gönderilir; reddedilen adresler 5 dakika, yanıt alınamayanlar 1 dakika sonra yeniden yoklanır.
- **5651 bağlantı kaydı (`UDP 5514`):** Oturum açmış cihazların başlattığı her bağlantı, toplayıcının okuduğu MikroTik güvenlik duvarı günlük satırı biçiminde (zaman, cihaz, arayüz, protokol, iç IP ve port, MAC adresi, hedef IP ve port) doğrudan syslog sunucusuna (Stratum Hotspot üzerinde UDP `5514`) aktarılır. Tekrarlayan ilk paketler tekilleştirilir ve saniyede en fazla `3000` kayıt gönderilir.
- **Bölge bazında Hotspot adı ve çift hız sınırı biçimi:** RADIUS sunucusuna iletilen `Called-Station-Id` her bölge için ayrı tanımlanabilir; sunucudan dönen hız sınırları hem `WISPr-Bandwidth-Max-Up/Down` hem de `Mikrotik-Rate-Limit` biçiminde otomatik uygulanır.
- **Kapalı arayüz kural uyarısı:** Her arayüz varsayılan olarak kapalı başladığından, bölgeye dahil bir arayüzde henüz geçiş (*pass*) kuralı yoksa panel yöneticiyi önceden uyarır.

### 2. WAN Üzerinde IPv6 ve PPPoE IPv6CP Desteği

**Interfaces > WAN** altına eklenen **IPv6 configuration** bölümü, hem standart Ethernet WAN hatlarında hem de köprü kipindeki fiber **PPPoE** bağlantılarında güvenli IPv6 kurulumu sağlıyor:

| Kip | Yetenekler ve Çalışma Davranışı |
| :--- | :--- |
| **DHCPv6** | Sağlayıcıdan IPv6 adresi (isteğe bağlı) ve `/48` ile `/64` arası devredilen önek (*delegated prefix*, çoğunlukla `/56` veya `/60`) alır; standart WAN ve **PPPoE** (`IPv6CP`) üzerinde çalışır |
| **SLAAC** | Sağlayıcı yönlendirici duyurularından (*router advertisements*) adres alır; standart WAN ve **PPPoE** (`IPv6CP` + `RFC 7217` kararlı özel adres) üzerinde çalışır |
| **Static** | Küresel veya `fe80::` bağlantı-yerel ağ geçidiyle sabit IPv6 adresi (PPPoE dışındaki WAN hatları) |
| **None** *(varsayılan)* | IPv6'yı tamamen kapalı tutar; mevcut IPv4 kurulumları değişmeden çalışır |

- **Varsayılan kapalı güvenlik duruşu:** WAN üzerinde IPv6 açık olsa bile web paneli, SSH ve diğer hiçbir servis IPv6 üzerinden dışarıya açılmaz; komşuluk keşfi (*link-local*), DHCPv6 istemcisi, ICMPv6 MTU hataları, izin verilmişse WAN ping ve güvenlik duvarının kendi başlattığı bağlantılar dışındaki tüm paketler düşürülür. İç ağlar IPv4 kalır ve IPv6 yönlendirme kapalıdır.
- **Yalıtılmış `dhcpcd` ve kesintisiz geçiş:** `dhcpcd` istemcisi yalnızca WAN üzerinde ve yalnızca IPv6 için çalışır; IPv4 ayarlarına, `resolv.conf` dosyasına, sistem adına veya NTP servisine dokunmaz. Standart WAN'da IPv6 ayarı değiştirildiğinde IPv4 bağlantıları kopmadan çalışmayı sürdürür; sanal ağ kartlarında (KVM, XenServer, bulut imajları) başka bir porta taşınan DHCP WAN hattında istemci otomatik başlatılır.

### 3. Stratum FW Cloud Edition ve PlusClouds Bulut Orkestrasyonu

Bulut sağlayıcıları için ayrı kurulum imajı (`stratum-fw-cloud-<version>-amd64.iso`) ve kendi imzalı güncelleme kanalıyla sunulan **Stratum FW Cloud Edition**:

- **10 saniyede otonom kurulum ve her açılışta yapılandırma diski okuma:** İlk diske 10 saniyelik geri sayımla kendiliğinden kurulur (`Enter` kurulum menüsünü açar, mevcut Stratum FW diskleri asla ezilmez), kurulum sihirbazını atlar ve her açılışta platformun yapılandırma diskini (`cidata`, `pc-meta-data.json`) okuyarak ağ kartlarını MAC adresiyle WAN (DHCP) ve LAN/OPT (adres, önek, MTU ve DHCP sunucusu) olarak eşleştirir; müşterinin kendi kural, NAT, VPN ve DHCP ayarlarını ezmeden DHCP/DNS servislerini ilk açılışta kesintisiz ayakta tutar.
- **22 `stratum.*` JSON işlemi ve `plusclouds-agent`:** Panele oturum açmadan 22 yapılandırılmış JSON işlemiyle (durum, senkronizasyon, kurallar, port yönlendirme, DHCP, `.ovpn` profilli OpenVPN kullanıcıları, WAN panel erişimi ve parolalar) yönetilir; `plusclouds-agent` (`github.com/kaanozkan-81/stratum.agent`) servisi ve `stratum-cloud seal --yes --poweroff` altın şablon mühürleme komutuyla bulut otomasyonunu tamamlar.

### Hemen Yükseltin

Mevcut Stratum Firewall kurulumlarınızı **`System > Update`** (`stratum-update run`) üzerinden OpenZFS Önyükleme Ortamı güvencesiyle tek tıkla güncelleyebilir, tüm değişiklik geçmişini [İndir](/tr/download/#changelog) sayfasında inceleyebilir veya [PlusClouds Bulut Altyapısı](/tr/plusclouds/) sayfasını ziyaret edebilirsiniz.
