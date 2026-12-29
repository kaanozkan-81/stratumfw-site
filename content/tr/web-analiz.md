---
title: "Stratum Analiz"
h1: "Web sitenize gerçekte kaç kişi geldi?"
seo_title: "Stratum Analiz: Gerçek Ziyaretçi Sayısı ve Web Sitesi Analizi"
description: "Stratum Analiz, web sitenize gelen gerçek kişileri robotlardan ayırır. Nereden geldiklerini ve neye baktıklarını gösterir, kayıtlar kendi sunucunuzda kalır."
lead: "Bir siteye gelen ziyaretlerin büyük bölümü arama motorlarından ve otomatik programlardan gelebilir. Stratum Analiz bunları ayırır, size yalnızca gerçek kişileri sayar."
url: "/tr/web-analiz/"
translationKey: "stratum-analytics"
hero_img: "analytics/overview.webp"
hero_alt: "Stratum Analiz açılış ekranı: seçilen dönemde gelen gerçek kişi sayısı, günlük grafik ve öne çıkan ziyaretler"
cta_h: "Kendi sitenizde görmek ister misiniz?"
cta_p: "Sitenizin adresini ve nerede barındırıldığını yazın, uygunluğunu inceleyip kurulumu birlikte planlayalım."
actions:
  - { t: "Bizimle iletişime geçin", u: "/company/contact/" }
  - { t: "Nasıl ayırıyor?", u: "#ayirma" }
