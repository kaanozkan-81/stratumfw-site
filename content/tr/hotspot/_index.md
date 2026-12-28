---
title: "Stratum Hotspot"
h1: "Misafir Wi‑Fi'ını tek panelden yönetin"
seo_title: "Stratum Hotspot: Otel ve İşletmeler için Misafir Wi-Fi Yönetimi"
description: "Otel, lojman, kampüs ve çok şubeli işletmeler için merkezi hotspot paneli: karşılama ekranı, kullanıcılar, geçici kodlar, hız paketleri ve kayıtlar."
lead: "Stratum Hotspot; otel, lojman, kampüs ve çok şubeli işletmeler için bulutta çalışan hotspot panelidir. Şubelerdeki cihazlar bağlanır, siz misafir girişlerini tek yerden yönetirsiniz."
translationKey: "stratum-hotspot-overview"
weight: 1
actions:
  - { t: "Hotspot isteyin", u: "/company/contact/" }
  - { t: "Panele giriş", u: "https://hotspot.stratumfw.com" }
sections:
  - type: rows
    h: "Resepsiyonun ve BT'nin işini kolaylaştırır"
    items:
      - { h: "Kendi karşılama ekranınız", d: "Logonuz, renginiz ve metinleriniz. Misafir Türkçe, İngilizce, Rusça veya Almanca görür." }
      - { h: "Oda veya kişi hesabı", d: "Her odaya veya misafire kullanıcı adı ve parola verin, geçerlilik süresini belirleyin." }
      - { h: "Toplantı için geçici kod", d: "30 dakikadan 7 güne kadar geçerli kodlar üretin, kart olarak yazdırıp dağıtın." }
      - { h: "Hız ve süre paketleri", d: "Hangi misafirin ne kadar hızla, ne kadar süre bağlanacağını paketle belirleyin." }
      - { h: "Anlık bağlılar ve kayıtlar", d: "Şu an kimin bağlı olduğunu, giriş denemelerini ve oturumları görün." }
      - { h: "İzinli cihazlar", d: "Televizyon veya yazarkasa gibi cihazlar MAC adresiyle, parola sormadan bağlansın." }
  - type: steps
    tone: dark
    h: "Nasıl çalışır?"
    steps:
      - { h: "Misafir bağlanır", d: "Binadaki Stratum FW veya MikroTik cihazı karşılama ekranını açar." }
      - { h: "Panel karar verir", d: "Giriş bilgileri merkezdeki RADIUS sunucusuna sorulur. Kullanıcı, paket ve cihaz listesi denetlenir." }
      - { h: "Kaydı tutulur", d: "Oturumun başlangıcı ve bitişi panele yazılır. Cihaz sunucuya kendisi bağlanır, port açmanız gerekmez." }
  - type: table
    h: "Herkes yalnızca kendi verisini görür"
    th: ["Rol", "Ne görür, ne yapar?"]
    rows:
      - ["Müşteri", "Yalnızca kendi kurumunun kullanıcılarını, kodlarını ve kayıtlarını yönetir."]
      - ["Bayi", "Kendi müşterilerini ve cihazlarını tanımlar. Başka bayilerin müşterilerini göremez."]
      - ["Stratum ekibi", "Bayileri ve sistemi yönetir."]
    note: "Panele herkese açık kayıt yoktur. Hesabınızı Stratum ekibi veya bayiniz açar."
    more: [{ t: "Panel kılavuzu", u: "/hotspot/user-manual/" }]
  - type: rows
    tone: tint
    h: "Hangisi size uygun?"
    items:
      - { h: "Tek bina: Stratum FW içindeki Captive Portal", d: "Ek sunucu gerekmez. Giriş sayfası, yerel hesaplar ve hız sınırı güvenlik duvarının içinde gelir.", u: "/manual/services-captive-portal/" }
      - { h: "Birden fazla bina veya müşteri: Stratum Hotspot", d: "Bütün lokasyonlar tek panelde, roller ayrılmış. Ayrıntılar ve kurulum için bize yazın.", u: "/company/contact/" }
---
