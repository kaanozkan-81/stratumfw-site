---
title: "Firewall > Rules"
seo_title: "06.1 Firewall > Rules — Stratum FW Kullanım Kılavuzu"
description: "Güvenlik duvarı kuralları nasıl okunur, nasıl eklenir, sistem kuralları ne yapar; misafir ağı ve WAN için öneriler."
weight: 100
chapter_num: "06.1"
url: "/tr/manual/firewall-rules/"
aliases:
  - "/tr/resources/documentation/firewall-rules/"
  - "/tr/resources/documentation/pf-rules/"
  - "/tr/manual/06-01-firewall-rules/"
translationKey: "manual-06-01-firewall-rules"
---

> **0.55.15 ve sonrası:** Arayüz kural formunda seçilir, ülke doğrudan seçilebilir ve varsayılan kurallar bu sayfadan değiştirilir. Aşağıdaki ekranlar 0.55.14 sürümündendir.

Kurallar hangi trafiğin geçeceğine karar verir. Her ağın kendi sekmesi vardır. Kural, trafiğin **geldiği** ağın sekmesine yazılır: misafirlerin internete çıkışı **GUESTS** sekmesinde, internetten içeri gelen trafik **WAN** sekmesinde yönetilir.

![Misafir ağının kuralları](/images/manual/v055/rules.png)

Kurallar yukarıdan aşağıya okunur. **İlk eşleşen kural karar verir**, altındakilere bakılmaz. Hiçbir kural eşleşmezse trafik engellenir.

- **Gri kurallar** sistemin kendi kurallarıdır (DHCP, panel erişimi, port yönlendirmeler). Beyaz kurallar sizindir.
- Kuralı oklarla veya soldaki tutamaktan sürükleyerek taşırsınız. Soldaki anahtar kuralı silmeden kapatır.
- **Hits** sütunu kuralın kaç kez eşleştiğini gösterir. Fareyi **Pass** veya **Block** etiketinin üzerine getirirseniz ayrıntılı özet açılır.
- **Add separator** listeyi başlıklarla bölmenizi sağlar, kuralların işleyişini değiştirmez.

### Kural ekleme

![Kural formu](/images/manual/v055/rule-new.png)

| Alan | Anlamı |
| :--- | :--- |
| **Action** | **Pass** izin verir. **Block** sessizce düşürür. **Reject** düşürür ve göndericiye haber verir. İç ağlarda Reject, WAN'da Block kullanın. |
| **Protocol** | TCP, UDP, Ping (ICMP), tümü veya hazır bir **Service / group** (HTTPS, RDP, Web Access gibi) |
| **Source** ve **Destination** | Trafiğin nereden gelip nereye gittiği: herhangi bir yer, tek adres, takma ad, bir ağ, güvenlik duvarının kendisi veya yalnızca internet |
| **Only … / Everything except …** | Seçimi ters çevirir. Örneğin "Türkiye dışındaki her yer" için ülke takma adını seçip **Everything except** işaretleyin. |
| **Schedule** | Kuralın çalışacağı saatler |
| **Gateway** | Birden fazla internet hattı varsa trafiğin çıkacağı hat |
| **Log packets that match this rule** | Eşleşen paketleri Firewall Log'a yazar |

> **İpucu:** Kuralları yazarken önce özel durumları, sonra genel izni düşünün. "Misafirler iç ağlara giremez" kuralı, "misafirler internete çıkar" kuralının üstünde durmalıdır.

### WAN tarafı

İnternetten başlatılan her bağlantı varsayılan olarak engellidir. WAN'da kaynağı belli bir **Block** veya **Reject** kuralı en önce çalışır: port yönlendirmeleri, paneli, SSH'ı ve ping'i de durdurur. Bir ülkeyi veya saldırgan bir adresi böyle tamamen kapatırsınız. Panele WAN'dan bağlanıyorsanız kendi adresinizi engellemediğinizden emin olun.

## Ayrıntılar

