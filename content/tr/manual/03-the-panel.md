---
title: "Paneli tanıyın"
seo_title: "03 Paneli tanıyın — Stratum FW Kullanım Kılavuzu"
description: "Stratum FW panelinin düzeni, Save ve Apply changes düğmelerinin farkı ve kullanıcı rollerinin yetkileri."
weight: 30
chapter_num: "03"
url: "/tr/manual/the-panel/"
aliases:
  - "/tr/resources/documentation/panel-tour/"
translationKey: "manual-the-panel"
---

## Ekranın düzeni

![Solda menü, üstte bildirimler ve hesabınız, ortada sayfa](/images/manual/v055/menu.png)

- **Sol menü** bölümleri açılır ve kapanır. Bir bölümü açtığınızda öbürü kapanır.
- Sol üstteki **logo** sizi her sayfadan Dashboard'a götürür.
- Sağ üstte **bildirimler**, **tema** (koyu, açık veya sistem), cihazın adı, hesabınız ve çıkış düğmesi vardır.
- Çoğu formun sağında o sayfayı anlatan kısa bir yardım kutusu bulunur.

Portlar panelde **Port0, Port1, Port2** diye adlandırılır. Bir VLAN, "Port1 VLAN 20" gibi portuyla birlikte yazılır.

## Önce Save, sonra Apply changes {#save-and-apply}

Stratum FW'de bilmeniz gereken en önemli kural budur: **Save** ayarı kaydeder, **Apply changes** çalıştırır. Kaydedilmiş ama henüz çalışmayan bir değişiklik varsa sayfanın üstünde yeşil bir çubuk belirir.

![Bekleyen değişiklik çubuğu](/images/manual/v055/applybar.png)

- **Apply changes:** Kaydettiğiniz bütün değişiklikleri çalıştırır. Birkaç sayfada değişiklik yapıp hepsini bir kerede uygulayabilirsiniz.
- **Discard:** Son uygulamadan sonra kaydettiklerinizi siler.

Apply önce yeni ayarları denetler. Bir hata bulursa hiçbir şeyi değiştirmez ve nedenini çubukta yazar. Uygulama sırasında bir adım başarısız olursa önceki ayarlara kendisi döner. Ayrıntılı çıktı **Diagnostics > System Logs > Configuration** sekmesindedir.

> **Dikkat:** Panele erişimi değiştiren ayarlarda (LAN adresi, panelin portu, yönetim erişimi) Apply'dan önce bir kez daha kontrol edin. Panele ulaşamaz olursanız konsol menüsündeki **6) Management access** erişim ayarlarını varsayılana döndürür.

Bazı ayarlar Apply beklemeden hemen çalışır: bildirimler, otomatik yedekleme, Web Filter istisnaları, saldırı tespit kategorileri gibi. Bu sayfalarda "Takes effect at once" yazar.

## Kullanıcı rolleri

| Rol | Neler yapabilir? |
| :--- | :--- |
| **Administrator** | Her şeyi. |
| **Operator** | Sayfaların çoğunu görür, tanılama araçlarını kullanır, captive portal kullanıcılarını yönetir. Ayar değiştiremez. |
| **Read-only** | Sayfaların çoğunu görür, hiçbir şeyi değiştiremez. |

Kullanıcılar, yedekler, güncelleme, AI Assistant ve kişisel veri içeren raporlar (Web Activity, engellenen siteler, paket yakalama) yalnızca yöneticilere açıktır.

## Ayrıntılar

### Tek yapılandırma dosyası

Panelde ayarladığınız her şey - arayüzler, kurallar, VPN'ler, servisler - tek bir dosyada, `/usr/local/etc/stratum/config.json` içinde tutulur. Sistemin kendi yapılandırma dosyaları (`/etc/pf.conf`, DNS ve DHCP yapılandırması, VPN yapılandırması vb.) bu dosyadan **otomatik üretilir**. Bu dosyaları elle düzenlemeyin: bir sonraki Apply işlemi onları yeniden yazar.

Gizli veriler bunun istisnasıdır: parolalar, özel anahtarlar, ön paylaşımlı anahtarlar (PSK), RADIUS sırları ve API anahtarları yalnızca sistemin okuyabildiği ayrı dosyalarda saklanır. Asla `config.json` içine yazılmaz ve tarayıcıya geri gönderilmez; ilgili sayfa gizli bilginin kendisini değil, yalnızca kayıtlı olduğunu gösterir.

### Anında etkili olan değişiklikler

Bazı ayarlar yalnızca panelin kendisini ilgilendirir veya zamanlanmış görev olarak çalışır; bunlar Apply gerektirmeden kaydedildiği anda devreye girer: oturum zaman aşımı ve giriş bildirimi, bildirim kanalları, otomatik yedeklemeler, MCP erişimi, engelleme listeleri ile Web Filtresi ve saldırı tespit sisteminin güncelleme zamanlamaları, ayrıca saldırı tespit kategorileri ve devre dışı bırakılan kurallar. **Discard** bu ayarlara dokunmaz.

Aynı durum operasyonel işlemler ve hesap listeleri için de geçerlidir: açık bağlantıları sonlandırma, captive portal cihaz bağlantısını kesme, captive portal kullanıcı hesapları ve logoları, Uygulama Kontrolü engelleme sayfası ayarları ile Web Filtresi istisnaları ve anahtar kelime aksiyonları. Bu şekilde çalışan sayfalar ilgili ayarın yanında bunu açıkça belirtir.
