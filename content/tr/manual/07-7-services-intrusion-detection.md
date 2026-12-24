---
title: "Security > Intrusion Detection"
seo_title: "07.7 Security > Intrusion Detection — Stratum FW Kullanım Kılavuzu"
description: "Suricata, trafiği bilinen saldırı kalıplarıyla karşılaştırır: zararlı yazılım haberleşmesi, açık taraması, saldırı araçları."
weight: 230
chapter_num: "07.7"
url: "/tr/manual/services-intrusion-detection/"
aliases:
  - "/tr/manual/07-05-services-intrusion-detection/"
translationKey: "manual-07-05-services-intrusion-detection"
---

Suricata, trafiği bilinen saldırı kalıplarıyla karşılaştırır: zararlı yazılım haberleşmesi, açık taraması, saldırı araçları.

![Saldırı uyarıları](/images/manual/v055/ids.png)

Her arayüz için üç durum vardır: **Off**, **Watch** (yalnızca uyarır) ve **Block** (durdurur).

![Arayüzler ve kural güncelleme](/images/manual/v055/ids-settings.png)

1. **Settings** sekmesinde açın, LAN'ı ve WAN'ı **Watch** yapın.
2. **Recommended selection** ile önerilen kategorileri seçin.
3. Birkaç gün **Alerts** sekmesini izleyin.
4. Normal trafiğe uyarı veren kuralı **Disable rule** ile kapatın.
5. Güvendiğiniz birkaç kategoriyi ve arayüzü **Block** yapın.

**Port closed** etiketi, saldırının zaten kapalı bir porta geldiğini gösterir. Bunlar internetin olağan gürültüsüdür. İçerideki bir cihazdan çıkan **High** uyarıları ise hemen incelemeye değer.

> **Not:** Önerilen kategorilerle yaklaşık 1-2 GB bellek kullanır. Watch ve Block birlikte kullanılırsa bu iki katına çıkar.

## Ayrıntılar

### Kural kategorileri (Rule categories)

Üç grupta toplam 52 kategori bulunur:

| Grup | İçeriği |
| :--- | :--- |
| **Threats** (Tehditler - 26) | Zararlı yazılımlar, mobil zararlılar, istismar araçları (exploit kit), güncel tehditler, oltalama, saldırı yanıtları, kripto madenciler, taramalar, hizmet engelleme (DoS), shellcode, solucanlar, web sunucusu / web uygulaması / istemci saldırıları, SQL enjeksiyonu, zararlı DNS, şüpheli istemci başlıkları, botnet komuta-kontrol, ele geçirilmiş ve bilinen saldırgan adres listeleri ... |
| **Protocols and services** (Protokoller ve Servisler - 15) | Belirli protokol ve servislere özgü kurallar: FTP, SMTP, IMAP, POP3, SNMP, Telnet, TFTP, NetBIOS, RPC, VoIP, SCADA, ICMP, dinamik DNS, ActiveX ve diğerleri. |
| **Policy and information** (Politika ve Bilgi - 11, gürültülü) | Doğrudan saldırıdan ziyade *neyin kullanıldığını* tanımlayan kurallar - bilgi, politika, tehdit avcılığı, sohbet, oyunlar, P2P, dosya paylaşımı, uygunsuz içerik, uzaktan erişim, kötüye kullanılan servisler, Tor. Denetim için yararlıdır ancak günlük kullanımda çok sayıda uyarı üretir. |

**Recommended selection** varsayılan olarak açık gelen 24 tehdit kategorisini seçer. Her kategorinin yanında engelleme modundaki arayüzlerde trafiği düşürüp düşürmeyeceğini belirleyen bir **Block** işareti vardır.

**Kategori değişiklikleri kaydedildiğinde Apply gerekmeden anında devreye girer**: önce kurallar sınanır, ardından Suricata kuralları kesintisiz biçimde yeniden yükler.

> **İpucu - mükerrer işi önleyin:** *ciarmy*, *dshield*, *drop* ve *compromised* kategorileri kötü amaçlı IP listeleridir. IP engelleme listeleri ([**Security > Blocklists**](/tr/manual/firewall-blocklists/)) benzer listelerle açıksa bu adresler daha Suricata görmeden paket filtresinde düşürülür; bu kategorileri açık tutmak yalnızca ek bellek harcar. Kapatmayı değerlendirebilirsiniz.

### Engellemeye geçiş önerisi

