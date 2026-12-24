---
title: "Kurulum ve ilk giriş"
seo_title: "02 Kurulum ve ilk giriş — Stratum FW Kullanım Kılavuzu"
description: "Stratum FW kurulumu: ISO veya IMG ile kurulum, ilk açılış sihirbazı, panele giriş ve cihazı devreye almadan önce yapılacaklar."
weight: 20
chapter_num: "02"
url: "/tr/manual/installation/"
aliases:
  - "/tr/resources/documentation/building-from-source/"
  - "/tr/resources/documentation/initial-configuration/"
  - "/tr/resources/documentation/installation/"
  - "/tr/manual/01-installation/"
  - "/tr/manual/03-installation/"
  - "/tr/manual/initial-configuration/"
  - "/tr/manual/02-initial-configuration/"
translationKey: "manual-01-installation"
---

## Neye ihtiyacınız var?

| Kaynak | En az | Önerilen |
| :--- | :--- | :--- |
| İşlemci | 64 bit x86 | AES-NI destekli bir işlemci (VPN daha hızlı çalışır) |
| Bellek | 2 GB | DNS listeleri ve Web Filter için 4 GB, Intrusion Detection için 8 GB ve üzeri |
| Disk | 8 GB | 32 GB ve üzeri SSD |
| Ağ portu | 1 | En az 2: biri internet (WAN), biri iç ağ (LAN) için |

Sanal makinede de çalışır: Proxmox, KVM, VMware ESXi, Hyper-V ve VirtualBox. Kuruluma başlamadan önce makineye en az iki ağ kartı ekleyin.

## Kurulum

1. [stratumfw.com](https://stratumfw.com/tr/download/) adresinden kurulum dosyasını indirin. Sanal makine için **ISO**, USB bellek için **IMG** dosyasını kullanın.
2. IMG dosyasını Rufus veya balenaEtcher ile USB belleğe yazın. Rufus sorarsa *DD image* seçin.
3. Makineyi bu bellekten açın ve **1) Install Stratum FW** seçeneğini seçin.
4. Kurulacak diski seçin ve onaylamak için `yes` yazın.
5. **root** parolasını belirleyin. Bu parola konsol ve SSH içindir, web panelinin parolası değildir.
6. Kurulum bitince belleği çıkarın ve makineyi yeniden başlatın.

> **Dikkat:** Seçtiğiniz diskteki bütün veriler silinir.

Ekran çıkışı olmayan cihazlar konsol portundan kurulur. Seri bağlantı ayarı 115200 baud, 8N1'dir.

## İlk açılış sihirbazı

İlk açılışta konsolda kısa bir sihirbaz çalışır:

1. **Portlar:** Hangi portun WAN, hangisinin LAN olacağını seçersiniz. Emin değilseniz `a` yazın, sorulduğunda kabloyu takın; sihirbaz portu kendisi bulur.
2. **Adresler:** WAN için DHCP veya sabit adres, LAN için güvenlik duvarının adresi. Önerilen LAN adresi `192.168.1.1/24` ve DHCP açıktır.
3. **WAN'dan yönetim:** Panelin internetten açılıp açılmayacağı. Önerilen yanıt **No**.
4. **Saat dilimi ve parola:** Son adımda web panelinin **admin** parolasını belirlersiniz.

Sihirbaz bitince panelin adresi ekranda yazar, örneğin `https://192.168.1.1/`.

## Panele giriş

LAN'a bağlı bir bilgisayarda bu adresi açın. Tarayıcı ilk seferde sertifika uyarısı verir, çünkü sertifikayı güvenlik duvarı kendisi üretmiştir. Gelişmiş seçeneklerden devam edin ve **admin** kullanıcısıyla girin.

![Oturum açma sayfası](/images/manual/v055/login.png)

Parola 5 dakika içinde 5 kez yanlış girilirse o adres 15 dakika engellenir. Bu değerleri **System > Settings > Admin Access** sayfasından değiştirebilirsiniz.

