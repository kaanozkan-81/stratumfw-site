---
title: "Interfaces > Virtual IPs"
seo_title: "05.4 Interfaces > Virtual IPs — Stratum FW Kullanım Kılavuzu"
description: "Bir arayüze ek adres verme: birden fazla genel IP için IP alias, iki güvenlik duvarının paylaştığı adres için CARP."
weight: 80
chapter_num: "05.4"
url: "/tr/manual/interfaces-virtual-ips/"
aliases:
  - "/tr/manual/05-05-interfaces-virtual-ips/"
translationKey: "manual-05-05-interfaces-virtual-ips"
---

Bir arayüze ikinci bir adres eklemenin yoludur. İki türü vardır:

- **IP alias:** Ek adres. Servis sağlayıcınız size birden fazla genel IP verdiyse öbür adresleri böyle tanımlayın.
- **CARP (High Availability):** İki güvenlik duvarının paylaştığı adres. Ayrıntısı [High Availability](/tr/manual/system-high-availability/) bölümündedir.

![CARP adresi ekleme](/images/manual/v055/vip-new.png)

## Ayrıntılar

### Sanal IP ekleme

**Add virtual IP** düğmesine tıklayın.

| Ayar | Anlamı |
| :--- | :--- |
| **Interface** | Ek adresi alacak arayüz. Bu arayüzün kendine ait bir IPv4 adresi (sabit veya DHCP) bulunmalıdır. |
| **Address** | Eklenecek adres, örneğin `203.0.113.11`. Arayüzün kendi alt ağının ağ (network) veya yayın (broadcast) adresi olamaz, başka bir arayüzün zaten kullandığı bir adres olamaz ve her adres yalnızca bir kez eklenebilir. |
| **Prefix** | Yalnızca arayüzün kendi alt ağı **dışındaki** bir adres eklenirken kullanılır: o diğer ağın önek uzunluğu (8 ile 32 arası). Arayüzün kendi alt ağı içindeki bir adres ise ne girerseniz girin FreeBSD kuralı gereği her zaman tekil adres (`/32`) olarak eklenir. |
| **Description** | İsteğe bağlı açıklama notunuz, örneğin *Mail server address*. |

**Save** ve **Apply changes** düğmelerine tıklayın. Arayüzün (veya tüm ağ yapılandırmasının) yeniden başlatılması sanal IP'leri silmez: güvenlik duvarı hem servis yenilemelerinde hem de yeniden başlatma sonrasında sanal IP'leri kendiliğinden tekrar ekler.

### Sanal IP'nin kullanıldığı yerler

| Nerede | Nasıl kullanılır |
| :--- | :--- |
| **Port yönlendirme** (**Firewall > NAT**) | Yönlendirmenin hedef adresi olarak sanal IP'yi seçin: *o* adrese ve porta gelen bağlantılar ilgili iç sunucuya iletilir. Seçilmezse port yönlendirme arayüzün kendi ana adresini dinler. |
| **Giden NAT** (**Firewall > NAT**, manuel veya hibrit kip) | Bir iç ağın veya sunucunun trafiğini sanal IP'ye çevirerek internete kendine ait genel adresten çıkmasını sağlayın - örneğin çıkış IP adresinin DNS kayıtlarıyla (SPF/PTR) eşleşmesi gereken bir e-posta sunucusu için. |
| **1:1 NAT** (**Firewall > NAT**, 1:1) | Bir genel IP adresini her iki yönde tek bir iç sunucuyla birebir eşleştirin. 1:1 NAT için kullanılan tekil bir genel adres ilgili WAN üzerinde sanal IP olarak tanımlanmış olmalıdır. |
| **Güvenlik duvarı kuralları** | Güvenlik duvarının kendi adresleri (kurallardaki *This firewall* seçimi) sanal IP'leri de kapsar. Bunlara neyin ulaşabileceğine WAN kuralları ve yönetim erişimi ayarları karar verir. |

> **Not:** WAN üzerindeki bir sanal IP, güvenlik duvarının genel bir IP adresidir. Tıpkı ana WAN adresinde olduğu gibi bir port yönlendirme veya WAN izin kuralı açılmadıkça dışarıdan hiçbir trafik bu adrese ulaşamaz.

### Değiştirme veya silme

- Bir port yönlendirme veya giden NAT kuralının kullandığı sanal IP'nin adresi değiştirilemez ve bu kayıt silinemez: panel ilgili kayıtları ismen belirtir - *This virtual IP is used by NAT - change it there first: Port forward Mail*. Önce o NAT kayıtlarını güncelleyin.
- Düzenleme sayfası adresi kullanan kayıtları **Used by** altında listeler.

En fazla 256 sanal IP tanımlanabilir.
