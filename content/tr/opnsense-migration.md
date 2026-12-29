---
title: "OPNsense'ten geçiş"
h1: "OPNsense'ten geçin, kurallarınız sizinle gelsin"
seo_title: "OPNsense'ten Geçiş: config.xml ile Kuralları ve OpenVPN'i Taşıma"
description: "OPNsense config.xml dosyanızı Stratum FW'ye aktarın: arayüzler, kurallar, NAT, DHCP, DNS ve OpenVPN. Nelerin taşınmadığı ve geri dönüş planı."
lead: "OPNsense'ten indirdiğiniz config.xml dosyasını yükler, sonucu önce ekranda görürsünüz. OpenVPN kullanıcılarınızın bilgisayarındaki profil değişmez."
url: "/tr/opnsense-gecisi/"
aliases:
  - "/tr/resources/documentation/opnsense-migration/"
translationKey: "opnsense-migration-page"
actions:
  - { t: "Stratum FW'yi indirin", u: "/download/" }
  - { t: "Geçişi birlikte yapalım", u: "/company/contact/" }
sections:
  - type: table
    h: "Neler taşınır?"
    th: ["Ayar", "Nasıl gelir?"]
    rows:
      - ["Arayüzler ve VLAN'lar", "Yeni cihazın portlarına eşleştirilir. Sabit adres, DHCP ve PPPoE (kullanıcı adı ve parolasıyla)."]
      - ["Güvenlik duvarı kuralları", "Yeni ve eski kural modeli. Ağ geçidi seçili kurallar aynı hattan çıkmaya devam eder."]
      - ["Port yönlendirme ve giden NAT", "Yönlendirmenin kaynağı, ona izin veren WAN kuralından alınır."]
      - ["Takma adlar", "Adres, ağ ve portlar. Alan adları ve ülke listeleri de çevrilir."]
      - ["DHCP ve DNS", "Dağıtım aralıkları, sabit adresler, host ve domain kayıtları."]
      - ["Ağ geçitleri, sanal IP'ler ve rotalar", "Hat öncelikleri ve izleme adresleriyle birlikte."]
      - ["OpenVPN (isteğe bağlı)", "Sertifikalar, TLS anahtarı ve VPN kullanıcıları parolalarıyla gelir."]
  - type: steps
    tone: dark
    h: "Geçiş nasıl yapılır?"
    steps:
      - { h: "Dosyayı indirin", d: "OPNsense'te **System > Configuration > Backups** sayfasından yapılandırmayı şifrelemeden indirin. İçinde gizli anahtarlar vardır, güvenli bir yerde tutun." }
      - { h: "Yükleyin ve eşleştirin", d: "Stratum FW'de **System > Backup > Import from OPNsense** sayfasında dosyayı seçin. Eski portların yeni cihazda hangi porta denk geldiğini belirleyin." }
      - { h: "Önizleyin, sonra uygulayın", d: "Neyin taşındığını, neyin değiştiğini ve neyin taşınmadığını okuyun. **Apply** demeden hiçbir şey değişmez." }
  - type: cols
    tone: tint
    h: "Taşınmayanları baştan bilin"
    p: "Önizleme raporu bunları sizin dosyanız için tek tek yazar."
    cols:
      - { h: "Yeniden kurulur", l: ["IPsec ve WireGuard tünelleri", "Captive portal", "Panel kullanıcıları", "LAGG ve köprüler", "Eklentiler"] }
      - { h: "Kapalı gelir", l: ["Zamanlamalı kurallar: zamanlamayı ekleyip açarsınız", "Hiçbir kuralın izin vermediği port yönlendirmeleri"] }
      - { h: "Dışarıda kalır", l: ["IPv6 kuralları", "\"out\" yönlü kurallar", "Kaynak portu yazılı kurallar", "Tek kuralda birden fazla arayüz"] }
  - type: rows
    cols: 3
    h: "Kesintiyi kısa, geri dönüşü açık tutun"
    items:
      - { h: "Önce masada hazırlayın", d: "Yeni cihazı ağa takmadan kurun, içe aktarın ve kuralları eskisiyle karşılaştırın." }
      - { h: "Sakin bir saatte kabloları taşıyın", d: "İnternet, DHCP, DNS, port yönlendirmeleri ve bir VPN bağlantısını deneyin." }
      - { h: "Eski cihazı saklayın", d: "Birkaç gün olduğu gibi dursun. Sorun çıkarsa kabloları geri takmanız yeterli." }
  - type: faq
    tone: tint
    h: "Sık sorulanlar"
    items:
      - { q: "OpenVPN kullanıcılarıma yeni profil dağıtacak mıyım?", a: "Hayır. Yeni cihaz eski güvenlik duvarının adresini aldığında mevcut profiller bağlanır. OPNsense'te iptal edilmiş sertifikalar varsa onları yeniden iptal etmeniz gerekir." }
      - { q: "Yalnızca güvenlik duvarı kurallarını taşıyabilir miyim?", a: "İçe aktarma arayüzleri, kuralları, NAT'ı, takma adları, DHCP'yi ve DNS'i birlikte getirir. Kurallar arayüzlere ve takma adlara bağlı olduğu için ayrı alınmaz." }
      - { q: "Yüklediğim config.xml saklanır mı?", a: "Hayır. Dosya yalnızca okunur, raporda parola veya anahtar görünmez." }
      - { q: "pfSense dosyasını da aktarabilir miyim?", a: "Hayır, içe aktarma yalnızca OPNsense içindir. pfSense ayarlarını elle girmeniz gerekir." }
      - { q: "OPNsense'te kalmam ne zaman daha doğru?", a: "Bütün kodu açık bir ürün, geniş eklenti seçimi veya iç ağlarda IPv6 gerekiyorsa. [Karşılaştırma sayfasında](/tr/compare/) ayrıntısı var." }
    more: [{ t: "Kılavuzdaki geçiş bölümü", u: "/manual/migrating-from-opnsense/" }]
---