## İlk girişten sonra yapılacaklar

1. **İki aşamalı girişi açın.** Sağ üstte adınıza tıklayın, parolanızı yazın ve **Set up two-factor sign-in** düğmesine basın. QR kodunu telefonunuzdaki doğrulama uygulamasıyla okutun. Verilen kurtarma kodlarını saklayın, bir kez gösterilirler.
2. **Ad ve saat dilimini kontrol edin:** **System > Settings > General**.
3. **Bildirimleri kurun:** **System > Settings > Notifications**. Hat koptuğunda veya disk dolduğunda Telegram ya da e-posta ile haberiniz olur.
4. **Yedeklemeyi açın:** **System > Backup**. Yedekler şifrelenip NAS'ınıza veya sunucunuza kendiliğinden gönderilir.
5. **Güncelleme var mı bakın:** Dashboard'un sağ üstündeki güncelleme düğmesi.

![Hesabınız: parola ve iki aşamalı giriş](/images/manual/v055/account.png)

## Ayrıntılar

### İndirme ve doğrulama

Kurulum imajları, doğrulama özeti dosyasıyla (`SHA256SUMS-<sürüm>`) birlikte stratumfw.com [**İndir**](/tr/download/) sayfasında yayınlanır:

| Dosya | Kullanım amacı |
| :--- | :--- |
| `stratum-fw-<version>-amd64.iso` | Sanal makineler ve CD/DVD'den veya sunucu yönetim kartının (IPMI, iDRAC, iLO) bağladığı sanal ISO üzerinden açılan fiziksel makineler. |
| `stratum-fw-<version>-amd64.img` | Fiziksel makineler için USB bellek kurulumu. |

Her iki imaj da aynı sistemi içerir ve hem ekran + klavye ile **hem de** seri konsol üzerinden aynı anda çalışır (115200 baud, 8N1, birinci seri port). Ekran çıkışı olmayan cihazlar - çoğu donanım güvenlik duvarı kutusu - seri veya USB konsol kablosuyla konsol portu üzerinden kurulur. Kurulan güvenlik duvarı aynı konsol desteğini korur.

İndirilen dosyanın eksiksiz ve değiştirilmemiş olduğunu her zaman doğrulayın. Çıkan sonucu `SHA256SUMS-<version>` dosyasındaki (ve İndir sayfasındaki) ilgili satırla karşılaştırın:

```bash
# Linux
sha256sum stratum-fw-amd64.img

# macOS / FreeBSD
shasum -a 256 stratum-fw-amd64.img

# Windows (PowerShell)
Get-FileHash .\stratum-fw-amd64.img -Algorithm SHA256
```

Değerler uyuşmuyorsa dosyayı yeniden indirin. Özeti (checksum) eşleşmeyen bir imajdan asla kurulum yapmayın.

### USB belleğe yazdırma

Bellekteki tüm veriler silinir.

- **Windows, macOS, Linux:** **balenaEtcher** veya **Rufus** kullanın. Rufus sorarsa *DD image* (DD yansıması) kipini seçin.
- **Linux komut satırı** - `/dev/sdX` yerine kendi USB belleğinizin adını yazın (`lsblk` ile kontrol edin; yanlış aygıtı seçmek o diski siler):

```bash
sudo dd if=stratum-fw-amd64.img of=/dev/sdX bs=4M status=progress conv=fsync
```

- **macOS komut satırı** - belleği `diskutil list` ile bulun, ardından:

```bash
diskutil unmountDisk /dev/diskN
sudo dd if=stratum-fw-amd64.img of=/dev/rdiskN bs=4m
```

### Konsola bağlanma