### Kurallar nasıl değerlendirilir

- **Kurallar bir arayüze giren trafiğe uygulanır.** *LAN* sekmesindeki bir kural, LAN tarafından güvenlik duvarına giren paketlere - yani LAN içindeki cihazların başlattığı bağlantılara - bakar. Misafir ağındaki cihazların nereye ulaşabileceğini kontrol etmek için kuralları ulaşmak istedikleri ağın sekmesine değil, misafir ağının kendi sekmesine yazın.
- **Yukarıdan aşağıya değerlendirilir, ilk eşleşen kural kazanır.** Koşulları uyan ilk kural kararı verir; altındaki kurallara bakılmaz.
- **Yanıt paketlerine otomatik izin verilir.** Güvenlik duvarı geçişine izin verdiği her bağlantıyı durum tablosunda (*state*) izler; izin verilmiş bir bağlantının dönüş paketleri ayrı bir kurala gerek kalmadan geçer.
- **Diğer her şey engellenir.** Her kural listesinin en sonunda *Default deny* (varsayılan engelleme) bulunur: hiçbir kuralın izin vermediği trafik engellenir ve günlüğe kaydedilir.
- **Listelerin değerlendirilme sırası:** önce sistem kuralları, ardından arayüzün üyesi olduğu grupların kuralları, sonra arayüzün kendi kuralları ve en sonda varsayılan engelleme (*default deny*).

```
Paket GUESTS arayüzüne gelir (Vlans grubunun üyesi)
  1. sistem kuralları (gri)         anti-lockout, DHCP, port yönlendirmeleri ...
  2. Vlans grubunun kuralları       <- ortak kurallarınız
  3. GUESTS kuralları               <- bu ağa özel kurallarınız
  4. varsayılan engelleme           engellenir ve günlüğe yazılır
```

#### Sistem kuralları (gri)

Kendi kurallarınızın üzerinde gri satırlar halinde Stratum FW'nin diğer sayfalardaki ayarlardan otomatik ürettiği kurallar görünür. Bunlar bu sayfadan düzenlenemez; açıklama sütunu hangi ayardan geldiklerini belirtir. Arayüze bağlı olarak şunlar yer alır:

| Sistem kuralı | Geldiği ayar |
| :--- | :--- |
| Anti-lockout: LAN'dan web paneli ve SSH erişimi | **System > Settings > Admin Access** (yalnızca LAN) |
| Bu arayüzden yönetim erişimi / yönetim erişimi yok | **System > Settings > Admin Access** |
| WAN üzerinden yönetim erişimi | **System > Settings > Admin Access** |
| DHCP sunucusu, NTP sunucusu | **Services > DHCP Server**, **Services > NTP** |
| SNMP aracısı | **System > Settings > SNMP** |
| Yayın (broadcast) ve çoklu yayın (multicast) engelleme | Hiçbir zaman yönlendirilmeyen yerel gürültü trafiği (günlüğe yazılıp yazılmaması: **System > Settings > Firewall & NAT**) |
| Bogon (ayrılmış) ağları ve özel ağları engelleme | **System > Settings > Firewall & NAT** (WAN tipindeki arayüzler) |
| Ping (echo request) yanıtı | **System > Settings > Firewall & NAT** (WAN tipindeki arayüzler) |
| Port forward: ... | [**Firewall > NAT**](/tr/manual/firewall-nat/) - her port yönlendirme kendi izin kuralını otomatik alır |
| VPN ve captive portal kuralları | İlgili VPN sayfaları ve [**Services > Captive Portal**](/tr/manual/services-captive-portal/) |

### Kapalı başlayan arayüzler ve "Allow internet access"

Yeni bir kurulumda (veya fabrika ayarlarına sıfırlama sonrasında) **her arayüz kapalı başlar**: bölge tabanlı (*zone-based*) güvenlik duvarlarında olduğu gibi, bir kural izin verene kadar ne LAN ne de VLAN ağları internete veya birbirlerine ulaşabilir (LAN üzerinden web paneline *anti-lockout* erişimi ve DHCP çalışmaya devam eder; mevcut kurulumlar kendi kurallarını korur).

