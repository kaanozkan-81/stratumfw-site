---
title: "Ürün"
h1: "Güvenlik duvarı, VPN ve tehdit koruması tek üründe"
seo_title: "Stratum FW Nedir? Ücretsiz Güvenlik Duvarı (Firewall) ve VPN"
description: "Stratum FW, kendi donanımınıza veya sanal makinenize kurduğunuz güvenlik duvarıdır. Ne işe yaradığı, neler yaptığı ve altında ne çalıştığı."
lead: "Stratum FW, ağınızla internet arasında durur. Kurumunuzdaki her cihaz internete onun üzerinden çıkar, dışarıdan gelen her bağlantıyı önce o karşılar. Tamamı web panelinden yönetilir."
actions:
  - { t: "Canlı demoyu açın", u: "https://demo.stratumfw.com" }
  - { t: "Bütün özellikler", u: "/product/features/" }
hero_img: "pages/overview.webp"
hero_alt: "Traffic Log özet ekranı: bağlantılar, veri miktarı, engellenen denemeler ve en çok veri kullanan cihazlar"
sections:
  - type: rows
    h: "Hangi iş için ne kullanırsınız?"
    items:
      - { h: "Ağları birbirinden ayırmak", d: "Misafir, kamera ve sunucu ağlarını VLAN'larla böler, aralarında neyin geçeceğine kural yazarsınız.", u: "/manual/interfaces-assignments/" }
      - { h: "Zararlı siteleri durdurmak", d: "DNS Security ve Web Filter zararlı adresi bağlantı kurulmadan keser.", u: "/product/security-guard/" }
      - { h: "Zararlı dosyaları durdurmak", d: "Download Control, Anti Virus ve Zero-Day Protection indirilen dosyayı bilgisayara ulaşmadan inceler.", u: "/product/security-guard/" }
      - { h: "Saldırıları görmek ve kesmek", d: "Intrusion Detection, trafiği bilinen saldırı kalıplarıyla karşılaştırır. Önce izler, sonra engellersiniz.", u: "/manual/services-intrusion-detection/" }
      - { h: "Uzaktan çalışmak, şubeleri bağlamak", d: "Çalışanlar OpenVPN veya WireGuard ile bağlanır. Şubeler WireGuard veya IPsec ile birleşir.", u: "/product/features/#vpn" }
      - { h: "Kesintisiz çalışmak", d: "İki internet hattı birbirini, iki güvenlik duvarı da birbirini yedekler.", u: "/product/features/#high-availability" }
      - { h: "Misafirlere internet vermek", d: "Kendi logonuzla giriş sayfası, süre ve hız sınırı, 5651 için kayıt gönderimi.", u: "/manual/services-captive-portal/" }
      - { h: "Ne olduğunu anlamak", d: "Traffic Log her bağlantıyı kaydeder, AI Assistant sorunuza cihazın canlı durumuna bakarak yanıt verir.", u: "/product/ai-assistant/" }
  - type: split
    tone: dark
    h: "Birden fazla cihazınız varsa hepsi Stratum Central'da"
    p: "Merkez ve şubelerdeki güvenlik duvarlarını tek ekrandan izlersiniz: çevrimiçi mi, sürümü ne, işlemcisi ve belleği ne durumda."
    points:
      - "Bağlantıyı güvenlik duvarı dışarı doğru açar, hiçbir port açmanız gerekmez."
      - "İzin verirseniz Central'dan güncelleme yapar veya cihazı yeniden başlatırsınız. Vermezseniz yalnızca izler."
    more: [{ t: "Stratum Central hakkında", u: "/manual/system-stratum-central/" }]
    img: "pages/central.webp"
    alt: "Panelde Stratum Central sayfası: cihazı onay koduyla kaydetme"
  - type: table
    h: "Altında ne çalışıyor?"
    p: "Yıllardır kullanılan açık kaynak bileşenler. Stratum FW bunları tek panelde birleştirir. Panel, Stratum Intel ve Zero-Day Protection bizim geliştirmemizdir."
    th: ["Görev", "Bileşen"]
    rows:
      - ["İşletim sistemi ve dosya sistemi", "FreeBSD 15.1, ZFS"]
      - ["Güvenlik duvarı ve NAT", "pf"]
      - ["DNS ve DHCP", "Unbound, dnsmasq"]
      - ["VPN", "OpenVPN, WireGuard, strongSwan (IPsec)"]
      - ["Saldırı tespiti, virüs taraması", "Suricata, ClamAV"]
      - ["Uygulama tanıma", "nDPI"]
    more: [{ t: "Mimarinin ayrıntısı", u: "/product/architecture/" }]
  - type: rows
    tone: tint
    h: "Ürün sayfaları"
    items:
      - { h: "Stratum Intel", d: "Türkçe zararlı içerik siteleri ve numara değiştiren kopyaları için günlük liste.", u: "/stratum-intel/" }
      - { h: "Özellikler", d: "Ağ, VPN, koruma, misafir ağı ve yönetim özelliklerinin tamamı.", u: "/product/features/" }
      - { h: "Security Guard", d: "Yedi koruma katmanı, hangi sırayla açılacağı ve sınırları.", u: "/product/security-guard/" }
      - { h: "Yapay zeka asistanı", d: "Neler sorabilirsiniz, neyi değiştirebilir, hangi veriyi göndermez.", u: "/product/ai-assistant/" }
      - { h: "Donanım", d: "Hangi cihaz ve ne kadar bellek yeterli.", u: "/product/hardware/" }
---
