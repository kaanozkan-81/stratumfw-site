---
title: "System > Settings"
seo_title: "10.1 System > Settings — Stratum FW Kullanım Kılavuzu"
description: "Stratum FW genel ayarları, yönetim erişimi, günlük ve bildirimler: SSH, giriş koruması, syslog, Telegram ve e-posta."
weight: 360
chapter_num: "10.1"
url: "/tr/manual/system-settings/"
aliases:
  - "/tr/manual/system-settings-general-access/"
  - "/tr/manual/09-01-system-settings-general-access/"
  - "/tr/manual/system-settings-logging-notifications/"
  - "/tr/manual/09-03-system-settings-logging-notifications/"
translationKey: "manual-system-settings"
---

| Sekme | İçinde ne var? |
| :--- | :--- |
| **General** | Cihaz adı, yerel alan adı, saat dilimi, giriş sayfası notu, açılış sesi |
| **Admin Access** | Panelin portu, kimlerin yönetebileceği, giriş koruması, SSH |
| **Firewall & NAT** | Engelleme davranışı, WAN korumaları, bağlantı sınırı, NAT reflection |
| **Logging** | Günlük boyutu, Traffic Log, uzak syslog sunucusu |
| **Notifications** | Telegram ve e-posta bildirimleri |
| **Networking** | Ağ kartı hızlandırma, işlemci gücü, ARP |
| **Tunables** | Gelişmiş sistem değerleri (sysctl) |
| **SNMP** | İzleme sistemleri için salt okunur erişim |
| **MCP** | Dışarıdaki yapay zeka araçları için salt okunur erişim |

### Admin Access

![Kimler yönetebilir?](/images/manual/v055/set-access.png)

- **Allow management from WAN** kapalı kalsın. Dışarıdan yönetmeniz gerekiyorsa VPN ile bağlanın. Yine de açacaksanız **Only from these addresses or networks** alanına kendi sabit adreslerinizi yazın.
- **Anti-lockout** açık kalsın. LAN'dan panele erişimi her durumda korur.
- SSH kullanıyorsanız **Key only** en güvenli seçimdir.

> **Dikkat:** WAN'dan yönetim açık ve adres listesi boşsa giriş sayfanız bütün internete görünür.

### Notifications

![Bildirilecek olaylar](/images/manual/v055/set-notify.png)

**Telegram:** @BotFather ile bir bot oluşturun, anahtarını yapıştırın, bota bir mesaj gönderin ve **Chat ID** alanını doldurun. **E-mail:** Posta sunucunuzun SMTP bilgilerini girin. İkisinde de **Send test message** ile deneyin.

### Logging

**Record every connection through the firewall** seçeneği [Traffic Log](/tr/manual/log-monitor-traffic-log/) sayfasını besler. Kayıtları uzun süre saklamanız gerekiyorsa bir syslog sunucusu tanımlayın.

### Firewall & NAT, Networking, Tunables

Bu sekmelerin bütün alanları [ayrı bir sayfada](/tr/manual/system-settings-firewall-networking-tunables/) anlatılır.

### SNMP ve MCP

**SNMP**; Zabbix, LibreNMS ve PRTG gibi izleme sistemlerinin güvenlik duvarını okumasını sağlar. **MCP**, Claude veya ChatGPT gibi bir yapay zeka aracının güvenlik duvarına soru sormasını sağlar. İkisi de yalnızca okur, hiçbir şeyi değiştiremez. Kurulum ve istemci örnekleri: [SNMP ve MCP](/tr/manual/system-settings-snmp-mcp/).

## Ayrıntılar

### Genel (General)

