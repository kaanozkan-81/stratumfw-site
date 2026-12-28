---
title: "Security Guard"
h1: "Yedi koruma katmanı ve bunları açmanın doğru sırası"
seo_title: "Security Guard: DNS Security, Web Filter, IPS, Anti Virus"
description: "DNS Security, Web Filter, Application Control, Intrusion Detection, Download Control, Anti Virus ve Zero-Day Protection: ne yapar, hangi sırayla açılır, ne kadar bellek ister."
lead: "Security Guard, Stratum FW'nin tehdit koruması bölümüdür. Yedi katmanın hepsi üründe hazırdır, ihtiyacınız olanı açarsınız. Ayrı bir abonelik yoktur."
date: 2026-11-18
translationKey: "product-security-guard"
aliases: ["/tr/security-guard/"]
actions:
  - { t: "Canlı demoda inceleyin", u: "https://demo.stratumfw.com" }
  - { t: "Kılavuzun güvenlik bölümü", u: "/manual/security/" }
sections:
  - type: layers
    h: "Her katman başka bir tehdidi yakalar"
    p: "Ekranlar 0.55.14 panelinden alındı, içindeki cihazlar ve adresler örnektir."
  - type: steps
    tone: dark
    h: "Çoğu ofis için iyi bir başlangıç"
    p: "Hepsini aynı gün açmayın. Daha çok liste daha çok koruma demek değildir: çalışması gereken siteler açılmaz olur, bellek dolar."
    steps:
      - { h: "DNS Security", d: "Bütün ağlar için, varsayılan kategorilerle açın. Cihazlara bir şey kurulmaz.", a: "Nasıl açılır?", u: "/manual/security-dns-security/" }
      - { h: "Web Filter", d: "Hazır politikalardan biriyle başlayın, önce misafir ağında deneyin. Engellenenleri raporda görürsünüz.", a: "Nasıl açılır?", u: "/manual/firewall-web-filter/" }
      - { h: "Intrusion Detection", d: "Watch modunda başlayın. Birkaç gün uyarıları izledikten sonra Block moduna geçin.", a: "Nasıl açılır?", u: "/manual/services-intrusion-detection/" }
      - { h: "Application Control", d: "Önce yalnızca tanıma, sonra Monitor only kurallar, en son engelleme.", a: "Nasıl açılır?", u: "/manual/firewall-application-control/" }
  - type: table
    h: "Koruma verisi nereden gelir, ne sıklıkla yenilenir?"
    th: ["Katman", "Kaynak", "Yenileme"]
    rows:
      - ["DNS Security", "HaGeZi ve NoCoin listeleri", "6 saatte bir"]
      - ["Stratum Threat Hunter (DNS Security içinde, deneme aşamasında)", "[Kendi avcımızın](/tr/stratum-intel/#avci) bulduğu yeni oltalama ve dolandırıcılık siteleri", "Saatte bir"]
      - ["Anti Virus", "ClamAV resmi veritabanı (Cisco Talos)", "Günde 12 kez"]
      - ["Intrusion Detection", "Suricata için 52 kural kategorisi", "Zamanlanmış, otomatik"]
      - ["Web Filter", "Uluslararası listeler ve Türkiye için [Stratum Intel](/tr/stratum-intel/)", "Stratum Intel listesi her gün"]
      - ["Zero-Day Protection", "İmza kullanmaz, dosyanın yapısını inceler", "Gerekmez"]
  - type: split
    tone: tint
    h: "Filtreler akıllı televizyonu bozarsa: Trusted Devices"
    p: "Listeye eklediğiniz cihaz internete güvenlik filtrelerinden geçmeden çıkar. Akıllı televizyon, oyun konsolu veya başka bir firmanın yönettiği cihazlar içindir."
    points:
      - "Cihazın iç ağlara erişimi yine kurallarınıza bağlıdır."
      - "Intrusion Detection onu izlemeyi sürdürür."
      - "Bilgisayar ve telefonlar için önermeyiz. Bir site açılmıyorsa cihazı değil, siteyi istisna yapın."
    more: [{ t: "Trusted Devices", u: "/manual/security-trusted-devices/" }]
    img: "pages/trusted.webp"
    alt: "Trusted Devices listesinde bir toplantı odası televizyonu"
  - type: rows
    h: "Bilmeniz gereken sınırlar"
    items:
      - { h: "Dosya taraması vekil sunucudan geçer", d: "Anti Virus için Download Control, Zero-Day Protection için Anti Virus açık olmalıdır. Üçü de yalnızca vekil sunucuyu ve sertifikayı tanımladığınız bilgisayarların indirmelerini tarar. 25 MB'tan büyük dosyalar varsayılan ayarda taranmadan geçer." }
      - { h: "Bilgisayardaki antivirüsün yerine geçmez", d: "Ağ geçidindeki tarama ikinci bir katmandır. İkisini birlikte kullanın." }
      - { h: "Bellek seçiminizi belirler", d: "DNS listeleri ve Web Filter için 4 GB, Intrusion Detection için 8 GB ve üzeri önerilir. Listeler belleğin en fazla %40'ını kullanır, sığmayan liste yüklenmez ve sayfada yazar." }
      - { h: "\"Engellendi\" sayfası sertifika ister", d: "Tarayıcıda açıklama sayfasının görünmesi için güvenlik duvarının sertifikasını cihazlara yüklemeniz gerekir. Yüklemezseniz site yalnızca açılmaz." }
---
