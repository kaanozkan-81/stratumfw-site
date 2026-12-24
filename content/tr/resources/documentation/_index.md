---
title: "Dokümantasyon"
h1: "Ne yapmak istiyorsunuz?"
seo_title: "Stratum FW Dokümantasyonu: Kurulum, Kurallar, VPN, HA"
description: "Stratum FW dokümantasyonu: kurulum, ağ ve kurallar, tehdit koruması, VPN, High Availability, yedek, güncelleme ve komut satırı. PDF olarak da indirilebilir."
lead: "Her başlık, kullanım kılavuzunun ilgili sayfasını açar. Kılavuz 0.55.14 sürümüne göre hazırlandı."
hide_pages: true
actions:
  - { t: "PDF indirin (Türkçe)", u: "/docs/Stratum-FW-Kullanim-Kilavuzu-TR.pdf" }
  - { t: "Kılavuzun tamamı", u: "/manual/" }
sections:
  - type: rows
    h: "Başlarken"
    cols: 3
    items:
      - { h: "Kurulum ve ilk açılış", d: "ISO veya IMG ile kurun, sihirbazı tamamlayın.", u: "/manual/installation/" }
      - { h: "Paneli tanıyın", d: "Save ile Apply changes arasındaki fark.", u: "/manual/the-panel/" }
      - { h: "Sık yapılan işler", d: "Misafir ağı, port yönlendirme, VPN kullanıcısı.", u: "/manual/common-tasks/" }
      - { h: "OPNsense'ten geçiş", d: "config.xml dosyasını içe aktarma.", u: "/manual/migrating-from-opnsense/" }
      - { h: "Sorun giderme", d: "İnternet yok, site açılmıyor, panele girilmiyor.", u: "/manual/troubleshooting/" }
      - { h: "Konsol menüsü", d: "Panele ulaşamadığınızda yapılacaklar.", u: "/manual/console-menu/" }
  - type: rows
    tone: tint
    h: "Ağ ve kurallar"
    cols: 3
    items:
      - { h: "Portlar ve VLAN'lar", d: "Ağları ayırma ve adresleme.", u: "/manual/interfaces-assignments/" }
      - { h: "Birden fazla internet hattı", d: "Yedekleme ve belirli ağı belirli hattan çıkarma.", u: "/manual/interfaces-gateways/" }
      - { h: "Güvenlik duvarı kuralları", d: "Kural sırası, ülkeler, zamanlar.", u: "/manual/firewall-rules/" }
      - { h: "NAT ve port yönlendirme", d: "İçerideki sunucuyu dışarı açma.", u: "/manual/firewall-nat/" }
      - { h: "DHCP ve DNS", d: "Adres dağıtma, yerel adlar.", u: "/manual/services-dhcp-server/" }
      - { h: "Hız sınırı", d: "Ağ veya cihaz başına.", u: "/manual/firewall-shaper/" }
  - type: rows
    h: "Koruma, VPN ve misafir ağı"
    cols: 3
    items:
      - { h: "Koruma katmanları", d: "Hangisini, hangi sırayla açmalı.", u: "/manual/security/" }
      - { h: "Engelleme listeleri", d: "IP ve alan adı listeleri.", u: "/manual/firewall-blocklists/" }
      - { h: "Captive Portal", d: "Misafir giriş sayfası ve 5651 kayıtları.", u: "/manual/services-captive-portal/" }
      - { h: "OpenVPN", d: "Uzaktan çalışanlar.", u: "/manual/vpn-openvpn/" }
      - { h: "WireGuard", d: "Telefon ve dizüstü için QR kod.", u: "/manual/vpn-wireguard/" }
      - { h: "IPsec", d: "FortiGate, MikroTik ve Cisco ile tünel.", u: "/manual/vpn-ipsec/" }
  - type: rows
    tone: tint
    h: "Yönetim ve başvuru"
    cols: 3
    items:
      - { h: "High Availability", d: "İki cihazı yedekli çalıştırma.", u: "/manual/system-high-availability/" }
      - { h: "Yedek ve geri yükleme", d: "NAS'a otomatik şifreli yedek.", u: "/manual/system-backup/" }
      - { h: "Güncelleme", d: "Çevrimiçi, dosyadan ve geri dönüş.", u: "/manual/system-update/" }
      - { h: "SNMP ve MCP", d: "İzleme sistemleri ve yapay zeka araçları.", u: "/manual/system-settings-snmp-mcp/" }
      - { h: "Traffic Log", d: "Kim, nereye, ne kadar veri.", u: "/manual/log-monitor-traffic-log/" }
      - { h: "Komut satırı ve dosyalar", d: "stratum-config, dosya yolları.", u: "/manual/command-line/" }
---
