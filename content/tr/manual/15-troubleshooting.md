---
title: "Sorun giderme"
seo_title: "15 Sorun giderme — Stratum FW Kullanım Kılavuzu"
description: "Panel açılmıyorsa, internet yoksa, DNS veya port yönlendirme çalışmıyorsa, bir site engelleniyorsa ya da ağ yavaşsa nelere bakılır?"
weight: 550
chapter_num: "15"
url: "/tr/manual/troubleshooting/"
aliases:
  - "/tr/manual/13-01-troubleshooting/"
translationKey: "manual-13-01-troubleshooting"
---

## Panele ulaşılamıyor

| Kontrol | Nasıl? |
| :--- | :--- |
| Adres doğru mu? | Konsol menüsünün üstünde panelin adresleri yazar |
| Giriş engellendi mi? | 15 dakika bekleyin veya başka bir cihazdan deneyin |
| Panel mi durdu? | Konsol: **4) Restart web panel** |
| Yönetim ayarı mı hatalı? | Konsol: **6) Management access > 2** |
| Parola veya telefon mu kayıp? | Konsol: **3) Reset admin password** |

## İnternet yok

1. **Dashboard:** WAN **up** görünüyor mu? Görünmüyorsa kabloyu, modemi ve sağlayıcıyı kontrol edin.
2. **Diagnostics > Ping:** `1.1.1.1` yanıt veriyor mu? Veriyorsa güvenlik duvarının interneti vardır.
3. **DNS lookup:** Bir site adı deneyin. Çalışmıyorsa **Services > DNS Resolver** sayfasındaki uyarıya bakın.
4. Cihaz doğru ağdan adres almış mı, ağ geçidi güvenlik duvarı mı?
5. **Firewall > Rules:** Cihazın ağında izin veren bir kural var mı?
6. **Firewall Log:** Cihazın adresini arayın.

## Bir site veya uygulama açılmıyor

Sırayla bakın: **Web Filter > Check a site**, **Blocklists > Check a domain**, **DNS Security > Exceptions > Check a domain**, **Application Control > Blocked**, **Firewall Log**. Engelleyeni bulunca yalnızca o siteye istisna ekleyin.

## Port yönlendirme çalışmıyor

1. Dışarıdan mı deniyorsunuz?
2. **Allowed source** deneme yaptığınız adresi kapsıyor mu?
3. Firewall Log'da o porta gelen paket görünüyor mu? Görünmüyorsa trafik size ulaşmıyordur: önünüzdeki modem de yönlendirme yapıyor olabilir.
4. Sunucunun ağ geçidi bu güvenlik duvarı mı? Sunucunun kendi güvenlik duvarı portu açık mı?

## Yavaşlık

Dashboard'da işlemci ve belleğe, **Traffic Graphs** sayfasında hattın dolup dolmadığına, **Traffic Log** sayfasında kimin kullandığına bakın. Intrusion Detection **Block** modu ve çok sayıda liste en çok kaynak kullanan özelliklerdir.

## Yardım isterken

Sürüm numarasını, ne yaptığınızı ve ne olduğunu yazın. Günlükten ilgili satırları ekleyin. **Paylaşmadan önce genel IP adreslerini ve kullanıcı adlarını gizleyin.** Parola, anahtar veya yedek dosyası paylaşmayın.

## Ayrıntılar

### DNS çalışmıyor

