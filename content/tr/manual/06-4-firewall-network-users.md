---
title: "Firewall > Network Users"
seo_title: "06.4 Firewall > Network Users — Stratum FW Kullanım Kılavuzu"
description: "Kişileri ve grupları cihazlarıyla (IP veya MAC adresi) tanımlayın, onlara özel Web Filter ilkesi verin."
weight: 130
chapter_num: "06.4"
url: "/tr/manual/firewall-network-users/"
aliases:
  - "/tr/manual/06-10-firewall-network-users/"
translationKey: "manual-06-10-firewall-network-users"
---

Bir kişiyi cihazlarıyla (IP veya MAC adresi) tanımlarsınız. Sonra Web Filter ilkesini ağa değil, o kişiye veya grubuna verebilirsiniz. Örneğin muhasebe grubunun filtresi ofisin geri kalanından farklı olabilir.

![Kullanıcı ve cihazları](/images/manual/v055/netusers.png)

**Active Directory** sekmesi, hangi Windows kullanıcısının hangi bilgisayarda oturum açtığını etki alanı denetleyicisinden okur. Sunucuya bir şey kurulmaz. Şu an oturumları gösterir; AD gruplarına göre filtre bu sürümde yoktur.

> **Not:** Telefonlar her Wi-Fi ağı için rastgele bir MAC adresi kullanabilir. Telefonun bu ağ için gösterdiği adresi girin.

## Ayrıntılar

### Kullanıcılar ve cihaz grupları

- **Kullanıcılar (Users):** Bir kişinin dizüstü bilgisayarının MAC adresini ve masaüstü bilgisayarının sabit IP adresini tek bir kullanıcı kaydı altında birleştirebilirsiniz.
- **Gruplar (Groups):** Kullanıcıları veya cihazları *Muhasebe*, *Öğretmenler*, *Kiosklar* ya da *Yönetim* gibi mantıksal gruplar altında toplayabilirsiniz.
- **Raporlarda kişi adıyla görünürlük:** Tanımlanan kullanıcı adları [**Log & Monitor > Traffic Log**](/tr/manual/log-monitor-traffic-log/) ekranında DHCP cihaz adlarından da önce gösterilir; böylece en yoğun cihazlar ve canlı oturum ayrıntıları trafiği kimin oluşturduğunu doğrudan gösterir.

### Kullanıcı ve grup bazlı Web Filtresi politikaları

[**Security > Web Filter**](/tr/manual/firewall-web-filter/) altındaki politikalar yalnızca tüm bir ağ arayüzünü değil, doğrudan belirli bir **Ağ Kullanıcısını (User)** veya **Grubu (Group)** hedefleyebilir. Bu sayede ortak bir LAN üzerindeki belirli bir departmana veya kullanıcıya ayrı bir VLAN kurmaya gerek kalmadan farklı kategori izinleri tanımlayabilirsiniz.

### Active Directory oturumları

Stratum FW, yönetici tarafından açılana kadar **varsayılan olarak kapalı** gelen isteğe bağlı bir **Active Directory** oturum okuma önizlemesi içerir:

- **Şifreli WinRM üzerinden ajansız mimari:** Güvenlik duvarı, hangi bilgisayarda kimin oturum açtığını Windows Etki Alanı Denetleyicisinden (*Domain Controller*) **şifreli WinRM** üzerinden doğrudan okur; **etki alanı denetleyicisine hiçbir ajan veya ek yazılım kurulmaz**.
- **Adım adım `Test connection` aracı:** Yerleşik bağlantı sınama aracı ağ erişimini, şifreli WinRM kimlik doğrulamasını ve oturum kaydı okumayı adım adım denetleyerek olası kurulum eksiklerini açıkça gösterir.
- **Traffic Log sayfasında görünür:** Active Directory kullanıcı adları [**Log & Monitor > Traffic Log**](/tr/manual/log-monitor-traffic-log/) sayfasında cihazların yanında yazar. AD kullanıcısına veya grubuna göre Web Filter ilkesi bu sürümde yoktur.
