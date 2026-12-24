---
title: "Sık yapılan işler"
seo_title: "14 Sık yapılan işler — Stratum FW Kullanım Kılavuzu"
description: "Adım adım: misafir Wi-Fi ağı, web sunucusu yayınlama, evden çalışan için VPN, site veya ülke engelleme, ikinci internet hattı."
weight: 540
chapter_num: "14"
url: "/tr/manual/common-tasks/"
translationKey: "manual-common-tasks"
---

## Misafir Wi-Fi ağı açmak

1. **Interfaces > Interfaces & VLANs:** VLAN 20 ekleyin, türünü LAN yapın, adını GUESTS, adresini `192.168.20.1/24` yazın.
2. **Services > DHCP Server > GUESTS:** DHCP'yi açın.
3. **Firewall > Rules > GUESTS:** **Allow internet access** düğmesine basın. Bu düğme yalnızca DNS, saat, ping ve internete izin verir, iç ağlara izin vermez.
4. **Firewall > Shaper:** Her cihaza hız sınırı koyun.
5. **Security > Web Filter:** Misafir ağı için ilke ekleyin.
6. **Apply changes** ile uygulayın. Switch'te ve erişim noktasında VLAN 20'yi tanımlayın.

## Bir web sunucusunu internete açmak

1. Sunucuya **Services > DHCP Server** sayfasından sabit adres verin.
2. **Firewall > NAT > Port Forward:** Dış port `443`, hedef sunucunun adresi, hedef port `443`.
3. Uygulayın ve mobil veriyle deneyin.

## Evden çalışan için VPN

1. **VPN > OpenVPN:** Sunucuyu açın, LAN'ı işaretleyin, uygulayın.
2. **System > Users:** Kullanıcıyı ekleyin, yalnızca VPN izni verin.
3. Profili indirip kullanıcıya verin.

## Bir siteyi engellemek veya açmak

- **Engellemek için:** **Security > Web Filter > Blocked sites** kutusuna alan adını yazın. İlkede **Your own list** kategorisi işaretli olsun.
- **Açmak için:** Önce **Check a site** ile hangi özelliğin engellediğini bulun. Sonra o özelliğin istisna listesine ekleyin.

## Televizyon uygulamaları açılmıyor

**Security > Trusted Devices** sayfasında televizyonu listeden seçin ve uygulayın.

## Bir ülkeden gelen trafiği kapatmak

1. **Firewall > Aliases:** **Countries** türünde bir takma ad oluşturun.
2. **Firewall > Rules > WAN:** **Block** kuralı ekleyin, kaynak olarak takma adı seçin.
3. Yalnızca bir ülkeye izin vermek için aynı kuralda **Everything except** seçin.

## İkinci internet hattı eklemek

1. Boş portu **Add interface** ile **WAN** türünde ekleyin.
2. **Interfaces > Gateways:** İki hat için ayrı izleme adresi yazın, öncelikleri belirleyin, **WAN failover** seçeneğini açın.
3. Birinci hattın kablosunu çekerek deneyin.
