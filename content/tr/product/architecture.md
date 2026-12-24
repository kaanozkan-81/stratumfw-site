---
title: "Mimari"
h1: "Panelin arkasında ne çalışıyor?"
seo_title: "Stratum FW Mimarisi: FreeBSD 15.1, pf ve ZFS"
description: "Stratum FW'nin bileşenleri, bir ayarın panelden çalışan sisteme nasıl geçtiği, güncelleme ve geri dönüş düzeni."
lead: "Stratum FW, FreeBSD 15.1 ve onun paket filtresi pf üzerine kuruludur. Bu sayfa, sistemi değerlendiren ağ ve sistem yöneticileri içindir."
actions:
  - { t: "Komut satırı başvurusu", u: "/manual/command-line/" }
sections:
  - type: table
    h: "Bileşenler"
    p: "Her iş, kendi alanında bilinen bir bileşene verilir. Panel bunların ayarlarını tek yapılandırmadan üretir."
    th: ["Görev", "Bileşen"]
    rows:
      - ["Paket filtreleme, NAT, politika yönlendirme", "FreeBSD pf"]
      - ["Hız sınırı", "FreeBSD dummynet"]
      - ["DNS, DNS engelleme, Web Filter", "Unbound"]
      - ["DHCP sunucusu", "dnsmasq"]
      - ["Uzaktan erişim VPN", "OpenVPN ve çekirdekte WireGuard"]
      - ["Şubeler arası VPN", "WireGuard ve strongSwan (IPsec)"]
      - ["Saldırı tespiti ve engelleme", "Suricata"]
      - ["Uygulama tanıma", "nDPI, FreeBSD Capsicum kum havuzunda"]
      - ["Dosya denetimi", "Squid vekil sunucusu ve ClamAV"]
      - ["High Availability", "CARP ve pfsync"]
      - ["Web paneli", "Python (FastAPI), önünde nginx"]
  - type: steps
    tone: dark
    h: "Bir ayar nasıl çalışır hale gelir?"
    steps:
      - { h: "Save", d: "Değişiklik tek yapılandırma dosyasına yazılır, henüz çalışmaz. Birkaç sayfada değişiklik biriktirebilirsiniz." }
      - { h: "Apply changes", d: "Servislerin ayar dosyaları bu yapılandırmadan üretilir ve değişiklik hemen devreye girer." }
      - { h: "Geçmiş", d: "Son 30 yapılandırma saklanır. \"Dün çalışıyordu\" dediğiniz ana buradan dönersiniz.", a: "Yedek ve geçmiş", u: "/manual/system-backup/" }
  - type: split
    h: "Güncelleme bozulursa eski sisteme dönersiniz"
    p: "Sistem ZFS üzerinde çalışır. Güncellemeden önce ayarların yedeği ve bütün işletim sisteminin kopyası alınır. Bu kopyaya boot environment denir."
    points:
      - "Güncelleme kendiliğinden kurulmaz, zamanını siz seçersiniz."
      - "Paketler ve .sfu dosyaları imzalıdır, imza tutmazsa kurulmaz."
      - "Güncelleme sürerken trafik akmaya devam eder, yalnızca panel kısa süre kapanır."
    more: [{ t: "Güncelleme", u: "/manual/system-update/" }]
    img: "pages/update.webp"
    alt: "Güncelleme sayfası: kurulu sürüm 0.55.14, dosyadan güncelleme ve boot environment listesi"
  - type: rows
    tone: tint
    h: "Bir parça durursa ağ durmasın"
    items:
      - { h: "Uygulama tanıma", d: "Trafiğin bir kopyasını okur, geçiş yolunun üzerinde durmaz. Motor dursa da trafik sürer." }
      - { h: "Virüs taraması", d: "Tarayıcı yanıt vermezse dosya bekletilmeden iletilir." }
      - { h: "DNS", d: "Çözümleyici yanıt vermez olursa kendiliğinden yeniden başlatılır ve size bildirilir." }
      - { h: "Panele erişim", d: "Anti-lockout kuralı LAN'dan panele girişi her durumda korur. Konsol menüsü de elinizin altındadır." }
---