- **Ekran ve klavye:** bunları bağlayın ve USB bellekten veya ISO'dan önyükleme yapın (önyükleme menüsü tuşu genellikle <kbd>F11</kbd>, <kbd>F12</kbd> veya <kbd>Esc</kbd>'dir; sunucularda yönetim kartı ISO dosyasını doğrudan bağlayabilir).
- **Seri konsol:** konsol kablosunu bağlayın ve **115200 baud, 8 veri biti, eşlik yok (no parity), 1 dur biti, akış denetimi yok (no flow control)** ayarlarıyla bir uçbirim açın:

```bash
# Linux / macOS (aygıt adı kabloya göre değişir)
screen /dev/ttyUSB0 115200
```

  Windows üzerinde PuTTY kullanın: bağlantı türü *Serial*, kablonun COM portu, hız `115200`.

### Kurulum aracı (Installer)

Makine **Welcome to Stratum FW** önyükleme menüsüyle açılır, birkaç saniye sonra kendiliğinden devam eder ve kurulum aracını başlatır:

```
==============================================================
  Stratum FW - Installer
==============================================================

  1) Install Stratum FW
  2) Shell
  3) Reboot
  4) Power off
```

**1) Install Stratum FW** seçeneğini seçin.

#### 1. Hedef diski seçin

Kurulum aracı bulduğu diskleri boyutu ve modeliyle listeler. Önyükleme yaptığınız USB bellek veya CD bu listede gösterilmez.

```
Available disks:
  1) ada0       128 GB  KINGSTON SA400S37128G
  2) da1         32 GB  SanDisk Ultra

Select target disk [1]:
```

Diskin numarasını yazıp <kbd>Enter</kbd> tuşuna basın. 8 GB'tan küçük diskler kabul edilmez.

#### 2. Onaylayın

```
  !!! ALL DATA ON ada0 (128 GB) WILL BE ERASED !!!
  Type 'yes' to continue:
```

Tam olarak `yes` yazın. Başka herhangi bir giriş diske dokunmadan menüye geri döner.

#### 3. root parolasını belirleyin

```
Root password (console and SSH, min. 8 characters):
Repeat password:
```

Bu parola sistemin SSH üzerinden oturum açmak için kullanılan `root` hesabına aittir. Web panelinin parolası **değildir** - web paneli parolası ilk açılıştaki kurulum sihirbazında belirlenir. Uzun, benzersiz bir parola seçin ve güvenle saklayın.

#### 4. Kurulum işlemi

Kurulum aracı bu aşamada kendi başına çalışır; internetten hiçbir şey indirilmez, tüm bileşenler doğrudan kurulum medyasından yüklenir:

```
Installing Stratum FW to ada0 (log: /tmp/stratum-install.log)

  Partitioning ada0                              ok
  Creating ZFS pool                              ok
  Installing FreeBSD base (offline)              ok
  Configuring system                             ok
  Installing Stratum FW packages                 ok
  Stratum system integration                     ok
  Setting root password                          ok
  Installing boot loaders (BIOS + UEFI)          ok
  Finalizing                                     ok

Installation complete. Remove the install media before rebooting.
Reboot now? [Y/n]:
```

İşlem birkaç dakika sürer. USB belleği çıkarın (veya sanal ISO medyasını ayırın), ardından yeniden başlatmak için <kbd>Enter</kbd> tuşuna basın.

Aynı anda yalnızca tek bir kurulum çalışabilir (hem ekran hem seri konsol açıksa ikinci konsol birincinin tamamlanmasını bekler). Disk bölümlendirme veya ZFS havuzu oluşturma dahil herhangi bir adım başarısız olursa kurulum tam o adımda durur, **Installation FAILED at:** başlığıyla nedenini ve günlük dosyasının son satırlarını gösterir, ardından menüye döner. Yeniden denemeden önce tüm günlüğü (`/tmp/stratum-install.log`) okumak için **2) Shell** seçeneğini kullanabilirsiniz. En sık karşılaşılan nedenler arızalı bir disk veya başka bir sistemin RAID ya da ZFS havuzu tarafından hâlâ kullanımda olan bir disktir.

#### Kurulum aracının oluşturduğu bölümler

