---
title: "Güvenlik Duvarı > Ağ Kullanıcıları (Network Users)"
seo_title: "06.10 Güvenlik Duvarı > Ağ Kullanıcıları ve Active Directory Önizlemesi — Stratum FW Kullanım Kılavuzu"
description: "IP veya MAC adresine göre kullanıcı ve cihaz grupları tanımlama, Web Filtresi politikalarını kullanıcı veya gruba göre uygulama, Trafik Günlüğünde kişi adıyla görünürlük ve şifreli WinRM üzerinden ajansız Active Directory oturum takibi."
weight: 610
chapter_num: "06.10"
url: "/tr/manual/firewall-network-users/"
aliases:
  - "/tr/manual/06-10-firewall-network-users/"
translationKey: "manual-06-10-firewall-network-users"
---

**Firewall > Network Users**, ağlarınızdaki cihazların arkasındaki kişileri ve ekipleri — IPv4 adresine veya MAC adresine göre — tanımlamanızı sağlar; böylece politikalar ve günlükler ham IP adresleri yerine doğrudan kişi ve grup adlarıyla çalışır.

## Kullanıcılar ve cihaz grupları

- **Kullanıcılar (Users):** Bir kişinin dizüstü bilgisayarının MAC adresini ve masaüstü bilgisayarının sabit IP adresini tek bir kullanıcı kaydı altında birleştirebilirsiniz.
- **Gruplar (Groups):** Kullanıcıları veya cihazları *Muhasebe*, *Öğretmenler*, *Kiosklar* ya da *Yönetim* gibi mantıksal gruplar altında toplayabilirsiniz.
- **Raporlarda kişi adıyla görünürlük:** Tanımlanan kullanıcı adları [**Log & Monitor > Traffic Log**](/tr/manual/log-monitor-traffic-log/) ekranında DHCP cihaz adlarından da önce gösterilir; böylece en yoğun cihazlar ve canlı oturum ayrıntıları trafiği kimin oluşturduğunu doğrudan gösterir.

## Kullanıcı ve grup bazlı Web Filtresi politikaları

[**Firewall > Web Filter**](/tr/manual/firewall-web-filter/) altındaki politikalar yalnızca tüm bir ağ arayüzünü değil, doğrudan belirli bir **Ağ Kullanıcısını (User)** veya **Grubu (Group)** hedefleyebilir. Bu sayede ortak bir LAN üzerindeki belirli bir departmana veya kullanıcıya ayrı bir VLAN kurmaya gerek kalmadan farklı kategori izinleri tanımlayabilirsiniz.

## Active Directory oturumları (Önizleme)

Stratum FW, yönetici tarafından açılana kadar **varsayılan olarak kapalı** gelen isteğe bağlı bir **Active Directory** oturum okuma önizlemesi içerir:

- **Şifreli WinRM üzerinden ajansız mimari:** Güvenlik duvarı, hangi bilgisayarda kimin oturum açtığını Windows Etki Alanı Denetleyicisinden (*Domain Controller*) **şifreli WinRM** üzerinden doğrudan okur; **etki alanı denetleyicisine hiçbir ajan veya ek yazılım kurulmaz**.
- **Adım adım `Test connection` aracı:** Yerleşik bağlantı sınama aracı ağ erişimini, şifreli WinRM kimlik doğrulamasını ve oturum kaydı okumayı adım adım denetleyerek olası kurulum eksiklerini açıkça gösterir.
- **Trafik Günlüğünde aktif, Web Filtresinde sıradaki adım:** Active Directory kullanıcı adları [**Log & Monitor > Traffic Log**](/tr/manual/log-monitor-traffic-log/) raporlarında cihaz kimliği olarak hemen görünür; AD kullanıcıları ve grupları için doğrudan **Web Filtresi** politikası yazma desteği bir sonraki sürümde eklenecektir.
