---
title: "Security > Download Control"
seo_title: "07.6 Security > Download Control — Stratum FW Kullanım Kılavuzu"
description: "İndirilen dosyaları türüne göre denetler, örneğin çalıştırılabilir dosyaları engeller. Kendini resim gibi gösteren programları da yakalar."
weight: 220
chapter_num: "07.6"
url: "/tr/manual/firewall-download-control/"
aliases:
  - "/tr/manual/06-09-firewall-download-control/"
translationKey: "manual-06-09-firewall-download-control"
---

İndirilen dosyaları türüne göre denetler, örneğin çalıştırılabilir dosyaları engeller. Kendini resim gibi gösteren programları da yakalar.

![Download Control ayarları](/images/manual/v055/dlctl.png)

1. **System > Certificates** sayfasında **Inspection CA** oluşturun.
2. Bu sertifikayı bilgisayarlara güvenilir kök sertifika olarak yükleyin. Windows etki alanında bunu Group Policy ile yaparsınız.
3. Bilgisayarların vekil sunucu ayarını güvenlik duvarının adresi ve **3128** portu yapın.
4. **Settings** sekmesinde ağları seçin ve **Monitor** ile başlayın.
5. **Downloads** sekmesinde sonuçlara bakın, gereken siteleri listelere ekleyin, sonra **Block** seçin.

Bankalar, devlet siteleri ve kendi sertifikasından başkasını kabul etmeyen uygulamalar **Never opened (bypass)** listesinde kalmalıdır. Varsayılan liste bunların çoğunu içerir.

## Ayrıntılar

### Nasıl çalışır?