| Bölüm (Partition) | Boyut | Amaç |
| :--- | :--- | :--- |
| `freebsd-boot` | 512 KB | Klasik BIOS makineler için önyükleme kodu |
| `efi` | 260 MB | UEFI makineler için önyükleyici |
| `freebsd-swap` | 2 GB | Takas (Swap) alanı |
| `freebsd-zfs` | kalan alan | Sıkıştırmalı `zroot` ZFS havuzu |

Disk hem BIOS hem de UEFI makinelerde önyükleme yapabilir. Sistem `zroot/ROOT/default` önyükleme ortamında yaşar; sonraki her güncelleme bunun yanına yeni bir önyükleme ortamı ekler (bkz. **System > Update** bölümü).

### İlk açılış: kurulum sihirbazı

İlk açılışta tüm konsollarda şu ekran görünür:

```
Welcome to Stratum FW

This wizard assigns network ports, sets IP addresses, WAN access
and the web panel administrator password.

Press Enter to start the setup wizard...
```

Kullandığınız konsolda <kbd>Enter</kbd> tuşuna basın. Makinede hem ekran hem seri konsol bağlıysa sihirbaz ilk <kbd>Enter</kbd> basılan konsolda çalışır; diğer konsol işlem tamamlanana kadar bekler.

#### Adım 1 - Arayüzleri atayın

Sihirbaz ağ portlarını MAC adresleri, hat (link) durumu ve hız bilgisiyle listeler:

```
 Port     MAC                Link         Media                   Assigned
 igb0     00:90:0b:aa:bb:01  active       Ethernet autoselect     
 igb1     00:90:0b:aa:bb:02  no carrier   Ethernet autoselect     
 igb2     00:90:0b:aa:bb:03  no carrier   Ethernet autoselect     

WAN interface (name or 'a' for auto-detect):
```

Her rol için port adını yazın veya sihirbazın otomatik bulması için `a` girin: kablo takılıysa çıkarın ve 30 saniye içinde yeniden takın; bağlantısı aktifleşen port otomatik seçilir.

| Rol | Zorunlu mu | Açıklama |
| :--- | :--- | :--- |
| **WAN** | evet | İnternet tarafı: modeme, servis sağlayıcı yönlendiricisine veya üst ağa bakan port. |
| **LAN** | hayır (atlamak için <kbd>Enter</kbd>) | İç ağınız. Web paneline buradan erişilir. |
| **OPT1**, **OPT2** ... | hayır | Ek ağlar (misafir, sunucular, kameralar vb.) veya ikinci bir internet hattı. İsim yazmadan <kbd>Enter</kbd> tuşuna basana kadar sihirbaz sormaya devam eder. |

> **Uyarı:** LAN atanmazsa WAN üzerinden yönetim erişimini açana kadar güvenlik duvarı yalnızca konsoldan yönetilebilir. Özel bir nedeniniz yoksa mutlaka bir LAN atayın.

Sihirbaz yapılan atamayı gösterir ve **Proceed?** diye sorar; `y` yazın (veya doğrudan <kbd>Enter</kbd> tuşuna basın).

Tüm bu atamaları daha sonra değiştirebilirsiniz: ek portlar ve VLAN'lar panelde **Interfaces > Interfaces & VLANs** altından eklenir.

#### Adım 2 - IP adresleri

Sihirbaz sırayla atanan her arayüz için adres ayarlarını sorar.

**WAN**

```
Configure WAN IPv4 via DHCP? [Y/n]:
```

- WAN adresini otomatik alıyorsa (yönlendirici kipindeki modem, servis sağlayıcı yönlendiricisi veya kurumsal üst ağ) varsayılan **Yes** seçeneğini kullanın.
- Sabit IP adresi için **No** seçin: adresi önek uzunluğuyla birlikte girin (örneğin `203.0.113.10/29`), ardından aynı ağ içinde yer alan ağ geçidini (gateway) yazın.