| Ayar | Anlamı |
| :--- | :--- |
| **Hostname** | Her sayfanın üst çubuğunda ve konsol menüsünde gösterilen sistem adı. Her güvenlik duvarına ayırt edici bir ad verin, örneğin `fw-office`. Varsayılan `stratum`. |
| **Local domain** | İç ağlarınızın yerel alan adı (varsayılan `lan`). Cihazlara `isim.<alanadı>` biçiminde ulaşılır. [**Services > DNS Resolver**](/tr/manual/services-dns-resolver/) altındaki ayarla aynıdır. |
| **Time zone** | Günlük kayıtları, grafikler ve zamanlamalar için kullanılan saat dilimi. Zaman sunucuları [**Services > NTP**](/tr/manual/services-ntp/) sayfasındadır. |
| **Sign-in notice** | Oturum açma ekranında gösterilecek yasal veya kurumsal bilgilendirme metni - örneğin *Yalnızca yetkili erişim. Tüm işlemler kayıt altına alınmaktadır.* En fazla 1000 karakter; istemiyorsanız boş bırakın. Kaydedildiğinde anında geçerli olur. |
| **Play a sound at start-up and shutdown** | Güvenlik duvarı açılışını tamamladığında dahili PC hoparlöründen (buzzer) kısa bir melodi, kapanırken veya yeniden başlarken ise kapanış versiyonunu çalar - sunucu odasında cihazın ayağa kalktığını duymak için kullanışlıdır. Melodiler: *Stratum*, *Classic beep*, *Chime (Westminster)*, *Ode to Joy*, *Für Elise*, *Arcade*. **Test** sesi tarayıcıda değil doğrudan güvenlik duvarı donanımında çalar. Hoparlörü olmayan cihazlar sessiz kalır. |

Sistem adı, yerel alan adı ve saat dilimi **Apply changes** sonrasında etkinleşir; sistem adı yeniden başlatma gerekmeden değişir.

#### Web paneli (Web panel)

| Ayar | Anlamı |
| :--- | :--- |
| **HTTPS port** | Varsayılan `443`. Değiştirildiğinde onay çubuğu yeni adresi gösterir. Diğer servislerin kullandığı portlar (DNS, DHCP, NTP ...) reddedilir. |
| **Sign out after inactivity** | Hareketsizlik sonrası otomatik oturum kapatma süresi: 15 veya 30 dakika, 1, 4 (varsayılan) veya 8 saat ya da 1 gün. Kendiliğinden yenilenen sayfalar (Dashboard gibi) kullanıcı etkinliği sayılmaz. Anında geçerli olur. |
| **Answer plain HTTP (port 80) with a redirect to the panel** | `http://firewall` isteklerini otomatik olarak `https://firewall` adresine yönlendirir. Varsayılan olarak açıktır. |

Panelin SSL/TLS sertifikası [**System > Certificates**](/tr/manual/system-certificates/) sayfasından yönetilir.

#### Güvenlik duvarını kimler yönetebilir? (Who may manage the firewall)

| Ayar | Anlamı |
| :--- | :--- |
| **From internal networks** | **All internal networks** - her arayüzün kendi güvenlik duvarı kuralları karar verir (varsayılan); veya **Only the selected interfaces** - güvenlik duvarı kuralları ne derse desin seçilmeyen diğer tüm arayüzlerden panele ve SSH servisine erişim reddedilir. Misafir ve IoT ağlarını yönetim panelinden kesin olarak uzak tutmak için bu seçeneği kullanın. |
| **Anti-lockout: always allow the panel and SSH from LAN** | LAN kurallarında hata yapsanız bile LAN ağından panele ve SSH'a erişimi koruyan en üst öncelikli kuraldır. Varsayılan olarak açıktır; kendi kurallarınızdan tamamen emin olana kadar açık bırakın. |
| **Allow management from WAN (the internet)** | Varsayılan olarak kapalıdır. |
| **Only from these addresses or networks** | WAN erişimi açıldığında bağlanmasına izin verilen IP adresleri veya ağlar (her satıra bir kayıt). **Şiddetle önerilir** - tüm internete açık bırakılan bir yönetim paneli dakikalar içinde taranmaya başlar. Daha güvenli yöntem: WAN erişimini kapalı tutup VPN üzerinden yönetin. |

Sayfa kullanılan aktif portları gösterir. VPN istemcileri panele VPN erişim ayarlarına göre (erişmelerine izin verilen yerel ağlar üzerinden) ulaşır.

#### Giriş koruması (Sign-in protection)

**Block an address after** *5* **failed sign-ins within** *5* **minutes, for** *15* **minutes** (varsayılan değerler; 3-20 deneme, 1-60 ve 1-1440 dakika aralığında ayarlanabilir). Hem web paneli girişlerine hem de MCP erişim jetonlarına uygulanır ve kaydedildiği anda devreye girer. Engellenen adresler Telegram veya e-posta ile bildirilebilir ([**Notifications**](/tr/manual/system-settings/), *An address was blocked after failed sign-ins* olayı).

