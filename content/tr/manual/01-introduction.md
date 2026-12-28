---
title: "Stratum FW nedir?"
seo_title: "01 Stratum FW nedir? — Stratum FW Kullanım Kılavuzu"
description: "Stratum FW, ağınızla internet arasında duran bir güvenlik duvarı ve yönlendirici işletim sistemidir."
weight: 10
chapter_num: "01"
url: "/tr/manual/introduction/"
aliases:
  - "/tr/manual/00-introduction/"
  - "/tr/manual/01-introduction/"
translationKey: "manual-00-introduction"
---

Stratum FW, ağınızla internet arasında duran bir güvenlik duvarı ve yönlendirici işletim sistemidir. Bir bilgisayara, sunucuya, ağ cihazına veya sanal makineye kurulur. Ofisinizdeki her cihaz internete onun üzerinden çıkar, dışarıdan gelen her bağlantıyı önce o karşılar.

Yönetimin tamamı web panelinden yapılır. Komut satırı bilmeniz gerekmez. Kullanımı ücretsizdir: abonelik, lisans anahtarı veya ek lisansla açılan özellik yoktur.

## Neler yapar?

| İhtiyaç | Stratum FW'nin karşılığı |
| :--- | :--- |
| İnterneti paylaştırmak | DHCP, DNS, otomatik NAT, birden fazla internet hattı ve hat yedekleme |
| Ağları birbirinden ayırmak | VLAN'lar, arayüz grupları, ağ başına güvenlik duvarı kuralları |
| Zararlı siteleri durdurmak | DNS Security, engelleme listeleri, Web Filter |
| Zararlı dosyaları durdurmak | Anti Virus, Zero-Day Protection, Download Control |
| Saldırıları görmek ve kesmek | Intrusion Detection (Suricata) |
| Uygulamaları denetlemek | Application Control: WhatsApp, YouTube, VPN, uzak masaüstü ve benzerleri |
| Uzaktan çalışmak, şubeleri bağlamak | OpenVPN, WireGuard, IPsec |
| Misafirlere internet vermek | Captive Portal, hız sınırı |
| Kesintisiz çalışmak | High Availability: iki cihaz tek güvenlik duvarı gibi çalışır |
| Ne olduğunu anlamak | Traffic Log, raporlar, bildirimler ve AI Assistant |

## Altında ne çalışıyor?

Stratum FW, **FreeBSD 15.1** ve onun paket filtresi **pf** üzerine kuruludur. DNS için Unbound, DHCP için dnsmasq, saldırı tespiti için Suricata, virüs taraması için ClamAV kullanır. Sistem **ZFS** üzerine kurulur. Bu sayede her güncellemeden önce bütün sistemin bir kopyası alınır ve isterseniz o kopyaya geri dönersiniz.

### Bileşenler

| Görev | Bileşen |
| :--- | :--- |
| Paket filtreleme, NAT, politika yönlendirme | FreeBSD **pf** |
| Bant genişliği sınırları | FreeBSD **dummynet** |
| DNS çözümleyici, DNS engelleme listeleri, Web Filtresi | **Unbound** (veya dnsmasq) |
| DHCP sunucusu | **dnsmasq** |
| Uzaktan erişim VPN | **OpenVPN** ve çekirdek **WireGuard** |
| Noktadan noktaya (Site-to-site) VPN | **IPsec** (strongSwan) ve **WireGuard** |
| Saldırı tespit ve önleme | **Suricata** |
| İndirme Kontrolü (Download Control) vekil sunucu | **Squid** (port `3128` + ilk bayt dosya denetimi) |
| Uygulama kontrolü ve DPI | **stratum-dpi** (FreeBSD Capsicum kum havuzunda nDPI) |
| PPPoE | **mpd5** |
| Web paneli | Python (FastAPI) uygulamasının önünde **nginx** |

## Bu kılavuz nasıl okunur?

Kılavuz panelin menüsünü sırayla izler: Dashboard ile başlar, AI Assistant ile biter. Her sayfanın ne işe yaradığını, nasıl kullanıldığını ve nelere dikkat etmeniz gerektiğini anlatır. Acele işiniz varsa doğrudan [Sık yapılan işler](/tr/manual/common-tasks/) bölümüne gidin.

Panel İngilizcedir. Bu yüzden düğme, alan ve sayfa adları kılavuzda ekranda gördüğünüz gibi yazılmıştır: **Firewall > Rules**, soldaki menüde önce **Firewall**, sonra **Rules** demektir.

> **Not:** Bu kılavuz Stratum FW 0.55.14 sürümüne göre hazırlanmıştır. Ekran görüntüleri gerçek panelden alınmıştır, içindeki cihazlar ve adresler ise örnektir.
