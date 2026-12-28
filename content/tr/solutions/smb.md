---
title: "Küçük işletme"
h1: "Tek cihazla güvenli ofis ağı"
seo_title: "KOBİ için Ücretsiz Firewall (UTM): Yedek Hat, VPN, Web Filtresi"
description: "Küçük işletmeler için Stratum FW: iki internet hattı, misafir Wi-Fi'ı ayırma, evden çalışanlar için VPN, zararlı site ve dosya koruması. Kullanımı ücretsiz."
lead: "Ayrı bir güvenlik ekibiniz olmasa da yönetebileceğiniz bir güvenlik duvarı. Ücretsizdir ve kullanıcı sınırı yoktur. Kurulumda veya bakımda yardıma ihtiyacınız olursa yanınızdayız."
actions:
  - { t: "Canlı demoyu açın", u: "https://demo.stratumfw.com" }
  - { t: "Bize ulaşın", u: "/company/contact/" }
sections:
  - type: topo
    h: "Örnek ofis ağı"
    p: "Bir mini PC, bir yönetilebilir switch ve VLAN destekli erişim noktasıyla kurulabilecek bir düzen."
    up:
      - { n: "Fiber hat", d: "Asıl bağlantı" }
      - { n: "4G/5G modem", d: "Yedek bağlantı" }
    fw: { n: "Stratum FW", d: "Tek cihaz, 4 GB bellek ve üzeri" }
    down:
      - { n: "Ofis", d: "Bilgisayarlar, yazıcı. DNS Security açık." }
      - { n: "Kameralar", d: "İnternete ve öbür ağlara kapalı." }
      - { n: "Misafir", d: "Yalnızca internet. Cihaz başına hız sınırı." }
      - { n: "Sunucu", d: "Ofisten ve VPN'den erişilir." }
  - type: rows
    tone: tint
    h: "Bu düzen size ne kazandırır?"
    items:
      - { h: "İnternet kesilince iş durmaz", d: "Hatlar saniyede bir yoklanır. Fiber düşerse trafik mobil hatta geçer ve size haber gelir.", u: "/manual/interfaces-gateways/" }
      - { h: "Misafir şirket dosyalarını göremez", d: "Misafir ağı ayrı bir VLAN'dır. Tek kural iç ağlara erişimi kapatır.", u: "/manual/common-tasks/" }
      - { h: "Evden çalışan güvenle bağlanır", d: "Dosya sunucusunu internete açmak yerine telefona QR kod, bilgisayara dosya verirsiniz.", u: "/manual/vpn-wireguard/" }
      - { h: "Zararlı siteler açılmaz", d: "DNS Security oltalama ve zararlı yazılım adreslerini cihazlara bir şey kurmadan engeller.", u: "/manual/security-dns-security/" }
  - type: table
    h: "Tek cihazda UTM: neler dahil?"
    p: "UTM, güvenlik duvarının yanındaki korumaların aynı cihazda toplanmasıdır. Stratum FW'de hepsi kurulumla gelir, ek lisansla açılan bölüm yoktur."
    th: ["İhtiyaç", "Karşılığı", "Önerilen bellek"]
    rows:
      - ["Ağları ayırma, VPN, yedek hat", "Kurallar, VLAN, OpenVPN, WireGuard, IPsec, WAN failover", "2 GB"]
      - ["Zararlı ve istenmeyen siteler", "[DNS Security](/tr/manual/security-dns-security/) ve [Web Filter](/tr/manual/firewall-web-filter/)", "4 GB"]
      - ["Saldırı tespiti", "[Intrusion Detection](/tr/manual/services-intrusion-detection/) (Suricata)", "8 GB ve üzeri"]
    note: "Korumaları birer birer açın. Hepsi aynı anda küçük bir cihazı zorlar."
  - type: split
    h: "Ne olduğunu telefonunuzdan öğrenin"
    p: "Hat koptuğunda, disk dolduğunda, yedekleme başarısız olduğunda veya bir cihaz virüslü göründüğünde Telegram ya da e-posta ile haberiniz olur."
    points:
      - "Ayarların yedeği şifrelenip NAS'ınıza kendiliğinden gönderilir."
      - "Güncelleme bozulursa önceki sisteme dönersiniz."
    more: [{ t: "Bildirimler", u: "/manual/system-settings/" }, { t: "Yedekleme", u: "/manual/system-backup/" }]
    img: "home/dashboard.webp"
    alt: "Control center: cihazın durumu tek sayfada"
  - type: faq
    tone: tint
    h: "Sık sorulanlar"
    items:
      - { q: "Kullanıcı sayısında sınır var mı?", a: "Hayır. Kullanıcı, cihaz veya özellik sınırı yoktur. Kurulum veya bakımda yardıma ihtiyacınız olursa [bizimle iletişime geçin](/tr/destek/)." }
      - { q: "Modemimin yerine mi geçer?", a: "Hayır, modemin arkasında durur. Sağlayıcınız izin veriyorsa modemi köprü (bridge) kipine almak en temiz çözümdür." }
      - { q: "Yedek hat için ne gerekir?", a: "İkinci bir internet hattı veya 4G/5G modem ve cihazda boş bir port. Ayrıntısı [yedek internet hattı yazısında](/tr/blog/multi-wan-failover-explained/)." }
      - { q: "Kendim kurabilir miyim?", a: "Evet. [Kurulum yazısı](/tr/blog/ucretsiz-guvenlik-duvari-kurulumu/) adımları gösterir. Yardıma ihtiyacınız olursa [bizimle iletişime geçin](/tr/destek/)." }
  - type: steps
    tone: dark
    h: "Nasıl başlarsınız?"
    steps:
      - { h: "Demoya bakın", d: "Panelin gerçek ekranlarında gezin, bir şey kurmanız gerekmez.", a: "Canlı demoyu açın", u: "https://demo.stratumfw.com" }
      - { h: "Deneyin", d: "Bir sanal makineye veya boştaki bir bilgisayara kurun.", a: "Donanım önerileri", u: "/product/hardware/" }
      - { h: "Geçişi planlayalım", d: "Kurulumu ve bakımı bize bırakmak isterseniz yazın veya arayın.", a: "İletişim", u: "/company/contact/" }
---
