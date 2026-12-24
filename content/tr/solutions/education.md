---
title: "Eğitim"
h1: "Okul ağında herkesin yeri ayrı olsun"
seo_title: "Okul ve Kampüs Güvenlik Duvarı: Web Filter ve Hız Sınırı"
description: "Okul, yurt ve kütüphaneler için Stratum FW: idare, öğretmen ve öğrenci ağlarını ayırma, içerik filtresi, Safe Search ve cihaz başına hız sınırı."
lead: "Öğrenci telefonu, öğretmen bilgisayarı ve idare sunucusu aynı kurala tabi olmamalı. Stratum FW ile her ağa kendi filtresini ve hızını verirsiniz. Öğrenci sayısı ücreti değiştirmez."
actions:
  - { t: "Canlı demoyu açın", u: "https://demo.stratumfw.com" }
  - { t: "Bize ulaşın", u: "/company/contact/" }
sections:
  - type: topo
    h: "Örnek okul ağı"
    up:
      - { n: "Birinci hat", d: "İdare, öğretmen ve sınıflar" }
      - { n: "İkinci hat", d: "Öğrenci Wi-Fi ve yedek" }
    fw: { n: "Stratum FW", d: "Bütün ağlar tek panelden" }
    down:
      - { n: "İdare", d: "Öğrenci ağlarından erişilemez." }
      - { n: "Öğretmen", d: "Zararlı siteler ve oltalama kapalı." }
      - { n: "Bilgisayar sınıfı", d: "Sıkı içerik filtresi, Safe Search açık." }
      - { n: "Öğrenci Wi-Fi", d: "İçerik filtresi ve cihaz başına hız sınırı." }
  - type: split
    tone: tint
    h: "Her ağa kendi içerik filtresi"
    p: "Kumar, yetişkin içerik, sosyal medya, oyun ve VPN servisleri gibi kategorileri ağ ağ seçersiniz. Öğrencilerin cihazlarına bir şey kurulmaz."
    points:
      - "Safe Search zorunlu olur: Google, Bing ve DuckDuckGo uygunsuz sonuçları gizler, YouTube kısıtlı modda açılır."
      - "Başka DNS sunucusu kullanarak filtreyi aşma girişimleri kapatılır."
      - "Yanlış engellenen siteyi tek satırla istisnaya eklersiniz."
    more: [{ t: "Web Filter", u: "/manual/firewall-web-filter/" }, { t: "DNS Security", u: "/manual/security-dns-security/" }]
    img: "pages/policy.webp"
    alt: "Web Filter ilkesi: hangi ağlarda geçerli olduğu ve Safe Search seçeneği"
  - type: split
    flip: true
    h: "Bir öğrenci bütün hattı doldurmasın"
    p: "Sınırı ağın tamamına veya her cihaza ayrı ayrı koyarsınız. İndirme ve yükleme için ayrı değer girersiniz."
    points:
      - "\"Each device\" seçilirse her telefon kendi payını alır."
      - "Zamanlı kurallarla ders saatinde farklı, akşam farklı davranır."
    more: [{ t: "Hız sınırı", u: "/manual/firewall-shaper/" }, { t: "Zamanlı kurallar", u: "/manual/firewall-schedules/" }]
    img: "pages/shaper.webp"
    alt: "Bandwidth limits: misafir ağında cihaz başına 20 Mbit indirme, 10 Mbit yükleme"
  - type: rows
    tone: tint
    h: "Kayıtlar ve kişisel veriler"
    items:
      - { h: "Hangi cihaz hangi siteyi sordu?", d: "Web Activity bunu gösterir. Sayfa içeriğini değil, yalnızca site adını kaydeder.", u: "/manual/diagnostics-web-activity/" }
      - { h: "Bu adresi o gün kim kullanıyordu?", d: "DHCP geçmişi, bir IP adresinin hangi tarihte hangi cihazda olduğunu saklar." }
      - { h: "Wi-Fi girişini kayda bağlamak", d: "Captive portal ile giriş zorunlu olur, bağlantı kayıtları 5651 için ayrı bir sunucuya gönderilir.", u: "/manual/services-captive-portal/" }
      - { h: "Bilgilendirme sizde", d: "Bu kayıtlar kişisel veridir. Saklama süresini ve bilgilendirmeyi yürürlükteki yasalara göre belirleyin." }
---
