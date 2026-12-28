---
title: "Sık sorulanlar"
h1: "Sık sorulanlar"
seo_title: "Stratum FW Sık Sorulan Sorular"
description: "Stratum FW ücretsiz mi, hangi donanımda çalışır, OPNsense'ten nasıl geçilir, güncelleme nasıl yapılır, destek nasıl alınır?"
lead: "Yanıtını burada bulamadığınız soruyu [info@stratumfw.com](mailto:info@stratumfw.com) adresine yazın."
sections:
  - type: faq
    h: "Lisans ve destek"
    items:
      - { q: "Stratum FW ücretsiz mi?", a: "Evet. Abonelik, lisans anahtarı, kullanıcı sınırı veya ek lisansla açılan özellik yoktur." }
      - { q: "Yardıma ihtiyacım olursa ne yapmalıyım?", a: "Kılavuz ve sorun giderme sayfaları herkese açıktır. Kurulum, geçiş veya bakım için [bizimle iletişime geçin](/tr/destek/), size uygun kapsamı birlikte belirleyelim. Düzenli destek aylık veya yıllık bakım anlaşmasıyla sürer." }
      - { q: "Desteği kim veriyor?", a: "Ürünü geliştirenler. Kapsam ve yanıt süresi bakım anlaşmasında yazılır." }
      - { q: "Ürün açık kaynak mı?", a: "Altındaki FreeBSD, pf, Suricata, Unbound, OpenVPN ve WireGuard gibi bileşenler açık kaynaktır. Panelin kaynak kodu yayınlanmamıştır. Ürün ücretsizdir, ancak bütünüyle açık kaynak değildir." }
      - { q: "Stratum artık hizmet vermezse cihazım çalışır mı?", a: "Evet. Güvenlik duvarı lisans sunucusuna bağlanmaz, kuralları ve VPN'i kendi üzerinde çalışır. Etkilenen, bizden gelen güncellemeler ve Stratum Intel listesi olur." }
      - { q: "Panel Türkçe mi?", a: "Panel İngilizcedir. [Kullanım kılavuzu](/tr/manual/) Türkçedir, düğme adlarını ekranda gördüğünüz gibi yazar. AI Assistant Türkçe sorulara Türkçe yanıt verir." }
  - type: faq
    tone: tint
    h: "Kurulum ve donanım"
    items:
      - { q: "Kurmadan görebilir miyim?", a: "Evet. [Canlı demo](https://demo.stratumfw.com) tarayıcınızda açılır." }
      - { q: "Hangi donanım gerekir?", a: "64 bit x86 işlemcili bir cihaz, en az 2 GB bellek ve 8 GB disk. DNS listeleri ve Web Filter için 4 GB, Intrusion Detection için 8 GB ve üzeri bellek önerilir. Ayrıntısı [Donanım](/tr/product/hardware/) sayfasındadır." }
      - { q: "Sanal makinede çalışır mı?", a: "Evet: Proxmox, KVM, VMware ESXi, Hyper-V ve VirtualBox." }
      - { q: "ISO mu, IMG mi indirmeliyim?", a: "Sanal makine için ISO, USB bellek için IMG. İkisi de aynı sistemi kurar, ekranla ve konsol portundan çalışır." }
      - { q: "OPNsense ayarlarımı taşıyabilir miyim?", a: "Evet. Arayüzler, kurallar, takma adlar, NAT, DHCP, DNS ve isterseniz OpenVPN içe aktarılır. IPsec, WireGuard, captive portal ve eklentiler yeniden tanımlanır. [Geçiş rehberi](/tr/manual/migrating-from-opnsense/)" }
  - type: faq
    h: "Güvenlik ve VPN"
    items:
      - { q: "Güvenlik özellikleri kurulumda açık mı gelir?", a: "Hayır, hepsi kapalı gelir. İhtiyacınız olanı açar, birkaç gün izler, sonra bir sonrakine geçersiniz. [Önerilen sıra](/tr/manual/security/)" }
      - { q: "Şifreli HTTPS trafiğinin içini açıyor mu?", a: "Web Filter ve DNS Security açmaz, yalnızca site adına bakar. Dosya tarayan üç katman ise açar: Download Control, Anti Virus ve Zero-Day Protection aynı vekil sunucu ve sertifikayla çalışır. Bu yalnızca sertifikasını yüklediğiniz ve vekil sunucuyu tanımladığınız bilgisayarlarda olur. Öbür bilgisayarların indirmeleri taranmaz. Bankaları ve devlet sitelerini tek tıkla açılmayanlar listesine ekleyebilirsiniz. [Download Control](/tr/manual/firewall-download-control/)" }
      - { q: "Başka marka güvenlik duvarıyla tünel kurabilir miyim?", a: "Evet, IPsec ile: FortiGate, MikroTik, Cisco ve diğerleri. [IPsec bölümü](/tr/manual/vpn-ipsec/)" }
      - { q: "Televizyonum filtreler yüzünden çalışmıyor, ne yapmalıyım?", a: "Cihazı [Trusted Devices](/tr/manual/security-trusted-devices/) listesine ekleyin. Güvenlik filtrelerinden geçmeden internete çıkar." }
      - { q: "IPv6 destekleniyor mu?", a: "Şimdilik yalnızca ana internet hattında ve güvenlik duvarının kendisi için. İç ağlardaki cihazlara IPv6 bu sürümde verilmez." }
  - type: faq
    tone: tint
    h: "Yedeklilik, güncelleme ve kayıtlar"
    items:
      - { q: "Cihaz bozulursa ne olur?", a: "İki cihazla High Availability kurduysanız yedek birkaç saniye içinde devralır. Şubeler arası tüneller (IPsec ve WireGuard) henüz bu devralmanın dışındadır. Tek cihazınız varsa şifreli yedeği yeni bir cihaza yükler, devam edersiniz." }
      - { q: "Güncellemeler kendiliğinden kurulur mu?", a: "Hayır. Panel her gece yeni sürüm olup olmadığına bakar ve haber verir, zamanını siz seçersiniz." }
      - { q: "Güncelleme sorun çıkarırsa geri dönebilir miyim?", a: "Evet. Her güncellemeden önce sistemin bir kopyası alınır, listeden seçip o hale dönersiniz." }
      - { q: "Trafik kayıtlarım nereye gidiyor?", a: "Kendi cihazınızın diskinde kalır. İsterseniz kendi syslog sunucunuza gönderirsiniz." }
      - { q: "5651 için kayıt gönderebilir miyim?", a: "Captive portal, bağlantı kayıtlarını belirlediğiniz ayrı bir günlük sunucusuna gönderir. Zaman damgası ve saklama o sunucunun işidir." }
---
