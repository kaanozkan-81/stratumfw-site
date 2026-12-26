---
title: "Security > Web Filter"
seo_title: "07.2 Security > Web Filter — Stratum FW Kullanım Kılavuzu"
description: "Siteleri kategoriye göre engeller: kumar, yetişkin içerik, sosyal medya, oyun, VPN servisleri ve diğerleri."
weight: 180
chapter_num: "07.2"
url: "/tr/manual/firewall-web-filter/"
aliases:
  - "/tr/manual/06-06-firewall-web-filter/"
translationKey: "manual-06-06-firewall-web-filter"
---

> **0.55.19 ve sonrası:** Web Filter hazır politikalarla gelir (Office, Office strict, Basic, Guest Wi-Fi) ve her ağın politikası tek sayfadan seçilir. 0.55.24 ile [Türkiye için günlük site listesi](/tr/stratum-intel/) eklendi. Aşağıdaki ekranlar 0.55.14 sürümündendir.

Siteleri kategoriye göre engeller: kumar, yetişkin içerik, sosyal medya, oyun, VPN servisleri ve diğerleri.

![Web Filter sayfası](/images/manual/v055/webfilter.png)

1. **Add policy** düğmesine basın ve ilkeye ad verin.
2. İlkenin geçerli olacağı ağları, kullanıcıları veya grupları seçin. Bir ağ yalnızca bir ilkede olabilir. Kullanıcıya verilen ilke, ağının ilkesinden önce gelir.
3. Kategorileri işaretleyin. Misafir ağı için kumar, yetişkin içerik (compact list), zararlı yazılım ve oltalama iyi bir başlangıçtır.
4. İsterseniz **Safe Search** seçin: Google, Bing ve DuckDuckGo uygunsuz sonuçları gizler, YouTube kısıtlı modda açılır.
5. Kaydedin ve uygulayın.

![İlke ve kategoriler](/images/manual/v055/webfilter-policy.png)

- **Blocked** bölümü engellenen kategorileri, siteleri ve cihazları gösterir.
- **Check a site** bir sitenin hangi kategoride olduğunu söyler.
- **Exceptions** kutusuna yazılan siteler hiçbir zaman engellenmez. Hemen çalışır.
- **Keywords**, adında belirli bir sözcük geçen siteleri yakalar. Sürekli ad değiştiren bahis siteleri için kullanışlıdır. Çalışması için ilkede **Your own list** kategorisi işaretli olmalıdır.

> **Not:** Tarayıcıda "site engellendi" sayfasının görünmesi için önce **System > Certificates** sayfasında **Block Page CA** oluşturup cihazlara yüklemeniz gerekir. Yüklemezseniz site yalnızca açılmaz.

## Ayrıntılar

### Politikalar (Policies)

**Add policy** düğmesi politika düzenleme sayfasını açar.

| Alan | Anlamı |
| :--- | :--- |
| **Name** | Politika adı, örneğin *Guests* veya *Staff*. |
| **Enabled** | Devre dışı bırakılan bir politika ayarlarını korur ancak hiçbir engelleme yapmaz. |
| **Networks** | Politikanın uygulanacağı iç ağlar ile OpenVPN ve WireGuard istemci ağları. Bir ağ aynı anda yalnızca tek bir politikada yer alabilir. |
| **Safe Search** | Google, Bing ve DuckDuckGo aramalarında müstehcen sonuçları gizler, YouTube'u Kısıtlı Mod'da çalıştırır - kullanıcıların tarayıcıdan kapatabileceği bir ayar değil, doğrudan güvenlik duvarı tarafından zorunlu kılınan bir denetimdir. |
| **Blocked categories** | Seçilen ağlar için engellenecek site kategorileri. |

Yeni seçilen kategoriler Apply işlemi sırasında indirilir. Çok geniş kategoriler ek bellek kullanır; sayfa tahmini bellek ihtiyacını gösterir.

Politikalar yalnızca bir ağ arayüzünü değil, [**Firewall > Network Users**](/tr/manual/firewall-network-users/) altında IP veya MAC adresine göre tanımlanan belirli bir **kullanıcıyı** veya **cihaz grubunu** da doğrudan hedefleyebilir; böylece aynı ağdaki farklı kişi ve ekiplere ayrı Web Filtresi kuralları uygulanabilir.

#### Kategoriler

| Grup | Kategoriler |
| :--- | :--- |
| **Adult** (Yetişkin ve Sakıncalı) | Adult (full list), Adult (compact list), Mixed adult content, Lingerie, Dating, Sexual education, Gambling, Drugs, Violence and hate, Dangerous material, Sects |
| **Security** (Güvenlik) | Malware, Phishing, Cryptojacking, Stalkerware, DDoS services, Hacking, Dialers, Fake news, Marketingware, Residential proxies |
| **Getting around the filter** (Filtreyi Aşma Araçları) | VPN services, DNS over HTTPS servers, Proxies and anonymizers, URL shorteners, Remote control, Dynamic DNS |
| **Social and communication** (Sosyal ve İletişim) | Social networks, Chat, Forums, Blogs, Webmail |
| **Entertainment** (Eğlence) | Games, Audio and video, Radio, Sports, Manga, Celebrities, News, Astrology |
| **Shopping and money** (Alışveriş ve Finans) | Shopping, Banks, Finance, Cryptocurrency, Job search, Advertising |
| **Downloads and hosting** (İndirme ve Barındırma) | Downloads, File hosting, Warez, Web hosting |
| **Other** (Diğer) | Artificial intelligence, Translation, Cheating, Mobile phones, Cooking, Educational games |