sections:
  - type: rows
    h: "Sitenizle ilgili kararları sağlam sayılarla verin"
    p: "Kişilerin, kurumların ve kuruluşların web siteleri için geliştirildi. Panel düz bir dille konuşur, okumak için uzman olmanız gerekmez."
    cols: 3
    items:
      - { h: "Kaç gerçek kişi geldi?", d: "Seçtiğiniz dönemin yanıtı ilk satırda yazar. Robotlar ve kendi ziyaretleriniz bu sayıya katılmaz." }
      - { h: "Nereden geldiler?", d: "Google, sosyal medya, yapay zeka sohbetleri veya başka bir sitedeki bağlantı. Ülke ve biliniyorsa şehir de görünür." }
      - { h: "Neye baktılar?", d: "Hangi sayfaları açtıklarını ve her sayfada ortalama ne kadar kaldıklarını görürsünüz." }
  - type: who
    tone: dark
    id: ayirma
    h: "İnsan mı, robot mu?"
    p: "Stratum Analiz her ziyaretçinin bıraktığı izleri birlikte değerlendirir. Bir ziyaretçi seçin, karara nasıl vardığını görün."
    pick: "Örnek ziyaretçiler"
    robot: "Robot"
    unsure: "Belirsiz"
    person: "Gerçek kişi"
    visitors:
      - n: "Akşam gelen okuyucu"
        d: "Dört sayfa açtı, iki dakika kaldı"
        r: person
        p: 88
        a: "Kanıtların hepsi aynı yönü gösteriyor, ziyaretçi sayıya eklenir."
        e: [{ ok: true, t: "Google üzerinden geldi" }, { ok: true, t: "Dört sayfa arasında gezdi" }, { ok: true, t: "Sayfalarda iki dakika etkin kaldı" }, { ok: true, t: "Fare veya dokunma hareketi var" }]
      - n: "Bir bakıp çıkan"
        d: "Tek sayfa açtı, hemen gitti"
        r: unsure
        p: 50
        a: "Kanıt yetmediği için sayıya katılmaz, ayrı listede görünür."
        e: [{ ok: true, t: "Dokunma hareketi var" }, { ok: true, t: "Saat dilimi bulunduğu ülkeyle uyuyor" }, { ok: false, t: "Tek sayfa açıp hemen gitti" }]
      - n: "Tarayıcı kılığındaki program"
        d: "Kendini Chrome olarak tanıttı"
        r: robot
        p: 14
        a: "Tarayıcı gibi görünse de insan izi bırakmamış, sayılmaz."
        e: [{ ok: false, t: "Bağlantısı bir veri merkezinden" }, { ok: false, t: "Hiç fare, dokunma veya klavye hareketi yok" }, { ok: false, t: "Ekran boyutu otomatik tarayıcıların varsayılanı" }, { ok: false, t: "Tek sayfa açıp hemen gitti" }]
      - n: "Açık arayan program"
        d: "Bir dakikada onlarca adres denedi"
        r: robot
        p: 4
        a: "Sitenizi okumaya değil, zayıf noktasını bulmaya gelmiş. Robot listesine yazılır."
        e: [{ ok: false, t: "Var olmayan yönetim sayfalarını istedi" }, { ok: false, t: "Siteye adıyla değil, sunucunun IP adresiyle geldi" }, { ok: false, t: "Sayfanın görünüm dosyalarını hiç yüklemedi" }]
  - type: split
    h: "Kararın nedenini de görürsünüz"
    p: "Bir ziyaretçiye tıkladığınızda onu gerçek kişi, belirsiz veya robot yapan nedenler tek tek açılır. Ekranlar örnek verilerle hazırlanmıştır."
    points:
      - "Hangi sayfayı ne zaman açtığı ve ne kadar kaldığı sırayla görünür."
      - "Karara katılmıyorsanız tek tıkla değiştirir, tanıdığınız ziyaretçiye ad verirsiniz."
      - "Paneli açan tarayıcılar kendiliğinden \"Biz\" grubuna alınır."
    img: "analytics/visitor.webp"
    alt: "Bir ziyaretçinin ayrıntısı: gerçek kişi sayılmasının nedenleri ve açtığı sayfalar"
  - type: wide
    tone: tint
    h: "Her ziyaretçi, okunabilir tek satırda"
    p: "Nereden geldi, ne yaptı, ne zaman geldi ve neden bu grupta. Listeyi ülkeye, kaynağa veya ağa göre arayabilirsiniz."
    img: "analytics/visitors.webp"
    alt: "Ziyaretçi listesi: kim, nereden geldi, ne yaptı, son gelişi ve neden bu grupta sütunları"
  - type: rows
    h: "Kayıtlar sizde kalır"
    items:
      - { h: "Kendi sunucunuzda çalışır", d: "Ziyaretçi kayıtları sitenizin sunucusunda tutulur. Bir reklam ağına veya bize gönderilmez." }
      - { h: "Adresler gizli görünür", d: "Panelde IP adresleri kısaltılmış açılır. Tamamını görmek ayrı bir seçimdir." }
      - { h: "Süresi dolan silinir", d: "Adres düzeyindeki kayıtlar 180 gün, robot kayıtları 15 gün saklanır. Sonrasında yalnızca günlük sayılar kalır." }
      - { h: "Verinizi alabilirsiniz", d: "Seçtiğiniz dönemin verilerini panelden dosya olarak indirirsiniz." }
  - type: steps
    tone: dark
    h: "Sitenizde nasıl başlar?"
    steps:
      - { h: "Bize yazın", d: "Sitenizin adresini, nerede barındırıldığını ve neyi görmek istediğinizi iletin." }
      - { h: "Birlikte inceleyelim", d: "Sunucunuzun uygunluğuna ve çerez bildiriminize bakar, kapsamı netleştiririz." }
      - { h: "Kurup teslim edelim", d: "Paneli sunucunuza kurar, sitenize göre uyarlar ve nasıl okunacağını gösteririz." }
  - type: faq
    h: "Sık sorulanlar"
    items:
      - { q: "Stratum Analiz'i nasıl edinebilirim?", a: "Kurulum her siteye göre yapılır. [Bizimle iletişime geçin](/tr/company/contact/), ihtiyacınızı birlikte belirleyelim." }
      - { q: "Google Analytics kullanıyorum, yerine mi geçer?", a: "İkisi birlikte de çalışabilir. Stratum Analiz'in odağı, sunucunuza gelen herkesi görüp gerçek kişileri robotlardan ayırmaktır. Reklam kampanyası ölçümü için kullandığınız araçları bırakmanız gerekmez." }
      - { q: "Sitemin nasıl bir altyapıda olması gerekir?", a: "Panel, sitenizin çalıştığı sunucuya kurulur ve sunucunun erişim kayıtlarını okur. Paylaşımlı barındırmada bu her zaman mümkün olmaz. Ne kullandığınızı yazın, uygun olup olmadığını söyleyelim." }
      - { q: "Ziyaretçilerime bilgi vermem gerekir mi?", a: "Evet. IP adresi ve tarayıcı bilgisi kişisel veri sayılabilir. Aydınlatma metninize ve çerez bildiriminize eklenecekleri kurulumda birlikte belirleriz, son hali için hukuk danışmanınıza başvurun." }
      - { q: "Sayılar kesin mi?", a: "Hiçbir araç bir ziyaretçinin insan olduğunu kesin olarak kanıtlayamaz. Bu yüzden kararın nedenini gösterir, emin olunmayanları \"Belirsiz\" grubunda ayrı tutarız." }
---
