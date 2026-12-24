---
title: "Zero-Day Protection ve Trusted Devices"
date: 2026-12-24T09:00:00+03:00
author: "Stratum Security"
translationKey: "zero-day-and-trusted-devices"
description: "İmzası olmayan zararlı dosyaları yapısından tanıyan Zero-Day Protection ve filtreler yüzünden çalışmayan cihazlar için Trusted Devices."
lead: "Biri korumayı sıkılaştırıyor, öbürü korumanın yanlış yerde engel olmasını önlüyor."
---

## Zero-Day Protection: imzası olmayan dosyalar

Antivirüs, tanıdığı dosyayı yakalar. Yeni yazılmış bir zararlı dosyanın ise henüz imzası yoktur. Zero-Day Protection dosyanın adına veya imzasına değil, yapısına bakar:

- Makro içeren Office belgeleri
- Parolalı arşivler
- Yapısı bozulmuş programlar
- Gizlenmiş PowerShell komutları
- `fatura.pdf.exe` gibi yanıltıcı adlar

![Zero-Day Protection sayfası](/images/manual/v055/zeroday.png)

Bu özellik Anti Virus ile birlikte çalışır ve Download Control kurulu bilgisayarların indirmelerini inceler. İlk haftalarda **Only record it** ile başlamanızı öneririz. Listeyi inceleyin, normal dosyalarınızın takılmadığını gördükten sonra **Block the file** seçin.

[Zero-Day Protection kılavuzu](/tr/manual/security-zero-day-protection/)

## Trusted Devices: televizyon neden açılmıyor?

Filtreler açıkken bazı akıllı televizyonların, oyun konsollarının veya başka bir firmanın yönettiği cihazların uygulamaları çalışmayabilir. Bütün ağın korumasını gevşetmek yerine yalnızca o cihazı **Trusted Devices** listesine eklersiniz.

![Trusted Devices listesi](/images/manual/v055/trusted.png)

Listedeki cihaz internete güvenlik filtrelerinden geçmeden çıkar. İç ağlara erişimi yine kurallarınıza bağlıdır, Intrusion Detection da onu izlemeyi sürdürür.

Bilgisayarları ve telefonları bu listeye eklemeyin. Bir site açılmıyorsa cihazı değil, siteyi istisna yapın.

[Trusted Devices kılavuzu](/tr/manual/security-trusted-devices/)