PPPoE bağlantısı (köprü kipindeki fiber veya DSL modemden doğrudan bağlantı) bu adımda ayarlanmaz: şimdilik DHCP seçin ve kurulum sonrasında panelde (**Interfaces > Interfaces & VLANs** altından WAN arayüzünde) PPPoE olarak yapılandırın.

**LAN ve OPT arayüzleri**

```
LAN IPv4 address with prefix (e.g. 192.168.1.1/24) [192.168.1.1/24]:
Enable DHCP server on LAN? [Y/n]:
DHCP range start [192.168.1.100]:
DHCP range end [192.168.1.199]:
```

- Girilen adres, güvenlik duvarının o ağdaki kendi adresi ve ağdaki cihazların varsayılan ağ geçididir. LAN için `192.168.1.1/24` önerilir; bu alt ağ üst tarafta zaten kullanılıyorsa (örneğin WAN tarafındaki servis sağlayıcı modeminde) `10.10.10.1/24` gibi farklı bir ağ seçin.
- DHCP sunucusu ağdaki cihazlara otomatik IP adresi dağıtır. LAN için açık, OPT arayüzleri için kapalı olarak önerilir. Dağıtım aralığı ilgili alt ağın içinde olmalı ve güvenlik duvarının kendi IP adresini içermemelidir.

#### Adım 3 - WAN üzerinden yönetim erişimi

```
Management access from WAN
Allows the web panel (HTTPS) and SSH to be reached from the WAN side.
Recommended: No - manage the firewall from LAN.
Allow web panel and SSH access from WAN? [y/N]:
```

Güvenlik duvarı bir laboratuvar ortamında veya başka bir güvenlik duvarının arkasında LAN olmadan çalışmıyorsa **No** yanıtını verin. İhtiyaç duyarsanız daha sonra **System > Settings > Admin Access** altından (yalnızca belirlediğiniz IP adresleriyle sınırlandırarak) veya konsol menüsünden açabilirsiniz.

#### Adım 4 - Saat dilimi

```
Timezone or part of a name [Europe/Istanbul]:
```

Saat dilimini veya şehir adının bir kısmını (`berlin`, `new_york`, `istanbul`) yazın; birden fazla eşleşme varsa sihirbaz bunları listeler. Günlükler, zamanlamalar ve raporlar bu saat dilimini kullanır.

#### Adım 5 - Web paneli yöneticisi

```
Web panel administrator
New password for 'admin' (min. 10 characters):
Repeat password:
```

Bu parola, **Administrator** rolüne sahip `admin` panel kullanıcısının parolasıdır. Ek kullanıcılar daha sonra panel üzerinden (**System > Users**) eklenir.

#### Adım 6 - Uygulama ve onaylama

Sihirbaz ayarları uygular ve onayınızı ister: yapılandırma önce denetlenir, etkinleştirilir ve kalıcı olması için size 120 saniye süre tanınır:

```
New settings are active. If you do not answer within 120 seconds they are reverted automatically.
Keep the new settings? (n restores the previous settings) [Y/n]:
```

Ayarları korumak için <kbd>Enter</kbd> tuşuna basın. Ön denetim başarısız olursa hiçbir şey değiştirilmez ve sihirbaz nedenlerini listeler; [konsol menüsüyle](/tr/manual/console-menu/) düzeltip yeniden deneyebilirsiniz.

### Oturum açma

LAN üzerindeki bir bilgisayardan konsolda **Web panel** olarak gösterilen adresi açın; örneğin `https://192.168.1.1/`.

**Sertifika uyarısı.** Yeni bir kurulumda panel, güvenlik duvarının kendi kendine ürettiği bir sertifikayı kullanır; bu nedenle tarayıcı *Bağlantınız gizli değil* (*Your connection is not private*) benzeri bir uyarı gösterir. Bu beklenen bir durumdur: *Gelişmiş* (*Advanced*) seçeneğine tıklayıp adrese devam edin. Daha sonra **System > Certificates** altından kendi sertifikanızı yüklediğinizde (veya tarayıcınıza bu sertifikaya güvenmesini söylediğinizde) uyarı ortadan kalkar.

