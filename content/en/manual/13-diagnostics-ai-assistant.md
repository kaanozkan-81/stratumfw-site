---
title: "AI Assistant"
seo_title: "13 AI Assistant — Stratum FW User Manual"
description: "Ask your firewall questions in your own words, or have it prepare a change. You find it in Diagnostics > AI Assistant."
weight: 530
chapter_num: "13"
url: "/manual/diagnostics-ai-assistant/"
aliases:
  - "/manual/10-07-diagnostics-ai-assistant/"
translationKey: "manual-10-07-diagnostics-ai-assistant"
---

Ask your firewall questions in your own words, or have it prepare a change. You find it in **Diagnostics > AI Assistant**.

![The assistant prepared a rule and leaves the saving to you](/images/manual/v055/ai.png)

## Setting it up

1. Tick **Enable the AI assistant** under **Settings** on the right.
2. Choose a **Provider**: Anthropic (Claude), PlusClouds AI, OpenAI, DeepSeek, Google Gemini, or **Ollama** running on your own network.
3. Paste the API key from your provider. Ollama needs none.
4. Press **Save**, then **Test**.

What it costs depends on the provider you choose. If your data must not leave your network, use Ollama.

## What can you ask?

- "What was blocked in the last hour, and from where?"
- "Why can't the computer in accounting reach the internet?"
- "Summarise today's intrusion alerts. Is any device inside suspicious?"
- "Which rules on LAN have never matched?"

You can ask in your own language; it answers in the same one.

## Having a change prepared

Write what you want: "Block remote desktop from LAN to the internet", or "Forward port 8443 to 192.168.1.20, only from my office address". The assistant prepares the change, the firewall tests it on a copy, and you see what would change, with warnings.

1. Read the **What would change** box.
2. If it is right, press **Save this change**.
3. Put it to work with **Apply changes**.

The assistant never applies anything itself. It can prepare only firewall rules, port forwards and aliases. Interfaces, users, VPNs and management access are out of its reach. You can switch this off with **Let the assistant prepare changes**.

## Privacy

Your questions and the data it reads are sent to the provider you chose. Passwords, keys and VPN configurations are never sent. With **Mask public IP addresses** on, your public addresses are replaced with names such as `PUB-1`.

> **Tip:** AI can be wrong. Check the page itself before an important decision.

## Details

### Settings

| Setting | Meaning |
| :--- | :--- |
| **Enable the AI assistant** | Off by default. |
| **Provider** | **Anthropic (Claude)**, **PlusClouds AI**, **OpenAI (ChatGPT)**, **DeepSeek**, **Google Gemini**, or **Ollama (local, on your network)**. |
| **Model** | The model to use - for example `claude-sonnet-5-5` or `claude-haiku-5-5` for Anthropic, `deepseek-chat` for DeepSeek, the model name from your OpenAI account or Google AI Studio. For Ollama: a model that supports tools, for example `qwen2.5` or `llama3.1`. |
| **API key** | Your key from the provider (not for Ollama). Stored in a root-only file and never shown again; leave the field empty to keep it, or **Remove the saved key**. |
| **Ollama address** | (Ollama.) The server on your network that runs Ollama, for example `http://10.200.0.50:11434`. |
| **Mask public IP addresses (PUB-1, PUB-2 ...) before they are sent** | On by default - see **Privacy**. |
| **Tool steps per question** | How many times the model may read the firewall for one answer, 1-20 (default 8). More steps allow deeper answers and cost more. |

**Test** checks the provider, key and model; **Save** saves. When it is ready, the page says **Ready** with the
number of tools available.

The tools that are switched off on [**System > Settings > MCP**](/manual/system-settings-snmp-mcp/) are not available to the assistant either.

### Privacy

With a cloud provider, **the question and what the tools return are sent to the provider** - for example log
entries, addresses and rule names. Passwords, keys, tokens and VPN configurations are never returned by any tool.

- **Mask public IP addresses** replaces every public IPv4 address in the tool results with an alias (PUB-1,
  PUB-2 ...) before it leaves the firewall; the answer is shown with the real addresses again. Private addresses
  of your internal networks are sent as they are.
- Switch off the MCP tools whose data you do not want to share ([**System > Settings > MCP**](/manual/system-settings-snmp-mcp/)).
- With **Ollama**, nothing leaves your network: questions, data and answers stay on your own server.

### Choosing a provider

| Provider | Notes |
| :--- | :--- |
| Anthropic (Claude) | Strong at reading logs and rules; recommended. |
| OpenAI, Gemini, DeepSeek | Work through their OpenAI-compatible APIs. |
| Ollama | Free and private; needs a server with a GPU for good speed, and a model that supports tool calls. Smaller models give simpler answers. |

Cloud providers charge per use; the tool steps setting limits how much one question can cost.
