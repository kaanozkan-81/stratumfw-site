---
title: "Küçük işletme"
h1: "Tek cihazla güvenli ofis ağı"
seo_title: "KOBİ Güvenlik Duvarı: Ücretsiz Firewall, Çift Hat ve VPN"
description: "Küçük işletmeler için Stratum FW: iki internet hattı, misafir Wi-Fi'ı ayırma, evden çalışanlar için VPN, zararlı site ve dosya koruması. Kullanımı ücretsiz."
lead: "Ayrı bir güvenlik ekibiniz olmasa da yönetebileceğiniz bir güvenlik duvarı. Kullanımı ücretsizdir, kullanıcı sayısına göre ödeme yapmazsınız."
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
  - type: split
    h: "Ne olduğunu telefonunuzdan öğrenin"
    p: "Hat koptuğunda, disk dolduğunda, yedekleme başarısız olduğunda veya bir cihaz virüslü göründüğünde Telegram ya da e-posta ile haberiniz olur."
    points:
      - "Ayarların yedeği şifrelenip NAS'ınıza kendiliğinden gönderilir."
      - "Güncelleme bozulursa önceki sisteme dönersiniz."
    more: [{ t: "Bildirimler", u: "/manual/system-settings/" }, { t: "Yedekleme", u: "/manual/system-backup/" }]
    img: "home/dashboard.webp"
    alt: "Control center: cihazın durumu tek sayfada"
  - type: steps
    tone: dark
    h: "Nasıl başlarsınız?"
    steps:
      - { h: "Demoya bakın", d: "Panelin gerçek ekranlarında gezin, bir şey kurmanız gerekmez.", a: "Canlı demoyu açın", u: "https://demo.stratumfw.com" }
      - { h: "Deneyin", d: "Bir sanal makineye veya boştaki bir bilgisayara kurun.", a: "Donanım önerileri", u: "/product/hardware/" }
      - { h: "Geçişi planlayalım", d: "Kurulumu ve bakımı bize bırakmak isterseniz yazın veya arayın.", a: "İletişim", u: "/company/contact/" }
---