Kullanıcılar ayrıca kendi hesaplarını iki aşamalı doğrulama (2FA) ile koruyabilir ([**System > Users**](/tr/manual/system-users/)).

#### SSH

| Ayar | Anlamı |
| :--- | :--- |
| **Enable SSH** | Ağ üzerinden `root` kullanıcısıyla konsol erişimi. Varsayılan olarak açıktır; giriş yaptıktan sonra [konsol menüsünü](/tr/manual/console-menu/) açmak için `stratum-menu` yazın. |
| **Port** | Varsayılan `22`. |
| **Sign in with** | **Password or key** (parola veya anahtar) ya da **Key only (recommended)** (yalnızca açık anahtar). |
| **Authorised public keys** | Her satıra bir açık anahtar - `id_ed25519.pub` (veya başka bir `.pub` dosyasının) içeriği. **Buraya kesinlikle özel anahtar (private key) yapıştırmayın.** |

SSH anahtarı kullanmak için: kendi bilgisayarınızda `ssh-keygen -t ed25519` çalıştırın, `~/.ssh/id_ed25519.pub` içeriğini buraya yapıştırıp kaydedin ve Apply ile etkinleştirin; `ssh root@<firewall>` bağlantısının anahtarla çalıştığını doğruladıktan sonra **Key only** moduna geçin.

- **WAN SSH taşma koruması:** WAN üzerinde SSH açıkken aynı anda **10'dan fazla** veya dakikada **8'den fazla** SSH bağlantısı açan bir dış IP adresi, diğer adresler etkilenmeksizin WAN üzerinde **bir saat boyunca (tüm portlarda)** engellenir.

**Save** düğmesi sayfadaki tüm bölümleri birlikte kaydeder.

#### Bu güvenlik duvarı üzerindeki günlükler

**Firewall log: start a new file at** *5* **MB and keep** *3* **old files** (sıkıştırılmış olarak). Doğrudan güvenlik duvarı üzerinde daha uzun geçmiş tutmak istiyorsanız her iki sayıyı da artırabilirsiniz; anlık disk kullanımı [Dashboard](/tr/manual/dashboard/) sayfasında gösterilir.

Günlükler [**Diagnostics > System Logs**](/tr/manual/diagnostics-system-logs/) ve [**Diagnostics > Firewall Log**](/tr/manual/diagnostics-firewall-log/) sayfalarından okunur.

#### Trafik Günlüğü (Traffic Log) etkinleştirme ve saklama süresi

[**Log & Monitor > Traffic Log**](/tr/manual/log-monitor-traffic-log/) özelliğini buradaki **System > Settings > Logging** bölümünden açabilirsiniz (etkinleştirilene kadar varsayılan olarak kapalıdır). Ayrıntılı bağlantı kayıtları belirlenen disk sınırı dahilinde varsayılan olarak **30 gün** boyunca (süre ayarlanabilir) tutulur; **saatlik ve günlük toplamlar** ise kalıcı olarak saklanır.

#### Günlükleri uzak bir syslog sunucusuna gönderme

Günlükleri uzun süreli saklayan bir NAS veya merkezi günlük sunucusu için - örneğin otel ve halka açık misafir ağlarında **yasal mevzuat gereği saklanması zorunlu kayıtlar** için - en fazla iki uzak syslog sunucusu tanımlanabilir.

Her sunucu için:

| Alan | Anlamı |
| :--- | :--- |
| **Server** | Sunucunun IP adresi veya alan adı. |
| **Port** | Varsayılan `514` (UDP). Hedef sunucu bu porttan syslog paketlerini kabul etmelidir. |
| **What to send** | **System** (tüm servisler, *notice* ve üzeri önem düzeyi); **Sign-ins** (panel, SSH, VPN girişleri); **Firewall log** (günlüklenen her paket); **DHCP and DNS** (IP kiralamaları ve DNS sorguları). |

**Send test message** düğmesi **Apply** öncesinde bile anında çalışır ve uzak sunucunun güvenlik duvarından syslog mesajı alabildiğini doğrular. Diğer ayarlar **Apply changes** ile etkinleşir.

Uzak sunucuda güvenlik duvarı paket kayıtları paket başına okunabilir tek satır halinde `filterlog` etiketiyle (`local5` tesisi), DHCP ve DNS kayıtları ise `local6` tesisiyle ulaşır. Güvenlik duvarının kendi yerel günlükleri de eskisi gibi tutulmaya devam eder.

