---
title: "Güvenlik > DNS Güvenliği (DNS Security)"
seo_title: "06.11 Güvenlik > DNS Güvenliği (Security > DNS Security) — Stratum FW Kullanım Kılavuzu"
description: "Korunan ağlardaki her DNS sorgusunu bağlantı kurulmadan önce tehdit istihbaratına karşı denetleme: tehdit kategorileri, HaGeZi ve NoCoin kaynakları, Quad9 çevrimiçi denetim, DoH/DoT aşma engeli, DGA ve DNS tünelleme tespiti, uyarı sayfası ve denetim günlükleri."
weight: 611
chapter_num: "06.11"
url: "/tr/manual/security-dns-security/"
aliases:
  - "/tr/manual/06-11-security-dns-security/"
translationKey: "manual-06-11-security-dns-security"
---

**Security > DNS Security**, korunan ağlardaki cihazların sorguladığı her alan adını henüz bağlantı kurulmadan önce tehdit istihbaratına karşı denetler. İstemci cihazlara hiçbir yazılım kurmadan arka planda şeffaf biçimde çalışır ve siz etkinleştirene kadar **varsayılan olarak kapalı** kalır.

## Tehdit kategorileri ve istihbarat kaynakları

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

## Quad9 ile çevrimiçi denetim (Online check)

**Online check** *(varsayılan kapalı)* açıldığında, yerel listelerin hiçbirinde yer almayan alan adları 20'den fazla güvenlik ortağından tehdit istihbaratı toplayan kâr amacı gütmeyen **Quad9** DNS servisine sorulur. **Yalnızca sorgulanan alan adı gönderilir; sorguyu hangi cihazın yaptığı asla paylaşılmaz.**

## Filtre aşmayı durdurma, enfekte cihaz tespiti ve uyarı sayfası

- **Stop filter bypass (Filtre aşmayı durdurma):** Korunan ağlardaki bir cihaz hangi DNS sunucusunu sorgularsa sorgulasın yanıt güvenlik duvarı tarafından verilir; bilinen **DNS over HTTPS (DoH)** sunucuları ve **DNS over TLS (`port 853`)** otomatik engellenir.
- **Infected devices (`DGA` ve DNS tünelleme):** Rastgele üretilmiş alan adları (**DGA**) sorgulayan veya DNS üzerinden veri tünellemeye çalışan cihazlar **Overview** ekranında işaretlenir ve [**System > Settings > Notifications**](/tr/manual/system-settings-logging-notifications/) üzerinden bildirilir. Antivirüs ve itibar sorguları dışarıda bırakılır; **cihazın bağlantısı kesilmez**.
- **Warning page (Uyarı sayfası):** İstemcilerde **Block Page CA** ([**System > Certificates**](/tr/manual/system-certificates/)) yüklüyse engellenen sitede neden engellendiği ve tehdit türü gösterilir; sertifika yoksa alan adı çözümlenmez.

## Overview, Threat log, Threat sources ve Exceptions

- **Overview (Genel Bakış):** Yanıtlanan sorgular, engellenen tehditler, tehdit sorgulayan cihazlar, durdurulan aşma girişimleri, zamana ve türe göre tehditler, en çok engellenen tehditler ve ilgilenilmesi gereken cihazlar.
- **Threat log:** Engellenen tehdit sorgularının ayrıntılı zaman akışı.
- **Threat sources:** Kaynakların durumu ve **Update now** anlık güncelleme düğmesi.
- **Exceptions:** **Never block** / **Always block** istisna listeleri ve alan adı sınama aracı.
- **Yalnızca yöneticilere özel ve denetim kayıtlı:** **Overview** ve **Threat log** hangi cihazın hangi alan adını sorguladığını gösterdiği için **yalnızca yöneticiler açabilir ve her görüntüleme işlemi denetim günlüğüne yazılır**.
