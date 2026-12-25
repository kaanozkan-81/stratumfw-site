---
title: "Ücretsiz güvenlik duvarı kurulumu: boştaki bilgisayardan firewall"
date: 2026-12-25T09:00:00+03:00
author: "Stratum Security"
translationKey: "free-firewall-installation"
seo_title: "Ücretsiz Firewall Kurulumu: Adım Adım (ISO ve USB)"
description: "Eski bir bilgisayara veya sanal makineye adım adım ücretsiz firewall kurulumu: gereken donanım, ISO ve USB, ilk açılış, ilk kurallar ve sık yapılan hatalar."
lead: "İki ağ portu olan 64 bit bir bilgisayar yeter. Stratum FW'yi kurup ağınızı arkasına almanın adımları burada."
---

## Neye ihtiyacınız var?

- **Bilgisayar:** 64 bit x86 işlemci, en az 2 GB bellek ve 8 GB disk. Web filtresi ve DNS koruması için 4 GB, saldırı tespiti için 8 GB bellek ayırın.
- **İki ağ portu:** Biri modeme, biri iç ağınıza. Tek portlu bilgisayara ikinci bir ağ kartı takın.
- **USB bellek** veya sanal makine için ISO dosyası.
- **Switch ve erişim noktası:** Güvenlik duvarı bunların yerini almaz, önlerinde durur.

> **Dikkat:** Kurulum, seçtiğiniz diskteki bütün verileri siler. İçinde dosyalarınız olan bir bilgisayarı kullanmayın.

## 1. Kurulum dosyasını indirin

[İndirme sayfasından](/tr/download/) sanal makine için **ISO**, USB bellek için **IMG** dosyasını alın. Kayıt istenmez. SHA-256 özetini sayfadakiyle karşılaştırın.

IMG dosyasını Rufus veya balenaEtcher ile belleğe yazın. Rufus sorarsa **DD image** seçin.

## 2. Kurun

1. Bilgisayarı USB bellekten açın.
2. **1) Install Stratum FW** seçin, diski belirleyin ve `yes` yazın.
3. **root** parolasını girin. Bu parola konsol içindir, web panelinin parolası değildir.
4. Kurulum bitince belleği çıkarıp yeniden başlatın.

## 3. İlk açılış sihirbazı

Sihirbaz hangi portun internet (WAN), hangisinin iç ağ (LAN) olduğunu sorar. Emin değilseniz `a` yazın, sorulduğunda kabloyu takın. Port kendiliğinden bulunur.

Panelin internetten açılıp açılmayacağı sorusuna **No** deyin. Son adımda web panelinin **admin** parolasını belirlersiniz.

## 4. Panele girin

LAN'a bağlı bir bilgisayarda ekranda yazan adresi açın, örneğin `https://192.168.1.1/`. Tarayıcının sertifika uyarısı normaldir, sertifikayı güvenlik duvarı kendisi üretir.

![Oturum açma sayfası](/images/manual/v055/login.png)

## 5. İlk gün yapılacaklar

1. İki aşamalı girişi açın.
2. **System > Backup** sayfasından yedeklemeyi kurun.
3. Bildirimleri Telegram veya e-postaya bağlayın.
4. **Security > DNS Security** ile zararlı alan adlarını engelleyin.
5. Misafir Wi-Fi'ı ayrı bir VLAN'a alın.

Korumaları birer birer açın ve her birinden sonra ağı deneyin. Hepsini aynı anda açarsanız bir site açılmadığında nedenini bulmak zorlaşır.

## Sık yapılan hatalar

- **İç ağ adresi modemle aynı:** Modem de `192.168.1.x` dağıtıyorsa Stratum FW'nin LAN adresini `192.168.10.1/24` gibi farklı bir ağ yapın.
- **Modem arkasında port yönlendirme çalışmıyor:** Modem de yönlendirme yapıyordur. Sağlayıcınız izin veriyorsa modemi köprü (bridge) kipine alın.
- **Sanal makinede internet yok:** Makineye iki ayrı ağ kartı ekleyin ve doğru ağlara bağlayın.

Kurmadan görmek isterseniz [canlı demoyu](https://demo.stratumfw.com) açın. Bütün ekranların ayrıntısı [kurulum bölümünde](/tr/manual/installation/). OPNsense kullanıyorsanız [ayarlarınızı taşıyabilirsiniz](/tr/opnsense-gecisi/).
