---
title: "Security > Web Filter"
seo_title: "07.2 Security > Web Filter — Stratum FW User Manual"
description: "The Web Filter blocks sites by category: gambling, adult content, social media, games, VPN services and more."
weight: 180
chapter_num: "07.2"
url: "/manual/firewall-web-filter/"
aliases:
  - "/manual/06-06-firewall-web-filter/"
translationKey: "manual-06-06-firewall-web-filter"
---

> **From 0.55.19:** Web Filter comes with ready-made policies (Office, Office strict, Basic, Guest Wi-Fi), and one page chooses the policy of every network. 0.55.24 added a [daily site list for Türkiye](/stratum-intel/). The screens below are from version 0.55.14.

The Web Filter blocks sites by category: gambling, adult content, social media, games, VPN services and more.

![The Web Filter page](/images/manual/v055/webfilter.png)

1. Press **Add policy** and give the policy a name.
2. Choose the networks, users or groups it applies to. A network can be in one policy only. A policy given to a user comes before the policy of their network.
3. Tick the categories. For a guest network, gambling, adult (compact list), malware and phishing are a good start.
4. Tick **Safe Search** if you want: Google, Bing and DuckDuckGo hide explicit results, and YouTube opens in restricted mode.
5. Save and apply.

![Policy and categories](/images/manual/v055/webfilter-policy.png)

- **Blocked** shows the categories, sites and devices that were blocked.
- **Check a site** tells you which category a site is in.
- Sites in **Exceptions** are never blocked. This works at once.
- **Keywords** catches sites with a certain word in their name. It helps against betting sites that keep changing their name. The category **Your own list** must be ticked in a policy for it to work.

> **Note:** To show a "site blocked" page in the browser, first create the **Block Page CA** in **System > Certificates** and install it on the devices. Without it, the site simply does not open.

## Details

### Policies

**Add policy** opens the policy page.

| Field | Meaning |
| :--- | :--- |
| **Name** | For example *Guests* or *Staff*. |
| **Enabled** | A disabled policy keeps its settings and blocks nothing. |
| **Networks** | The internal networks - and the OpenVPN and WireGuard client networks - the policy applies to. A network can be in one policy only. |
| **Safe Search** | Google, Bing and DuckDuckGo without explicit results, and YouTube in restricted mode - enforced by the firewall, not a setting users can switch off. |
| **Blocked categories** | The categories to block for these networks. |

New categories are downloaded when you apply. Large categories need memory: the page shows an estimate.

Policies can also target an individual **user** or **device group** defined under [**Firewall > Network Users**](/manual/firewall-network-users/) (by IP or MAC address), giving specific people or teams their own Web Filter rules on a shared network.

#### The categories

| Group | Categories |
| :--- | :--- |
| **Adult** | Adult (full list), Adult (compact list), Mixed adult content, Lingerie, Dating, Sexual education, Gambling, Drugs, Violence and hate, Dangerous material, Sects |
| **Security** | Malware, Phishing, Cryptojacking, Stalkerware, DDoS services, Hacking, Dialers, Fake news, Marketingware, Residential proxies |
| **Getting around the filter** | VPN services, DNS over HTTPS servers, Proxies and anonymizers, URL shorteners, Remote control, Dynamic DNS |
| **Social and communication** | Social networks, Chat, Forums, Blogs, Webmail |
| **Entertainment** | Games, Audio and video, Radio, Sports, Manga, Celebrities, News, Astrology |
| **Shopping and money** | Shopping, Banks, Finance, Cryptocurrency, Job search, Advertising |
| **Downloads and hosting** | Downloads, File hosting, Warez, Web hosting |
| **Other** | Artificial intelligence, Translation, Cheating, Mobile phones, Cooking, Educational games, **Your own list** (custom domains and sites blocked via **Keywords**) |

**Choosing categories.** Start with what everyone expects to be blocked on a guest network: **Adult**,
**Gambling**, **Malware** and **Phishing**. Add more over time; the **Blocked** view on the page shows what the
filter stops.

**Adult (full list)** has millions of names and needs a lot of memory; **Adult (compact list)** covers the
well-known sites with a fraction of it - the right choice for most firewalls.

**Getting around the filter** - VPN services, DNS-over-HTTPS servers and web proxies - is what a determined user
tries first. Block this group wherever the filter must not be bypassed.

The categories come from the UT1 blacklists of Université Toulouse Capitole (CC BY-SA 4.0), updated daily, and
from the Block List Project.

### Make the filter hard to bypass

Because the filter works through DNS, a device that asks another DNS server is not filtered. Close those doors:

1. **Force DNS to the firewall** for the filtered networks (**Services > DNS Resolver**, or *Send all DNS to the
   firewall* on [**Diagnostics > Web Activity**](/manual/diagnostics-web-activity/)): DNS queries to any other server are redirected to the firewall.
2. **Block the "Getting around the filter" categories** - VPN services, DNS over HTTPS servers, proxies.
3. Optionally add the **DoH** category of the DNS blocklists ([**Security > Blocklists**](/manual/firewall-blocklists/)), so browsers cannot use
   encrypted DNS.

No DNS-based filter stops a user who connects through a VPN the lists do not yet know - but together these steps
stop almost everyone.

### Keywords - new sites by their name

Public category lists update once a day, while illegal betting, casino, and copycat sites often rotate numbered domains (`site1234.com`, `site1235.com` ...) several times an hour. **Keywords** catches those new domains by a brand name or word in their name (such as `bahis` or `casino`) the moment any device queries the firewall's Unbound DNS resolver:

| Mode | What happens when a new domain matches a keyword |
| :--- | :--- |
| **List them only** *(default)* | Lists the newly discovered site together with the matching keyword, time, and first querying device. One click **blocks** it (moves to **Your own list**), **ignores** it, or adds it to **Exceptions**. |
| **Block them at once** | Adds the domain straight into **Your own list** and blocks it within seconds across every Web Filter policy that selects **Your own list** (showing the block page where the policy enables it). |

- **Domain-label precision:** Only the site's own registered name counts - neither its subdomains nor its top-level domain (`.com`, `.bet`, ...) trigger a match, and **Exceptions** always take precedence.
- **Privacy without Web Activity:** Works even when [**Diagnostics > Web Activity**](/manual/diagnostics-web-activity/) is switched off - the collector watches Unbound queries solely for your keywords and writes zero browsing history to disk.

### Updates

| Setting | Meaning |
| :--- | :--- |
| **Category list updates** | Every 6 hours, every 12 hours, daily, weekly, or **Off (manual updates only)**. |
| **On**, **At** | The day (weekly) and time. |

**Update lists now** updates at once. A failed download keeps the previous list.
