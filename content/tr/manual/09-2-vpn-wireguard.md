---
title: "VPN > WireGuard"
seo_title: "09.2 VPN > WireGuard — Stratum FW Kullanım Kılavuzu"
description: "Telefon ve dizüstüler için WireGuard: sunucu ayarları, cihaz başına bir peer, QR kod ve yapılandırma dosyası."
weight: 330
chapter_num: "09.2"
url: "/tr/manual/vpn-wireguard/"
aliases:
  - "/tr/resources/documentation/wireguard-vpn/"
  - "/tr/manual/08-02-vpn-wireguard/"
translationKey: "manual-08-02-vpn-wireguard"
---

Her cihaz ayrı bir **peer** olarak eklenir.

![WireGuard cihazları](/images/manual/v055/wireguard.png)

1. Sunucuyu açın, dış adresi yazın, erişilecek ağları seçin.
2. **Add peer** ile cihaza ad verin. Anahtarları güvenlik duvarı üretsin.
3. Kaydedin ve uygulayın.
4. Listede **QR code** düğmesine basın ve telefondaki WireGuard uygulamasıyla okutun. Bilgisayar için yapılandırma dosyasını indirin.

> **Dikkat:** QR kodu ve dosya cihazın özel anahtarını içerir. Yalnızca sahibine gösterin, e-posta veya mesajla göndermeyin.

## Ayrıntılar

### Bağlantı (Connection)

| Ayar | Anlamı |
| :--- | :--- |
| **Port (UDP)** | Varsayılan `51820`. WAN üzerinde bu port için geçiş kuralı otomatik eklenir. |
| **Accept connections on** | Tüm WAN hatları veya seçilen tek bir arayüz. |
| **External address peers connect to** | Eş yapılandırmalarının içine yazılacak olan, güvenlik duvarının dış IP adresi veya alan adı. |
| **Firewall public key** | Bilgi amaçlı gösterilir; yalnızca yapılandırması doğrudan cihaz üzerinde elle oluşturulan eşler için gereklidir. Güvenlik duvarının özel anahtarı hiçbir zaman dışarı çıkmaz. |

### Tünel ve erişim (Tunnel and access)

| Ayar | Anlamı |
| :--- | :--- |
| **Tunnel network** | Varsayılan `10.202.0.0/24`. İlk adresi güvenlik duvarı alır, diğerleri eşlere verilir. Yerel ağlarla çakışmamalıdır. |
| **MTU** | Varsayılan `1420`. Yalnızca paket boyutu sorunu yaşanan hatlarda düşürün. |
| **Local networks peers may reach** | Yalnızca seçilen ağlar eşlere yönlendirilir ve güvenlik duvarı tarafından izin verilir. **Sonradan eklenen yeni arayüzler ve VLAN'lar otomatik eklenmez.** |
| **Extra networks** | Yerel ağdaki başka bir yönlendiricinin arkasında kalan ağlar. |
| **Send all internet traffic of peers through the firewall** | Kapalı: yalnızca iç ağlarınıza giden trafik tüneli kullanır. Açık: tüm internet trafiği güvenlik duvarı üzerinden çıkar. |
| **Peers may reach each other** | Varsayılan olarak kapalıdır. |

### Eş ayarları (Peer settings)

| Ayar | Anlamı |
| :--- | :--- |
| **DNS servers** | En fazla dört sunucu. Boş bırakıldığında güvenlik duvarının kendisi verilir. |
| **Keepalive (seconds)** | Varsayılan `25`. Mobil veri ve NAT arkasındaki bağlantıların açık kalmasını sağlar. `0` = kapalı. |

**Save**, ardından **Apply changes** düğmelerine tıklayın.

### Eş ekleme (Add a peer)

Telefon, dizüstü bilgisayar, tablet gibi her cihaz için ayrı bir eş ekleyin. **Add peer** alanları:

| Alan | Anlamı |
| :--- | :--- |
| **Device name** | Örneğin *iPhone - Mert*. |
| **Description** | İsteğe bağlı açıklama. |
| **Tunnel address** | Cihazın tünel ağındaki IP adresi. Sıradaki boş adres otomatik önerilir. |
| **Peer enabled** | Eş kaydını silmeden geçici olarak devre dışı bırakır. |
| **Preshared key** | Anahtar çiftine ek olarak yalnızca bu eş ile güvenlik duvarı arasında paylaşılan ek gizli anahtar - açılması önerilir. |
| **Keys** | **Generate the key pair on the firewall** - yapılandırma hazır QR kod ve dosya olarak sunulur; veya **The device has its own key pair** - cihazda üretilen **açık anahtarı (public key)** girersiniz; cihazın özel anahtarı hiçbir zaman cihazdan dışarı çıkmaz. |

**Save** ve **Apply changes** düğmelerine tıklayın. Bağlı diğer eşlerin oturumu kesintisiz devam eder.

#### Cihazın kurulması

- **Telefon (anahtarlar güvenlik duvarında üretildiyse):** WireGuard uygulamasını açın, *Add tunnel* > *Scan from QR code* seçeneğine dokunun ve WireGuard sayfasında ilgili eşin altında gösterilen QR kodu okutun.
- **Dizüstü bilgisayar (anahtarlar güvenlik duvarında üretildiyse):** yapılandırma dosyasını (`.conf`) indirin ve WireGuard uygulamasına aktarın.
- **Kendi anahtar çiftini üreten cihaz:** tüneli cihazdaki uygulamada oluşturun, açık anahtarını kopyalayıp güvenlik duvarındaki eş kaydına yapıştırın; cihaza ise güvenlik duvarının açık anahtarını, dış adres ve portu, cihazın tünel adresini ve yönlendirilecek ağları girin.

> **Uyarı:** Bir eşin yapılandırması (QR kod veya dosya) o cihazın özel anahtarını barındırır. QR kodu yalnızca cihazın sahibine gösterin ve yapılandırma dosyasını e-posta veya mesajlaşma uygulamalarıyla göndermeyin. Yapılandırmalar yalnızca yöneticilere gösterilir.

Bir eşin anahtarları yerinde yenilenemez: bir cihaza yeni anahtar çifti vermek için mevcut eş kaydını silip yeniden ekleyin.

### Eş durumu (Peer status)

**Peers** listesi her eşi **Tunnel address**, **Status**, **Last handshake** ve **Received** / **Sent** trafik bilgileriyle gösterir. WireGuard'da klasik anlamda sürekli açık bir oturum kavramı yoktur: son el sıkışması (*handshake*) yakın zamandaysa (yaklaşık son iki dakika içinde) eş **Active** kabul edilir.

### OpenVPN mi yoksa WireGuard mı?

| Özellik | [OpenVPN](/tr/manual/vpn-openvpn/) | WireGuard |
| :--- | :--- | :--- |
| Kimlik doğrulama | Kullanıcı başına sertifika **ve** parola | Cihaz başına kriptografik anahtar |
| Hız ve pil ömrü | İyi | Daha yüksek hız, çok düşük pil tüketimi |
| Ağ geçişi (Wi-Fi ⇄ mobil veri) | Yeniden bağlanır | Kesintisiz geçiş yapar |
| UDP engelleyen ağlardan geçiş | Evet (TCP moduyla) | Hayır (yalnızca UDP çalışır) |
| En uygun kullanım | Parola zorunluluğu istenen personel bilgisayarları | Telefonlar, tabletler ve kişisel cihazlar |

Her iki VPN sunucusu aynı anda birlikte çalışabilir.
