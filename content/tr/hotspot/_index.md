---
title: "Stratum Hotspot"
description: "Otel, lojman, kampüs ve çok şubeli işletmeler için https://hotspot.stratumfw.com üzerinde çalışan merkezi RADIUS tabanlı Stratum Hotspot yönetim paneli."
lead: "Stratum Hotspot yönetim paneli, Stratum FW ürün ailesinin resmî web sitesine entegre olarak https://hotspot.stratumfw.com adresinde çalışır."
translationKey: "stratum-hotspot-overview"
weight: 1
---

Stratum Hotspot yönetim paneli, Stratum FW ürün ailesinin resmî web sitesine entegre olarak **[https://hotspot.stratumfw.com](https://hotspot.stratumfw.com)** adresinde çalışır. Bu sayfa, panelin web sitesindeki yerini ve temel çalışma düzenini özetler. Panelin menülerinin ayrıntılı kullanımı için **[Stratum Hotspot Panel Kullanım Kılavuzu](/tr/hotspot/user-manual/)** sayfasına bakın.

## Genel bakış

| Özellik | Değer |
| :--- | :--- |
| **Panel adresi** | [https://hotspot.stratumfw.com](https://hotspot.stratumfw.com) |
| **Bağlı olduğu site** | `stratumfw.com` (ayrı bir alt alan adı olarak yayınlanır) |
| **Bağlantı güvenliği** | HTTPS (Let's Encrypt sertifikası) |
| **Barındırma** | Türkiye'de, İstanbul'daki bir veri merkezinde bulut sunucu |
| **Kimlik doğrulama** | E-posta ve parola; hesaplar yalnızca yönetici ve bayiler tarafından açılır |
| **Arayüz dili** | Türkçe |
| **Misafir karşılama ekranı dilleri** | Türkçe, English, Русский, Deutsch |

## Web sitesi ile ilişkisi

- Panel, `stratumfw.com` sitesinden ayrı bir alt alan adında (`hotspot.stratumfw.com`) çalışır. Bu sayede ürün sitesinden bağımsız olarak güncellenebilir ve ölçeklenebilir.
- Panelin görünümü (logo, renk paleti, koyu tema) Stratum FW ürün ailesiyle aynı çizgidedir.
- **Herkese açık kayıt yoktur.** Panele giriş için hesap, Stratum yöneticisi veya yetkili bir bayi tarafından oluşturulur ve bilgileri kullanıcıya iletilir.

## Çalışma mantığı

1. **Hotspot ağı** (örneğin otel, lojman veya işletmedeki Wi‑Fi) bir router ya da güvenlik duvarı üzerinde yayınlanır. Desteklenen cihazlar panelin *Cihazlar* sayfasındaki cihaz türü listesinde görünür (sunucu tarafında hiçbir değişiklik gerektirmeden MAC adresiyle giriş, `Called-Station-Id` ve UDP `5514` üzerinden 5651 bağlantı kaydıyla doğrudan MikroTik yerine geçebilen **Stratum Firewall** `Services > Captive Portal` ve MikroTik RouterOS dahil).
2. Misafir ağa bağlandığında cihazın **karşılama ekranı** açılır. Bu ekran müşterinin kendi logosu, rengi ve metinleriyle panelden özelleştirilir.
3. Giriş bilgileri cihazdan merkezî **RADIUS** sunucusuna sorulur (kimlik doğrulama portu `1812`, hesap/oturum portu `1813`). Sunucu, panelde tanımlı kullanıcıyı, paketi (hız ve süre) ve izinli/engelli MAC listesini kontrol edip cevap verir.
4. Cihaz, oturum başlangıç ve bitiş bilgilerini de sunucuya bildirir. Panel bu bilgileri **Anlık bağlılar**, **Genel bakış** ve **Kayıtlar** sayfalarında gösterir.
5. Cihazın sunucuya bağlanması için yalnızca cihazın RADIUS ayarına sunucu adresi, portlar ve cihaza özel **paylaşılan parola** girilir. Bu bilgiler panelde *Cihazlar → Bağlantı bilgisi* penceresinden alınır. Cihaz tarafında port yönlendirme (NAT) gerekmez; cihaz sunucuya kendisi bağlanır.

## Çok kiracılı yapı

Panel tek bir kurulumda birden çok kurumu birbirinden ayırarak yönetir:

- **Sistem yöneticisi:** Tüm bayileri, müşterileri ve cihazları görür ve yönetir.
- **Bayi:** Ürünü satan ortak. Yalnızca kendi müşterilerini görür ve yönetir.
- **Müşteri:** Hizmeti kullanan kurum (otel, lojman, işletme). Yalnızca kendi kurumunun hotspot verilerini görür.

Bir müşterinin verisine başka bir müşteri veya başka bir bayi erişemez. Roller ve yetkiler **[Panel Kullanım Kılavuzu](/tr/hotspot/user-manual/)** içinde ayrıntılı anlatılır.

## Oturum ve erişim güvenliği

- Parolalar yalnızca güçlü bir özet (hash) olarak saklanır; en az 12 karakter zorunludur.
- Oturum 8 saat sonra kendiliğinden kapanır.
- Art arda hatalı giriş denemeleri geçici olarak engellenir (aynı e-posta için 5, aynı IP adresi için 20 hatalı deneme, 15 dakika içinde).
- Hesap ekleme, cihaz değiştirme, parola yenileme gibi yönetim işlemleri denetim kaydına yazılır.
- Tüm trafik HTTPS ile şifrelenir.

## Sık sorulan sorular

**Panele nasıl hesap açtırırım?**
Hesaplar herkese açık biçimde açılmaz. Hesabınızı Stratum ekibi veya bağlı olduğunuz bayi oluşturur ve giriş bilgilerini size iletir.

**İkinci bir lokasyon (şube) için hotspot gerekirse ne yapmalıyım?**
Yeni lokasyon ve cihaz tanımı Stratum ekibi veya bayiniz tarafından yapılır; ekibe başvurmanız yeterlidir.
