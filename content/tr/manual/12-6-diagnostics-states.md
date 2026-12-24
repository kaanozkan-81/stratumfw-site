---
title: "Diagnostics > States"
seo_title: "12.6 Diagnostics > States — Stratum FW Kullanım Kılavuzu"
description: "O an açık olan bağlantıların listesidir. Kill tek bir bağlantıyı keser."
weight: 500
chapter_num: "12.6"
url: "/tr/manual/diagnostics-states/"
translationKey: "manual-diagnostics-states"
---

O an açık olan bağlantıların listesidir. **Kill** tek bir bağlantıyı keser. Yeni eklediğiniz bir engelleme kuralı eski bağlantıları kesmez; gerekiyorsa onları buradan sonlandırın.

## Ayrıntılar

### Durum Tablosu (States)

**Durum tablosu (state table)** güvenlik duvarının o anda izlediği her aktif bağlantıyı listeler. Her satırda yönüyle birlikte **Interface**, **Protocol**, **Source**, **Destination** (NAT sonrası adresle birlikte), **State**, **Age**, **Packets**, **Bytes** ve bağlantıya izin veren **Rule** gösterilir.

**Search** alanından IP adresi, port, protokol, arayüz veya kural adına göre süzebilirsiniz. Sayfa toplam durum sayısını ve ilk 500 eşleşmeyi gösterir; her 10 saniyede bir yenilenir.

**Kill** düğmesi seçilen tek bir bağlantıyı (onay sonrasında) anında sonlandırır - örneğin bir güvenlik duvarı kuralını değiştirdikten sonra hemen kesilmesi gereken açık bir bağlantı için kullanılır: değiştirilen kurallar yeni bağlantılara uygulanır, önceden açılmış mevcut bağlantılar ise sonlandırılana kadar devam eder.

Kullanımdaki ve izin verilen en yüksek durum sayısı ayrıca [**System > Settings > Firewall & NAT**](/tr/manual/system-settings-firewall-networking-tunables/) sayfasında ve [Dashboard](/tr/manual/dashboard/)'da gösterilir.