> **İpucu - Captive Portal ve misafir ağları:** misafir ağlarında **Sign-ins**, **Firewall log** ve **DHCP and DNS** seçeneklerinin üçünü birlikte gönderin. Bu üçü birlikte hangi cihazın (IP ve MAC adresi) hangi saatte hangi IP adresini aldığını, portalda kimin oturum açtığını ve hangi bağlantıları kurduğunu eksiksiz kaydeder.

#### Telegram

1. Telegram uygulamasında **@BotFather** ile konuşun, yeni bir bot oluşturun (`/newbot`) ve verdiği **token** değerini kopyalayın.
2. Oluşturduğunuz bota kendi hesabınızdan bir kez herhangi bir mesaj gönderin (bir bot size ilk mesajı kendisi başlatamaz).
3. Örneğin **@userinfobot** üzerinden **Chat ID** numaranızı öğrenin. Grup bildirimleri için botu gruba ekleyin; grup kimlikleri `-100` ile başlar. Kanallar `@kanaladi` biçiminde yazılabilir.
4. **Send notifications with a Telegram bot** anahtarını açın, **Bot token** ve **Chat ID** alanlarını doldurun ve **Send test message** düğmesine tıklayın.

#### E-posta

| Alan | Anlamı |
| :--- | :--- |
| **Mail server (SMTP)**, **Port** | Örneğin `smtp.office365.com`, `587`. |
| **Security** | **STARTTLS (587)**, **TLS (465)** veya **None (25, local relay)**. |
| **User name**, **Password** | Sunucu kimlik doğrulaması istemiyorsa boş bırakın. |
| **Sender address**, **Recipients** | Gönderici adresi ve bir veya daha fazla alıcı adresi. |

**Send test message** ayarları anında sınar.

Telegram bot jetonu ve e-posta parolası yalnızca güvenlik duvarı üzerinde (`root` okuma izniyle) saklanır ve bir daha gösterilmez. Kayıtlı değeri korumak için alanı boş bırakın.

#### Bildirilecek olaylar (What to report)

| Olay | Varsayılan |
| :--- | :--- |
| Yeni bir yazılım güncellemesi mevcut | açık |
| Yapılandırma uygulama işlemi (Apply) başarısız oldu | açık |
| Değişiklikler otomatik geri alındı (konsolda onaylanmayan değişiklik) | açık |
| WAN bağlantısı koptu, tekrar geldi veya dış IP adresi değişti | açık |
| Hatalı giriş denemeleri sonrasında bir IP adresi engellendi | açık |
| Yönetim paneli sertifikasının dolmasına 21 günden az kaldı | açık |
| IP veya DNS engelleme listesi indirmeleri başarısız oldu | açık |
| Disk neredeyse doldu - varsayılan eşik **%90** | açık |
| İşlemci sıcaklığı yükseldi - varsayılan eşik **85 °C** | açık |
| Yüksek önem dereceli saldırı tespit (IDS) uyarıları (içeriden çıkan, iç sunuculara yönelen veya güvenlik duvarında açık bir porta gelen) | açık |
| ... güvenlik duvarında kapalı WAN portlarına gelen tarama uyarıları da dahil (zaten düşürülen paketler) | kapalı |
| Uzak sunucuya (SFTP veya SMB) otomatik yedekleme başarısız oldu | açık |
| DNS Security: bir cihaz virüslü görünüyor (uydurma adlar, DNS tüneli) | açık |
| DNS çözümleyici yanıt vermeyi kesti ve kendiliğinden yeniden başlatıldı | açık |
| High Availability: bu güvenlik duvarı MASTER veya BACKUP oldu | açık |

Güvenlik duvarı WAN durumunu, diski, sıcaklığı, sertifikayı, engelleme listelerini ve güncellemeleri her 5 dakikada bir denetler; başarısız Apply işlemleri, otomatik geri almalar ve engellenen girişler ise anında bildirilir. Aynı sorun bildirim yağmuru oluşturmamak için belirli bir aradan sonra tekrar hatırlatılır (disk ve engelleme listeleri günde bir, sıcaklık 6 saatte bir); WAN değişiklikleri ise her gerçekleştiğinde bildirilir.

**Save** düğmesi ayarları anında devreye alır.