1. **Port 3128 üzerinde web vekil sunucusu (Squid):** Stratum FW, işaretlediğiniz iç ağlarda kendi arayüz IP adresi üzerinde (`<arayüz IP>:3128`) **Squid** web vekil sunucusunu çalıştırır. Cihazlar vekil sunucuyu kullanacak şekilde ayarlandığında (örneğin bir Windows etki alanında **Group Policy** ile; gerekli adımlar doğrudan panelde listelenir) denetime girer. Vekil sunucuya yönlendirilmeyen cihazlar denetlenmez.
2. **Inspection CA ile HTTPS denetimi:** Vekil sunucu HTTPS indirmelerini incelemek için [**System > Certificates > Inspection CA**](/tr/manual/system-certificates/#inspection-ca) altında yer alan ve **Block Page CA**'dan tamamen ayrı olan kendi sertifika otoritesini kullanır. Sertifikayı `.cer` (Windows ve Group Policy için) veya `.crt` (PEM) biçiminde indirip vekil sunucuyu kullanan cihazlara yükleyin.
3. **Sadece uzantıya değil dosyanın ilk baytlarına bakar:** Karar verilirken **dosya adı**, karşı sunucunun bildirdiği **MIME türü** ve **dosyanın kendi ilk baytları** birlikte değerlendirilir:
   - **Düz metin içerik yanıltıcı dosya adına üstün gelir:** Bir dosyanın adı program, arşiv veya disk kalıbı gibi görünse bile (örneğin Google web servislerinin düz JSON verisini `response.bin` adlı bir ek olarak göndermesi) içeriği açıkça düz metinse **içerik esas alınır** ve program sayılmaz. Tek başına `.bin` uzantısı program anlamına gelmez; gerçek bir program yine ilk baytlarından tanınır.
   - **Sıkıştırılmış aktarımlar (`gzip`, `deflate`):** `gzip` veya `deflate` ile sıkıştırılmış olarak gönderilen bir dosya ilk baytları görülecek kadar açılır; böylece sıkıştırılmış bir program da program olarak tanınır.
   - **Normal sayfa bileşenleri hariç tutulur:** Bir web sayfasının normal parçaları (sayfa içi betikler, resimler, sıkıştırılmış web sayfaları) dosya indirmesi olarak sayılmaz.
4. **Kesintisiz geçiş güvencesi (Fail-open):** Dosya denetleyicisi herhangi bir nedenle durursa indirmeler kesilmeden devam eder; bilgisayarlardaki uç nokta antivirüs yazılımları kendi kontrollerini sürdürür.

### Dosya türleri ve gizlenmiş programlar

| Ayar | Tanınan ve denetlenen içerikler |
| :--- | :--- |
| **Disguised programs (Gizlenmiş programlar)** | Başka bir dosya uzantısı arkasına gizlenmiş çalıştırılabilir dosyaları — örneğin `fatura.pdf` veya `fotograf.jpg` adı verilmiş bir `.exe` programını — ilk baytlarındaki içerikten tanır. Aşağıda **hangi dosya türleri seçili olursa olsun** engellenebilir. |
| **Programs and installers** *(varsayılan)* | Windows, Linux ve macOS programları (`.exe`, `.dll`, ELF, Mach-O), `MSI`, `MSIX`, `APK` ve `JAR` paketleri. |
| **Scripts and shortcuts** *(varsayılan)* | İndirilen PowerShell, toplu iş (`.bat`/`.cmd`), kabuk betikleri ve kısayollar. |
| **Archives** | `ZIP`, `RAR`, `7z`, `CAB` arşiv dosyaları. |
| **Disk images** | Disk ve kurulum kalıpları (`.iso`, `.img`, `.dmg` vb.). |
| **Documents** | `PDF` ve Microsoft Office dosyaları. |
| **Video and audio** | İndirilen video ve ses dosyaları. |

### Monitor veya Block modu

- **Monitor (İzle):** Nelerin engelleneceğini kaydeder ancak hiçbir dosyayı engellemez. İndirme Kontrolünü yeni bir ağda devreye alırken iş akışlarını görmek için **ilk birkaç gün Monitor moduyla başlamanız** önerilir.
- **Block (Engelle):** Engellenen dosyayı indirmenin engellendiğini bildiren bir tarayıcı sayfasıyla değiştirir; bu sayfa [**Engelleme Sayfası (Block page)**](/tr/manual/firewall-application-control/#engelleme-sayfası-block-page) tasarımını kullanır.

### Bypass listesi ve Her zaman izinli (Always allowed)

| Liste | Davranış | Tipik kullanım alanları |
| :--- | :--- | :--- |
| **Bypass list** | Bu sitelerin HTTPS bağlantısı vekil sunucu tarafından **hiç açılmaz** ve dosyaları **denetlenmez**. | Bankalar, kamu kurumları (`gov.tr`), işletim sistemi güncellemeleri, güvenlik/antivirüs yazılımları ve yalnızca kendi sabitlenmiş sertifikasını (*certificate pinning*) kabul eden uygulamalar. **Varsayılan bypass listesi tek tıklamayla** eklenebilir. |
| **Always allowed** | Bu sitelerden yapılan indirmeler **denetlenir ve Downloads sekmesine kaydedilir**, ancak **hiçbir zaman engellenmez**. | Kurum içi yazılım dağıtım sunucuları veya güvenilir iş ortağı portalları (yükleyicileri engellemeden indirme kaydı tutmak istediğiniz adresler). |

### Downloads sekmesi ve gizlilik

**Downloads** sekmesi HTTP ve HTTPS üzerinden kaydedilen indirmeleri en yeniden eskiye doğru listeler:

- **Sütunlar:** **Time** (saat), **Device** (cihaz), **Site**, **File** (dosya adı), **Type** (gerçek dosya türü ve gizlenmiş program uyarısı), **Size** (boyut) ve **Result** (*Allowed*, *Always allowed*, *Would block* veya *Blocked*).
- **Arama ve filtreleme:** Sonuca, dosya türüne, ağa veya döneme göre filtreleyebilir; dosya adı, site veya cihaz IP'sine göre arama yapabilirsiniz.
- **Saklama süresi:** Kayıtlar güvenlik duvarı üzerinde **1 ila 365 gün** boyunca tutulur (varsayılan **30 gün**).
- **Yalnızca yöneticilere özel ve denetim kayıtlı:** Bu sayfayı yalnızca **Yöneticiler (Administrators)** açabilir ve indirme kayıtlarına yapılan her bakış [**Diagnostics > System Logs**](/tr/manual/diagnostics-system-logs/) altına kaydedilir.

> **İndirme akışında virüs taraması (`ClamAV`):** Download Control vekil sunucusu üzerinden geçen dosyaları cihazlara ulaşmadan önce günde 12 kez güncellenen Cisco Talos imzalarıyla taramak için [**Security > Anti Virus**](/tr/manual/security-anti-virus/) katmanını açabilirsiniz. Ayrıca her başlatma öncesinde Squid günlük ve `pid` dizinlerinin sahipliği otomatik doğrulanır ve Squid başlamazsa **Apply** çubuğunda açıkça bildirilir.
