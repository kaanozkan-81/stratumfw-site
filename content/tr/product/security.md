---
title: "Ürün güvenliği"
h1: "Güvenlik duvarının kendisi nasıl korunuyor?"
seo_title: "Stratum FW Ürün Güvenliği ve Açık Bildirimi"
description: "Stratum FW'de imzalı güncellemeler, yönetim erişimi, iki aşamalı giriş, roller, yedeklerin şifrelenmesi ve güvenlik açığı bildirme adresi."
lead: "Ağınızın önüne koyduğunuz cihaza güvenmeniz gerekir. Güncellemelerin nasıl doğrulandığını, panele kimin girebildiğini ve bir açık bulursanız ne yapacağınızı burada anlatıyoruz."
translationKey: "product-security"
aliases: ["/tr/security/"]
sections:
  - type: rows
    h: "Yönetim erişimi"
    items:
      - { h: "İnternetten kapalı", d: "Kurulumda önerilen ayar, panelin WAN tarafından açılmamasıdır. Dışarıdan yönetim için VPN kullanırsınız.", u: "/manual/system-settings/" }
      - { h: "İki aşamalı giriş", d: "Telefonunuzdaki doğrulama uygulamasıyla çalışır. Kurtarma kodları bir kez gösterilir." }
      - { h: "Hatalı giriş engeli", d: "5 dakikada 5 yanlış parola giren adres 15 dakika engellenir. Değerleri değiştirebilirsiniz." }
      - { h: "Roller", d: "Yönetici, operatör ve salt okunur. Kişisel veri içeren sayfaları yalnızca yöneticiler açar.", u: "/manual/system-users/" }
  - type: rows
    tone: tint
    h: "Güncellemeler ve gizli bilgiler"
    items:
      - { h: "İmzalı paketler", d: "Çevrimiçi güncellemeler ve .sfu dosyaları imzalıdır. İmza ve sağlama toplamı kurulumdan önce denetlenir.", u: "/manual/system-update/" }
      - { h: "Anahtarlar ve parolalar", d: "Yalnızca root kullanıcısının okuyabildiği dosyalarda durur, kaydettikten sonra panelde bir daha gösterilmez." }
      - { h: "Yedekler", d: "AES-256 ile sizin parolanızla şifrelenir. Parola olmadan biz de açamayız.", u: "/manual/system-backup/" }
      - { h: "Stratum Central", d: "Bağlantıyı cihaz dışarı doğru açar. Komutlar imzalıdır, cihaz kabuk komutu kabul etmez.", u: "/manual/system-stratum-central/" }
  - type: rows
    h: "Kayıtlar kişisel veridir"
    p: "Traffic Log ve Web Activity, kimin nereye bağlandığını gösterir. İkisi de kapalı gelir."
    items:
      - { h: "Nerede durur?", d: "Kendi cihazınızın diskinde. İsterseniz kendi syslog sunucunuza gönderirsiniz." }
      - { h: "Ne kaydedilir?", d: "Bağlantının tarafları, zamanı ve miktarı. Paketlerin içeriği kaydedilmez." }
      - { h: "Kim görür?", d: "Yalnızca yöneticiler. Sayfanın her açılışı denetim günlüğüne yazılır." }
      - { h: "Sizin göreviniz", d: "Çalışanlarınızı bilgilendirmek ve saklama süresini yürürlükteki yasalara göre belirlemek." }
  - type: text
    id: "report"
    tone: dark
    h: "Güvenlik açığı bildirin"
    body: "Stratum FW'de, kurulum dosyalarında veya bu sitede bir açık bulursanız [security@stratumfw.com](mailto:security@stratumfw.com) adresine yazın. Etkilenen sürümü ve tekrarlama adımlarını eklemeniz yeterli. Düzeltme yayınlanana kadar ayrıntıları herkese açık paylaşmamanızı rica ederiz. Politikamız [security.txt](/.well-known/security.txt) dosyasında da duyurulur."
---