Kurulum sihirbazında belirlediğiniz parolayla `admin` kullanıcısı olarak oturum açın.

- **Invalid username or password.** Kullanıcı adı veya parola hatalıdır. Kullanıcı adları büyük/küçük harfe duyarlıdır.
- **Too many failed attempts from this address. Try again later.** Giriş koruması IP adresinizi geçici olarak engellemiştir: varsayılan olarak 5 dakika içinde yapılan 5 başarısız deneme ilgili adresi 15 dakika boyunca engeller. Sürenin dolmasını bekleyin veya başka bir bilgisayardan **System > Settings > Admin Access** sayfasına girerek engeli kaldırın. Engellemeler bildirim olarak da gönderilebilir.
- Kullanıcı için iki aşamalı giriş açıksa ikinci bir ekran kimlik doğrulama uygulamasındaki **Code** değerini sorar.

**System > Settings > General > Sign-in notice** altında tanımlanan metin (örneğin bir yasal uyarı metni) oturum açma sayfasında gösterilir.

### Her şeyin çalıştığını kontrol edin

1. **LAN üzerindeki bir bilgisayardan:** bilgisayar DHCP aralığından bir IP adresi almalı, ağ geçidi ve DNS sunucusu olarak güvenlik duvarını görmelidir. Birkaç web sitesi açarak bağlantıyı deneyin.
2. **Dashboard'da:** WAN kartı hattı *up* göstermelidir.
3. **Güvenlik duvarı üzerinden:** **Diagnostics > Ping / Traceroute / DNS** sayfasından `1.1.1.1` adresine ping atın (hat erişimi) ve `stratumfw.com` gibi bir alan adını sorgulayın (DNS çözümleme).
4. **Sistem saati:** [**Diagnostics > System Logs**](/tr/manual/diagnostics-system-logs/) içindeki zaman damgalarının kendi saatinizle eşleştiğini doğrulayın. Yanlış sistem saati sertifikaları, iki aşamalı giriş kodlarını ve günlük kayıtlarını bozar.

LAN tarafında internet yoksa: önce [**Interfaces > Interfaces & VLANs**](/tr/manual/interfaces-assignments/) sayfasından WAN adresini, ardından engellenen paketler için [**Diagnostics > Firewall Log**](/tr/manual/diagnostics-firewall-log/) kaydını ve son olarak tanılama sayfasındaki DNS sorgusunu kontrol edin. [**Sorun giderme**](/tr/manual/troubleshooting/) bölümü bu adımları sırasıyla açıklar.

### Güvenlik duvarını devreye almadan önce

Kısa bir kontrol listesi - her maddenin kendi ayrıntılı bölümü vardır:

| | Madde | İlgili Sayfa |
| :--- | :--- | :--- |
| ☐ | Her yönetici için iki aşamalı giriş (2FA) | [**Your account**](/tr/manual/system-users/) |
| ☐ | Güvenlik duvarını yöneten her kişi için ayrı kişisel hesap - ortak `admin` parolası kullanmama | [**System > Users**](/tr/manual/system-users/) |
| ☐ | En güncel sürümü yükleme | [**System > Update**](/tr/manual/system-update/) |
| ☐ | Manuel yedek indirme ve kendi sunucunuza otomatik şifreli yedekleme kurma | [**System > Backup**](/tr/manual/system-backup/) |
| ☐ | Telegram veya e-posta bildirimlerini ayarlama (WAN düşmesi, başarısız yedekleme, engellenen girişler vb.) | [**System > Settings > Notifications**](/tr/manual/system-settings/) |
| ☐ | Panele ve SSH'a kimlerin ulaşabileceğini sınırlandırma; SSH erişimini yalnızca anahtar tabanlı yapma | [**System > Settings > Admin Access**](/tr/manual/system-settings/) |
| ☐ | Her iç ağ için "her yere izin ver" yerine yalnızca ulaşması gereken hedeflere izin veren kurallar yazma | [**Firewall > Rules**](/tr/manual/firewall-rules/) |
| ☐ | Panel için kendi sertifikanızı yükleme (isteğe bağlı) | [**System > Certificates**](/tr/manual/system-certificates/) |

