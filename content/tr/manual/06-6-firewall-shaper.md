---
title: "Firewall > Shaper"
seo_title: "06.6 Firewall > Shaper — Stratum FW Kullanım Kılavuzu"
description: "Ağ başına hız sınırı koyar. Whole network seçilirse bütün ağ sınırı paylaşır."
weight: 150
chapter_num: "06.6"
url: "/tr/manual/firewall-shaper/"
aliases:
  - "/tr/manual/06-07-firewall-shaper/"
translationKey: "manual-06-07-firewall-shaper"
---

Ağ başına hız sınırı koyar. **Whole network** seçilirse bütün ağ sınırı paylaşır. **Each device** seçilirse her cihaz kendi sınırını alır; misafir ağları için doğru seçim budur.

![Her misafir cihazına 20/10 Mbit/s](/images/manual/v055/shaper.png)

## Ayrıntılar

### Hız sınırı tanımlama

**Firewall > Shaper** sayfası tüm iç ağları tek bir tabloda listeler. Her ağ için şu sütunlar yer alır:

| Sütun | Anlamı |
| :--- | :--- |
| **Network** | İç ağ arayüzü (her arayüz için bir sınır satırı bulunur). |
| **On** | Hız sınırını etkinleştirir. |
| **Download (Mbit/s)** | Ağdaki cihazların aldığı (indirdiği) trafik hızı. Boş bırakılırsa veya `0` girilirse bu yönde sınır uygulanmaz. Ondalık değerler desteklenir (`0.1` ile `100000` arası). |
| **Upload (Mbit/s)** | Ağdaki cihazların gönderdiği (yüklediği) trafik hızı. Boş bırakılırsa veya `0` girilirse sınır uygulanmaz. |
| **Applies to** | **Whole network** - ağdaki tüm cihazlar sınırı ortaklaşa paylaşır; örneğin ofis VLAN ağı toplamda hiçbir zaman 255 Mbit/s üstüne çıkmaz. **Each device** - ağdaki her cihaz bu sınırı tek başına alır; örneğin misafir telefonu başına 20 Mbit/s. |
| **Note** | Sınır için açıklama notunuz. |

Bir sınır etkinleştirildiğinde en az bir yön (Download veya Upload) dolu olmalıdır. **Save**, sonra **Apply changes** düğmesine basın.

### Sınırların çalışma davranışı

- **Download** ağdaki cihazların aldığı trafiği, **upload** ise cihazların gönderdiği trafiği ifade eder - yön her zaman ağdaki cihazların bakış açısından okunur.
- **İki yerel ağ arasındaki trafik de sınıra dahildir.** Sunucu ağından sınırlandırılmış bir misafir ağına kopyalanan dosya da misafir ağının hız sınırına tabi tutulur.
- **Each device** seçeneği ağdaki her IP adresine belirlenen hızda bağımsız bir kuyruk verir; sınır değeri ağdaki cihaz sayısına göre büyümez veya küçülmez. **Whole network** ise tüm cihazlar arasında tek bir kuyruğu paylaştırır.
- Sınırlar kota değil anlık hız (rate) limitidir: günlük veya aylık veri tüketimi sayılmaz.

> **İpucu:** Paylaşılan bir internet hattının her zaman düşük gecikmeli kalması için yoğun ağlara hattın gerçek kapasitesinin biraz altında (örneğin ölçülen hızın %90'ı kadar) bir *Whole network* sınırı tanımlayın. Kuyruk servis sağlayıcının modeminde şişmek yerine güvenlik duvarı üzerinde yönetildiğinde herkes için gecikme (ping) düşük kalır.

### Captive Portal ile birlikte kullanım

Captive Portal kendi cihaz başına hız sınırlarını tanımlayabilir - bölgenin (zone) varsayılan indirme ve yükleme hız sınırları ya da bir RADIUS sunucusunun kullanıcı için gönderdiği hız değerleri ([**Services > Captive Portal**](/tr/manual/services-captive-portal/)). Oturum açmış bir cihaz için portalın belirlediği hız sınırı, o ağın Shaper sınırının yerini alır. Davranışın kolay öngörülebilir olması için belirli bir ağda iki yöntemden yalnızca birini tercih edin.
