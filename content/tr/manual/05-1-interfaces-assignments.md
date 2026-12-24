---
title: "Interfaces > Interfaces & VLANs"
seo_title: "05.1 Interfaces > Interfaces & VLANs — Stratum FW Kullanım Kılavuzu"
description: "Portlar, VLAN'lar ve bunların üzerindeki ağlar tek ekrandadır. VLAN'lar bağlı oldukları portun altında durur, + işaretiyle açılır."
weight: 50
chapter_num: "05.1"
url: "/tr/manual/interfaces-assignments/"
aliases:
  - "/tr/manual/interfaces-vlans/"
  - "/tr/manual/05-02-interfaces-vlans/"
  - "/tr/manual/05-01-interfaces-assignments/"
translationKey: "manual-05-01-interfaces-assignments"
---

Portlar, VLAN'lar ve bunların üzerindeki ağlar tek ekrandadır. VLAN'lar bağlı oldukları portun altında durur, **+** işaretiyle açılır.

![Portlar, VLAN'lar ve bağlantı durumları](/images/manual/v055/if-list.png)

- **Link** sütunu gerçek durumu gösterir. Kablosu olmayan port **Down** görünür.
- Bir arayüzü başka porta taşımak için **Network port** kutusundan yeni portu seçip **Save port changes** düğmesine basın. Adres, kurallar, DHCP ve o porttaki VLAN'lar birlikte taşınır.
- Kalem simgesi arayüzün ayarlarını açar.

### Arayüz ayarları

![Bir iç ağın ayarları](/images/manual/v055/if-edit.png)

**Interface type** ağın türünü belirler. **WAN** internet hattıdır, **LAN** kendi cihazları olan bir iç ağdır.

| IPv4 ayarı | Ne zaman seçilir? |
| :--- | :--- |
| **Static** | Adresi siz yazıyorsanız: iç ağlar ve sabit IP'li internet hatları |
| **DHCP** | Adres karşıdan kendiliğinden geliyorsa |
| **PPPoE** | Fiber veya DSL hattında oturumu güvenlik duvarı açıyorsa (modem köprü modunda) |
| **None** | Portun kendisinde adres yoksa, örneğin yalnızca VLAN taşıyorsa |

> **Not:** Yeni eklediğiniz her iç ağ kapalı başlar. Siz izin veren bir kural ekleyene kadar o ağdaki cihazlar hiçbir yere erişemez.

> **Not:** IPv6 şu an yalnızca ana WAN hattında, güvenlik duvarının kendisi için kullanılabilir. İç ağların IPv6 trafiği engellenir.

### VLAN ekleme

1. **Add VLAN** düğmesine basın.
2. Switch'e giden portu ve switch'te tanımladığınız **VLAN tag** numarasını girin, kaydedin.
3. Açılan sayfada türü **LAN** seçin, adresini yazın (örneğin `192.168.20.1/24`) ve kaydedin.
4. **Services > DHCP Server** sayfasında bu ağ için DHCP'yi açın.
5. **Firewall > Rules** sayfasında ağın sekmesine gelin ve **Allow internet access** düğmesine basın.
6. **Apply changes** ile uygulayın.

Switch'teki port *trunk* olmalı ve aynı VLAN numarasını taşımalıdır.

![VLAN düzenleme](/images/manual/v055/vlan-edit.png)

## Ayrıntılar

### Arayüz alanları

Bir arayüzün ayarlarını satırındaki kalem simgesiyle açarsınız.

| Ayar | Anlamı |
| :--- | :--- |
| **Description** | Panel genelinde gösterilen görünen ad; en fazla 40 karakter, örneğin *Guests* veya *Fibre*. |
| **Status** | **Interface is enabled**. Devre dışı bırakılan bir arayüz ayarlarını korur ancak trafik taşımaz; kuralları ve DHCP sunucusu kullanılmaz. WAN her zaman etkindir. |
| **IPv4 configuration** | Arayüzün IP adresini nasıl alacağı - aşağıya bakınız. |
| **MTU** | Bu ağdaki en büyük paket boyutu. Boş bırakılırsa varsayılan değer kullanılır: 1500 (PPPoE için 1492). İzin verilen aralık: 576 ile 9216 arası. Yalnızca geçerli bir neden varsa değiştirin (servis sağlayıcı talimatı veya anahtarları destekleyen bir depolama ağında jumbo frame kullanımı gibi). |

**IPv4 configuration** seçenekleri:

| Tür | Ayarlar | Notlar |
| :--- | :--- | :--- |
| **Static** | **IPv4 address / prefix** - güvenlik duvarının bu ağdaki kendi adresi, örneğin `192.168.20.1/24` (önek `/30` veya daha geniş olmalıdır); WAN arayüzlerinde ek olarak aynı ağ içindeki servis sağlayıcı yönlendiricisi (**Gateway**). | İç ağlar için standart seçimdir. |
| **DHCP** | Ek ayar yok. | Adres başka bir DHCP sunucusundan alınır. Ek bir WAN arayüzünde alınan kiranın ağ geçidi yedeklilik, yanıt trafiği ve politika yönlendirmesi için kullanılır; varsayılan rotayı veya DNS sunucularını tek başına devralmaz. |
| **PPPoE** | **Username**, **Password**, **Service name** (yalnızca sağlayıcı isterse). | Yalnızca WAN tipinde kullanılabilir. Bağlantı ayrı bir `pppoe` arayüzü olarak görünür; kurallar ve NAT onu otomatik izler. Parola yalnızca `root` erişimli bir dosyada saklanır ve bir daha gösterilmez - mevcut parolayı korumak için alanı boş bırakın. |
| **None** | Ek ayar yok. | IP adresi atanmaz: yalnızca VLAN taşıyan veya ilerisi için hazırlanan portlarda kullanılır. |

#### Bir arayüzün alt ağı değiştiğinde

Bir iç arayüzün IP adresi başka bir alt ağa değiştirildiğinde DHCP ayarları da onunla birlikte taşınır:

- Mevcut DHCP aralığı yeni alt ağa uymuyorsa otomatik olarak yeni ağa (bir `/24` ağında `.100 - .199` aralığına) taşınır ve panel bunu bildirir.
- Sabit DHCP eşleştirmeleri (static mappings) cihaz kısmını korur (`192.168.1.50` adresi `192.168.20.50` olur). Bir eşleştirme yeni ağa taşınamıyorsa değişiklik reddedilir - önce **Services > DHCP Server** altından ilgili kaydı düzenleyin veya silin.
- Arayüz artık sabit (static) bir adrese sahip değilse DHCP sunucusu kapatılır.

Bir arayüzün ağını (örneğin *GUESTS*) kullanan güvenlik duvarı kuralları yeni alt ağı otomatik olarak izler. Eski IP adreslerinin elle açıkça yazıldığı kurallar veya takma adlar (aliases) ise elle güncellenmelidir.

### WAN üzerinde IPv6 yapılandırması (Ethernet ve PPPoE)

WAN arayüzünün ayar sayfasındaki **IPv6 configuration** bölümü, iç ağları tamamen IPv4 tutarken güvenlik duvarının kendisinin fiber, kablo ve köprü (bridge) kipindeki **PPPoE** hatlar üzerinden IPv6 bağlantısı kurmasını sağlar:

| Kip | Ayarlar ve Desteklenen WAN Türleri | Notlar |
| :--- | :--- | :--- |
| **None** *(varsayılan)* | Ek ayar yok. | IPv6 tamamen kapalı kalır; yalnızca IPv4 davranışı korunur. |
| **DHCPv6** | İstenen önek boyutu (`/48` ile `/64` arası, genellikle `/56` veya `/60`) ve tekil IPv6 adresi talebi. | Standart Ethernet/VLAN WAN ve **PPPoE** WAN (`IPv6CP`) üzerinde desteklenir. |
| **SLAAC** | Ek ayar yok. | Sağlayıcının yönlendirici duyurularından (*router advertisements*) adres alır; standart WAN ve **PPPoE** WAN (`IPv6CP`) üzerinde çalışır. |
| **Static** | **IPv6 adresi / önek** ve **Ağ geçidi** (küresel adres veya yönlendiricinin `fe80::` bağlantı-yerel adresi). | PPPoE dışındaki WAN hatlarında sunulur (PPPoE üzerinde statik IPv6 sunulmaz). |

- **WAN IPv6 kapsamı:** Güvenlik duvarı bir IPv6 adresi ve varsayılan rota alır; devredilen önek (*delegated prefix*) kaydedilir ve hem **Interfaces > Interfaces & VLANs** tablosunda hem de **Dashboard** WAN kartında gösterilir. İç ağlar IPv4 kalır ve IPv6 üzerinden iç ağ yönlendirmesi yapılmaz.
- **PPPoE üzerinde IPv6 (`IPv6CP` ve `RFC 7217`):** Köprü kipindeki fiber hatlarda `DHCPv6` veya `SLAAC`, donanım MAC adresinden üretilen adres yerine kararlı özel IPv6 kimliği (`RFC 7217`) kullanılarak doğrudan PPPoE oturumu içinde (`IPv6CP`) müzakere edilir ve her yeniden bağlanmada kendiliğinden kurulur. PPPoE üzerinde IPv6'yı açmak veya kapatmak oturumu bir kez yeniden bağlar; IPv6 kapalıyken PPPoE yapılandırması hiç kesinti olmadan çalışır.
- **Varsayılan kapalı IPv6 güvenliği:** WAN üzerinde IPv6 açıkken bile güvenlik duvarı zorunlu bağlantı trafiği (yalnızca *link-local* komşuluk keşfi ve yönlendirici duyuruları, DHCPv6 istemcisi, ICMPv6 MTU hata paketleri, izin verilmişse WAN ping ve güvenlik duvarının kendisinin başlattığı giden oturumlar) dışındaki tüm gelen IPv6 paketlerini düşürür. Web paneli, SSH ve diğer hiçbir servis IPv6 üzerinden erişilebilir değildir; IPv6 *forwarding* kapalı kalır.
- **Yalıtılmış `dhcpcd` ve kesintisiz IPv4:** `dhcpcd` istemcisi yalnızca WAN üzerinde ve yalnızca IPv6 için çalışır; IPv4 adresine, `resolv.conf` DNS ayarlarına, sistem adına veya NTP sunucularına asla dokunmaz. PPPoE dışındaki WAN hatlarında IPv6 ayarını değiştirmek veya geri almak mevcut IPv4 bağlantılarını koparmaz.

### Bir arayüzü başka bir porta taşıma

Her satırda bir **Network port** seçicisi bulunur. Başka bir port seçip **Save port changes** düğmesine, sonra **Apply changes** düğmesine basın. Arayüzün tüm yapılandırması - IP adresi, güvenlik duvarı kuralları, DHCP sunucusu - yeni porta taşınır. Her port aynı anda yalnızca tek bir arayüz tarafından kullanılabilir.

Tipik kullanım senaryoları: fiziksel bir portun arızalanması, cihazın farklı port adlarına sahip yeni bir donanım modeliyle değiştirilmesi veya bir ağın fiziksel porttan VLAN yapısına geçirilmesi.

> **Uyarı:** Üzerinden bağlı olduğunuz arayüzü başka bir porta taşımak, kabloyu yeni porta takana kadar bağlantınızı keser. Kabloyu hemen yeni porta takın ya da değişikliği başka bir arayüzden veya konsoldan (menü seçeneği **1) Assign interfaces**) yapın.

