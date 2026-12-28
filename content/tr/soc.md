---
title: "Stratum SOC"
h1: "Sunucularınızın kapısında neler oluyor?"
seo_title: "Stratum SOC: Sunucular için Yapay Zeka Destekli Güvenlik İzleme"
description: "Stratum SOC sunucularınıza yapılan girişleri ve saldırıları izler, şüpheli girişte sizi uyarır ve ne yapmanız gerektiğini düz bir dille anlatır."
lead: "Stratum SOC, sunucularınıza gelen saldırıları ve yapılan girişleri izler. Şüpheli bir girişte sizi uyarır, ne olduğunu ve ne yapmanız gerektiğini düz bir dille anlatır."
url: "/tr/soc/"
translationKey: "stratum-soc"
hero_img: "soc/durum-tr.webp"
hero_alt: "Stratum SOC durum ekranı: tanınmayan bir giriş için soru ve son 24 saatteki denemelerin grafiği"
cta_h: "Stratum SOC'u sunucularınızda görün"
cta_p: "Kaç sunucunuz olduğunu ve nerede çalıştıklarını yazın, size uygun kapsamı birlikte belirleyelim."
actions:
  - { t: "SOC için yazın", u: "/company/contact/" }
  - { t: "Nasıl çalışır?", u: "#nasil" }
