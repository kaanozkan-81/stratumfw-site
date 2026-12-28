---
title: "Kurumsal"
h1: "Merkez ve şubeler için yedekli güvenlik duvarı"
seo_title: "Kurumsal Güvenlik Duvarı: High Availability, IPsec, Şube VPN"
description: "Çok şubeli kurumlar için Stratum FW: High Availability, FortiGate, MikroTik ve Cisco ile IPsec, Stratum Central, rol ayrımı, SNMP, syslog ve denetim kayıtları."
lead: "Merkezde iki cihaz birbirini yedekler, şubeler tünelle bağlanır, cihazlarınızı tek listede izlersiniz. Kurulumda ve bakımda [yanınızdayız](/tr/destek/)."
actions:
  - { t: "Bizimle iletişime geçin", u: "/company/contact/" }
  - { t: "Canlı demoyu açın", u: "https://demo.stratumfw.com" }
sections:
  - type: split
    id: "high-availability"
    h: "Merkezde yedekli çalışma"
    p: "High Availability ile iki Stratum FW tek güvenlik duvarı gibi çalışır. Biri kapanırsa öbürü birkaç saniye içinde devralır, açık bağlantılar sürer."
    points:
      - "Ayarları yalnızca birinci cihazda değiştirirsiniz."
      - "Dashboard yedeğin hazır olup olmadığını ve hangi kablonun çıktığını söyler."
      - "Uzaktan erişim VPN'i devralmadan sonra kendiliğinden geri gelir. Panel ve VPN kullanıcıları yedek cihaza şifreli olarak gider."
    more: [{ t: "Kurulum ve gereksinimler", u: "/manual/system-high-availability/" }]
    img: "pages/ha.webp"
    alt: "High Availability sayfası: cihazın durumu, eşitlenen bağlantılar ve ayarlar"
  - type: topo
    tone: tint
    h: "Örnek: merkez ve üç şube"
    p: "Şubedeki cihazın Stratum FW olması gerekmez. IPsec, başka marka güvenlik duvarlarıyla da çalışır. Şube tünelleri devralmada ikinci cihaza henüz kendiliğinden geçmez: IPsec ve siteler arası VPN anahtarları yedeğe gönderilmez. [Neler eşitlenir?](/tr/manual/system-high-availability/)"
    up:
      - { n: "Şube A", d: "Stratum FW, WireGuard tüneli" }
      - { n: "Şube B", d: "FortiGate, IPsec tüneli" }
      - { n: "Şube C", d: "MikroTik, IPsec tüneli" }
    fw: { n: "Merkez", d: "Yedekli iki Stratum FW" }
    down:
      - { n: "Sunucular", d: "Yalnızca izin verilen ağlardan erişilir." }
      - { n: "Personel", d: "Web Filter, Application Control ve Intrusion Detection." }
      - { n: "Yönetim", d: "Panele yalnızca bu ağdan girilir." }
      - { n: "Uzaktan çalışanlar", d: "OpenVPN, kişiye göre sabit adres." }
  - type: rows
    h: "BT ekibinin ve denetçinin soracakları"
    items:
      - { h: "Kim neyi değiştirebilir?", d: "Yönetici, operatör ve salt okunur roller vardır. Operatör tanılama yapar, ayar değiştiremez.", u: "/manual/system-users/" }
      - { h: "Kim ne yapmış?", d: "Herkese ayrı hesap açılır, giriş ve değişiklikler günlüğe yazılır.", u: "/manual/diagnostics-system-logs/" }
      - { h: "Kayıtlar nerede?", d: "Cihazın diskinde. Uzun saklama için kendi syslog sunucunuza gönderirsiniz.", u: "/manual/system-settings/" }
      - { h: "Mevcut izleme sistemimize bağlanır mı?", d: "Zabbix, LibreNMS, PRTG ve benzerleri SNMP ile salt okunur bağlanır.", u: "/manual/system-settings-snmp-mcp/" }
      - { h: "Active Directory'yi görüyor mu?", d: "Hangi Windows kullanıcısının hangi bilgisayarda olduğunu gösterir. AD gruplarına göre site filtresi bu sürümde yoktur.", u: "/manual/firewall-network-users/" }
      - { h: "İnternete kapalı ağda çalışır mı?", d: "Evet. Güncellemeler imzalı .sfu dosyasıyla yüklenir.", u: "/manual/system-update/" }
  - type: split
    flip: true
    tone: tint
    h: "Bütün cihazlar tek listede: Stratum Central"
    p: "Her cihazın çevrimiçi olup olmadığını, sürümünü, işlemci ve bellek durumunu görürsünüz. Cihaz bağlantıyı dışarı doğru açtığı için şubelerde port açmazsınız."
    points:
      - "Uzaktan yönetime izin verirseniz güncelleme ve yeniden başlatma Central'dan yapılır."
      - "Bu izin her cihazın kendi panelinden verilir ve geri alınır."
    more: [{ t: "Stratum Central", u: "/manual/system-stratum-central/" }]
    img: "pages/central.webp"
    alt: "Stratum Central kaydı"
  - type: steps
    tone: dark
    h: "Birlikte nasıl çalışırız?"
    steps:
      - { h: "Ağınızı konuşuruz", d: "Şube sayısı, hatlar, mevcut cihaz ve kurallarınız.", a: "İletişime geçin", u: "/company/contact/" }
      - { h: "Deneme kurarız", d: "Canlı ağınıza dokunmadan bir sanal makinede veya yedek cihazda.", a: "OPNsense'ten geçiş", u: "/manual/migrating-from-opnsense/" }
      - { h: "Devreye alır, bakımını üstleniriz", d: "Aylık veya yıllık bakım anlaşmasıyla, yazılı kapsamla.", a: "Destek", u: "/destek/" }
---