Henüz özel kuralı bulunmayan bir arayüz sekmesini açtığınızda bilgi notu ve tek tıklamayla iki kural ekleyen **Allow internet access** düğmesi görünür:

1. **This firewall** — güvenlik duvarının kendisine DNS, NTP ve ping erişimine izin verir.
2. **Internet (not private networks)** — `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16` ve `100.64.0.0/10` özel ağlarını (diğer tüm iç VLAN'ları) kapalı tutarak yalnızca internete çıkış izni verir.

### Adres nesneleri, hazır servisler ve yayın trafiği

- **Arayüz adres nesneleri:** Her arayüz alt ağı için otomatik bir adres nesnesi (örneğin **`"LAN address"`**) sunulur ve arayüzün alt ağı değiştiğinde bu nesne yeni ağı kendiliğinden takip eder.
- **Yerleşik servisler ve servis grupları:** Sık kullanılan protokoller (**`HTTP`**, **`HTTPS`**, **`DNS`**, **`SSH`**, **`RDP`**, **`SMB`**, …) ile hazır servis grupları (**`Web Access`**, **`Email Access`**, **`Windows AD`**, **`Remote Access`**) ayrıca port takma adı tanımlamaya gerek kalmadan kurallarda doğrudan seçilebilir.
- **Arayüz bazında yayın / çoklu yayın (*broadcast / multicast*) kuralı:** Her arayüz için yayın ve çoklu yayın trafiği **`Block`** *(varsayılan)*, **`Pass`** veya **kapalı** olarak yapılandırılabilir.

### En iyi uygulama önerileri

- **Özel kuralları genel kuralların üstüne koyun.** Bir istisna kuralı (*yazıcının yazdırma sunucusuna erişmesine izin ver*), istisnası olduğu genel kuralın (*misafirlerin LAN'a erişimini engelle*) üzerinde yer almalıdır.
- **İnternete izin vermeden önce iç ağları engelleyin.** Tipik bir misafir ağı kural dizilimi:

  | # | İşlem | Kaynak | Hedef | Port | Açıklama |
  | :--- | :--- | :--- | :--- | :--- | :--- |
  | 1 | Pass | GUEST net | This firewall | 53 (TCP/UDP) | Güvenlik duvarından DNS |
  | 2 | Reject | GUEST net | RFC1918 (alias: `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`) | any | İç ağlara erişim yok |
  | 3 | Pass | GUEST net | any | any | İnternet erişimi |

  2 numaralı kural misafirleri mevcut ve ileride eklenecek tüm özel iç ağlardan uzak tutar; 3 numaralı kural ise geri kalan trafiğin internete çıkmasına izin verir.
- **"This firewall" hedefini unutmayın.** Hedefi *any* olan bir misafir izin kuralı güvenlik duvarının kendi adreslerine de geçiş izni verir - **Admin Access** altından hangi ağların panele ulaşabileceği sınırlandırılmamışsa buna web paneli de dahildir.
- **Takma adlar (Aliases) kullanın:** birden fazla kuralda geçen adres ve portları alias olarak tanımlayın; değişiklik gerektiğinde her kuralı tek tek düzenlemek yerine yalnızca alias kaydını güncelleyin.
- **Arayüz grupları kullanın:** birden fazla arayüzün paylaştığı ortak kuralları grup üzerinde toplayın ([**Interfaces > Groups**](/tr/manual/interfaces-groups/)).
- **Eşleşme sayaçlarını (Hits) ve günlükleri kontrol edin:** sayacı hiç artmayan bir kural yanlış sırada duruyor veya yanlış kaynak/hedef içeriyor olabilir; [**Diagnostics > Firewall Log**](/tr/manual/diagnostics-firewall-log/) paketi hangi kuralın engellediğini gösterir.
