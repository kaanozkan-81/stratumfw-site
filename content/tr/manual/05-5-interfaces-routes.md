---
title: "Interfaces > Routes"
seo_title: "05.5 Interfaces > Routes — Stratum FW Kullanım Kılavuzu"
description: "Statik rotalar: ikinci bir yönlendiricinin arkasındaki ağa ulaşma, gereken ağ geçidi, kural ve DNS ayarları."
weight: 90
chapter_num: "05.5"
url: "/tr/manual/interfaces-routes/"
aliases:
  - "/tr/manual/05-06-interfaces-routes/"
translationKey: "manual-05-06-interfaces-routes"
---

Güvenlik duvarının doğrudan bağlı olmadığı bir ağa yol tarif eder. Örneğin depo ağı ikinci bir yönlendiricinin arkasındaysa: **Destination network** `10.20.0.0/16`, **Gateway** ikinci yönlendiricinin LAN'daki adresi olur.

## Ayrıntılar

### Rota ekleme

**Add route** düğmesine tıklayın.

| Ayar | Anlamı |
| :--- | :--- |
| **Destination network** | Diğer yönlendiricinin arkasındaki hedef ağ ve önek uzunluğu: `10.50.0.0/24`. İstemci (host) bitleri sıfır olmalıdır (`10.50.0.5/24` reddedilir). Mevcut bir arayüzün ağıyla veya başka bir statik rotayla çakışmamalıdır. |
| **Gateway** | İkinci yönlendiricinin IP adresi. **Sabit (static)** IP adresine sahip bir arayüzün kendi ağı içinde yer almalı ve güvenlik duvarının kendi adresi olmamalıdır. İlgili arayüz otomatik olarak bulunur ve **Via** sütununda gösterilir. |
| **Route active** | Rotayı silmeden geçici olarak devre dışı bırakmanızı sağlar. |
| **Description** | İsteğe bağlı açıklama notunuz, örneğin *Building B core switch*. |

**Save** ve **Apply changes** düğmelerine tıklayın. Yeniden başlatma veya arayüz yenilemesi sonrasında güvenlik duvarı statik rotaları kendiliğinden tekrar kurar.

> **Not:** Varsayılan rota (`0.0.0.0/0`) bir statik rota değildir: WAN ağ geçidinden ve birden fazla WAN hattı olduğunda [**Interfaces > Gateways**](/tr/manual/interfaces-gateways/) ayarlarından gelir.

### Otomatik olarak yapılanlar

Bir **iç** (LAN tipindeki) arayüz üzerindeki yönlendirici aracılığıyla ulaşılan ağlar için Stratum FW şunları otomatik yapar:

- **İnternet erişimi:** tıpkı arayüzün kendi yerel ağında olduğu gibi bu ağların internete çıkan trafiği de WAN adresine çevrilir (otomatik giden NAT).
- **Politika yönlendirmesi (Policy routing):** trafiği seçilen bir WAN hattına gönderen kurallar, bu yönlendirilmiş iç ağlara *giden* trafiği de WAN'a çıkarmayıp yerel tutar.

Sizin ayrıca yapmanız gerekenler:

- **Trafiğine izin verin:** paketlerin güvenlik duvarına *geldiği* arayüzde izin kuralı ekleyin - yukarıdaki örnekte **Firewall > Rules** altında **LAN** sekmesine kaynak olarak `10.50.0.0/24` (veya yönlendirilen ağları içeren bir alias) yazan bir kural eklenmelidir. Arayüzün varsayılan *Default allow LAN to any* kuralı yalnızca LAN'ın kendi doğrudan alt ağını kapsar.
- **Diğer yönlendiriciye dönüş rotası verin:** LAN arkasındaki yönlendiricinin varsayılan rotası güvenlik duvarını (`192.168.1.1`) göstermelidir.
- **DNS:** DNS çözümleyici olarak Unbound kullanıldığında güvenlik duvarı yalnızca kendi doğrudan arayüzlerine ve VPN ağlarına DNS yanıtı verir. Yönlendirilen alt ağlardaki cihazlara başka bir DNS sunucusu (örneğin LAN arkasındaki yönlendiriciyi) tanımlayın.

### Asimetrik yönlendirme (Asymmetric routing)

LAN üzerindeki cihazlar varsayılan ağ geçidi olarak güvenlik duvarı yerine *diğer yönlendiriciyi* kullanırsa, internete giden trafikleri `LAN → yönlendirici → güvenlik duvarı` yolunu izlerken dönüş paketleri doğrudan `güvenlik duvarı → LAN` yolunu izler. Durum bilgili (stateful) bir güvenlik duvarı böyle bir bağlantının yalnızca yarısını görür ve paketleri düşürebilir. Bunu önlemek için LAN cihazlarının ağ geçidini doğrudan güvenlik duvarı yapın veya ikinci yönlendiriciyi güvenlik duvarına LAN yerine ayrı bir *geçiş (transfer) ağı* (örneğin ikisi arasında küçük bir `/30` veya `/29` alt ağı) üzerinden bağlayın.

En fazla 256 statik rota tanımlanabilir.