Sanal ağ kartlarında (KVM, XenServer, bulut imajları) portu yeniden başlatmak hat durumunu (*link*) düşürmese bile, başka bir porta taşınan DHCP WAN arayüzünde DHCP istemcisi çalışmıyorsa otomatik olarak başlatılır.

### Bir arayüzü kaldırma

WAN ve LAN dışındaki arayüzleri satırlarındaki çöp kutusu simgesiyle kaldırabilirsiniz. Arayüzün kendi güvenlik duvarı kuralları ve DHCP sunucusu da onunla birlikte silinir; port yeniden boşa çıkar.

Başka bir bileşenin hâlâ kullandığı bir arayüzü kaldırmaya çalıştığınızda panel bunu reddeder ve nerede kullanıldığını listeler: örneğin bir LAN kuralı veya port yönlendirme. Önce bu kayıtları değiştirin veya silin. WAN ve LAN kaldırılamaz; yalnızca başka bir porta taşınabilir.

### Bir VLAN nasıl çalışır?

```
                       trunk: etiket 10, 20, 30
 [ Stratum FW Port1 ] ========================== [ yönetilebilir switch ]
     VLAN 10  STAFF       10.10.10.1/24              port 1-8   etiketsiz (untagged) VLAN 10
     VLAN 20  GUESTS      10.20.0.1/22               erişim noktaları: etiketli 20 (+ yönetim için 10)
     VLAN 30  CAMERAS     10.30.0.1/24               port 20-24 etiketsiz (untagged) VLAN 30
```

