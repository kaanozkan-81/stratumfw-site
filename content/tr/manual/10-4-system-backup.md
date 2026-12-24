---
title: "System > Backup"
seo_title: "10.4 System > Backup — Stratum FW Kullanım Kılavuzu"
description: "Yedek alma, geri yükleme ve zamanlama: SMB veya SFTP ile şifreli otomatik yedek, yapılandırma geçmişi ve OPNsense aktarımı."
weight: 390
chapter_num: "10.4"
url: "/tr/manual/system-backup/"
aliases:
  - "/tr/manual/09-07-system-backup/"
translationKey: "manual-09-07-system-backup"
---

![Yedek alma ve geri yükleme](/images/manual/v055/backup.png)

- **Download a backup** bütün ayarları tek dosyada verir. **Encrypt with a password** seçeneğini kullanın, çünkü dosyada parolalar vardır.
- **Restore** dosyadaki ayarları bekleyen değişiklik olarak getirir. Siz **Apply changes** diyene kadar bir şey değişmez.
- **Configuration history** son 30 yapılandırmayı saklar. "Dün çalışıyordu" dediğiniz ana buradan dönersiniz.
- **[Import from OPNsense](/tr/manual/migrating-from-opnsense/)**, OPNsense `config.xml` dosyasındaki arayüzleri, kuralları, takma adları, NAT'ı, DHCP'yi, DNS'i ve isterseniz OpenVPN'i içeri alır. IPsec, WireGuard, captive portal ve eklentiler alınmaz.

### Otomatik yedek

Yedekler zamanı gelince şifrelenir ve **SMB** (Windows veya NAS paylaşımı) ya da **SFTP** ile sunucunuza gönderilir.

![Otomatik yedekleme](/images/manual/v055/backup-auto.png)

Önce **Test connection**, sonra **Back up now** ile deneyin.

> **Dikkat:** Şifreleme parolasını güvenlik duvarının dışında bir yerde de saklayın. Parola olmadan yedekleri kimse açamaz.

## Ayrıntılar

### Yedek indirme (Download a backup)

Tüm yapılandırmayı tek bir dosyada toplar.

| Seçenek | Anlamı |
| :--- | :--- |
| **Include panel users** | Kullanıcı adları, roller ve parola özetleri. |
| **Encrypt with a password (AES-256)** | Dosya yalnızca belirlediğiniz parolayla (en az 12 karakter) açılabilir. |
| **Include certificates and secrets** | (Yalnızca şifreli yedeklerde.) OpenVPN CA ve kullanıcı sertifikaları, WireGuard anahtarları, Block Page CA, bildirim, SNMP, Yapay Zeka Asistanı ve MCP gizli bilgileri ile panel sertifikası. Bu seçenekle alınan yedek sayesinde yeni bir güvenlik duvarı **VPN profillerini yeniden dağıtmaya gerek kalmadan** görevi devralır. |

**Download** düğmesine tıklayın. Şifresiz yedek `.json`, şifreli yedek ise `.stbk` uzantılıdır.

> **Yedeği güvenli bir yerde saklayın.** Gizli anahtarlar seçeneği kapalı olsa bile yedek dosyası PPPoE parolası gibi temel bağlantı bilgilerini içerir. Şifreli bir `.stbk` dosyası parolası olmadan - Stratum tarafından bile - kesinlikle geri açılamaz; bu nedenle parolayı yedek dosyasından ayrı ve güvenli bir yerde saklayın.

**Ne zaman yedek alınmalı:** kapsamlı değişikliklerden önce, güncellemelerden önce (güncelleme süreci kendi yedeğini de otomatik alır) ve düzenli aralıklarla - ya da aşağıdaki otomatik uzak yedeklemeyi kurun.

### Yedekten geri yükleme (Restore from a backup)

1. **Choose file** ile bir Stratum FW yedeği (`.json` veya şifreliyse `.stbk`) ya da düz `config.json` seçin.
2. Şifreli dosya için parolasını girin.
3. **Also restore panel users** (anında devreye girer) ve **Also restore certificates and secrets** (mevcut sertifika ve anahtarların üzerine yazar) seçeneklerini belirleyin.
4. **Restore** düğmesine tıklayın.

Yapılandırma **bekleyen değişiklikler (pending changes)** olarak yüklenir: siz **Apply** diyene kadar çalışan sistemde hiçbir şey değişmez. Uygulamadan önce bekleyen değişiklikleri gözden geçirin.

**Yeni bir donanıma geri yükleme:** arayüzler fiziksel port adlarıyla (`igb0`, `em1` ...) eşleştirilir. Yedekteki port adları yeni donanımda yoksa geri yükleme ekranı hangi portların eksik olduğunu bildirir; Apply öncesinde [**Interfaces > Interfaces & VLANs**](/tr/manual/interfaces-assignments/) sayfasından portları yeni donanıma eşleştirin.

