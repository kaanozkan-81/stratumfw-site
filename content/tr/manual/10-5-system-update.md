---
title: "System > Update"
seo_title: "10.5 System > Update — Stratum FW Kullanım Kılavuzu"
description: "Stratum FW panelden veya dosyadan güncellenir. Önce bütün sistemin kopyası alınır, isterseniz geri dönersiniz."
weight: 400
chapter_num: "10.5"
url: "/tr/manual/system-update/"
aliases:
  - "/tr/manual/system-update-power/"
  - "/tr/manual/09-08-system-update-power/"
translationKey: "manual-system-update"
---

![Güncelleme sayfası](/images/manual/v055/update.png)

1. **Check now** yeni sürüm olup olmadığına bakar.
2. **Update to …** düğmesi önce ayarların yedeğini ve bütün sistemin bir kopyasını (**boot environment**) alır, sonra günceller.
3. Panel birkaç saniye kapanıp yeniden açılır.

Bir sorun çıkarsa **Boot environments** listesinden önceki kopyayı seçip o hale dönersiniz. İnterneti olmayan güvenlik duvarları için `.sfu` dosyasını **Update from a file** bölümünden yükleyin.

## Ayrıntılar

### Güncelleme kontrolü

Güvenlik duvarı **her gece** yeni güncelleme olup olmadığını kendiliğinden denetler. **Software update** kartı kurulu sürümü (**Installed**), mevcut yeni sürümü (**Available**), durumu (**Status**) ve son kontrol zamanını (**Last checked**) gösterir. **Check now** anında kontrol yapar.

Yeni bir güncelleme yayınlandığında **Release notes** (sürüm notları) ekranda gösterilir ve bildirim gönderilebilir ([**System > Settings > Notifications**](/tr/manual/system-settings/), *A software update is available* olayı).

Güncellemeler hiçbir zaman kendiliğinden kurulmaz: ne zaman kurulacağına siz karar verirsiniz.

### Güncellemeyi kurma

**Update to ...** düğmesine tıklayın. Panel son bir onay ister - *Önce bir yapılandırma yedeği ve bir önyükleme ortamı oluşturulacaktır. Şimdi kurulsun mu?* - ardından her adımı canlı olarak gösterir:

1. **Configuration backup** - mevcut yapılandırmanın tam kopyası alınır.
2. **Boot environment (system snapshot)** - tüm işletim sisteminin anlık ZFS görüntüsü alınır; bir aksilik olursa geri dönüş yoludur.
3. **Install** - paketlerin indirilmesi, bütünlük/imza doğrulaması, yükseltme ve açma.
4. **Restart the web panel** - yönetim panelinin yeniden başlatılması.
5. **Verify the new version** - yeni sürümün doğrulanması.

Sayfa ilerlemeyi kendiliğinden takip eder - sayfayı kapatıp tekrar açsanız bile kaldığı yerden izlemeye devam eder. **Show the full log** tüm ayrıntılı çıktıyı gösterir.

**Güncelleme çalışırken güvenlik duvarını yeniden başlatmayın veya gücünü kesmeyin.** Güncelleme sırasında paket yönlendirme ve filtreleme kesintisiz çalışmaya devam eder; yalnızca yönetim paneli ve Stratum servisleri kısa süreliğine yeniden başlar. Suricata ise engelleme portlarında birkaç saniyelik duraksama yaratmamak için yalnızca Suricata paketinin kendisi değiştiğinde yeniden başlatılır. Yeni sürüm bazı servis yapılandırma dosyalarını farklı üretiyorsa, güncelleme tamamlandığında günlükte, Dashboard'da ve bildirimlerde *Apply to activate the update's changes* uyarısı gösterilir.

> **Geliştirme kurulumu:** paket olarak kurulmak yerine doğrudan dosya kopyalamayla kurulmuş bir geliştirme ortamında sayfa bunu belirtir; çevrimiçi kurulum orada kapalıdır ancak sürüm kontrolü çalışır.

### Dosyadan çevrimdışı güncelleme (Update from a file)

İnternet erişimi olmayan kapalı ağ güvenlik duvarları için: güncelleme dosyasını (`.sfu`) başka bir bilgisayarda `stratumfw.com` üzerinden indirin, ardından **Choose file** ve **Upload and verify** düğmelerine tıklayın. Dosyanın kriptografik imzası ve her paketin sağlama toplamı tıpkı çevrimiçi güncellemedeki gibi doğrulanır ve aynı kurulum adımları çalıştırılır.

### Önyükleme ortamları - önceki sürüme geri dönme (Boot environments)

Bir **önyükleme ortamı (boot environment)** her güncellemeden hemen önce alınan tam sistem görüntüsüdür. Tabloda her ortam **Name**, **State**, **Next boot**, **Created** ve **Space** bilgileriyle listelenir.

Güncelleme öncesindeki sürüme geri dönmek için ilgili satırda **Boot this** düğmesine tıklayın ve *Reboot into this boot environment now?* sorusunu onaylayın. Güvenlik duvarı o andaki sistem sürümü **ve o andaki yapılandırmasıyla** yeniden başlar - güncellemeden sonra yapılmış değişiklikler o görüntüde yer almaz.

Yönetim panelinin hiç açılmadığı acil bir durumda önyükleme ortamı fiziksel konsoldaki **açılış menüsünden (boot menu)** de seçilebilir.

En yeni beş önyükleme ortamı korunur; daha eskiler güncelleme sonrasında otomatik temizlenir.
