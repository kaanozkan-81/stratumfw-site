---
title: "Dashboard"
seo_title: "04 Dashboard — Stratum FW Kullanım Kılavuzu"
description: "Girişten sonra açılan Control center sayfası, güvenlik duvarınızın durumunu tek bakışta gösterir. Sayfa birkaç saniyede bir kendiliğinden yenilenir."
weight: 40
chapter_num: "04"
url: "/tr/manual/dashboard/"
aliases:
  - "/tr/manual/04-dashboard/"
translationKey: "manual-04-dashboard"
---

Girişten sonra açılan **Control center** sayfası, güvenlik duvarınızın durumunu tek bakışta gösterir. Sayfa birkaç saniyede bir kendiliğinden yenilenir. Kartların çoğu tıklanır ve sizi ilgili sayfaya götürür.

![Control center](/images/manual/v055/dashboard.png)

Sağ üstteki iki etiket en kısa özettir. Biri sürümün güncel olup olmadığını, öbürü genel durumu söyler: **All systems normal**, **Check the warnings** veya **Attention needed**.

| Bölüm | Ne gösterir? |
| :--- | :--- |
| **High Availability** | İki cihazlı kurulumda her iki güvenlik duvarı, hangisinin çalıştığı ve yedeğin hazır olup olmadığı |
| **System** | İşlemci, bellek, bant genişliği, açık bağlantılar, servisler ve portlar |
| **Threat protection** | Son 24 saatte bulunan virüsler, şüpheli dosyalar, engellenen DNS tehditleri ve saldırılar |
| **Traffic insight** | Gezilen siteler, uygulama kategorileri, engellenen bağlantılar ve en çok engellenen kaynaklar |
| **User & device insights** | Etkin cihazlar, virüslü görünen cihazlar, VPN kullanıcıları, engellenen giriş denemeleri |
| **Active firewall rules** | Kuralların kaçı kullanılıyor, en çok hangisi eşleşiyor |
| **WAN traffic** | Son bir saatin internet trafiği |
| Sağ sütun | Son iletiler, VPN bağlantıları, WAN durumu, sürüm, sıcaklık ve son yedek |

Kapalı bir özelliğin kartında **Switch it on** bağlantısı bulunur. Tıklayınca o özelliğin sayfası açılır.

**Bildirimler** sağ üstteki zil simgesindedir. WAN hattının kopması, engellenen giriş denemeleri, yeni sürüm, başarısız yedek gibi olaylar burada toplanır. Her kullanıcı kendi listesini okundu yapar veya temizler.
