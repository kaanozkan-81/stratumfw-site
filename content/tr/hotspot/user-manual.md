---
title: "Stratum Hotspot Panel Kullanım Kılavuzu"
description: "https://hotspot.stratumfw.com adresindeki Stratum Hotspot yönetim panelinin tüm menüleri, ilk kurulum adımları ve Yönetici, Bayi, Müşteri rol yetkileri."
lead: "Panelin her menüsünün ne işe yaradığı, nasıl yapılandırıldığı ve Yönetici, Bayi, Müşteri rollerinin neleri yapabildiği aşağıda sırasıyla verilmiştir."
translationKey: "stratum-hotspot-manual"
chapter_num: "02"
weight: 2
---

Bu kılavuz, **[https://hotspot.stratumfw.com](https://hotspot.stratumfw.com)** adresindeki Stratum Hotspot yönetim panelini anlatır. Panelin her menüsünün ne işe yaradığı, nasıl yapılandırıldığı ve **Yönetici, Bayi, Müşteri** rollerinin neleri yapabildiği aşağıda sırasıyla verilmiştir.

## İçindekiler

1. Roller ve yetkiler
2. İlk kurulum akışı
3. Hotspot menüsü: Genel bakış, Anlık bağlılar, Kullanıcılar, Toplantı ve geçici bağlantı, Paketler, İzinli MAC listesi, Karşılama ekranı, Cihazlar, Kayıtlar
4. Yönetim menüsü: Müşteriler, Bayiler, Yönetici hesapları
5. Yetki tablosu
6. Genel kullanım notları

## 1. Roller ve yetkiler

Panelde üç rol vardır. Giriş yaptığınızda rolünüz ekranın sol altında e-posta adresinizin yanında görünür.

| Rol | Kimdir? | Neleri görür? |
| :--- | :--- | :--- |
| **Sistem yöneticisi** | Stratum ekibi | Tüm bayileri, müşterileri, cihazları ve hesapları. Her şeyi yönetir. |
| **Bayi** | Ürünü satan ortak | Yalnızca **kendi müşterilerini**. Başka bayilerin müşterilerine erişemez. |
| **Müşteri** | Hizmeti kullanan kurum (otel, lojman, işletme) | Yalnızca **kendi kurumunun** hotspot verilerini. *Yönetim* menüsü hiç görünmez. |

Temel kurallar:

- Bayi ve sistem yöneticisi müşteri adına **cihaz ve lokasyon tanımlar**. Müşteri kendi başına cihaz veya lokasyon ekleyemez, bu işlemler için bayisine veya Stratum ekibine başvurur.
- Bir müşteri yalnızca kendi verisini görür; başka bir müşterinin verisine erişim sunucu tarafında engellenir.
- Bayi, yalnızca bayi yöneticisi hesapları değil, kendi müşterileri için müşteri yöneticisi hesapları da açabilir. Sistem yöneticisi ve bayi hesaplarını yalnızca sistem yöneticisi açar.
- Herkese açık kayıt yoktur; tüm hesaplar yetkililerce oluşturulur.

## 2. İlk kurulum akışı

Yeni bir müşteri için sırasıyla şu adımlar izlenir. Adımlar 1–4 sistem yöneticisi veya bayi tarafından yapılır.

1. **Müşteriyi oluşturun:** *Yönetim → Müşteriler → + Yeni müşteri*. İsterseniz aynı pencerede müşterinin yönetici hesabını (e-posta ve parola) da oluşturun.
2. **Lokasyon ekleyin:** Müşteriyi *Yönet* ile açıp *Cihazlar* sayfasında *+ Lokasyon ekle* deyin (örneğin "Otel", "Lojman", "Şube").
3. **Cihazı ekleyin:** *+ Yeni cihaz* ile router veya güvenlik duvarını tanımlayın (ad, lokasyon, tür, cihazın internete çıkış IP adresi). Pencere kapanınca **Bağlantı bilgisi** açılır.
4. **Cihazı RADIUS'a bağlayın:** Bağlantı bilgisindeki RADIUS sunucusu, portlar (`1812` ve `1813`) ve paylaşılan parolayı cihazın RADIUS ayarına girin. Örnek (MikroTik RouterOS):
   ```routeros
   /radius add service=hotspot address=<RADIUS sunucusu> secret=<paylaşılan parola> authorization-port=1812 accounting-port=1813
   /ip hotspot profile set [find name=<hotspot profil adı>] use-radius=yes radius-accounting=yes
   ```
   Cihaz listesi değişiklikleri sunucuya en geç 30 saniyede yansır.
5. **Paketleri oluşturun:** *Paketler* sayfasında hız ve süre tanımlayın (müşteri de yapabilir).
6. **Karşılama ekranını özelleştirin ve cihaza yükleyin:** *Karşılama ekranı* sayfasından (müşteri de yapabilir).
7. **Kullanıcı veya geçici kod oluşturun** ve test edin: *Kullanıcılar* ve *Toplantı ve geçici bağlantı* sayfaları (müşteri de yapabilir).

## 3. Hotspot menüsü

Bu menü her üç rolde de görünür. Bayi ve sistem yöneticisi bir müşterinin sayfalarını görmek için önce *Yönetim → Müşteriler* listesinde **Yönet** düğmesine basarak müşteri seçer; üstteki başlıkta seçili müşterinin adı görünür. Müşteri hesabı zaten yalnızca kendi kurumunu görür.

### 3.1 Genel bakış

Seçili müşterinin son 24 saatlik özeti. Sayfa 30 saniyede bir kendiliğinden yenilenir.

- **Göstergeler:** Şu an bağlı kullanıcı sayısı; aktif geçici kod sayısı (kaçının bağlı olduğuyla birlikte); izinli MAC cihaz sayısı (kaçının engelli olduğuyla birlikte); son 24 saatteki başarılı ve başarısız giriş sayısı; cihaz sayısı (aktif / toplam).
- **Hızlı işlemler:** Geçici kod oluştur, yeni kullanıcı, paketler, izinli MAC listesi sayfalarına kısayollar.
- **Geçici bağlantı kodları:** En son kodlar ve bitiş zamanları.
- **Cihazlar:** Her cihazın lokasyonu, durumu ve son etkinliği (cihazdan en son ne zaman haber geldiği). Cihazın "son etkinlik" bilgisi uzun süre güncellenmiyorsa cihazın bağlantısını kontrol edin.
- **Son giriş denemeleri:** Zaman, kullanıcı, sonuç (başarılı / reddedildi) ve hangi cihazdan geldiği.

### 3.2 Anlık bağlılar

Şu anda hotspot ağına bağlı ve oturumu açık olan kullanıcılar listelenir; sayfa 30 saniyede bir yenilenir. Geçici kodla bağlananlar **Geçici**, MAC adresiyle (parolasız) bağlananlar **MAC** rozetiyle işaretlenir. Bir bağlantıyı panelden kesme özelliği sonraki sürümlerde eklenecektir.

### 3.3 Kullanıcılar

Misafirlerin Wi‑Fi girişinde kullandığı kullanıcı adı ve parola hesapları. Örneğin her otel odası veya her konuk için bir hesap.

- **Önkoşul:** En az bir paket olmalıdır. Paket yoksa sayfada "İlk adım: bir paket oluşturun" uyarısı görünür.
- **+ Yeni kullanıcı** ile şunlar girilir:
  - *Kullanıcı adı:* 3–64 karakter; harf, rakam ve `. _ @ -` kullanılabilir (örn. oda numarası).
  - *Parola:* Otomatik üretilir, isterseniz değiştirebilirsiniz (en az 4 karakter).
  - *Ad soyad / oda:* İsteğe bağlı açıklama.
  - *Paket:* Hız ve oturum süresini belirler.
  - *Lokasyon:* "Tüm lokasyonlar" veya belirli bir lokasyon.
  - *Geçerlilik:* Süresiz, 1 / 3 / 7 / 30 gün veya istediğiniz bir tarih.
- Oluşturma sonrası kullanıcı adı ve parola bir pencerede gösterilir; misafire iletebilirsiniz.
- **Satır işlemleri:** *Parola* (mevcut parolayı göster), *Sıfırla* (yeni parola üretir, eskisi geçersiz olur), *Devre dışı bırak / Etkinleştir* (hesabı silmeden girişi kapatır), *Sil*.
- Üstteki arama kutusu kullanıcı adı veya ad / oda bilgisine göre arar.

### 3.4 Toplantı ve geçici bağlantı

Misafir veya toplantı katılımcıları için kısa süreli giriş kodları. Süre dolunca kod kendiliğinden geçersiz olur; kullanıcı hesabı açmaya gerek kalmaz.

- **Hızlı kod:** Hız seçip (1–100 Mbps veya sınırsız, istenirse "Özel hız…") tek tıkla **1 saat, 2 saat, 4 saat veya 12 saatlik** tek bir kod üretirsiniz.
- **+ Çoklu / özel kod:** Süre (30 dakikadan 7 güne kadar), hız, **kod sayısı (en fazla 50)**, lokasyon ve isteğe bağlı etiket (örn. "Pazartesi yönetim toplantısı") belirleyerek birden çok kod üretirsiniz.
- Kod hem kullanıcı adı hem parola olarak girilir ve **aynı anda yalnızca tek cihazda** kullanılabilir. Bağlantı, kodun süresinden uzun sürmez.
- Oluşan kodlar kopyalanabilir veya **yazdırılabilir** (kesilip dağıtılabilir kartlar).
- *Oluşturulan kodlar* tablosunda hız, süre, bitiş zamanı ve durum görünür. Tek tek silebilir veya **Süresi dolanları temizle** ile toplu silebilirsiniz.

### 3.5 Paketler

Her paket bir **internet hızı** ve bir **oturum süresi** tanımlar. Kullanıcılar bir pakete bağlıdır.

- **+ Yeni paket:** Paket adı, indirme hızı (Mbps), yükleme hızı (Mbps) ve oturum süresi (sınırsız, 1 / 2 / 4 / 8 / 12 saat, 1 / 3 / 7 / 30 gün). Örnek: "Misafir – 10 Mbps – 24 saat".
- Oturum süresi dolunca kullanıcı yeniden giriş yapmak zorunda kalır.
- Bir paketi düzenlediğinizde değişiklik, o paketteki kullanıcıların **bir sonraki girişinde** geçerli olur; o an bağlı olanlar etkilenmez.
- Kullanıcısı olan bir paket silinemez. Önce kullanıcıları silin veya başka bir pakete taşıyın.

### 3.6 İzinli MAC listesi

MAC adresi, cihazın ağ kartına özgü benzersiz adrestir. Bu liste iki amaçla kullanılır:

- **İzinli:** Listedeki cihaz parola girmeden otomatik bağlanır (örn. yazıcı, TV, personel telefonu). İsteğe bağlı olarak bu cihazlara ayrı hız sınırı tanımlanabilir.
- **Engelli:** Listedeki cihaz hotspot'a giriş yapamaz.

Kullanımı:

- **+ Cihaz ekle:** Tür (izinli / engelli), MAC adresleri, açıklama, hız ve lokasyon seçilir. Aynı anda birden çok adres girilebilir; her satıra bir adres yazılır. `AA:BB:CC:DD:EE:FF`, `aa-bb-cc-dd-ee-ff`, `aabb.ccdd.eeff` ve ayraçsız biçimlerin hepsi kabul edilir ve otomatik düzeltilir. Zaten listede olan adresler atlanır.
- **Lokasyon:** Seçerseniz kayıt yalnızca o lokasyondaki cihazlarda geçerli olur; seçmezseniz tüm lokasyonlarda geçerlidir.
- Liste *Tümü / İzinli / Engelli* olarak süzülebilir, MAC veya açıklamaya göre aranabilir.
- **İpucu:** Telefonlarda "Özel / rastgele Wi‑Fi adresi" açıksa cihaz her ağda farklı bir MAC gösterir; bu durumda listeye eklenen adres tutmayabilir. Listeye eklenecek cihazlarda bu özelliği kapatın.

### 3.7 Karşılama ekranı

Misafirlerin Wi‑Fi'ye bağlanırken gördüğü **giriş sayfasıdır**. Soldan ayar yapılır, sağda telefon görünümünde **canlı önizleme** izlenir. Önizlemede giriş, bağlandı, durum, çıkış ve hata sayfaları ile dil seçilebilir.

- **Logo:** Varsayılan olarak Stratum logosu kullanılır. Kendi logonuzu yükleyebilirsiniz; istediğinizde Stratum logosuna dönersiniz.
- **Arka plan görseli:** İsteğe bağlı. Yoksa Stratum koyu teması kullanılır. Yatay ve yüksek çözünürlüklü fotoğraf iyi sonuç verir. Görsel yüklenince yazıların okunması için **karartma** oranı ayarlanabilir. Görseller yüklemeden önce otomatik küçültülür.
- **Ana renk:** Düğme, vurgu ve bağlantı rengi. "Stratum rengine dön" ile varsayılana dönülür.
- **Metinler:** Marka / işletme adı, başlık (boşsa her dilde hazır "hoş geldiniz" başlığı kullanılır), dil başına karşılama mesajı, yardım / iletişim bilgisi (örn. "Resepsiyon: dahili 100") ve kullanım şartları bağlantısı (doldurulursa "bağlanarak kabul etmiş olursunuz" notu görünür).
- **Diller:** Türkçe, English, Русский, Deutsch. Hangilerinin sunulacağını ve varsayılan dili (veya misafirin telefon dilini izleyen *Otomatik* seçeneğini) belirlersiniz. Misafir sayfanın üstünden dilediği dili seçebilir.
- **Cihaza gönder:** *Kaydet ve cihaz paketini indir (.zip)* düğmesi ayarları kaydeder ve MikroTik'e yüklenecek dosyaları zip olarak indirir. Cihaza yükleme adımları (*Cihaza nasıl yüklenir?* düğmesinde de anlatılır):
  1. Zip dosyasını indirip açın.
  2. Winbox'ta **Files** bölümünü açın.
  3. `login.html`, `alogin.html`, `status.html`, `logout.html`, `error.html` dosyalarını `flash/hotspot` klasörüne sürükleyin (eskilerin üzerine yazılır).
  4. `css/stratum.css` dosyasını `flash/hotspot/css`, `img` içindekileri `flash/hotspot/img` klasörüne yükleyin.
  5. `md5.js` dosyasına dokunmayın; cihazdaki dosya kullanılır.
  6. Telefonda gizli sekmeyle hotspot ağına bağlanıp yeni sayfayı deneyin.
- **Öneri:** Yüklemeden önce cihazdaki `flash/hotspot` klasörünün yedeğini alın. Logo veya metni değiştirdiğinizde paketi yeniden indirip yalnızca değişen dosyaları yükleyin.

### 3.8 Cihazlar

Hotspot yayını yapan router ve güvenlik duvarlarının tanımlandığı sayfadır. Sayfada iki bölüm vardır: **Cihazlar** ve **Lokasyonlar**.

**Müşteri hesabında:** Yalnızca kendi cihazları (ad, lokasyon, tür, cihaz IP, durum) salt okunur listelenir. Yeni cihaz veya lokasyon gerekirse bayiye ya da Stratum ekibine başvurulur.

**Bayi ve sistem yöneticisi hesabında:**

- **Lokasyonlar:** Müşterinin farklı yerlerini (otel, lojman, şube…) temsil eder. Lokasyon eklenir, yeniden adlandırılır, silinir. İçinde cihaz, kullanıcı veya MAC kaydı olan lokasyon silinemez.
- **+ Yeni cihaz:** Cihaz adı, lokasyon, cihaz türü ve **cihazın internete çıkış IP adresi** girilir. Bu, cihazın sunucuya görünen genel IP adresidir; cihazın bulunduğu ağdaki bir bilgisayardan öğrenilebilir. VPN tüneli kullanılıyorsa cihazın tünel IP adresi girilir. Her cihaz IP adresi sistemde tektir.
- **Bağlantı bilgisi:** Cihazın RADIUS ayarına girilecek bilgileri gösterir: RADIUS sunucusu, kimlik doğrulama portu (`1812`), hesap/oturum portu (`1813`) ve **paylaşılan parola**. Parolayı yalnızca cihaz yöneticisiyle paylaşın.
- **Paylaşılan parolayı yenile:** Yeni parola üretir. Cihazdaki RADIUS ayarı da güncellenene kadar o cihazdan gelen girişler reddedilir.
- **Düzenle:** Ad, lokasyon, tür veya IP adresi değiştirilir. IP değişikliği en geç 30 saniyede sunucuya yansır.
- **Devre dışı bırak / Etkinleştir:** Cihazı silmeden geçici olarak kapatır.
- **Sil:** Cihaz silinir; o cihazdan gelen girişler artık kabul edilmez. Geri alınamaz.

Bayi yalnızca kendi müşterilerinin cihazlarını yönetebilir.

### 3.9 Kayıtlar

Hotspot'a yapılan **giriş denemelerini** ve **oturum geçmişini** inceleme sayfasıdır.

- **Kayıt türü:** *Giriş denemeleri* (zaman, kullanıcı veya MAC, sonuç, cihaz) ve *Oturumlar* (başlangıç, bitiş, süre, kullanıcı veya MAC, cihaz; oturum açık, kapandı veya kapanış kaydı gelmemiş olabilir).
- **Cihaz süzgeci:** Bir cihaz adına tıklayarak yalnızca o cihazın kayıtlarını görürsünüz; *Tüm cihazlar* ile süzgeç kalkar. Aynı ada sahip cihazlarda lokasyon adı da gösterilir.
- **Zaman aralığı:** Son 24 saat, 7, 30, 90 gün veya özel tarih aralığı.
- **Arama:** Kullanıcı adı veya MAC; oturumlarda ayrıca IP adresi.
- **Giriş denemelerinde ek süzgeçler:** *Kullanıcı girişleri / MAC denemeleri / Tümü* ve *Başarılı / Reddedildi*. Oturumlarda *Tüm oturumlar / Açık / Kapanan*.
- **CSV olarak indir:** Görünen süzgeçlerle eşleşen kayıtları, Excel'de doğrudan açılan (noktalı virgülle ayrılmış, UTF‑8) dosya olarak indirir.
- Zamanlar tarayıcınızın saat dilimine göre gösterilir. Sayfa 100'er kayıt halinde sayfalanır.

## 4. Yönetim menüsü

**Yalnızca sistem yöneticisi ve bayide görünür; müşteri hesabında bu menü yoktur.**

### 4.1 Müşteriler

Hizmet verdiğiniz son kullanıcı kurumlar (otel, lojman, işletme…).

- **+ Yeni müşteri:** Müşteri adı ve kısa ad (küçük harf, rakam ve tire; sonradan değiştirilemez). İsteğe bağlı olarak müşterinin **yönetici hesabı** (e-posta ve en az 12 karakterlik parola) aynı pencerede açılır; parola yalnızca bir kez gösterilir, güvenli bir yolla müşteriye iletin.
- **Bayi bağlantısı (yalnızca sistem yöneticisi):** Müşteri bir bayi tarafından satıldıysa o bayi seçilir. Boş bırakırsanız müşteri doğrudan Stratum'a bağlı olur. Bayi hesabıyla açılan müşteriler otomatik olarak o bayiye bağlanır.
- **Yönet:** Müşterinin hotspot panelini açar (Genel bakış, Kullanıcılar, Paketler, Cihazlar vb.).
- **Düzenle:** Müşteri adı (ve sistem yöneticisi için bayi bağlantısı) değişir.
- **Askıya al / Etkinleştir:** Müşteriyi silmeden durdurur. Müşteri durumu "Askıda" olarak işaretlenir.
- **Sil:** Cihazı veya hotspot kullanıcısı olan müşteri silinemez; önce bunlar silinmelidir. Geçmiş kayıtlar nedeniyle silinemeyen müşteri için askıya alma önerilir.
- Listede her müşterinin yönetici hesabı ve (sistem yöneticisinde) satış kanalı görünür; bayiye veya doğrudan satışa göre süzülebilir.
- Bayi hesabı yalnızca kendi müşterilerini listeler.

### 4.2 Bayiler

**Yalnızca sistem yöneticisi görür.** Ürünü Stratum adına satan ortakların yönetildiği sayfadır. Bayi, kendi müşterilerini kendisi oluşturur ve yalnızca onları görür.

- **+ Yeni bayi:** Bayi adı, kısa ad (sonradan değiştirilemez), iletişim e-postası ve isteğe bağlı olarak bayi yönetici hesabı (e-posta ve en az 12 karakterlik parola).
- **Müşterileri:** Seçili bayiye bağlı müşterileri listeler.
- **Düzenle**, **Askıya al / Etkinleştir**, **Sil:** Müşterisi olan bayi silinemez; önce müşteriler silinmeli veya başka bayiye ya da doğrudan satışa aktarılmalıdır (müşteriyi düzenleyerek). Bayi silinince yönetici hesapları da silinir.
- Yönetici hesabı olmayan bayi listede uyarıyla gösterilir; hesap sonradan *Yönetici hesapları* sayfasından eklenebilir.

### 4.3 Yönetici hesapları

Panele giriş yapabilen tüm kullanıcılar: sistem yöneticileri, bayi yöneticileri ve müşteri yöneticileri.

- **Liste:** E-posta, rol, bağlı olduğu müşteri veya bayi, durum. Kendi hesabınız satırında "Bu sizin hesabınız" yazar; kendi hesabınızı bu sayfadan düzenleyemez, silemezsiniz.
- **+ Yeni hesap:** E-posta, rol, ilgili müşteri veya bayi ve parola (en az 12 karakter) girilir. Parola oluşturma sonrası yalnızca bir kez gösterilir.
  - *Müşteri yöneticisi:* Bayi ve sistem yöneticisi açabilir; seçilen müşterinin hotspot panelini yönetir.
  - *Bayi yöneticisi:* Yalnızca sistem yöneticisi açabilir.
  - *Sistem yöneticisi (tam yetki):* Yalnızca sistem yöneticisi açabilir. Bu hesap tüm müşteri ve bayileri görür, yönetir, hesap açar ve siler; bu yüzden dikkatle verilmelidir.
- **Düzenle:** E-posta değiştirilir; yeni parola girilirse parola değişir ve kullanıcının açık oturumları kapanır.
- **Devre dışı bırak / Etkinleştir** ve **Sil:** Hesap kapatılır veya kalıcı olarak silinir.
- Bayi, yalnızca kendi müşterilerinin hesaplarını görür ve yönetir.

## 5. Yetki tablosu

| İşlem | Müşteri | Bayi | Sistem yöneticisi |
| :--- | :---: | :---: | :---: |
| Genel bakış, Anlık bağlılar, Kayıtlar | ✔ | ✔ (kendi müşterileri) | ✔ |
| Kullanıcı, geçici kod, paket, MAC listesi yönetimi | ✔ | ✔ | ✔ |
| Karşılama ekranı özelleştirme | ✔ | ✔ | ✔ |
| Cihaz listesini görme | ✔ (salt okunur) | ✔ | ✔ |
| Cihaz ve lokasyon ekleme, düzenleme, silme | ✘ | ✔ (kendi müşterileri) | ✔ |
| Cihaz bağlantı bilgisini (paylaşılan parola) görme ve yenileme | ✘ | ✔ | ✔ |
| Müşteri oluşturma, düzenleme, askıya alma, silme | ✘ | ✔ (kendi müşterileri) | ✔ |
| Bayi oluşturma ve yönetme | ✘ | ✘ | ✔ |
| Müşteri yöneticisi hesabı açma | ✘ | ✔ (kendi müşterileri) | ✔ |
| Bayi ve sistem yöneticisi hesabı açma | ✘ | ✘ | ✔ |
| *Yönetim* menüsünü görme | ✘ | ✔ | ✔ |

## 6. Genel kullanım notları

- **Giriş ve oturum:** Giriş sayfasında e-posta ve parolanızla oturum açarsınız. Oturum 8 saat sonra kapanır. Art arda hatalı girişler geçici olarak engellenir.
- **Parola kuralları:** Panel hesapları için en az 12 karakter. Hotspot kullanıcılarının parolası en az 4 karakterdir ve otomatik üretilebilir.
- **Saatler:** Panel zamanları tarayıcınızın saat diliminde gösterir.
- **Silme ve geri alma:** Cihaz, kullanıcı, paket ve hesap silme işlemleri geri alınamaz. Geçici durdurma için *Devre dışı bırak* veya *Askıya al* seçeneklerini kullanın.
- **Denetim kaydı:** Giriş, hesap, cihaz ve lokasyon gibi yönetim işlemleri kimin ne zaman yaptığı bilgisiyle kaydedilir.
- **Yardım:** Panelle ilgili bir sorunda bayinize veya Stratum ekibine başvurun.
