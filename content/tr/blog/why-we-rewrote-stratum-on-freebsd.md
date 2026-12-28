---
title: "Stratum Firewall'ı Neden FreeBSD Üzerine Yeniden Yazdık (Ve Neden Geriye Bakmadık)"
date: 2026-11-03
author: "Stratum Security Team"
description: "Parçalanmış bir Linux prototipinden modern, FreeBSD tabanlı, API odaklı bir NGFW'ye (Yeni Nesil Güvenlik Duvarı) uzanan mühendislik yolculuğumuza derinlemesine bir bakış."
tags: ["freebsd", "architecture", "ngfw", "declarative-config", "mimari"]
---

> **Tarihsel not:** Bu yazı ürünün ilk geliştirme dönemini anlatır. Bugünkü yapı için [Mimari](/tr/product/architecture/) sayfasına bakın.

Stratum Firewall projesini başından beri takip ediyorsanız, devasa bir mimari değişimi fark etmişsinizdir. Onlarca farklı harici bağımlılığa (Suricata, CrowdSec, Stalwart) sahip, Debian tabanlı ağır bir Linux cihazından, yepyeni ve derli toplu bir **FreeBSD tabanlı Ağ Güvenliği İşletim Sistemine** geçtik.

Bunu Linux kötü olduğu için yapmadık. Bunu, ağ mühendisleri olarak bizim bile kullanmak isteyeceğimiz bir güvenlik duvarı inşa etmek istediğimiz için yaptık.

İşte sıfırlama düğmesine neden bastığımızın ve FreeBSD'ye geçişimizin bugüne kadarki en iyi kararımız olmasının hikayesi.

## "Araçlar Koleksiyonu" Yaklaşımının Sorunu

İlk prototipimiz çalışıyordu, ancak kırılgandı. `iptables` (ve daha sonra `nftables`), Python betikleri, harici bir IDS ve ağır veritabanı bağımlılıkları üzerine inşa edilmişti.

Sorun **durumdu (state)**. Bir güncelleme bir paketi bozarsa, güvenlik duvarı da bozulurdu. Bir yapılandırma betiği yarıda başarısız olursa, bağlantıyı kaybedebilirdiniz. Özellikle güvenlik duvarı olmak üzere tasarlanmamış bir işletim sisteminin üzerine kumdan bir kale inşa ediyorduk.

## Dönüm Noktası: Neden FreeBSD?

Paketleri yönlendirmek ve trafiği filtrelemek için sıfırdan tasarlanmış bir işletim sistemine ihtiyacımız vardı. Üç ödün vermez nedenle FreeBSD'yi seçtik:

### 1. `pf` Paket Filtresi
OpenBSD'den gelen `pf`, durum bilgili paket denetimi için dünya çapında altın standart olarak kabul edilir. İnanılmaz derecede hızlı, okunabilir ve kendini kanıtlamıştır. FreeBSD'yi kullanarak, kurallarımızı kullanıcı alanındaki bir proxy üzerinden çevirmek yerine doğrudan çekirdeğin yerel filtreleme motoruyla etkileşime girebiliriz.

### 2. Paket Yığını Değil, Uyumlu İşletim Sistemi
FreeBSD eksiksiz bir işletim sistemidir. Çekirdek, ağ araçları (`ifconfig`, `pfctl`) ve kullanıcı alanı birlikte geliştirilir. Artık bir Linux dağıtım güncellemesinin ağ yığınımızı bir gecede bozması konusunda endişelenmiyoruz. Öngörülebilir, kararlı ve güvenlidir.

### 3. Çekirdek İçi (In-Kernel) Performans
WireGuard'ın çekirdekte yerel olarak çalışmasından `dummynet` trafik şekillendirmeye kadar FreeBSD, mütevazı donanımlarda bile ağ iş yüklerini hat hızında (wire speed) yönetir.

## Bildirimsel Yapılandırmanın Gücü

Belki de en önemli değişiklik işletim sistemi değil, yapılandırmayı ele alma şeklimizdir.

Eski sistemde, `iptables` veya `pf.conf` dosyalarını manuel olarak düzenlemeniz gerekiyordu. Stratum FW'de **Bildirimsel Yapılandırma Motorunu** tanıttık.

Niyetinizi web arayüzünde yapılandırırsınız. Biz bu niyeti tek bir, insan tarafından okunabilir `config.json` dosyasına kaydederiz. Ardından Python motorumuz bu JSON'u yerel FreeBSD yapılandırma dosyalarına (`pf.conf`, `wg0.conf` vb.) çevirir.

**Bu neden oyunun kurallarını değiştirir?**

- **Sıfır Kilitlenme (Safe-Apply):** Herhangi bir yapılandırma çekirdeğe uygulanmadan önce, motorumuz `pfctl -nf` kullanarak test eder. Bağlantınızı kesecek bir yazım hatası yaparsanız, sistem bunu uygulamanızı engeller. Panele LAN'dan erişimi koruyan bir kural da her durumda açık kalır.
- **Tek yapılandırma dosyası:** Bütün ayarlar tek dosyada durduğu için yedeklemek, geçmişe dönmek ve başka bir cihaza taşımak kolaydır.
- **Mutlak Şeffaflık:** Yapılandırmalarımızı bir SQLite veritabanında veya tescilli bir ikili dosyada saklamıyoruz. Sunucuya SSH ile bağlanabilir, `/etc/pf.conf` dosyasını açabilir ve çekirdeğin tam olarak ne çalıştırdığını görebilirsiniz.

## Sıfır Bağımlılıklı WireGuard

Minimal bir saldırı yüzeyine olan bağlılığımızı kanıtlamak için, sadece harici bir VPN kütüphanesini sarmalamadık. X25519 kriptografisini kendimiz uyguladık. Bu, Stratum FW'deki WireGuard'ın harici bağımlılıklarının olmadığı ve maksimum verimlilikle çalıştığı anlamına gelir. *(Not: Anahtar üretimi artık denetlenmiş Python `cryptography` paketi üzerinden OpenSSL kullanmaktadır; kriptografi denetlenmiş kütüphanelere bırakılmalıdır.)*

## Bugün

Bu yazıda anlatılan temel tamamlandı. Kurulum dosyaları yayında, birden fazla internet hattı, tehdit koruması ve High Availability ürünün içinde. Neyin hangi sürümde geldiğini [sürüm notlarında](/tr/download/#changelog) görebilirsiniz.

---

*Mimariyi yakından görmek için [Mimari](/tr/product/architecture/) sayfasını okuyun veya paneli [canlı demoda](https://demo.stratumfw.com) gezin.*
