---
title: "Özellikler"
h1: "Stratum FW ile neler yaparsınız?"
seo_title: "Stratum FW Özellikleri: VLAN, Çift Hat, VPN, Web Filter, HA"
description: "VLAN, birden fazla internet hattı, NAT, OpenVPN, WireGuard, IPsec, yedi koruma katmanı, High Availability, captive portal, Traffic Log ve OPNsense'ten geçiş."
lead: "Aşağıdaki özelliklerin hepsi aynı kurulumun içinde gelir. Yazılım ücretsizdir: lisans anahtarı ve kullanıcı sınırı yoktur. Yardıma ihtiyacınız olursa [bizimle iletişime geçin](/tr/destek/)."
actions:
  - { t: "Canlı demoyu açın", u: "https://demo.stratumfw.com" }
  - { t: "Kılavuzu PDF indirin", u: "/docs/Stratum-FW-Kullanim-Kilavuzu-TR.pdf" }
sections:
  - type: rows
    id: "stratum-intel"
    tone: tint
    h: "Stratum Intel: Türkiye için günlük site listesi"
    cols: 3
    items:
      - { h: "Türkçe zararlı içerik siteleri", d: "Yabancı listelerin kaçırdığı bahis ve yetişkin siteleri kendi listemizde. Liste her gün yenilenir." }
      - { h: "Numara değiştiren kopyalar", d: "Listedeki bir sitenin sıradaki numaraları da engellenir." }
      - { h: "Hazır politikalar", d: "Office, Office strict, Basic ve Guest Wi-Fi. Ağa, kullanıcıya veya gruba verirsiniz." }
    more: [{ t: "Stratum Intel nasıl çalışır?", u: "/stratum-intel/" }]
  - type: split
    id: "networks"
    h: "Ağlarınızı ayırın, portları tek ekranda görün"
    p: "Fiziksel portlar ve altlarındaki VLAN'lar aynı listededir. Bir portu değiştirdiğinizde VLAN'ları da birlikte taşınır."
    points:
      - "Her ağ için ayrı DHCP, DNS ve kurallar"
      - "Benzer ağları tek kuralla yönetmek için arayüz grupları"
      - "Birden fazla genel IP adresi, statik rotalar, PPPoE"
    more: [{ t: "Arayüzler ve VLAN'lar", u: "/manual/interfaces-assignments/" }]
    img: "pages/networks.webp"
    alt: "Interfaces ekranı: WAN, LAN, GUESTS, CAMERAS ve SERVERS ağları"
  - type: split
    id: "multi-wan"
    flip: true
    tone: tint
    h: "Bir internet hattı kesilirse öbürü devreye girer"
    p: "Her hat saniyede bir yoklanır, gecikmesi ve kaybı ölçülür. Hat düşerse trafik sıradaki hatta geçer, size Telegram veya e-posta ile haber gelir."
    points:
      - "Misafir ağını ikinci hattan çıkarmak gibi seçimleri kural bazında yaparsınız."
      - "Kurallar hedefe, ülkeye, servise ve saate göre yazılabilir."
      - "Her kuralın kaç kez eşleştiği yanında görünür."
    more: [{ t: "İnternet hatları", u: "/manual/interfaces-gateways/" }, { t: "Güvenlik duvarı kuralları", u: "/manual/firewall-rules/" }]
    img: "pages/rules.webp"
    alt: "Misafir ağının güvenlik duvarı kuralları"
  - type: split
    id: "vpn"
    h: "Uzaktan çalışanlar ve şubeler için VPN"
    p: "Çalışanlar OpenVPN veya WireGuard ile bağlanır. Hangi ağlara erişebileceklerini siz işaretlersiniz, gerisi kapalıdır."
    points:
      - "WireGuard: telefona QR kod, bilgisayara dosya"
      - "OpenVPN: kişiye özel profil, kullanıcı adı ve parola. İşten ayrılanın sertifikası hemen iptal olur."
      - "Şubeler arası WireGuard, başka marka cihazlarla IPsec: FortiGate, MikroTik, Cisco"
    more: [{ t: "VPN bölümü", u: "/manual/vpn/" }]
    img: "pages/wireguard.webp"
    alt: "WireGuard cihaz listesi: bağlantı durumu, veri miktarı ve QR kod düğmesi"
  - type: rows
    id: "protection"
    tone: tint
    h: "Yedi koruma katmanı"
    p: "Hepsi kapalı gelir. İhtiyacınız olanı açar, sonuçları izler, sonra bir sonrakine geçersiniz."
    items:
      - { h: "DNS Security", d: "Tehlikeli siteler, saldırgan adresleri ve reklamlar için birer anahtar", u: "/manual/security-dns-security/" }
      - { h: "Web Filter", d: "Kategoriye göre engelleme ve Türkiye için günlük liste", u: "/stratum-intel/" }
      - { h: "Application Control", d: "WhatsApp, YouTube, VPN ve uzak masaüstünü tanıma ve engelleme", u: "/manual/firewall-application-control/" }
      - { h: "Intrusion Detection", d: "Suricata ile saldırı tespiti ve engelleme", u: "/manual/services-intrusion-detection/" }
      - { h: "Download Control", d: "İndirilen dosyanın türünü içeriğinden anlama", u: "/manual/firewall-download-control/" }
      - { h: "Anti Virus", d: "Dosyaları bilgisayara ulaşmadan ClamAV ile tarama", u: "/manual/security-anti-virus/" }
      - { h: "Zero-Day Protection", d: "İmzası olmayan zararlı dosyaları yapısından tanıma", u: "/manual/security-zero-day-protection/" }
    more: [{ t: "Ekranlarıyla birlikte görün", u: "/product/security-guard/" }]
  - type: split
    id: "high-availability"
    tone: dark
    h: "İki cihaz, tek güvenlik duvarı"
    p: "Çalışan cihaz kapanırsa veya kablosu çıkarsa yedek birkaç saniye içinde devralır. Açık bağlantılar ve indirmeler sürer."
    points:
      - "Kurallar ve ayarlar birinciden ikinciye kendiliğinden gider."
      - "Birinci cihaz geri geldiğinde görevi geri alır."
      - "Uzaktan erişim VPN'i devralmadan sonra kendiliğinden geri gelir. IPsec, siteler arası VPN anahtarları ve captive portal kullanıcıları henüz yedeğe gönderilmez."
    more: [{ t: "High Availability kurulumu", u: "/manual/system-high-availability/" }]
    img: "ha"
  - type: split
    id: "guest"
    h: "Misafir interneti kendi ağından çıksın"
    p: "Misafirler önce sizin hazırladığınız sayfayı görür. Sayfa Türkçe, İngilizce, Rusça ve Almanca gösterilebilir. Birden fazla binayı tek yerden yönetmek için ayrı ürünümüz [Stratum Hotspot](/tr/hotspot/) vardır."
    points:
      - "Koşulları kabul ederek, yerel hesapla veya RADIUS sunucunuzla giriş"
      - "Süre sınırı ve cihaz başına hız sınırı"
      - "Bağlantı kayıtlarını 5651 için ayrı bir sunucuya gönderme"
    more: [{ t: "Captive Portal", u: "/manual/services-captive-portal/" }, { t: "Hız sınırı", u: "/manual/firewall-shaper/" }]
    img: "pages/portal.webp"
    alt: "Captive portal giriş sayfasının telefondaki önizlemesi"
  - type: split
    id: "visibility"
    flip: true
    tone: tint
    h: "Geçmişe dönük trafik kaydı ve raporlama"
    p: "Traffic Log her bağlantıyı kaydeder: kim, nereye, ne zaman, ne kadar veri. Engellenen satırda hangi kuralın engellediği yazar."
    points:
      - "Ayrıntılı kayıtlar kendi diskinizde 30 gün tutulur, süreyi siz değiştirirsiniz."
      - "Web Activity, cihazların hangi siteleri sorduğunu gösterir."
      - "Bu sayfaları yalnızca yöneticiler açar, her görüntüleme kaydedilir."
    more: [{ t: "Traffic Log", u: "/manual/log-monitor-traffic-log/" }, { t: "Web Activity", u: "/manual/diagnostics-web-activity/" }]
    img: "home/tl-flows.webp"
    alt: "Interface flows: her ağın trafiğinin nereye gittiği"
  - type: cols
    id: "management"
    h: "Günlük yönetim"
    cols:
      - { h: "Kullanıcılar", l: ["Yönetici, operatör ve salt okunur roller", "İki aşamalı giriş", "Yalnızca VPN kullanan hesaplar", "Hatalı girişte adres engelleme"] }
      - { h: "Yedek ve güncelleme", l: ["NAS'a veya sunucuya şifreli otomatik yedek", "Son 30 yapılandırmaya dönüş", "Her güncellemeden önce sistemin kopyası", "İnternetsiz cihaz için .sfu dosyası"] }
      - { h: "İzleme", l: ["Telegram ve e-posta bildirimi", "Zabbix, LibreNMS ve PRTG için SNMP", "Uzak syslog sunucusu", "Paket yakalama, ping, traceroute"] }
      - { h: "Birden fazla cihaz", l: ["Stratum Central'da tek liste", "Uzaktan güncelleme ve yeniden başlatma", "Port açmadan bağlantı"] }
  - type: table
    id: "migration"
    tone: tint
    h: "OPNsense kullanıyorsanız sıfırdan başlamazsınız"
    p: "OPNsense'in config.xml dosyasını yüklersiniz, neyin nasıl aktarılacağını önizlemede görür, sonra uygularsınız."
    th: ["Aktarılır", "Yeniden tanımlanır"]
    rows:
      - ["Arayüzler, VLAN'lar, ağ geçitleri, sanal IP'ler, rotalar", "IPsec ve WireGuard tünelleri"]
      - ["Kurallar, takma adlar, port yönlendirmeler, giden NAT", "Captive portal"]
      - ["DHCP ve DNS ayarları", "Port birleştirme (LAGG) ve köprüler"]
      - ["OpenVPN: sertifikalar ve kullanıcılar. Kullanıcıların bilgisayarındaki profil değişmez.", "Eklentiler ve panel yöneticileri"]
    more: [{ t: "Geçiş rehberi", u: "/manual/migrating-from-opnsense/" }]
---