### Stratum FW Cloud Edition (Bulut Sürümü)

Bulut veri merkezi platformları ([**PlusClouds**](/tr/plusclouds/) dahil) için geliştirilen **Stratum FW Cloud Edition**, kendi kurulum imajı (`stratum-fw-cloud-<version>-amd64.iso`) ve kendi imzalı güncelleme kanalıyla dağıtılır (standart sürüm Cloud Edition paketlerini hiçbir zaman almaz; her iki kanal aynı sürüm takvimini taşır):

- **Sorularsız otonom kurulum:** Cloud ISO ile açılan sanal makine 10 saniyelik geri sayımın ardından (<kbd>Enter</kbd> tuşu bunun yerine kurulum menüsünü açar) kendisini ilk diske kurar ve doğrudan kurulu sisteme yeniden başlar. Üzerinde zaten Stratum FW bulunan bir disk hiçbir zaman ezilmez ve ilk açılış sihirbazı çalıştırılmaz.
- **Her açılışta yapılandırma diskinden otomatik kurulum (`cidata`):** Güvenlik duvarı açılışta bulut platformunun yapılandırma diskini (`cidata`, `pc-meta-data.json`) okur ve ağ kartlarını MAC adresleriyle eşleştirir: genel ağ **WAN (DHCP)** olur, özel ağlar ise platformun verdiği IP adresi, önek, MTU ve otomatik DHCP sunucusuyla **LAN / OPT** olarak yapılandırılır; sistem adı (`hostname`) ve `admin` parolası platformla eşitlenir. Yalnızca platform tarafında değişen ayarlar uygulanır; müşterinin kendi kuralları, NAT, VPN ve DHCP özelleştirmeleri asla ezilmez ve başlangıç süreci DHCP/DNS servislerini bekletmeden saniyeler içinde tamamlanır.
- **İlk açılışta WAN üzerinden web paneli ve SSH:** Cloud Edition ilk kez açıldığında web paneli WAN üzerinden erişilebilirdir ve **SSH servisi WAN port `22` üzerinde `root` kullanıcısı için** platformun parolası ve platformun SSH açık anahtarları eklenmiş olarak açıktır; erişimi kısıtladığınızda veya kapattığınızda tercihiniz kalıcı olarak korunur.
- **Platform ajanı ve 22 JSON işlemi (`plusclouds-agent`):** Bulut platformu, panele giriş yapmadan JSON girdi/çıktılı 22 `stratum.*` işlemiyle cihazı yönetir (durum, senkronizasyon, güvenlik duvarı kuralları, port yönlendirmeleri, DHCP ve statik eşleştirmeler, sertifikalı ve `.ovpn` profilli OpenVPN kullanıcıları, WAN panel erişimi ve parola yönetimi). Geçersiz istekler hiçbir ayarı değiştirmez; parolalar ve anahtarlar asla günlüğe yazılmaz. `plusclouds-agent` paketi (`github.com/kaanozkan-81/stratum.agent`) açılışta otomatik başlar, durursa 30 saniye sonra yeniden başlar ve günlükleri her gün döndürülür.
- **Şablon (template) imaj mühürleme:** Bir sanal makineyi bulut şablonuna dönüştürmeden önce çalıştırılan `stratum-cloud seal --yes --poweroff` komutu makineye özgü tüm gizli anahtarları (panel sertifikası, SSH sunucu anahtarları, VPN sertifika otoritesi, ajanın yapılandırma diski kopyası, günlükler ve `admin` dışındaki kullanıcılar) siler; şablondan açılan her yeni makine kendi anahtarlarını üretir.
