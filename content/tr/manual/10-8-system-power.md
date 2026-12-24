---
title: "System > Power"
seo_title: "10.8 System > Power — Stratum FW Kullanım Kılavuzu"
description: "Cihazı buradan yeniden başlatır veya kapatırsınız. Reset to factory defaults her şeyi ilk kurulum haline döndürür. Önce yedek alın."
weight: 430
chapter_num: "10.8"
url: "/tr/manual/system-power/"
translationKey: "manual-system-power"
---

Cihazı buradan yeniden başlatır veya kapatırsınız. **Reset to factory defaults** her şeyi ilk kurulum haline döndürür. Yanlışlıkla basılmasın diye cihaz adını yazmanız istenir. Önce yedek alın.

## Ayrıntılar

### Yeniden başlatma veya kapatma

**Restart** yaklaşık bir dakika sürer; bu sırada ağ geçişi kesilir. **Power off** sonrasında ise cihazın fiziksel güç düğmesinden tekrar açılması gerekir. Her iki düğme de yanlış tıklamaya karşı ikinci kez onay ister.

Konsol menüsündeki karşılıkları **9) Reboot system** ve **10) Halt system** seçenekleridir.

### Fabrika ayarlarına sıfırlama (Reset to factory defaults)

Güvenlik duvarını yeni kurulmuş bir sistemin başlangıç ayarlarına döndürür - yeni bir göreve verilecek cihazlar veya onarılamayacak durumdaki yapılandırmalar için kullanılır. Mevcut yapılandırma ileride gerekebilecekse **önce mutlaka bir yedek indirin**.

| Seçenek | Anlamı |
| :--- | :--- |
| **Keep the panel users** | Açık: tüm kullanıcı hesapları korunur. Kapalı: `admin` dışındaki tüm hesaplar silinir ve `admin` için **yeni bir parola** (en az 12 karakter) belirlemeniz istenir. |
| **Erase certificates, keys and secrets** | OpenVPN, WireGuard, IPsec, RADIUS, Yapay Zeka Asistanı, Block Page CA, bildirimler, SNMP, MCP jetonları, yedekleme kimlik bilgileri ve SSH anahtarı, panel sertifikası, yapılandırma geçmişi ve yetkili SSH anahtarlarını siler. |
| **Erase logs and statistics** | Web Activity, Uygulama Kontrolü kullanım ve engelleme kayıtları, saldırı tespit uyarıları, indirilmiş engelleme listeleri, trafik sayaçları, güvenlik duvarı ve DNS günlüklerini temizler. |
| **Type the host name to confirm** | Doğru cihazı sıfırladığınızdan emin olmak için güvenlik duvarının sistem adını (`hostname`) yazmanız gerekir. |

**Reset and restart** düğmesine tıklayın.

Fabrika varsayılanları **uzaktaki bir güvenlik duvarının sıfırlama sonrasında da erişilebilir geri gelmesi** için özel olarak şöyle tasarlanmıştır:

- sıfırlama işlemi **o anda kullanımda olan fiziksel portları** korur: WAN arayüzü DHCP ile adres alır; LAN arayüzü `192.168.1.1/24` adresini ve DHCP sunucusunu (`.100`-`.199`) alır ve internete çıkabilir;
- diğer tüm arayüzler, VLAN'lar, kurallar, NAT, VPN'ler ve ek servis ayarları kaldırılır;
- web paneli yalnızca iç ağlarda port `443` üzerinde dinler; SSH varsayılan ayarlarına döner;
- saat dilimi, kurulu yazılım sürümü ve güncelleme ayarları korunur.

Fabrika sıfırlaması olağan geri sayım süresi beklenmeden doğrudan uygulanır (eski adresten kimse onaylayamayacağı için) ve güvenlik duvarı yeniden başlatılır.
