---
title: "Stratum Central"
h1: "Bütün güvenlik duvarlarınız tek ekranda"
seo_title: "Stratum Central: Merkezi Firewall İzleme ve Güncelleme"
description: "Stratum Central, şubelerdeki Stratum FW cihazlarınızı tek listede gösterir: çevrimiçi mi, hangi sürümde, yükü ne kadar. Güncelleme ve yeniden başlatma da buradan."
lead: "Stratum Central, farklı yerlerdeki Stratum FW cihazlarınızı tek listede toplar. Hangisinin çalıştığını, hangi sürümde olduğunu ve ne kadar yüklendiğini görür, güncellemeyi oradan başlatırsınız."
url: "/tr/central/"
translationKey: "stratum-central"
hero_img: "central/devices.webp"
hero_alt: "Stratum Central cihaz listesi: durum, müşteri, sürüm, genel IP, işlemci ve bellek sütunları"
cta_h: "Birden fazla yeriniz mi var?"
cta_p: "Kaç cihazınız olduğunu ve nerede çalıştıklarını yazın, Central'a birlikte bağlayalım."
actions:
  - { t: "Hesap açın", u: "https://central.stratumfw.com/signup" }
  - { t: "Nasıl bağlanır?", u: "#nasil" }
sections:
  - type: rows
    h: "Güne tek bakışla başlayın"
    cols: 3
    items:
      - { h: "Hangi cihaz çalışmıyor?", d: "Cihazdan 90 saniye haber gelmezse **Offline** görünür ve açılış sayfasındaki **Needs attention** listesine girer." }
      - { h: "Hangisi eski sürümde?", d: "Her cihazın Stratum FW sürümü listede yazar. Güncellenmesi gerekeni aramadan bulursunuz." }
      - { h: "Hangisi zorlanıyor?", d: "İşlemci ve bellek kullanımı dakikada bir yenilenir, yükü artan cihaz listede hemen seçilir." }
  - type: central
    tone: dark
    id: komut
    h: "Şubede port açmadan yönetin"
    p: "Bağlantıyı her güvenlik duvarı kendisi, dışarı doğru ve şifreli açar. Şubede port yönlendirmeye veya sabit IP adresine gerek kalmaz. Bir işlem seçin, komutun depoya gidip dönmesini izleyin."
    top: "Durumu toplar, komutu imzalar"
    ops_label: "Denenecek işlem"
    allow: "Depodaki cihaz uzaktan yönetime izin veriyor"
    online: "Çevrimiçi"
    offline: "Çevrimdışı"
    idle: "Bir işlem seçin. Çizim, gerçek cihazlara bağlı olmayan bir örnektir."
    refused: "Güvenlik duvarı komutu reddeder: uzaktan yönetim kapalı. İzleme ise sürer."
    ops:
      - { t: "Bağlantıyı denetle", r: ["Central komutu imzalar ve depoya gönderir.", "Güvenlik duvarı imzayı doğrular ve yanıt verir.", "Sonuç kayda geçer: cihaz yanıt verdi, süresi yazar."] }
      - { t: "Güncellemeyi kur", r: ["Central, onayınızdan sonra komutu imzalar ve depoya gönderir.", "Güvenlik duvarı imzayı doğrular, yeni sürümü kendisi indirip kurar.", "Sonuç kayda geçer: yeni sürüm numarası yazar."] }
      - { t: "Yeniden başlat", r: ["Cihazın adını yazarak onaylarsınız, Central komutu imzalar.", "Güvenlik duvarı imzayı doğrular ve yeniden başlar.", "Cihaz geri dönünce sonuç kayda geçer."] }
    sites:
      - { n: "Merkez", v: "0.55.31" }
      - { n: "Depo", v: "0.55.31", target: true }
      - { n: "Mağaza", v: "0.55.29", off: true }
      - { n: "Otel", v: "0.55.31" }
      - { n: "Okul", v: "0.55.31" }
  - type: split
    h: "Şubeye gitmeden güncelleyin"
    p: "Cihazın sayfasında dört işlem vardır: bağlantıyı denetleme, güncelleme arama, güncellemeyi kurma ve yeniden başlatma. Ekranlar örnek verilerle hazırlanmıştır."
    points:
      - "Güncelleme ayrı bir onay sayfasından geçer. Yeniden başlatmak için cihazın adını yazarsınız."
      - "**Operations** sekmesi her işlemi kimin, ne zaman istediğini ve sonucunu gösterir."
      - "Aynı cihazda aynı anda tek işlem çalışır."
    img: "central/device.webp"
    alt: "Bir cihazın sayfası: Remote management işlemleri, cihaz ayrıntıları, işlemci ve bellek kullanımı"
  - type: steps
    id: nasil
    tone: dark
    h: "Bir güvenlik duvarını üç adımda bağlayın"
    steps:
      - { h: "Hesabınızı açın", d: "E-posta adresinizi doğrulayın ve iki aşamalı girişi kurun.", a: "Hesap açın", u: "https://central.stratumfw.com/signup" }
      - { h: "Güvenlik duvarında kod alın", d: "**System > Stratum Central** sayfasında **Register with approval** düğmesine basın.", a: "Kılavuzda okuyun", u: "/manual/system-stratum-central/" }
      - { h: "Kodu Central'da onaylayın", d: "Cihaz birkaç saniye içinde listede görünür.", a: "Giriş yapın", u: "https://central.stratumfw.com" }
  - type: split
    flip: true
    h: "Son söz cihazın kendisinde"
    p: "Uzaktan yönetim izni yalnızca güvenlik duvarının kendi panelinden verilir ve oradan geri alınır."
    points:
      - "İzin kapalıyken Central yalnızca izler, gelen her komut reddedilir."
      - "Komutlar imzalıdır ve 60 saniye geçerlidir. Cihaz kabuk komutu kabul etmez."
      - "Cihazın anahtarı kendi üzerinde üretilir ve dışarı çıkmaz."
    img: "pages/central.webp"
    alt: "Güvenlik duvarının Stratum Central sayfası: uzaktan yönetim izni ve kayıt düğmeleri"
  - type: wide
    tone: tint
    h: "Birden fazla müşteriye bakıyorsanız"
    p: "Cihazları müşterilere göre ayırır, durumlarını tek açılış sayfasında görürsünüz. Her müşteri hesabı yalnızca kendi cihazlarını görür. Bayi hesabı için [bizimle iletişime geçin](/tr/company/contact/)."
    img: "central/overview.webp"
    alt: "Stratum Central açılış sayfası: çevrimiçi ve çevrimdışı cihaz sayıları, dikkat isteyen cihazlar ve son işlemler"
  - type: faq
    h: "Sık sorulanlar"
    items:
      - { q: "Central'a ulaşılamazsa internetim kesilir mi?", a: "Hayır. Güvenlik duvarı kendi başına çalışır, kuralları ve kayıtları kendi üzerindedir. Bağlantı dönünce cihaz Central'a kendiliğinden bağlanır." }
      - { q: "Central ağımdaki trafiği görür mü?", a: "Hayır. Cihaz yalnızca adını, sürümünü, IP adresini, açık kalma süresini, işlemci ve bellek kullanımını bildirir. Ziyaret edilen siteler ve trafik kayıtları gönderilmez." }
      - { q: "Kuralları Central'dan değiştirebilir miyim?", a: "Bu sürümde hayır. Kurallar ve ayarlar her cihazın kendi panelinden yönetilir. Central bugün izler, günceller ve yeniden başlatır." }
      - { q: "Hangi Stratum FW sürümü gerekir?", a: "0.44.0 veya sonrası. Güncel kurulum dosyası [indirme sayfasında](/tr/download/)." }
      - { q: "Tek cihazım var, işime yarar mı?", a: "Evet. Dışarıdayken cihazınızın çalışıp çalışmadığını görür, güncellemesini başlatırsınız." }
---
