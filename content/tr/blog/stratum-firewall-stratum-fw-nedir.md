---
translationKey: "what-is-stratum-fw"
title: "Stratum Firewall (Stratum FW) Nedir? Ücretsiz FreeBSD Güvenlik Duvarı"
date: 2026-11-06
updated: 2026-12-28
description: "Stratum Firewall (Stratum FW) nedir, ne işe yarar? FreeBSD tabanlı ücretsiz güvenlik duvarının özellikleri, çalıştığı donanım ve destek modeli."
tags: ["Stratum Firewall", "Stratum FW", "FreeBSD", "Güvenlik Duvarı", "Firewall", "Yapay Zeka"]
categories: ["Güvenlik", "Ürün"]
author: "Stratum Security"
---

**Stratum FW** (Stratum Firewall), ağınızla internet arasında duran, FreeBSD 15.1 ve pf üzerinde çalışan ücretsiz bir güvenlik duvarıdır. Kendi sunucunuza, ağ cihazınıza veya sanal makinenize kurar, tamamını web panelinden yönetirsiniz.

## Ne yapar?

- **Ağları ayırır:** VLAN'lar, ağ bazında kurallar, NAT, DHCP ve DNS.
- **Tehditleri durdurur:** DNS Security, Web Filter, Application Control, Intrusion Detection (Suricata), Download Control, Anti Virus ve Zero-Day Protection. [Yedi katmanın ayrıntısı](/tr/product/security-guard/)
- **Uzaktan bağlanmayı sağlar:** OpenVPN ve WireGuard, şubeler arasında WireGuard ve IPsec.
- **Kesintiye hazırlar:** Birden fazla internet hattı ve iki cihazla [High Availability](/tr/product/features/#high-availability).
- **Kayıt tutar:** Traffic Log her bağlantının kimden, nereye, ne zaman yapıldığını ve hangi kuralla engellendiğini gösterir.
- **Sorunuzu yanıtlar:** [AI Assistant](/tr/product/ai-assistant/) cihazın canlı durumuna bakar, isterseniz değişikliği hazırlar. Uygulama kararı yöneticidedir.

## Açık kaynak mı, ücretsiz mi?

Stratum FW **ücretsizdir**: lisans anahtarı, kullanıcı sınırı veya ek lisansla açılan özellik yoktur. Altındaki FreeBSD, pf, Suricata, Unbound, OpenVPN ve WireGuard gibi bileşenler açık kaynaktır. Panelin kaynak kodu ise yayınlanmamıştır, bu yüzden ürünün bütününe açık kaynak demiyoruz.

Kurulumda, geçişte veya bakımda yardıma ihtiyacınız olursa [bizimle iletişime geçin](/tr/destek/).

## Kimler için uygun?

Küçük işletmeler, çok şubeli kurumlar ve okullar için [örnek ağ düzenleri](/tr/solutions/) hazırladık. İç ağlarda IPv6 veya Active Directory gruplarına göre filtre gerekiyorsa önce [karşılaştırma sayfasına](/tr/compare/) bakın, bugün olmayan özellikler orada yazar.

## Nasıl denenir?

[Canlı demo](https://demo.stratumfw.com) tarayıcınızda açılır. Kendi ortamınızda denemek için [kurulum dosyasını indirin](/tr/download/) ve [kurulum yazısını](/tr/blog/ucretsiz-guvenlik-duvari-kurulumu/) izleyin.
