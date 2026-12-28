---
title: "Karşılaştırma"
h1: "Stratum FW mi, başka bir ürün mü?"
seo_title: "Stratum FW, OPNsense, pfSense, FortiGate ve Sophos Karşılaştırması"
description: "Stratum FW'nin OPNsense, pfSense, FortiGate ve Sophos Firewall ile lisans, abonelik ve özellik farkları. Ne zaman Stratum FW, ne zaman başka bir ürün?"
lead: "Hepsi işini yapan ürünler. Aralarındaki fark çoğunlukla lisans modelinde ve günlük kullanımda ortaya çıkar. Bizim eksik olduğumuz yerleri de yazdık."
translationKey: "firewall-comparison"
aliases:
  - /tr/karsilastirma/
  - /tr/opnsense-alternatifi/
  - /tr/pfsense-alternatifi/
  - /tr/fortigate-alternatifi/
  - /tr/sophos-alternatifi/
  - /tr/watchguard-alternatifi/
sections:
  - type: table
    h: "Lisans modeli nedir, abonelik biterse ne olur?"
    th: ["Ürün", "Lisans modeli", "Abonelik biterse"]
    rows:
      - ["Stratum FW", "Ücretsiz. İsteyene aylık veya yıllık bakım anlaşması.", "Abonelik yok, özellikler çalışmaya devam eder."]
      - ["OPNsense", "Community Edition ücretsiz ve açık kaynak. Business Edition lisanslı.", "Business Edition'a özgü ek özellikler ve güncelleme deposu etkilenir."]
      - ["pfSense", "26.10 sürümüyle CE ve Plus birleşiyor, özelliklerin neredeyse tamamı ücretsiz oluyor.", "Yeni ana sürümlere çevrimiçi yükseltme, abonelik veya Netgate donanımı ister."]
      - ["FortiGate", "Cihaz artı FortiGuard abonelikleri.", "Güvenlik duvarı çalışır. Kategoriye göre site filtresi durur, IPS son indirilen imzalarla sürer."]
      - ["Sophos Firewall", "Temel lisans artı koruma modülleri.", "Lisansı biten modülün koruması uygulanmaz."]
    note: "Bilgiler Aralık 2026'da üreticilerin belgelerinden ve basından kontrol edildi. Kaynaklar sayfanın altındadır. Satın almadan önce üreticiden güncel bilgi alın."
  - type: cols
    tone: tint
    h: "Hangisi size uygun?"
    cols:
      - { h: "Stratum FW'yi seçin", l: ["Abonelik istemiyorsanız", "Bütün koruma katmanlarını tek panelde, eklenti kurmadan istiyorsanız", "Türkçe kılavuz ve ürünü geliştirenlerden Türkçe destek istiyorsanız", "[OPNsense ayarlarınızı taşıyacaksanız](/tr/opnsense-gecisi/)"] }
      - { h: "OPNsense veya pfSense'i seçin", l: ["Kodu tamamen açık bir ürün arıyorsanız (OPNsense)", "Geniş eklenti seçeneğine ihtiyacınız varsa", "İç ağlarınızda IPv6 kullanıyorsanız"] }
      - { h: "FortiGate veya Sophos'u seçin", l: ["Üreticiden hazır cihaz ve küresel destek anlaşması istiyorsanız", "Active Directory gruplarına göre site filtresi şartsa", "Dosyaları bulutta çalıştırarak inceleyen bir sandbox gerekiyorsa"] }
  - type: rows
    h: "Stratum FW'de bugün olmayanlar"
    p: "Karar vermeden önce bilmeniz için. Bunlardan biri sizin için şartsa bize yazın, son durumu söyleyelim."
    items:
      - { h: "Devralmada IPsec ve siteler arası VPN", d: "High Availability kuralları, ayarları, açık bağlantıları ve uzaktan erişim VPN'ini kapsar. IPsec ve siteler arası VPN anahtarları henüz yedeğe gönderilmez." }
      - { h: "Active Directory gruplarına göre filtre", d: "Oturum açan kullanıcı görünür, ama ilke AD grubuna verilemez. Kişi ve cihaz gruplarına verilir." }
      - { h: "İç ağlarda IPv6", d: "IPv6 yalnızca ana internet hattında, güvenlik duvarının kendisi içindir." }
      - { h: "Bulut sandbox", d: "Zero-Day Protection dosyanın yapısını cihazda inceler, dosyayı çalıştırarak denemez." }
  - type: text
    tone: tint
    h: "Kaynaklar"
    body: "- Fortinet: [License expiration](https://docs.fortinet.com/document/fortigate/7.4.3/administration-guide/289376/license-expiration) ve [abonelik bitince çalışmaya devam eden özellikler](https://community.fortinet.com/fortigate-3/technical-tip-list-of-features-that-will-still-continue-to-work-if-fortigate-subscription-is-expired-126476)\n- Sophos: [Firewall license expiration](https://docs.sophos.com/central/customer/help/en-us/LicensingGuide/ProductLicenses/FirewallLicenses/LicenseExpiration/)\n- OPNsense: [opnsense.org](https://opnsense.org/) ve [Community ile Business Edition farkları](https://www.thomas-krenn.com/en/wiki/OPNsense_Business_Edition)\n- pfSense: [CE ve Plus sürümlerinin birleşmesi, Cybernews, Kasım 2026](https://cybernews.com/security/pfsense-merges-ce-plus-editions-and-announce-changes/)\n\nÜrün adları sahiplerinin markalarıdır. Bir bilgi eskidiyse [bize yazın](mailto:info@stratumfw.com), düzeltelim."
---
