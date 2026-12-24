---
title: "Security"
seo_title: "07 Security — Stratum FW Kullanım Kılavuzu"
description: "Bu bölümdeki özelliklerin hepsi kapalı gelir. İhtiyacınız olanı açın, birkaç gün izleyin, sonra bir sonrakine geçin."
weight: 160
chapter_num: "07"
url: "/tr/manual/security/"
translationKey: "manual-security"
---

Bu bölümdeki özelliklerin hepsi kapalı gelir. İhtiyacınız olanı açın, birkaç gün izleyin, sonra bir sonrakine geçin.

> **Dikkat:** Bütün listeleri ve kategorileri aynı anda işaretlemeyin. Daha çok liste daha çok koruma demek değildir: çalışması gereken siteler açılmaz olur, bellek dolar. Panel seçiminizin ne kadar bellek kullanacağını gösterir ve fazla olduğunda uyarır.

**Hangi sırayla açmalı?** Çoğu ofis için iyi bir başlangıç:

1. **Services > DNS Resolver** sayfasında **Unbound** seçin. DNS Security, engelleme listeleri, Web Filter ve Web Activity bunu gerektirir.
2. **DNS Security**: bütün ağlar için, varsayılan kategorilerle.
3. **Web Filter**: önce misafir ağı, birkaç kategoriyle.
4. **Intrusion Detection**: önce **Watch** modunda.
5. **Application Control**: önce yalnızca tanıma, sonra **Monitor only** kurallar.