**Kategori seçimi.** Bir misafir ağında herkesin engellenmesini beklediği temel kategorilerle başlayın: **Adult**, **Gambling**, **Malware** ve **Phishing**. Zamanla ihtiyaca göre ekleme yapın; sayfadaki **Blocked** görünümü filtrenin neleri durdurduğunu gösterir.

**Adult (full list)** milyonlarca alan adı içerir ve yüksek miktarda bellek kullanır; **Adult (compact list)** ise çok daha düşük bellek kullanımıyla bilinen başlıca siteleri kapsar ve çoğu güvenlik duvarı için doğru tercihtir.

**Getting around the filter** grubu - VPN servisleri, DNS-over-HTTPS sunucuları ve web vekil sunucuları - filtreyi aşmaya çalışan bir kullanıcının ilk deneyeceği yöntemlerdir. Filtrenin delinmemesi gereken ağlarda bu grubu da engelleyin.

Kategoriler günlük olarak güncellenen Université Toulouse Capitole UT1 kara listelerinden (CC BY-SA 4.0) ve Block List Project kaynaklarından derlenir.

### Filtrenin aşılmasını zorlaştırma

Filtre DNS üzerinden çalıştığı için başka bir DNS sunucusuna soru soran cihaz filtrelenmez. Bu açık kapıları kapatmak için:

1. Filtrelenen ağların **DNS sorgularını güvenlik duvarına zorunlu yönlendirin** (**Services > DNS Resolver** veya [**Diagnostics > Web Activity**](/tr/manual/diagnostics-web-activity/) altındaki *Send all DNS to the firewall*): dışarıdaki başka bir DNS sunucusuna giden sorgular şeffaf biçimde güvenlik duvarına çevrilir.
2. **"Getting around the filter" kategorilerini engelleyin** - VPN servisleri, DNS over HTTPS sunucuları, vekil sunucular.
3. İsteğe bağlı olarak DNS engelleme listelerindeki ([**Security > Blocklists**](/tr/manual/firewall-blocklists/)) **DoH** kategorisini de açarak tarayıcıların şifreli DNS kullanmasını önleyin.

DNS tabanlı hiçbir filtre listelerin henüz tanımadığı özel bir VPN sunucusuna bağlanan kullanıcıyı tek başına durduramaz; ancak bu üç adım birlikte uygulandığında pratikte neredeyse tüm aşma girişimlerini engeller.

### Anahtar Kelimeler — İsme Göre Yeni Siteler (Keywords)

Genel kategori listeleri günde bir kez güncellenirken yasa dışı bahis, kumar ve taklit siteler çoğu zaman saat içinde bile yeni numaralı alan adlarına (`site1234.com`, `site1235.com` ...) geçer. **Keywords** sekmesi, ağdaki herhangi bir cihaz güvenlik duvarının Unbound DNS çözümleyicisine sorduğu anda bu yeni alan adlarını içlerindeki marka veya kelimeyle (örneğin `bahis` ya da `casino`) anında yakalar:

| Çalışma Modu | Anahtar kelimeyle eşleşen yeni bir alan adı görüldüğünde ne olur? |
| :--- | :--- |
| **List them only** *(varsayılan)* | Yakalanan yeni siteyi eşleşen anahtar kelime, saat ve ilk sorgulayan cihazla birlikte listeler; tek tıkla **engelleyebilir** (**Your own list** içine ekler), **yok sayabilir** (*Ignore*) veya **İstisnalara** (*Exception*) ekleyebilirsiniz. |
| **Block them at once** | Alan adını doğrudan **Your own list** (Kendi listeniz) kategorisine ekler ve bu kategoriyi seçen tüm Web Filtresi politikalarında saniyeler içinde engeller (politikada engelleme sayfası açıksa özel sayfayı da gösterir). |

- **Yalnızca sitenin kendi adı sayılır:** Alt alan adları (*subdomains*) veya üst düzey alan adı uzantıları (`.com`, `.bet` vb.) eşleşme tetiklemez; **Exceptions** (İstisnalar) her zaman önceliklidir.
- **Web Activity kapalıyken sıfır kayıtla çalışır:** [**Diagnostics > Web Activity**](/tr/manual/diagnostics-web-activity/) kapalı olsa bile çalışır; toplayıcı DNS sorgularını yalnızca anahtar kelimeler için izler ve diske hiçbir gezinme geçmişi kaydetmez.

### Kategori güncellemeleri

| Ayar | Anlamı |
| :--- | :--- |
| **Category list updates** | 6 saatte bir, 12 saatte bir, günlük, haftalık veya **Off (manual updates only)**. |
| **On**, **At** | Güncelleme günü (haftalıkta) ve saati. |

**Update lists now** listeleri hemen günceller. Başarısız bir indirme önceki çalışan listeyi korur.
