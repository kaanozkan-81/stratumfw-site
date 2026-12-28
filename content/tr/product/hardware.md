---
title: "Donanım"
h1: "Donanım gereksinimleri ve cihaz seçimi"
seo_title: "Stratum FW Donanım Gereksinimleri: Mini PC, Sunucu, Sanal Makine"
description: "Stratum FW için işlemci, bellek, disk ve ağ kartı seçimi. Mini PC, ağ cihazı, sunucu, Proxmox, KVM, VMware ESXi, Hyper-V ve VirtualBox."
lead: "Stratum FW belirli bir donanım markasına bağlı değildir. Sunucuya, ağ cihazına, sanal makineye veya şubedeki küçük bir cihaza kurulur. Seçimi belirleyen, hangi korumaları açacağınızdır."
translationKey: "product-hardware"
actions:
  - { t: "Kurulum dosyasını indirin", u: "/download/" }
  - { t: "Donanımı birlikte seçelim", u: "/company/contact/" }
sections:
  - type: table
    h: "Ne açacaksanız ona göre bellek"
    th: ["Kullanım", "Bellek", "Disk", "Ağ portu"]
    rows:
      - ["Güvenlik duvarı, NAT, DHCP ve VPN", "2 GB", "8 GB", "En az 2 önerilir"]
      - ["DNS listeleri ve Web Filter ile", "4 GB", "32 GB SSD", "En az 2 önerilir"]
      - ["Intrusion Detection ile", "8 GB ve üzeri", "32 GB SSD ve üzeri", "En az 2 önerilir"]
      - ["High Availability", "İki cihazda da aynı", "İki cihazda da aynı", "Eşitleme için 1 boş port daha"]
    note: "AES-NI destekli bir işlemci VPN'i hızlandırır. Traffic Log'u uzun süre tutacaksanız diski büyük seçin."
  - type: rows
    tone: tint
    h: "Nereye kurulur?"
    items:
      - { h: "Sunucu", d: "ISO dosyasını iDRAC, iLO veya IPMI üzerinden bağlayarak da kurabilirsiniz." }
      - { h: "Sanal makine", d: "Proxmox, KVM, VMware ESXi, Hyper-V ve VirtualBox. Başlamadan önce makineye en az iki ağ kartı ekleyin." }
      - { h: "Ağ cihazı ve mini PC", d: "Şube ve küçük ofis için uygundur. Ekran çıkışı yoksa kurulum konsol portundan yapılır (115200 baud, 8N1)." }
      - { h: "PlusClouds bulutu", d: "Bulut sunucularınız için ayrı sürüm olan Stratum FW Cloud Edition, PlusClouds'ta hazır gelir.", u: "/plusclouds/" }
  - type: split
    h: "Portlar ve VLAN'lar"
    p: "Panel portları Port0, Port1, Port2 diye adlandırır, siz de her ağa kendi adını verirsiniz. Yönetilebilir bir switch ile tek port üzerinden birden fazla ağ taşıyabilirsiniz."
    points:
      - "İki port çoğu ofise yeter: biri internet, biri iç ağ. Misafir ve kamera ağları VLAN olur."
      - "İkinci internet hattı için bir port daha ekleyin."
    more: [{ t: "Port ve VLAN ayarları", u: "/manual/interfaces-assignments/" }]
    img: "pages/networks.webp"
    alt: "Portlar ve VLAN'lar aynı listede"
  - type: steps
    tone: dark
    h: "Kurulum"
    steps:
      - { h: "Belleği hazırlayın", d: "Sanal makine için ISO, USB bellek için IMG dosyasını indirin. IMG'yi Rufus veya balenaEtcher ile yazın.", a: "İndirme sayfası", u: "/download/" }
      - { h: "Kurun", d: "Cihazı bellekten açın, diski ve root parolasını seçin. Diskteki bütün veriler silinir." }
      - { h: "Sihirbazı izleyin", d: "Hangi portun internet, hangisinin iç ağ olduğunu ve panel parolasını belirleyin. Panelin adresi ekranda yazar.", a: "Kurulum bölümü", u: "/manual/installation/" }
---
