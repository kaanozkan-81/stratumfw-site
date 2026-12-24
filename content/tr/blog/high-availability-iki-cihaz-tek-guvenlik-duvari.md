---
title: "High Availability: iki cihaz, tek güvenlik duvarı"
date: 2026-12-24T10:00:00+03:00
author: "Stratum Security"
translationKey: "high-availability-two-devices"
description: "İki Stratum FW artık tek güvenlik duvarı gibi çalışıyor. Ne işe yarar, nasıl kurulur, nelere dikkat etmek gerekir?"
lead: "Güvenlik duvarınız kapandığında bütün ofisin internetinin gitmesi gerekmiyor. İkinci bir cihaz ekleyin, birincisi durduğunda işi o devralsın."
---

Sahada en çok istenen özellik buydu. İki Stratum FW yan yana çalışır: biri trafiği taşır, öbürü hazır bekler. Çalışan cihaz kapanırsa veya kablosu çıkarsa yedek birkaç saniye içinde devralır. Açık bağlantılar ve indirmeler sürer.

![High Availability sayfası](/images/manual/v055/ha.png)

## Neye ihtiyacınız var?

- Aynı Stratum FW sürümünde, aynı port ve VLAN düzeninde iki cihaz
- Her ağda üç adres: iki cihazın kendi adresleri ve ikisinin paylaştığı adres
- İki cihaz arasında doğrudan bir kablo

İnternet tarafında da üç adres gerektiğini unutmayın. Servis sağlayıcınızdan bir IP bloğu almanız gerekebilir.

## Günlük kullanımda ne değişir?

Ayarları yalnızca birinci cihazda değiştirirsiniz. Her **Apply changes** ikinciye kendiliğinden gider. DHCP adreslerini de o an çalışan cihaz dağıtır.

Dashboard'daki kart durumu tek bakışta söyler:

![Dashboard'daki High Availability kartı](/images/manual/v055/dashboard-ha.png)

| Kart | Anlamı |
| :--- | :--- |
| **Protected** | Yedek hazır, ayarları güncel |
| **Taking over** | Devralma sürüyor |
| **Secondary is active** | Trafiği ikinci cihaz taşıyor. Bir kablo çıktıysa hangisi olduğu yazar. |
| **Not protected** | Öbür cihaz yanıt vermiyor, şu an yedeğiniz yok |

Birinci cihaz geri geldiğinde görevi kendiliğinden geri alır.

## Bu sürümde kapsam dışında kalanlar

Panel kullanıcıları, VPN anahtarları ve captive portal kullanıcıları ikinci cihaza gönderilmez. Uzaktan erişim VPN'i devralma sırasında öbür cihaza geçmez.

Adım adım kurulum için [kılavuzun High Availability sayfasına](/tr/manual/system-high-availability/) bakın. Kurulumu birlikte yapmak isterseniz [bize ulaşın](/tr/company/contact/).
