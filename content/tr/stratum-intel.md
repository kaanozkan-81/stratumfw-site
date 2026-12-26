---
title: "Stratum Intel"
h1: "Türkçe zararlı içerik sitelerini her gün yenilenen listeyle engelleyin"
seo_title: "Zararlı İçerik ve Bahis Sitelerini Engelleme: Stratum Intel"
description: "Stratum Intel, Türkiye'de ziyaret edilen siteleri inceleyip kategorilere ayırır. Bahis ve yetişkin sitelerini, numara değiştiren kopyalarıyla birlikte engeller."
lead: "Yabancı listeler Türkçe bahis ve yetişkin sitelerini, sürekli ad değiştiren kopyalarıyla birlikte çoğu zaman kaçırır. Stratum Intel bu boşluğu dolduran kendi listemizdir ve Web Filter'a her gün kendiliğinden gelir."
url: "/tr/stratum-intel/"
translationKey: "stratum-intel"
actions:
  - { t: "Stratum FW'yi indirin", u: "/download/" }
  - { t: "Nasıl çalışır?", u: "#nasil" }
sections:
  - type: rows
    h: "Neden kendi listemizi hazırlıyoruz?"
    p: "Rakamlar 26 Aralık 2026 tarihlidir."
    cols: 3
    items:
      - { h: "%69'u hazır listelerde yoktu", d: "İncelediğimiz 7.340 bahis ve yetişkin sitesinden, kullandığımız hazır listelerde bulunmayanların oranı." }
      - { h: "61.443 engellenebilir ad", d: "Listedeki siteler ve sıradaki numaraları birlikte." }
      - { h: "350.000 site sırada", d: "İnceleme sürüyor, liste her gün yenileniyor." }
  - type: steps
    id: nasil
    tone: dark
    h: "Bir site listeye nasıl girer?"
    steps:
      - { h: "Seçilir", d: "Türkiye'de gerçekten ziyaret edilen siteler, Google'ın herkese açık Chrome UX Report verisinden alınır." }
      - { h: "Okunur", d: "Sitenin sayfasını iki ayrı yapay zeka modeli okur. İkisi aynı sonuca varmazsa site o kategoriye girmez." }
      - { h: "İmzalanır ve dağıtılır", d: "Güvenlik duvarınız listeyi her gün kendisi alır. İmzası tutmayan listeyi kullanmaz." }
  - type: rows
    h: "Numara değiştiren siteler için iki önlem"
    items:
      - { h: "Sıradaki numaralar baştan engellenir", d: "ad1234.com listedeyse ardından gelecek ad1235.com ve sonrakiler de engellenir." }
      - { h: "Yeni adres adından tanınır", d: "Yaklaşık 450 bahis ailesi adından tanınır. **Catch new betting addresses by their name** açıkken ilk ziyaret açılabilir, birkaç saniye sonra site engellenir." }
  - type: rows
    tone: tint
    h: "Hazır politikayla başlayın"
    cols: 3
    items:
      - { h: "Politikayı seçersiniz", d: "Office, Office strict, Basic veya Guest Wi-Fi. Her ağ, kullanıcı ve grup için tek sayfadan. Siz açana kadar hiçbir şey engellenmez." }
      - { h: "Yalnızca bahis değil", d: "Yetişkin, korsan yayın, oyun, arkadaşlık, alışveriş ve başka kategoriler de vardır. Her birinin yanında Allow veya Block seçersiniz." }
      - { h: "Filtreyi aşmayı önlersiniz", d: "**Devices cannot go around the filter** açıkken şifreli DNS kullanan tarayıcı da filtreden geçer." }
    more: [{ t: "Web Filter bölümü", u: "/manual/firewall-web-filter/" }, { t: "Sürüm notları", u: "/download/#changelog" }]
  - type: rows
    h: "Yanlış engellemeye ve kesintiye karşı"
    items:
      - { h: "Kamu kurumları korunur", d: "Kamu kurumları ve en çok bilinen temiz siteler tehlikeli bir kategoriye giremez." }
      - { h: "Bağlantı kesilirse liste kalır", d: "Yeni liste alınamazsa son sağlam liste çalışmayı sürdürür." }
      - { h: "Gezinme bilgisi bize gelmez", d: "Güvenlik duvarınız listeyi yalnızca indirir. Ziyaret edilen siteler ve kullanıcı bilgileri gönderilmez." }
      - { h: "Hiçbir liste her siteyi bilmez", d: "Yeni açılan bir site listeye girene kadar açılabilir. Kaçan veya yanlış engellenen siteyi bize yazın.", u: "/company/contact/" }
  - type: text
    tone: tint
    h: "Sırada: yeni açılan zararlı siteleri arayan avcı"
    body: "Dolandırıcılık siteleri çoğu zaman yalnızca birkaç gün yaşar. Geliştirdiğimiz avcı, yeni alınan site sertifikalarını ve yeni kaydedilen alan adlarını izler. Banka, kamu kurumu, kargo ve alışveriş sitelerini taklit edenleri arar.\n\n**Şu an gözlem aşamasında ve henüz engellemiyor.** Bulduklarını doğruluyoruz. Zararlı siteleri bugün [DNS Security](/tr/manual/security-dns-security/) engeller."
  - type: faq
    h: "Sık sorulanlar"
    items:
      - { q: "Hangi sürümde var?", a: "Stratum FW 0.55.25 ve sonrasında. Kurulu cihazınızda **System > Update** sayfasından güncelleyin." }
      - { q: "Bilgisayarlara bir şey kurmam gerekir mi?", a: "Hayır. Engelleme güvenlik duvarında, site adına bakılarak yapılır. Yalnızca tarayıcıda açıklama sayfası görünsün isterseniz cihazlara sertifika yüklersiniz." }
      - { q: "Küçük cihazda çalışır mı?", a: "Web Filter için 4 GB bellek öneririz. Bir kategori belleğe sığmazsa eklerimiz olmadan yüklenir, tamamen bırakılmaz." }
      - { q: "Engellenen siteye VPN ile girilirse?", a: "Web Filter site adına bakar, VPN tünelinin içini görmez. VPN sitelerini Web Filter, VPN uygulamalarını [Application Control](/tr/manual/firewall-application-control/) ile engelleyebilirsiniz." }
---
