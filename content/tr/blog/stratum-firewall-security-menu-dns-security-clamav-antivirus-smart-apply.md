---
title: "Stratum Firewall: Yeni Security Menüsü, DGA Tespitli DNS Güvenliği, ClamAV Vekil Sunucu Antivirüsü ve Akıllı Apply"
date: 2026-12-15
author: "Stratum Security"
translationKey: "security-menu-dns-security-clamav-antivirus-smart-apply"
description: "Stratum Firewall yedi güvenlik motorunu yeni Security menüsü altında topluyor; 850 bin alan adlı DNS Güvenliği (Quad9 çevrimiçi denetim, DoH/DoT engelleme ve DGA/DNS tünelleme tespiti) ile ClamAV tabanlı Antivirüs (günde 12 kez güncellenen Cisco Talos imzaları) katmanlarını ekliyor, 120 saniyelik Keep onayını yalnızca erişimi kesebilecek değişikliklerle sınırlandırıyor ve WAN SSH saldırı korumasını devreye alıyor."
lead: "Yedi koruma katmanını tek Security menüsünden yönetin, zararlı yazılım, oltalama ve DGA komuta-kontrol alan adlarını daha bağlantı kurulmadan DNS katmanında durdurun, indirilen dosyaları ClamAV ile ağ geçidinde tarayın ve günlük kural değişikliklerini geri sayım beklemeden anında uygulayın."
images: ["/images/security-menu-dns-security-antivirus-architecture.svg"]
tags: ["firewall", "stratum firewall", "freebsd 15.1", "dns güvenliği", "dns security", "clamav", "antivirüs", "quad9", "dga", "doh", "cisco talos", "tehdit istihbaratı", "ssh güvenliği"]
---

![Stratum Firewall Birleşik Security Menüsü, DNS Güvenliği Tehdit İstihbaratı, ClamAV Vekil Sunucu Antivirüsü ve Akıllı Apply Mimarisi](/images/security-menu-dns-security-antivirus-architecture.svg)

