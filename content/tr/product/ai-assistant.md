---
title: "Yapay zeka asistanı"
h1: "Güvenlik duvarınıza soru sorun"
seo_title: "AI Assistant: Güvenlik Duvarı için Yapay Zeka Asistanı"
description: "Stratum FW AI Assistant sorularınızı cihazın canlı durumuna bakarak yanıtlar, kural hazırlar, siz onaylamadan hiçbir şeyi uygulamaz. Claude, OpenAI, Gemini, DeepSeek, PlusClouds AI veya kendi ağınızda Ollama."
lead: "AI Assistant, sorunuzu cihazın canlı durumuna bakarak yanıtlar. İsterseniz değişikliği hazırlar, siz kaydedip uygularsınız. Türkçe sorarsanız Türkçe yanıt verir."
date: 2026-11-18
translationKey: "product-ai-assistant"
aliases: ["/tr/ai-assistant/"]
actions:
  - { t: "Kurulumunu okuyun", u: "/manual/diagnostics-ai-assistant/" }
hero_img: "home/ai.webp"
hero_alt: "AI Assistant bir kural hazırladı, neyin değişeceğini gösteriyor ve kaydetmeyi yöneticiye bırakıyor"
sections:
  - type: rows
    h: "Böyle sorabilirsiniz"
    items:
      - { h: "\"Son bir saatte ne engellendi, nereden geldi?\"", d: "Güvenlik duvarı günlüğünü okur ve özetler." }
      - { h: "\"Muhasebedeki bilgisayar neden internete çıkamıyor?\"", d: "Kurallara, DHCP'ye ve engelleme kayıtlarına bakar." }
      - { h: "\"Bugünkü saldırı uyarılarını özetle.\"", d: "İçeride şüpheli davranan bir cihaz olup olmadığını söyler." }
      - { h: "\"8443 portunu 192.168.1.20'ye yönlendir, yalnızca ofis adresimden açılsın.\"", d: "Port yönlendirmeyi hazırlar ve onayınıza sunar." }
  - type: steps
    tone: dark
    h: "Değişiklik nasıl yapılır?"
    steps:
      - { h: "Asistan hazırlar", d: "Değişiklik önce yapılandırmanın bir kopyası üzerinde sınanır." }
      - { h: "Siz okursunuz", d: "What would change kutusunda neyin değişeceği ve uyarılar yazar." }
      - { h: "Siz uygularsınız", d: "Önce Save this change, sonra Apply changes. Asistan bu iki düğmeye basamaz." }
  - type: table
    h: "Neye dokunabilir, neye dokunamaz?"
    th: ["Hazırlayabilir", "Dokunamaz"]
    rows:
      - ["Güvenlik duvarı kuralı", "Arayüzler ve VLAN'lar"]
      - ["Port yönlendirme", "Kullanıcılar ve yönetim erişimi"]
      - ["Takma ad", "VPN ayarları"]
    note: "Değişiklik hazırlama yeteneğini panelden tamamen kapatabilirsiniz. O zaman yalnızca okur ve yanıtlar."
  - type: rows
    tone: tint
    h: "Hangi veri nereye gider?"
    items:
      - { h: "Seçtiğiniz sağlayıcıya", d: "Sorunuz ve yanıt için okunan veriler, seçtiğiniz yapay zeka sağlayıcısına gönderilir. Kullanım ücretini sağlayıcı belirler." }
      - { h: "Hiçbir zaman gönderilmeyenler", d: "Parolalar, anahtarlar ve VPN yapılandırmaları." }
      - { h: "Genel IP adresleri", d: "Varsayılan ayarda PUB-1 gibi takma adlarla değiştirilir, ekranda gerçek adresi görürsünüz." }
      - { h: "Ağınızdan hiç çıkmasın isterseniz", d: "Kendi sunucunuzda çalışan Ollama'yı seçin. API anahtarı istemez." }
  - type: rows
    h: "Kendi yapay zeka aracınızı da bağlayabilirsiniz"
    p: "MCP desteği sayesinde Claude veya ChatGPT gibi dışarıdaki bir araç güvenlik duvarınıza soru sorabilir. Bu bağlantı yalnızca okur."
    items:
      - { h: "Sağlayıcılar", d: "Anthropic (Claude), PlusClouds AI, OpenAI, DeepSeek, Google Gemini ve Ollama." }
      - { h: "Erişimi siz sınırlarsınız", d: "Her araca ayrı anahtar verir, istediğiniz bilgiyi kapatırsınız." }
    more: [{ t: "MCP kurulumu", u: "/manual/system-settings-snmp-mcp/" }]
  - type: text
    tone: tint
    h: "Yapay zeka yanılabilir"
    body: "Asistan hızlı bir başlangıç noktasıdır, son söz sizindir. Önemli bir karardan önce ilgili sayfayı açıp kontrol edin. Sayfayı yalnızca yöneticiler kullanabilir."
---
