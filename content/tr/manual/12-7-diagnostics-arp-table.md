---
title: "Diagnostics > ARP Table"
seo_title: "12.7 Diagnostics > ARP Table — Stratum FW Kullanım Kılavuzu"
description: "Ağdaki cihazların IP ve MAC adresleri. Aynı sayfadaki Wake-on-LAN kapalı bir bilgisayarı uzaktan açar."
weight: 510
chapter_num: "12.7"
url: "/tr/manual/diagnostics-arp-table/"
translationKey: "manual-diagnostics-arp-table"
---

Ağdaki cihazların IP ve MAC adresleri. Aynı sayfadaki **Wake-on-LAN** kapalı bir bilgisayarı uzaktan açar.

![ARP tablosu ve Wake-on-LAN](/images/manual/v055/arp.png)

## Ayrıntılar

### ARP Tablosu (ARP Table)

Güvenlik duvarının yakın zamanda kendi yerel ağlarında gördüğü cihazları listeler: **IP address**, **MAC address**, **Name** (DHCP'den), **Interface** ve kaydın ne zaman sona ereceği (**Expires**). **Search** ile IP adresi, MAC, cihaz adı veya arayüze göre arama yapabilirsiniz.

**Delete** bir ARP kaydını siler; cihazdan gelen ilk pakette adres yeniden öğrenilir - özellikle bir cihaz değiştirilip eski cihazın IP adresini devraldığında kullanışlıdır.

ARP değişiklikleri (bir IP adresinin başka bir MAC adresine geçmesi) sistem günlüğüne kaydedilir - ayrıntılar için [**System > Settings > Networking**](/tr/manual/system-settings-firewall-networking-tunables/) bölümüne bakınız.

#### Wake-on-LAN (Ağ Üzerinden Uyandırma)

Kapalı bir bilgisayarı yerel ağ üzerinden uzaktan açmak için:

- ARP tablosundaki veya **Devices with a DHCP reservation** listesindeki cihazın yanında **Wake** düğmesine tıklayın; ya da
- **Wake a device** kartından **Interface** seçin, **MAC address** girin ve **Send wake-up** düğmesine tıklayın.

Hedef bilgisayarın BIOS / ağ kartı ayarlarında Wake-on-LAN özelliğinin açık olması ve ağa kabloyla bağlı olması gerekir.
