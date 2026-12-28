---
title: "System > High Availability"
seo_title: "10.6 System > High Availability — Stratum FW Kullanım Kılavuzu"
description: "İki Stratum FW tek güvenlik duvarı gibi çalışır. Çalışan cihaz durursa veya kablosu çıkarsa öbürü birkaç saniyede devralır."
weight: 410
chapter_num: "10.6"
url: "/tr/manual/system-high-availability/"
translationKey: "manual-system-high-availability"
---

İki güvenlik duvarı tek cihaz gibi çalışır. Biri (**MASTER**) trafiği taşır, öbürü (**BACKUP**) bekler. Çalışan cihaz kapanırsa veya kablosu çıkarsa yedek birkaç saniye içinde devralır. Açık bağlantılar ve indirmeler sürer.

![Dashboard'daki High Availability kartı: korunuyor](/images/manual/v055/dashboard-ha.png)

### Neye ihtiyaç var?

- Aynı Stratum FW sürümünde, aynı arayüz ve VLAN düzeninde iki cihaz
- Her ağda üç adres: birincinin kendi adresi, ikincinin kendi adresi ve ikisinin paylaştığı adres
- İki cihaz arasında doğrudan bir kablo (eşitleme hattı)

### Kurulum

1. **Paylaşılan adresler:** İki cihazda da **Interfaces > Virtual IPs** sayfasında WAN ve her iç ağ için **CARP** adresi ekleyin. **VHID** ve parola iki tarafta aynı olsun. **Skew** birincide 0, ikincide 100 olsun.
2. **Eşitleme hattı:** İki cihazın boş birer portunu kabloyla bağlayın. Bu portlara küçük bir ağ verin, örneğin `10.99.0.1/30` ve `10.99.0.2/30`.
3. **Bağlantı eşitleme:** İki cihazda da **System > High Availability** sayfasında **Sync connection states** seçeneğini açın, eşitleme portunu ve karşı cihazın adresini girin.
4. **Ayar eşitleme:** **Sync settings** seçeneğini açın. Birinci cihazı **Primary**, ikinciyi **Secondary** yapın. **Generate** ile birincide anahtar üretin ve ikinciye yapıştırın.
5. İki cihazı da uygulayın.

![High Availability sayfası](/images/manual/v055/ha.png)

Kurulumdan sonra ayarları **yalnızca birinci cihazda** değiştirin. Her Apply ikinciye kendiliğinden gider. DHCP'yi de hep çalışan cihaz dağıtır, bu yüzden iki cihazın kendi adreslerini DHCP aralığının dışında tutun.

### Dashboard kartı ne diyor?

| Kart | Anlamı |
| :--- | :--- |
| **Protected** | Yedek hazır, ayarları güncel |
| **Taking over** | Devralma sürüyor |
| **Secondary is active** | Trafiği ikinci cihaz taşıyor. Kablo çıktıysa hangi arayüz olduğu yazar. |
| **Not protected** | Öbür cihaz yanıt vermiyor: kapalı veya eşitleme hattı kopuk. Şu an yedeğiniz yok. |

Birinci cihaz geri geldiğinde görevi kendiliğinden geri alır.

### VPN ve kullanıcılar

0.55.31 ile uzaktan erişim VPN'i devralmadan sonra kendiliğinden geri gelir, parola yeniden sorulmaz. OpenVPN paylaşılan WAN adresinden yanıt verir, VPN kullanıcıları DNS için de paylaşılan adresi kullanır.

- **Yedek cihaza gidenler:** panel ve VPN kullanıcıları, OpenVPN sertifikaları, WireGuard anahtarları, Block Page ve Download Control sertifikaları. Şifreli olarak, değişiklikten sonra bir dakika içinde gönderilir.
- **Henüz gitmeyenler:** IPsec ve siteler arası VPN anahtarları, panelin kendi web sertifikası, captive portal kullanıcıları.

> **Not:** 0.55.27 ve önceki sürümlerde panel kullanıcıları ve VPN anahtarları gönderilmez, VPN öbür cihaza geçmez. İki cihazı da güncelleyin.
