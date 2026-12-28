---
title: "Security > DNS Security"
seo_title: "07.1 Security > DNS Security — Stratum FW Kullanım Kılavuzu"
description: "DNS Security zararlı yazılım, oltalama ve dolandırıcılık sitelerini bağlantı kurulmadan durdurur. Cihazlara bir şey kurulmaz."
weight: 170
chapter_num: "07.1"
url: "/tr/manual/security-dns-security/"
aliases:
  - "/tr/manual/06-11-security-dns-security/"
translationKey: "manual-06-11-security-dns-security"
---

> **0.55.21 ve sonrası:** Blocklists sayfası bu sayfayla birleşti. Tehlikeli siteler, saldırgan adresleri ve reklamlar için birer anahtar vardır, listeleri güvenlik duvarı seçer. 0.55.27 ile [Stratum Threat Hunter](/tr/stratum-intel/#avci) kategorisi eklendi, kapalı gelir. Aşağıdaki ekranlar 0.55.14 sürümündendir.

Cihazlar bir siteye bağlanmadan önce adını sorar. DNS Security bu adı tehdit listeleriyle karşılaştırır ve zararlıysa bağlantı kurulmadan durdurur. Cihazlara bir şey kurulmaz.

![DNS Security özeti](/images/manual/v055/dnssec.png)

Açmak için **Protection** sekmesindeki anahtarı kullanın.

![Koruma ayarları](/images/manual/v055/dnssec-prot.png)

- **Protect these networks:** Korunacak ağlar. Hepsi seçiliyse yeni ağlar da kendiliğinden katılır.
- **Block these threats:** Zararlı yazılım ve oltalama, dolandırıcılık, kripto madenciliği, kötüye kullanılan barındırma. Reklam engelleme isteğe bağlıdır.
- **Stop filter bypass:** Başka DNS sunucusu veya şifreli DNS kullanarak filtreyi aşmayı önler.
- **Spot infected devices:** Rastgele görünen adlar soran veya DNS üzerinden veri sızdıran cihazları bulur ve size bildirir. Cihazın bağlantısını kesmez.
- **Threat list size:** **Automatic** bırakın, belleğe göre kendisi seçer.

**Overview** sekmesinde bir cihaz "Possibly infected" görünüyorsa o cihazı zararlı yazılıma karşı tarayın. Yanlışlıkla engellenen bir siteyi **Exceptions** sekmesindeki **Never block** kutusuna yazın; bir dakika içinde açılır, Apply gerekmez.

## Ayrıntılar

### Tehdit kategorileri ve istihbarat kaynakları

Her tehdit kategorisi birbirinden bağımsız olarak açılıp kapatılabilir:

- **Malware, phishing & botnets** *(Zararlı yazılım, oltalama ve botnet'ler)*
- **Scams & fake shops** *(Dolandırıcılık ve sahte mağazalar)*
- **Cryptomining** *(Kripto madenciliği)*
- **Abused hosting & dynamic DNS** *(Kötüye kullanılan barındırma ve dinamik DNS)*
- **Ads & trackers** *(Reklamlar ve izleyiciler — isteğe bağlı)*

**Ticari kullanıma uygun lisanslı kaynaklar ve belleğe uyumlu liste boyutu:** Tehdit kaynakları ticari ürünlerde kullanıma uygun açık lisanslarıyla (**HaGeZi**, `GPL-3.0`; **NoCoin**, `MIT`) seçilmiştir ve güvenlik duvarı tarafından her **6 saatte bir** otomatik indirilir:

| Sistem Belleği (RAM) | Yüklenen Tehdit Listesi |
| :--- | :--- |
| **6 GB ve üzeri RAM** | **Tam liste** — yaklaşık **850.000** tehdit alan adı *([**Security > Anti Virus**](/tr/manual/security-anti-virus/) ile birlikte açılacaksa **8 GB RAM** planlayın)* |
| **6 GB altı RAM** | **Standart liste** — yaklaşık **290.000** tehdit alan adı |

### Quad9 ile çevrimiçi denetim (Online check)

**Online check** *(varsayılan kapalı)* açıldığında, yerel listelerin hiçbirinde yer almayan alan adları 20'den fazla güvenlik ortağından tehdit istihbaratı toplayan kâr amacı gütmeyen **Quad9** DNS servisine sorulur. **Yalnızca sorgulanan alan adı gönderilir; sorguyu hangi cihazın yaptığı asla paylaşılmaz.**

### Filtre aşmayı durdurma, enfekte cihaz tespiti ve uyarı sayfası

- **Stop filter bypass (Filtre aşmayı durdurma):** Korunan ağlardaki bir cihaz hangi DNS sunucusunu sorgularsa sorgulasın yanıt güvenlik duvarı tarafından verilir; bilinen **DNS over HTTPS (DoH)** sunucuları ve **DNS over TLS (`port 853`)** otomatik engellenir.
- **Infected devices (`DGA` ve DNS tünelleme):** Rastgele üretilmiş alan adları (**DGA**) sorgulayan veya DNS üzerinden veri tünellemeye çalışan cihazlar **Overview** ekranında işaretlenir ve [**System > Settings > Notifications**](/tr/manual/system-settings/) üzerinden bildirilir. Antivirüs ve itibar sorguları dışarıda bırakılır; **cihazın bağlantısı kesilmez**.
- **Warning page (Uyarı sayfası):** İstemcilerde **Block Page CA** ([**System > Certificates**](/tr/manual/system-certificates/)) yüklüyse engellenen sitede neden engellendiği ve tehdit türü gösterilir; sertifika yoksa alan adı çözümlenmez.

### Overview, Threat log, Threat sources ve Exceptions

- **Overview (Genel Bakış):** Yanıtlanan sorgular, engellenen tehditler, tehdit sorgulayan cihazlar, durdurulan aşma girişimleri, zamana ve türe göre tehditler, en çok engellenen tehditler ve ilgilenilmesi gereken cihazlar.
- **Threat log:** Engellenen tehdit sorgularının ayrıntılı zaman akışı.
- **Threat sources:** Kaynakların durumu ve **Update now** anlık güncelleme düğmesi.
- **Exceptions:** **Never block** / **Always block** istisna listeleri ve alan adı sınama aracı.
- **Yalnızca yöneticilere özel ve denetim kayıtlı:** **Overview** ve **Threat log** hangi cihazın hangi alan adını sorguladığını gösterdiği için **yalnızca yöneticiler açabilir ve her görüntüleme işlemi denetim günlüğüne yazılır**.