### Anahtar (Switch) tarafı

Güvenlik duvarı VLAN trafiğini *etiketli* (tagged) olarak gönderir ve bekler. Anahtar üzerinde:

- Güvenlik duvarına bağlı port: güvenlik duvarının hizmet vereceği her VLAN için **trunk** / **tagged** olmalıdır. Üst port aynı zamanda etiketsiz olarak da kullanılıyorsa, o ağ ilgili portun etiketsiz (native / PVID) VLAN'ı olmalıdır.
- Sıradan uç cihazların (bilgisayarlar, kameralar, yazıcılar) bağlı olduğu portlar: kendi VLAN'larında **access** / **untagged** olmalıdır.
- Birden fazla kablosuz ağ (SSID) yayınlayan Wi-Fi erişim noktaları: her SSID'nin VLAN'ı için etiketli (tagged), kendi yönetim ağı için ise erişim noktasının kılavuzunda belirtildiği şekilde etiketsiz (veya etiketli) olmalıdır.

Terimler üreticiden üreticiye değişse de (Cisco *trunk*/*access*, HP/Aruba *tagged*/*untagged*, MikroTik köprü VLAN filtreleme) çalışma mantığı aynıdır.

### Bir VLAN çalışmadığında kontrol edilecekler

| Belirti | Kontrol edilecek nokta |
| :--- | :--- |
| **Link** sütunu **Down** görünüyor | Üst fiziksel portta bağlantı (link) yoktur: kabloyu, anahtar portunu ve bağlantı hızını kontrol edin. Son 2 dakikada trafik taşımayan bir VLAN da **Down** görünür. |
| VLAN içindeki cihazlar IP adresi alamıyor | İlgili arayüz için DHCP sunucusunun açık olduğunu (**Services > DHCP Server**), uç cihazın bağlı olduğu anahtar portunun doğru VLAN'da etiketsiz (untagged) olduğunu ve güvenlik duvarına giden trunk hattının bu etiketi taşıdığını doğrulayın. |
| Cihazlar IP alıyor ancak hiçbir yere erişemiyor | Yeni eklenen LAN tipindeki bir arayüzde siz ekleyene kadar hiçbir kural bulunmaz (**Firewall > Rules**, ilgili arayüz sekmesi). [**Diagnostics > Firewall Log**](/tr/manual/diagnostics-firewall-log/) neyin engellendiğini gösterir. |
| Trafik yanlış ağa düşüyor | Anahtar ile güvenlik duvarındaki etiket numaraları uyuşmuyordur veya trunk hattındaki native VLAN yanlıştır. Üst port üzerinde **Diagnostics > Packet Capture** çalıştırarak gelen paketlerin VLAN etiketlerini görebilirsiniz. |
