---
title: "Sık sorulanlar"
h1: "Sık sorulanlar"
seo_title: "Stratum FW Sık Sorulan Sorular"
description: "Stratum FW ücretli mi, hangi donanımda çalışır, OPNsense'ten nasıl geçilir, güncelleme nasıl yapılır, destek nasıl alınır?"
lead: "Yanıtını burada bulamadığınız soruyu [info@stratumfw.com](mailto:info@stratumfw.com) adresine yazın."
sections:
  - type: faq
    h: "Ücret ve destek"
    items:
      - { q: "Stratum FW ücretli mi?", a: "Hayır. Kullanımı ücretsizdir. Abonelik, lisans anahtarı, kullanıcı sınırı veya ücretle açılan özellik yoktur." }
      - { q: "Ücretli hizmetiniz var mı?", a: "Evet, isteğe bağlıdır. Kurulum, geçiş ve aylık ya da yıllık bakım için bizimle anlaşabilirsiniz. Ürünü kullanmak için hizmet almanız gerekmez." }
      - { q: "Desteği kim veriyor?", a: "Ürünü geliştirenler. [İletişim sayfasındaki](/tr/company/contact/) telefon veya e-postadan ulaşırsınız." }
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
      - { q: "Şifreli HTTPS trafiğinin içini açıyor mu?", a: "Web Filter ve DNS Security açmaz, yalnızca site adına bakar. Download Control ise indirmeleri incelemek için HTTPS bağlantısını açar. Bu yalnızca sertifikasını yüklediğiniz ve vekil sunucuyu tanımladığınız bilgisayarlarda olur. Bankalar ve devlet siteleri açılmayanlar listesinde kalır. [Download Control](/tr/manual/firewall-download-control/)" }
      - { q: "Başka marka güvenlik duvarıyla tünel kurabilir miyim?", a: "Evet, IPsec ile: FortiGate, MikroTik, Cisco ve diğerleri. [IPsec bölümü](/tr/manual/vpn-ipsec/)" }
      - { q: "Televizyonum filtreler yüzünden çalışmıyor, ne yapmalıyım?", a: "Cihazı [Trusted Devices](/tr/manual/security-trusted-devices/) listesine ekleyin. Güvenlik filtrelerinden geçmeden internete çıkar." }
      - { q: "IPv6 destekleniyor mu?", a: "Şimdilik yalnızca ana internet hattında ve güvenlik duvarının kendisi için. İç ağlardaki cihazlara IPv6 bu sürümde verilmez." }
  - type: faq
    tone: tint
    h: "Yedeklilik, güncelleme ve kayıtlar"
    items:
      - { q: "Cihaz bozulursa ne olur?", a: "İki cihazla High Availability kurduysanız yedek birkaç saniye içinde devralır. Tek cihazınız varsa şifreli yedeği yeni bir cihaza yükler, devam edersiniz." }
      - { q: "Güncellemeler kendiliğinden kurulur mu?", a: "Hayır. Panel her gece yeni sürüm olup olmadığına bakar ve haber verir, zamanını siz seçersiniz." }
      - { q: "Güncelleme sorun çıkarırsa geri dönebilir miyim?", a: "Evet. Her güncellemeden önce sistemin bir kopyası alınır, listeden seçip o hale dönersiniz." }
      - { q: "Trafik kayıtlarım nereye gidiyor?", a: "Kendi cihazınızın diskinde kalır. İsterseniz kendi syslog sunucunuza gönderirsiniz." }
      - { q: "5651 için kayıt gönderebilir miyim?", a: "Captive portal, bağlantı kayıtlarını belirlediğiniz ayrı bir günlük sunucusuna gönderir. Zaman damgası ve saklama o sunucunun işidir." }
---