| Belirti | Kontrol edilecek nokta |
| :--- | :--- |
| Güvenlik duvarının kendisi dahil hiçbir ad çözülmüyor | [**Services > Service Status**](/tr/manual/services-service-status/): DNS çözümleyici çalışıyor mu? [**Services > DNS Resolver**](/tr/manual/services-dns-resolver/): üst DNS sunucuları erişilebilir mi (ping atın)? *Resolver* modunda WAN hattının internetteki kök DNS sunucularına çıkışına izin verilmelidir. |
| Güvenlik duvarı çözüyor ama cihazlar çözemiyor | Cihazlar DNS sunucusu olarak güvenlik duvarını almalıdır ([**Services > DHCP Server**](/tr/manual/services-dhcp-server/): DNS servers alanı boş). Arayüz kuralları güvenlik duvarına DNS (port 53) izni vermelidir. Alt yönlendirici arkasındaki ağlara ([**Interfaces > Routes**](/tr/manual/interfaces-routes/)) Unbound henüz doğrudan yanıt vermez - bu ağlara şimdilik ayrı DNS sunucusu tanımlayın. |
| Yalnızca tek bir site çözülmüyor | [**Security > Blocklists**](/tr/manual/firewall-blocklists/) ve [**Security > Web Filter**](/tr/manual/firewall-web-filter/) (**Keywords** / *Your own list* dahil) sayfalarındaki sorgulama araçlarıyla alan adının hangi liste veya kategori tarafından engellendiğini kontrol edin. Yanıt `198.18.0.1` dönüyorsa bir [**Uygulama Kontrolü**](/tr/manual/firewall-application-control/#engelleme-sayfası-block-page) kuralı engelleme sayfasını gösteriyordur. |
| Yerel iç adlar çözülmüyor | [**Services > DNS Resolver**](/tr/manual/services-dns-resolver/): *host overrides* ve yerel alan adı (`Local domain`); Active Directory için etki alanı denetleyicisine *domain override* ekleyin. |
| Değişiklikten sonra eski yanıt geliyor | Cihazlar yanıtları birkaç dakika önbellekte tutar - Windows'ta `ipconfig /flushdns` çalıştırın. |

### VPN bağlanmıyor

[**VPN > OpenVPN**](/tr/manual/vpn-openvpn/), [**VPN > WireGuard S2S**](/tr/manual/vpn-wireguard-s2s/) ve [**VPN > IPsec**](/tr/manual/vpn-ipsec/) bölümlerindeki sorun giderme tablolarına bakınız. Özetle:

- dış adres ve port dışarıdan erişilebilir olmalı (modem arkasındaysa yönlendirilmiş olmalı);
- **System Logs > Authentication** (OpenVPN girişleri), **IPsec log** ve WireGuard son el sıkışma zamanını (*Last handshake*) kontrol edin;
- VPN istemcilerinin erişebileceği yerel ağlar işaretlenmiş olmalı ve VPN tünel ağı kullanıcının ev ağıyla çakışmamalıdır.

### Bir web sitesi veya uygulama engelleniyor

1. Sitenin alan adıyla [**Security > Web Filter**](/tr/manual/firewall-web-filter/) (**Check a site** ve **Keywords** sekmesi) ile [**Security > Blocklists**](/tr/manual/firewall-blocklists/) sorgulama araçlarını çalıştırın: hangi kategori, anahtar kelime eşleşmesi (*Your own list*) veya DNS listesi engelliyor? İlgili sayfadan istisna (*Exception* / *Allow list*) ekleyin ya da kategoriyi/listeyi kapatın.
2. [**Security > Application Control > Blocked**](/tr/manual/firewall-application-control/): bir Uygulama Kontrolü kuralı uygulamanın TLS / QUIC el sıkışmasını mı kesiyor ya da `198.18.0.1` engelleme sayfasına mı yönlendiriyor? Kurala cihaz istisnası ekleyin veya kuralı **Monitor only** kipine alın. `https://` sitelerde engelleme sayfası yerine sertifika uyarısı çıkıyorsa istemciye **Block Page CA** sertifikasını yükleyin ([**System > Certificates**](/tr/manual/system-certificates/#block-page-ca)).
3. [**Diagnostics > Firewall Log**](/tr/manual/diagnostics-firewall-log/): bağlantı bir IP engelleme listesi veya güvenlik duvarı kuralı tarafından mı durduruluyor?
4. [**Security > Intrusion Detection > Alerts**](/tr/manual/services-intrusion-detection/): engelleme modundaki bir arayüzde Suricata mı düşürüyor? Yanlış pozitifse ilgili kuralda **Disable rule** kullanın.

### Güvenlik duvarı veya internet yavaş

| Kontrol | Bakılacak yer |
| :--- | :--- |
| CPU, bellek ve işlemci sıcaklığı | [**Dashboard**](/tr/manual/dashboard/) |
| Hat kapasitesinin dolması | [**Diagnostics > Traffic Graphs**](/tr/manual/diagnostics-traffic-graphs/) - tepe (*peak*) hızların hat sınırına dayanması |
| Kapasiteyi hangi cihazın tükettiği | [**Diagnostics > States**](/tr/manual/diagnostics-tools/), [**Web Activity**](/tr/manual/diagnostics-web-activity/) |
| Çok fazla eşzamanlı bağlantı | [**System > Settings > Firewall & NAT**](/tr/manual/system-settings-firewall-networking-tunables/): kullanımdaki durum sayısının üst sınıra oranı |
| Block modunda Saldırı Tespit (IPS) | Suricata yüksek CPU kullanabilir: kategori sayısını azaltın veya çok yoğun arayüzlerde *Watch* kipini seçin |
| Hat hızının altında geçiş performansı | [**System > Settings > Networking**](/tr/manual/system-settings-firewall-networking-tunables/): önce LRO, gerekirse TSO donanım hızlandırmasını kapatın |

#### İndirme Kontrolü (Download Control) açıkken bir site veya indirme çalışmıyor

- **Vekil sunucuyu kullanan bilgisayarlarda HTTPS sertifika uyarısı:** Port `3128` vekil sunucusuna yönlendirilen cihazlara [**Inspection CA**](/tr/manual/system-certificates/#inspection-ca) sertifikasının (`System > Certificates > Inspection CA`, Block Page CA'dan ayrıdır) yüklendiğini doğrulayın.
- **Bankacılık, `gov.tr` veya sertifika sabitleme kullanan uygulamalar bağlanamıyor:** İlgili alan adını [**Security > Download Control**](/tr/manual/firewall-download-control/) altındaki **Bypass list** bölümüne ekleyin (veya varsayılan bypass listesini tek tıkla yükleyin); bu sitelerin bağlantısı vekil sunucu tarafından açılmaz.
- **Güvenilir bir iş ortağından indirilen yükleyici engelleniyor:** Alan adını **Always allowed** listesine ekleyin; indirmeler denetlenip **Downloads** sekmesine kaydedilmeye devam eder ancak engellenmez. Adı ikili dosya gibi görünen düz metin veriler (Google servislerinin `response.bin` JSON ekleri gibi) otomatik olarak metin kabul edilip geçirilir.