Sertifika ve gizli bilgileri içermeyen bir yedek bunları geri yükleyemez; ayrıca yönetim paneline erişebilen en az bir etkin yönetici içermeyen kullanıcı yedeği reddedilir.

**Import from OPNsense** bir OPNsense `config.xml` dosyasını dönüştürür - ayrıntılar için [**OPNsense'ten Geçiş**](/tr/manual/migrating-from-opnsense/) bölümüne bakınız.

### Yapılandırma geçmişi (Configuration history)

Yapılandırma her kaydedildiğinde bir kopyası saklanır (en yeni 30 kayıt; kural listesindeki ayırıcıları eklemek, yeniden adlandırmak veya taşımak bu 30 yedek hakkını tüketmez). Her kayıt için **Saved** zamanı, **File**, **Size** ve şu işlemler sunulur:

- **Diff** mevcut yapılandırmayla arasındaki farkları satır satır gösterir;
- **Download** o kopyayı dosya olarak indirir;
- **Restore** o kopyayı bekleyen değişiklik olarak yükler - her zamanki gibi Apply ile devreye alınır.

Günler sonra fark edilen hatalı bir değişiklikten geri dönmenin en hızlı yolu yapılandırma geçmişidir.

#### 1. Sunucu protokolü ve kimlik doğrulama

- **SFTP (SSH anahtarı):** Güvenlik duvarı uzak sunucuya kendi SSH anahtarıyla bağlanır - sunucu parolası tutulmaz.
  1. **Create SSH key** düğmesine tıklayın.
  2. Gösterilen açık anahtar satırını **Copy** ile kopyalayın ve SFTP sunucusundaki yedekleme kullanıcısının `~/.ssh/authorized_keys` dosyasına ekleyin.
  3. İlk bağlantıda uzak sunucunun ana makine anahtarı (*host key*) kaydedilir ve sonraki bağlantılarda doğrulanır. Uzak sunucu yeniden kurulduysa **Forget the host key** ile eski kaydı sıfırlayın.
- **SMB (Windows / NAS paylaşımı):** Paylaşımın **User name**, **Password** (yalnızca `root` erişimli dosyada saklanır, tarayıcıya geri döndürülmez) ve isteğe bağlı **Domain / Workgroup** bilgileriyle doğrudan SMBv2/SMBv3 paylaşımına (`//sunucu/paylasim`) bağlanır.

#### 2. Ayarlar

| Alan | Anlamı |
| :--- | :--- |
| **Upload an encrypted backup to the server on a schedule** | Zamanlanmış otomatik yedeklemeyi etkinleştirir. |
| **Protocol** | **SFTP** (SSH anahtarı) veya **SMB** (Windows / Samba / NAS dosya paylaşımı). |
| **Server**, **Port / Share** | Sunucu IP adresi veya adı; SFTP için port (varsayılan `22`), SMB için paylaşım adı (*Share*). |
| **User name** (ve SMB için **Password**) | SFTP sunucusundaki veya SMB paylaşımındaki kullanıcı hesabı. |
| **Folder** ve **Browse…** | Hedef klasör yolu. **Browse…** düğmesiyle uzak SFTP veya SMB sunucusundaki dizinleri doğrudan sayfa içinden görüntüleyip klasör seçebilirsiniz. |
| **Schedule**, **On**, **At** | Saatlik, 6 veya 12 saatte bir, günlük, haftalık veya **Off (manual only)**; gün ve saat. |
| **Keep on the server** | Uzak sunucuda tutulacak en yeni yedek sayısı (`1`-`365`, varsayılan `30`); daha eski yedekler otomatik silinir. |
| **Include panel users**, **Include certificates and secrets** | Manuel indirmedekiyle aynıdır; varsayılan olarak her ikisi de açıktır. |
| **Encryption password** | En az 12 karakter (`AES-256-GCM`). **Bu parolayı ayrıca güvenli bir yerde mutlaka saklayın.** |

**Test connection** SFTP veya SMB sunucusuna giriş yapıp hedef klasöre yazma yetkisini doğrular. **Back up now** anında bir yedek yükler. **Save** anında devreye girer (Apply gerekmez).

#### Nasıl çalışır?

Uzak sunucu her zaman yalnızca `stratum-<hostname>-<tarih>.stbk` adında **AES-256-GCM** ile şifrelenmiş dosyalar görür. İhtiyaç halinde bu dosyalardan herhangi birini aynı parolayla **System > Backup** üzerinden - aynı cihaza veya yeni bir güvenlik duvarına - geri yükleyebilirsiniz.

**Last backup** son yedeklemenin zamanını ve sonucunu gösterir ([Dashboard](/tr/manual/dashboard/)'da da yer alır). Başarısız olan bir yedekleme bir sonraki saat başında yeniden denenir ve [**System > Settings > Notifications**](/tr/manual/system-settings/) üzerinden bildirilir.
