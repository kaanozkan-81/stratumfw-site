---
title: "AI Assistant"
seo_title: "13 AI Assistant — Stratum FW Kullanım Kılavuzu"
description: "Güvenlik duvarınıza kendi sözlerinizle soru sorar, isterseniz değişiklik hazırlatırsınız. Diagnostics > AI Assistant sayfasındadır."
weight: 530
chapter_num: "13"
url: "/tr/manual/diagnostics-ai-assistant/"
aliases:
  - "/tr/manual/10-07-diagnostics-ai-assistant/"
translationKey: "manual-10-07-diagnostics-ai-assistant"
---

Güvenlik duvarınıza kendi sözlerinizle soru sorar, isterseniz değişiklik hazırlatırsınız. **Diagnostics > AI Assistant** sayfasındadır.

![Asistan bir kural hazırladı, kaydetmeyi size bırakıyor](/images/manual/v055/ai.png)

## Kurulum

1. Sağdaki **Settings** bölümünde **Enable the AI assistant** seçin.
2. **Provider** seçin: Anthropic (Claude), PlusClouds AI, OpenAI, DeepSeek, Google Gemini veya kendi ağınızda çalışan **Ollama**.
3. Sağlayıcınızdan aldığınız API anahtarını yapıştırın. Ollama anahtar istemez.
4. **Save**, sonra **Test** düğmesine basın.

Kullanım ücreti seçtiğiniz sağlayıcıya göre değişir. Verinin ağınızdan çıkmasını istemiyorsanız Ollama kullanın.

## Neler sorabilirsiniz?

- "Son bir saatte ne engellendi, nereden geldi?"
- "Muhasebedeki bilgisayar neden internete çıkamıyor?"
- "Bugünkü saldırı uyarılarını özetle. İçeride şüpheli bir cihaz var mı?"
- "LAN'da hiç eşleşmemiş kurallar hangileri?"

Türkçe sorarsanız Türkçe yanıt verir.

## Değişiklik hazırlatma

"LAN'dan internete uzak masaüstünü engelle" veya "8443 portunu 192.168.1.20'ye yönlendir, yalnızca ofis adresimden açılsın" gibi isteklerinizi yazın. Asistan değişikliği hazırlar, güvenlik duvarı bunu bir kopya üzerinde sınar ve ne değişeceğini uyarılarıyla birlikte gösterir.

1. **What would change** kutusunu okuyun.
2. Doğruysa **Save this change** düğmesine basın.
3. **Apply changes** ile çalıştırın.

Asistan hiçbir şeyi kendisi uygulamaz. Yalnızca güvenlik duvarı kuralı, port yönlendirme ve takma ad hazırlayabilir. Arayüzlere, kullanıcılara, VPN'e ve yönetim erişimine dokunamaz. Bu yeteneği **Let the assistant prepare changes** seçeneğinden kapatabilirsiniz.

## Gizlilik

Sorularınız ve okunan veriler seçtiğiniz sağlayıcıya gönderilir. Parolalar, anahtarlar ve VPN yapılandırmaları hiçbir zaman gönderilmez. **Mask public IP addresses** açıkken genel adresleriniz `PUB-1` gibi takma adlarla değiştirilir.

> **İpucu:** Yapay zeka yanılabilir. Önemli bir karardan önce ilgili sayfadan kontrol edin.

## Ayrıntılar

### Ayarlar (Settings)

| Ayar | Anlamı |
| :--- | :--- |
| **Enable the AI assistant** | Varsayılan olarak kapalıdır. |
| **Provider** | **Anthropic (Claude)**, **PlusClouds AI**, **OpenAI (ChatGPT)**, **DeepSeek**, **Google Gemini** veya **Ollama (local, on your network)**. |
| **Model** | Kullanılacak model adı - örneğin Anthropic için `claude-sonnet-5-5` veya `claude-haiku-5-5`, DeepSeek için `deepseek-chat`, OpenAI hesabınızdaki veya Google AI Studio'daki model adı. Ollama için araç çağırmayı (*tool calling*) destekleyen bir model, örneğin `qwen2.5` veya `llama3.1`. |
| **API key** | Sağlayıcıdan aldığınız API anahtarı (Ollama için gerekmez). Yalnızca `root` erişimli bir dosyada saklanır ve bir daha gösterilmez; mevcut anahtarı korumak için alanı boş bırakın ya da **Remove the saved key** ile kaldırın. |
| **Ollama address** | (Ollama.) Yerel ağınızda Ollama çalıştıran sunucunun adresi, örneğin `http://10.200.0.50:11434`. |
| **Mask public IP addresses (PUB-1, PUB-2 ...) before they are sent** | Varsayılan olarak açıktır - aşağıdaki **Gizlilik** bölümüne bakınız. |
| **Tool steps per question** | Modelin tek bir yanıt üretirken güvenlik duvarını en fazla kaç kez sorgulayabileceği (`1`-`20`, varsayılan `8`). Daha yüksek adım sayısı daha derin analiz sağlar ancak API kullanım maliyetini artırır. |

**Test** sağlayıcıyı, API anahtarını ve modeli doğrular; **Save** kaydeder. Hazır olduğunda sayfada kullanılabilir araç sayısıyla birlikte **Ready** ibaresi görünür.

[**System > Settings > MCP**](/tr/manual/system-settings-snmp-mcp/) altında kapatılan araçlar Yapay Zeka Asistanı tarafından da kullanılamaz.

### Gizlilik (Privacy)

Bulut tabanlı bir sağlayıcı kullanıldığında **sorunuz ve araçların döndürdüğü veriler ilgili sağlayıcıya gönderilir** - örneğin günlük satırları, iç adresler ve kural adları. Parolalar, özel anahtarlar, jetonlar ve VPN yapılandırmaları ise hiçbir araç tarafından döndürülmez.

- **Mask public IP addresses** seçeneği araç çıktılarındaki her genel (public) IPv4 adresini güvenlik duvarından çıkmadan önce geçici bir takma adla (`PUB-1`, `PUB-2` ...) değiştirir; yanıt size gösterilirken gerçek IP adresleri tekrar yerine konur. İç ağlarınızdaki özel IP adresleri ise olduğu gibi gönderilir.
- Paylaşmak istemediğiniz veri türlerine ait MCP araçlarını [**System > Settings > MCP**](/tr/manual/system-settings-snmp-mcp/) sayfasından kapatabilirsiniz.
- **Ollama** kullanıldığında ise hiçbir veri ağınızın dışına çıkmaz: sorular, veriler ve yanıtlar tamamen kendi yerel sunucunuzda kalır.

### Sağlayıcı seçimi

| Sağlayıcı | Notlar |
| :--- | :--- |
| Anthropic (Claude) | Günlükleri ve güvenlik duvarı kurallarını analiz etmede çok güçlüdür; önerilir. |
| OpenAI, Gemini, DeepSeek | OpenAI uyumlu API uç noktaları üzerinden çalışır. |
| Ollama | Ücretsiz ve %100 yereldir; akıcı hız için GPU'lu bir sunucu ve araç çağırmayı destekleyen bir model gerektirir. Küçük modeller daha sade yanıtlar üretir. |

Bulut sağlayıcıları kullanım başına ücretlendirir; **Tool steps per question** ayarı tek bir sorunun tüketebileceği üst sınırı korur.