sections:
  - type: rows
    h: "Üç soruya yanıt verir"
    p: "İnternete açık her sunucu sürekli yoklanır. Deneme gateway'imiz 23 Aralık 2026'da 24 saat içinde 5.586 farklı adresten 78.712 bağlantı denemesini engelledi. Bu kayıtları okumak için bir güvenlik ekibi kurmanız gerekmez."
    cols: 3
    items:
      - { h: "Kapımı kim zorluyor?", d: "Hangi adres, hangi ülkeden, hangi sunucunuzun hangi portunu deniyor." }
      - { h: "İçeri giren oldu mu?", d: "Tanınmayan bir adresten veya çok sayıda denemeden sonra yapılan girişler." }
      - { h: "Şimdi ne yapmalıyım?", d: "Sırasıyla yapılacaklar ve güvenlik duvarına verilecek hazır rapor." }
  - type: steps
    id: nasil
    tone: dark
    h: "Şüpheli bir girişte ne olur?"
    steps:
      - { h: "Fark eder", d: "Sunucularınızdaki kayıtlar yaklaşık 20 saniyede bir okunur. Daha önce görülmemiş bir adresten giriş yapılırsa olay açılır." }
      - { h: "Size sorar", d: "Telegram ve e-postayla **Siz miydiniz?** sorusu gelir, genellikle bir dakika içinde. Sıradan denemeler için mesaj gelmez." }
      - { h: "Yol gösterir", d: "Siz değilseniz olay kritik olur. Yapılacaklar sırayla gösterilir, güvenlik duvarı raporu hazırlanır." }
  - type: split
    h: "Tek soru, iki düğme"
    p: "Olay sayfası ne olduğunu iki cümleyle anlatır ve bu girişin size ait olup olmadığını sorar."
    points:
      - "**Evet, bendim** derseniz adres tanınır, bir daha sorulmaz."
      - "**Hayır, ben değildim** derseniz yapılacaklar ve güvenlik duvarı raporu hazırlanır."
    img: "soc/olay-tr.webp"
    alt: "Olay sayfası: ne olduğu, Evet bendim ve Hayır ben değildim düğmeleri, girişin ayrıntıları"
  - type: wide
    tone: tint
    h: "Denemeler hangi ülkelerden geliyor?"
    p: "Her ülke için deneme, engellenen bağlantı ve farklı adres sayısını, en çok yoklanan portlarla birlikte görürsünüz."
    img: "soc/ulkeler-tr.webp"
    alt: "Ülkeler sayfası: ülke, deneme, engellenen, farklı adres ve port sütunları"
  - type: table
    h: "Panelde ne görürsünüz?"
    th: ["Bölüm", "İçinde ne var?"]
    rows:
      - ["Saldırılar", "SSH, HTTP, HTTPS, RDP, SNMP, ping ve diğer portlar. Her adres tek satırdır: kaç kez denedi, hangi sunucuyu, engellendi mi?"]
      - ["Ülkeler", "Hangi ülkeden, hangi porta, kaç deneme geldiği."]
      - ["Web", "nginx kayıtlarında gizli dosya arayanlar, parola ve SQL denemeleri. Sunucunuz gizli bir dosyayı gerçekten verdiyse uyarı gelir."]
      - ["İhlaller ve önlemler", "İçeri girilen veya yanıtınızı bekleyen durumlar, yapılacaklar listesiyle birlikte."]
      - ["Günlük", "Gün gün ne olduğu, düz cümlelerle. 90 gün saklanır, Excel'e indirilir."]
      - ["AI Asistan", "\"Bugün kaç saldırı oldu?\" gibi sorulara yanıt verir, PDF ve Excel raporu hazırlar."]
      - ["Bildirimler", "Anında uyarı, Telegram'da günlük özet, e-postayla günlük PDF raporu."]
    note: "Panel Türkçe ve İngilizcedir. Saldırı ayrıntıları 14 gün tutulur. Ekran görüntüleri kendi sunucularımızdandır, adresler ve adlar gizlendi."
  - type: table
    tone: tint
    h: "Güvenlik duvarı kilit, SOC kameradır"
    p: "Çalınmış bir parolayla açık kapıdan giren kişi, güvenlik duvarı için izinli bir bağlantıdır. SOC bu adresin daha önce hiç görülmediğini fark eder ve size sorar."
    th: ["", "Stratum FW", "Stratum SOC"]
    rows:
      - ["Görevi", "Trafiği yönetir ve engeller", "İzler, açıklar ve uyarır"]
      - ["Yanıtladığı soru", "Kim geçebilir?", "Kim denedi, kim girdi, ne yapmalı?"]
      - ["Birlikte", "Hangi adresi engelleyeceğini SOC raporundan öğrenir", "Güvenlik duvarının engellediklerini de gösterir"]
    note: "SOC, Stratum FW olmadan da çalışır."
    more: [{ t: "Stratum FW’nin özellikleri", u: "/product/features/" }]
  - type: rows
    h: "Yapay zeka açıklar, kararı kurallar verir"
    items:
      - { h: "Karar sabit kurallarda", d: "Neyin olay sayılacağına ve önemine kurallar karar verir. Önlem listesi de önceden yazılmıştır." }
      - { h: "Adlar takma adla gider", d: "Sunucu adları, IP adresleri ve özel hesap adları yapay zekaya takma adla gönderilir." }
      - { h: "Yapay zeka olmadan da çalışır", d: "PlusClouds AI'a ulaşılamasa da izleme, uyarı ve önlemler sürer." }
      - { h: "Kayıtlar sizin sunucunuzda", d: "Her müşterinin kendi SOC sunucusu olur. SOC, izlediği sunuculara giriş yapmaz ve onlarda değişiklik yapmaz." }
  - type: faq
    tone: tint
    h: "Sık sorulanlar"
    items:
      - { q: "Stratum SOC saldırıları kendisi engeller mi?", a: "Hayır. İzler, uyarır ve önerir. Engelleme güvenlik duvarının işidir, böylece kuralları tek yerden yönetirsiniz." }
      - { q: "Neye kurulur?", a: "Debian 13 çalışan ayrı bir sunucuya. İzlenecek sunuculara da küçük bir izleme programı kurulur." }
      - { q: "Kayıtları sizin ekibiniz mi izliyor?", a: "Hayır. Stratum SOC, sizin sunucunuzda çalışan bir izleme yazılımıdır. Uyarılar doğrudan size gelir." }
      - { q: "Neleri izlemez?", a: "Virüs taraması yapmaz ve sunucunun içindeki dosya değişikliklerini izlemez." }
      - { q: "Nasıl alabilirim?", a: "[Bize yazın](/tr/company/contact/). Kaç sunucunuz olduğunu ve nerede çalıştıklarını yazarsanız kapsamı birlikte belirleriz." }
---