[Stratum Firewall](https://stratumfw.com/tr/) üzerindeki tüm ağ koruma motorları artık yeni **`Security`** menüsü altında tek çatı altında buluşuyor — üstelik bu yapıya iki güçlü yeni güvenlik katmanı (**`Security > DNS Security`** ve **`Security > Anti Virus`**), 120 saniyelik **Keep** geri sayımını yalnızca yönetim erişimini kesebilecek değişikliklerde devreye sokan **Akıllı Apply** akışı ve otomatik **WAN SSH taşma koruması** eşlik ediyor.

Ayrıntılı kullanım rehberleri [Bölüm 06.11 — Güvenlik > DNS Güvenliği](/tr/manual/security-dns-security/), [Bölüm 06.12 — Güvenlik > Antivirüs](/tr/manual/security-anti-virus/), [Bölüm 06.9 — İndirme Kontrolü](/tr/manual/firewall-download-control/), [Bölüm 01 — Giriş](/tr/manual/introduction/), [Bölüm 09.1 — Yönetici Erişimi ve SSH](/tr/manual/system-settings-general-access/) ve [İndir ve Sürüm Arşivi](/tr/download/#changelog) sayfalarında yayında.

### 1. Tüm Koruma Katmanları Tek Yerde: Yeni `Security` Menüsü

**DNS Security**, **Web Filter**, **Application Control**, **Anti Virus**, **Download Control**, **Intrusion Detection** ve **Blocklists** ekranları artık sol ağaç menüdeki **`Security`** başlığı altında bir arada yer alıyor (mevcut sayfa yapıları ve adresleri aynen korunur).

### 2. Yeni: `Security > DNS Security` — Bağlantı Öncesi Tehdit İstihbaratı ve DGA Tespiti

Korunan ağlardaki cihazların sorguladığı her alan adı, bağlantı daha başlamadan tehdit istihbaratı listelerine karşı arka planda denetlenir; uç cihazlara hiçbir yazılım kurulmaz:

- **Ayrı ayrı seçilebilen beş tehdit kategorisi:** **Zararlı yazılım, oltalama ve botnet'ler** (*Malware, phishing & botnets*) · **Dolandırıcılık ve sahte mağazalar** (*Scams & fake shops*) · **Kripto madenciliği** (*Cryptomining*) · **Kötüye kullanılan barındırma ve dinamik DNS** (*Abused hosting & dynamic DNS*) · **Reklamlar ve izleyiciler** (*Ads & trackers*, isteğe bağlı).
- **Ticari kullanıma uygun açık kaynaklar ve belleğe duyarlı liste boyutu:** **HaGeZi** (`GPL-3.0`) ve **NoCoin** (`MIT`) listeleri her **6 saatte bir** güvenlik duvarı tarafından otomatik güncellenir. **6 GB ve üzeri** belleğe sahip sistemlerde **tam liste (~850.000 alan adı)**, daha düşük bellekli sistemlerde **standart liste (~290.000 alan adı)** kullanılır.
- **Gizlilik odaklı `Online check` — Quad9 *(isteğe bağlı, varsayılan kapalı)*:** Yerel listelerde bulunmayan alan adları 20'den fazla güvenlik ortağından beslenen kâr amacı gütmeyen **Quad9** servisine sorulabilir; yalnızca alan adı iletilir, **sorguyu hangi iç cihazın yaptığı asla gönderilmez**.
- **Filtre aşmayı durdurma (`DoH` ve `DoT`):** Cihazlar hangi dış DNS sunucusunu sorgularsa sorgulasın yanıt güvenlik duvarı tarafından verilir; bilinen **DNS over HTTPS (DoH)** sunucuları ve **DNS over TLS (`port 853`)** otomatik engellenir.
- **Enfekte cihaz tespiti (`DGA` ve DNS tünelleme):** Algoritmik üretilmiş sahte alan adları (**DGA**) sorgulayan veya DNS üzerinden veri kaçırmaya çalışan cihazlar bağlantıları kesilmeden **Overview** ekranında işaretlenir ve bildirimlerle raporlanır (antivirüs ve itibar sorguları hariç tutulur).
- **Uyarı sayfası ve denetim kayıtlı yönetim:** **Block Page CA** kuruluysa engellenen sitede tehdit türünü açıklayan uyarı sayfası gösterilir. **Overview** ve **Threat log** hangi cihazın hangi adresi sorduğunu içerdiği için **yalnızca yöneticiler açabilir ve her görüntüleme işlemi kaydedilir**; ayrıca **Threat sources** (*Update now*) ve **Exceptions** (*asla / her zaman engelle* + alan adı testi) sekmeleri sunulur.

### 3. Yeni: `Security > Anti Virus` — İndirme Akışında ClamAV Taraması

**Download Control** web vekil sunucusu üzerinden indirilen dosyalar cihazlara teslim edilmeden önce **ClamAV** motoruyla taranır:

| Yetenek | Çalışma Davranışı |
| :--- | :--- |
| **Müdahale Kipleri** | **Block** (virüslü dosya yerine tarayıcıda yakalanan virüsün adını gösteren uyarı sayfası açar) veya **Only record it** (dosyayı geçirip tespiti yalnızca günlüğe yazar) |
| **Dosya Türleri ve Boyut Sınırı** | Varsayılan olarak **program, betik, arşiv ve belgeleri** (seçilebilir) **25 MB** boyutuna kadar (**100 MB**'a kadar artırılabilir) tarar; büyük indirmeler bekletilmez |
| **Cisco Talos İmzaları** | Resmi ClamAV (**Cisco Talos**) imza veritabanı **günde 12 kez** güncellenir ve hızlı tarama için bellekte (~**1,3 GB** RAM) tutulur |
| **Kesintisiz (*Fail-Open*) Akış** | Tarayıcı meşgul veya erişilemez olduğunda indirmeler kesilmeden iletilir; uç cihazlardaki antivirüs yazılımının yanında ikinci ağ katmanı olarak görev yapar |

### 4. Akıllı Apply, Temiz Port Listeleri ve WAN SSH Taşma Koruması

- **Yalnızca erişim riski varsa 120 sn `Keep` adımı:** Otomatik geri alma sayacı artık **yalnızca** yönetim erişimini kesebilecek veya temel sistem yapısını değiştiren ayarlarda (**arayüzler, VLAN'lar, sanal IP'ler, ağ geçitleri, rotalar, yönetici erişimi, sistem ayarları, ince ayarlar, anti-lockout kuralı ve güncellemeler**) sorulur. Günlük güvenlik duvarı kuralları ve politikalar **anında** devreye girer; herhangi bir adım hata verirse otomatik geri alınır.
- **Atanmış portların gizlenmesi:** Bir arayüzde kullanılan port veya VLAN artık diğer arayüzlerin port seçim listelerinde görünmez.
- **WAN SSH saldırı kalkanı ve Cloud Edition SSH:** WAN üzerinde SSH açıkken aynı anda **10'dan fazla** veya dakikada **8'den fazla** bağlantı açan kaynak IP adresi, diğer adresleri etkilemeden WAN üzerindeki **tüm portlarda 1 saat boyunca** engellenir. **Cloud Edition** kurulumlarında ilk açılışta WAN port `22` üzerinden platform parolası ve SSH anahtarlarıyla `root` erişimi hazır gelir.
- **Servis sürekliliği düzeltmeleri:** **Download Control** her başlatma öncesinde Squid dizin sahipliklerini doğrular ve başlatma hatalarını Apply çubuğunda bildirir; güncellemelerden sonra **Traffic Log toplayıcısı**, **engelleme sayfası sunucusu** ve **indirme denetleyicisi** yeni kodla otomatik yeniden başlatılır. *(DNS Security tam listesi ve Anti Virus birlikte kullanılacaksa **8 GB RAM** planlanması önerilir.)*

### Hemen Yükseltin

Mevcut Stratum Firewall cihazlarınızı **`System > Update`** (`stratum-update run`) üzerinden OpenZFS Önyükleme Ortamı güvencesiyle tek tıkla yükseltebilir veya tüm sürüm notlarını [İndir](/tr/download/#changelog) sayfasında inceleyebilirsiniz.