İlk bir-iki hafta tüm arayüzlerde **Watch** moduyla başlayın, oluşan uyarıları inceleyin ve normal trafiğinizde yanlış uyarı veren kuralları kapatın. Ardından yerel ağları **Block** moduna alın ve başlangıçta uyarılarına güvendiğiniz birkaç temel tehdit kategorisinde - örneğin **malware**, **botnet command-and-control** ve **exploit kits** - engellemeyi açıp zamanla kapsamı genişletin.

### Engelleme mimarisi nasıl çalışır?

- Engelleme (**Block**) modundaki arayüzler tıpkı OPNsense'te olduğu gibi **netmap** üzerinden geçer. Engelleme modundaki bir VLAN veya PPPoE arayüzü kendi fiziksel portu üzerinde denetlenir; dolayısıyla aynı fiziksel port üzerindeki VLAN'lar aynı modu paylaşır ve o portta donanım hızlandırma (hardware offloading) kapatılır.
- **Watch** ve **Block** modları aynı anda kullanıldığında tıpkı pfSense'te olduğu gibi **iki ayrı Suricata motoru** çalışır (biri hat üzerinde engelleyen, diğeri kopya okuyan). Kurallar iki kez yüklendiği için bellek kullanımı da yaklaşık iki katına çıkar.
- **Fail open (kesintisiz geçiş):** Suricata durursa trafik tamamen kesilmek yerine filtresiz akmaya devam eder. Servisin yeniden başlatılması engelleme portlarındaki trafiği yalnızca birkaç saniye duraksatır.
- Önerilen kategorilerle bellek kullanımı yaklaşık 1-2 GB düzeyindedir. 8 GB'tan az belleğe sahip sistemlerde sayfa her motora daha küçük bellek sınırları verildiğini uyarır - bu tür sistemlerde seçili kategori sayısını az tutun.

Servisi açıp kapatmak ve arayüz modlarını değiştirmek **Apply changes** gerektirir.

### Kural güncellemeleri

| Ayar | Anlamı |
| :--- | :--- |
| **Automatic rule updates** | Saatlik, 6 saatte bir, 12 saatte bir, günlük, haftalık veya kapalı. ET Open günlük yayınlandığı için **Daily** (günlük) ideal tercihtir. |
| **On**, **At** | Güncelleme günü ve saati. |

**Update rules now** kuralları hemen günceller; **Update log** sonucu gösterir. Başarısız bir güncelleme mevcut çalışan kuralları korur.

### Gürültülü bir kuralı devre dışı bırakma

Bazı kurallar ağınızdaki normal trafik için uyarı üretebilir - veri sızıntısına benzeyen bir yedekleme yazılımı veya alışılmadık HTTP başlığı kullanan bir cihaz gibi. Uyarı satırındaki **Disable rule** düğmesi yalnızca o tekil kuralı kapatır. Değişiklik anında geçerli olur ve devre dışı bırakılan kurallar listesi kural güncellemeleri sonrasında da korunur.

Kapatılan kurallar **Settings** sekmesindeki **Disabled rules** altında listelenir ve her biri **Enable again** ile yeniden açılabilir.

### Bir uyarıyı doğru okuma

- **Kaynak dışarıda, hedef içeride, `Port closed`:** güvenlik duvarının zaten düşürdüğü bir dış tarama. Yapılacak bir işlem yoktur.
- **Kaynak içeride, hedef dışarıda:** ağınızdaki bir cihaz bir saldırı kuralının tanımladığı davranışı sergiledi - örneğin bilinen bir komuta-kontrol sunucusuyla iletişim kurmaya çalıştı. İlk olarak bu iç cihazı inceleyin.
- **Normal trafik üzerinde sürekli tekrarlayan aynı kural:** yanlış pozitif (false positive) - **Disable rule** ile kapatın.

Yapay Zeka Asistanı ([**Diagnostics > AI Assistant**](/tr/manual/diagnostics-ai-assistant/)) belirli bir dönemdeki uyarıları özetleyebilir ve açıklayabilir.

### Bildirimler

Yüksek önem dereceli uyarılar Telegram veya e-posta ile gönderilebilir (**System > Settings > Notifications**, *Intrusion detection* olayı). Güvenlik duvarında kapalı olan portlara yönelik uyarılar varsayılan olarak bildirim dışı tutulur; istenirse ayrı bir olay seçeneğiyle açılabilir.
