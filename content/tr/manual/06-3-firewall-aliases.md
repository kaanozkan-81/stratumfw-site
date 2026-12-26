---
title: "Firewall > Aliases"
seo_title: "06.3 Firewall > Aliases — Stratum FW Kullanım Kılavuzu"
description: "Takma ad, bir grup adrese veya porta verdiğiniz isimdir. Kurallarda isim kullanırsınız; listeyi değiştirdiğinizde onu kullanan bütün kurallar güncellenir."
weight: 120
chapter_num: "06.3"
url: "/tr/manual/firewall-aliases/"
aliases:
  - "/tr/manual/06-03-firewall-aliases/"
translationKey: "manual-06-03-firewall-aliases"
---

> **0.55.15 ve sonrası:** Ülke listelerinin kendi sayfası vardır: **Firewall > Countries**. Aşağıdaki ekranlar 0.55.14 sürümündendir.

Takma ad, bir grup adrese veya porta verdiğiniz isimdir. Kurallarda isim kullanırsınız; listeyi değiştirdiğinizde onu kullanan bütün kurallar güncellenir.

![Takma adlar](/images/manual/v055/aliases.png)

| Tür | Örnek |
| :--- | :--- |
| **Hosts** | Tek tek adresler: `192.168.1.10` |
| **Networks** | Ağlar: `10.0.0.0/8` |
| **Ports** | `443` veya `8000:8010` |
| **Host names** | `update.example.com`; güvenlik duvarı 5 dakikada bir çözer |
| **Countries** | Bir ülkenin bütün adresleri |
| **Service**, **Service group** | Kendi servisleriniz, örneğin TCP 8080, veya birkaç servisin birleşimi |

Her iç ağ için "LAN address" gibi hazır bir takma ad vardır. Ağın adresi değişince kendiliğinden güncellenir.

## Ayrıntılar

### Takma ad (Alias) türleri

Güvenlik duvarı **Host names** ve **Countries** türündeki takma adları kendiliğinden güncel tutar:

- **Host names** kayıtları güvenlik duvarı tarafından her 5 dakikada bir yeniden çözülür. Çözülen bir IP adresi son görüldüğü andan itibaren bir saat boyunca alias içinde tutulur; böylece IP adresleri sık sık değişen servisler (bulut servisleri, CDN'ler) kesintisiz çalışmaya devam eder. Alias başına en fazla 200 alan adı eklenebilir.
- **Countries** kayıtları ilgili ülkelere tahsis edilmiş tüm IP bloklarını beş bölgesel internet kayıt kuruluşundan (ARIN, RIPE NCC, APNIC, LACNIC, AFRINIC) her hafta güncelleyerek içerir. Herhangi bir hesap veya lisans anahtarı gerekmez. Alias başına en fazla 100 ülke seçilebilir.

Liste sayfasındaki **Update now** düğmesi alan adlarını ve ülke listelerini anında yeniler - örneğin bu türde yeni bir alias oluşturduktan hemen sonra kullanabilirsiniz.

### Sık kullanılan takma ad örnekleri

| Alias | Tür | Kullanım amacı |
| :--- | :--- | :--- |
| `RFC1918` | Networks: `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16` | *Misafirlerden RFC1918'e giden trafiği reddet* - bir ağı mevcut ve ileride eklenecek tüm özel iç ağlardan uzak tutar. |
| `Office_IPs` | Hosts veya Networks: şube ve iş ortaklarınızın sabit genel IP adresleri | Uzak masaüstü, SSH veya kamera kayıt cihazı için açılan port yönlendirmelerin ve WAN kurallarının izin verilen kaynağı. |
| `Web_Ports` | Ports: `80`, `443` | Web trafiği için iki ayrı kural yerine tek kural yazma. |
| `Turkiye` | Countries: Türkiye | *Rezervasyon sunucusunun port yönlendirmesine yalnızca Türkiye'den erişilebilsin*: port yönlendirmenin izin verilen kaynağı olarak kullanılır. |
| `Backup_Server` | Host names: `backup.example.com` | Uzak sunucunun IP adresi değiştiğinde bile onu otomatik izleyen kural. |

> **İpucu:** Ülke takma adları kaba bir süzgeçtir - bir saldırgan herhangi bir ülkedeki kiralık sunucuyu kullanabilir ve bazı gerçek kullanıcılar yurt dışına seyahat edebilir. Ülke filtrelerini bir servisin tek koruması olarak değil, tarama gürültüsünü ve saldırı yüzeyini azaltmak için kullanın.

### Değiştirme, yeniden adlandırma veya silme

- **Yeniden adlandırma:** bir takma adın ismini değiştirmek onu kullanan tüm güvenlik duvarı kurallarını ve NAT kayıtlarını otomatik günceller.
- **Tür değişikliği:** kullanımda olan bir takma adın türü değiştirilemez - *The type of an alias that is in use cannot be changed.*
- **Silme:** kullanımda olan bir takma ad silinemez; panel nerede kullanıldığını açıkça listeler, örneğin *Alias Office_IPs is in use: WAN rule #2, Port forward #1*. Düzenleme sayfası da aynı listeyi **Used by** altında gösterir.
