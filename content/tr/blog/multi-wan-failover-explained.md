---
title: "Yedek internet hattı: WAN failover nedir, nasıl kurulur?"
date: 2026-09-16
lastmod: 2026-12-25
updated: 2026-12-25
author: "Stratum Security"
seo_title: "Yedek İnternet Hattı: WAN Failover Nedir, Nasıl Kurulur?"
description: "İki internet hattıyla kesintide otomatik geçiş: failover nasıl çalışır, hangi hattı yedek almalı, eşikler ne olmalı ve Stratum FW'de nasıl kurulur?"
lead: "Fiber hat koptuğunda trafik ikinci hatta kendiliğinden geçer. Doğru kurulması için bilmeniz gereken üç şey var."
tags: ["multi-wan", "failover", "networking", "is-surekliligi"]
---

## WAN failover nedir?

WAN, ağınızı internete bağlayan hattır. Failover, asıl hat çalışmadığında trafiğin kendiliğinden yedek hatta geçmesidir. Asıl hat düzelince trafik geri döner.

İşletmede kesinti yalnızca "internet yok" demek değildir. Kart cihazı, telefon santrali, bulut muhasebe ve uzaktan çalışanların VPN'i aynı anda durur.

## Yedek hat nasıl seçilir?

İki hat aynı sağlayıcıdan ve aynı kablodan geliyorsa ikisi birlikte kopabilir. Yedeği farklı bir yoldan seçin:

| Asıl hat | Uygun yedek | Neden? |
| :--- | :--- | :--- |
| Fiber | 4G/5G modem | Sokaktaki kablo kopsa da mobil hat çalışır, kurulum beklenmez. |
| Fiber | Başka sağlayıcının DSL veya kablo hattı | Kota derdi olmaz. |
| DSL | 4G/5G modem | Santral arızasından etkilenmez. |

Mobil hatta kota varsa yedekteyken büyük yedeklemeleri durdurmayı planlayın.

## Hattın bozuk olduğu nasıl anlaşılır?

En sık yapılan hata yalnızca kabloya bakmaktır. Modemin ışığı yanarken internet gitmiş olabilir. Bu yüzden güvenlik duvarı hattın öbür ucuna düzenli olarak ping atar, kayıp ve gecikmeyi ölçer.

- **Çok hassas ayar:** Kısa bir dalgalanmada hatlar arasında gidip gelirsiniz.
- **Çok gevşek ayar:** Hat kullanılmazken bile değişmez.
- **Yalnızca sağlayıcının modemini yoklamak:** Modem yanıt verir ama arkasında internet yoktur. İnternetteki bir adresi yoklayın.

## Geçişte açık bağlantılara ne olur?

Yedek hattın genel IP adresi farklıdır, bu yüzden açık bağlantıların çoğu geçişte kopar. Web sayfaları ve çoğu uygulama kendiliğinden yeniden bağlanır, görüntülü görüşme kısa süre kesilebilir. Hiçbir ürün bunu tamamen gizleyemez.

## Stratum FW'de nasıl kurulur?

1. İkinci hattı bir porta takın ve **Interfaces** sayfasında WAN olarak tanımlayın.
2. **Interfaces > Gateways** sayfasında her hatta farklı bir **Monitor address** verin, örneğin birine `1.1.1.1`, öbürüne `8.8.8.8`.
3. Asıl hattın **Priority** değerini düşük bırakın. Küçük sayı önceliklidir.
4. **WAN failover** kartındaki geçiş ayarını açın ve **Apply** deyin. Bu ayar kurulumda kapalı gelir.
5. Asıl hattın kablosunu çekip deneyin. Geçiş bildirimi Telegram veya e-postayla da gelebilir.

![Hatların durumu, gecikme ve kayıp](/images/manual/v055/gateways.png)

Hatlar saniyede bir yoklanır, karar son 30 saniyeye göre verilir:

| Ayar | Varsayılan |
| :--- | :--- |
| Hat hangi kayıpta kapalı sayılır? | %20 |
| Hangi gecikmede kapalı sayılır? | 500 ms |
| Asıl hat düzelince kaç saniye beklenir? | 60 |

Uydu veya mobil hattın gecikmesi doğal olarak yüksekse gecikme sınırını yükseltin.

## İki hattı aynı anda kullanmak

Yedek hat boş durmak zorunda değil. Bir kuralın **Gateway** alanından ikinci hattı seçerek misafir ağını veya büyük yedeklemeleri oradan çıkarabilirsiniz. Aynı kuralda, o hat koptuğunda trafiğin öbür hatta mı geçeceğini yoksa duracağını mı belirlersiniz.

Bütün ayarlar kılavuzun [Gateways bölümünde](/tr/manual/interfaces-gateways/). Örnek bir ofis düzeni için [küçük işletme sayfasına](/tr/solutions/smb/) bakın.
