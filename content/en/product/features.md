---
title: "Features"
description: "Full feature matrix of Stratum Firewall: stateful pf rules, Multi-WAN policy routing, 63 IP blocklists, Unbound RPZ DNSBL, 55-category Web Filter, Suricata 8 IPS/IDS, WireGuard, OpenVPN, and ZFS rollback."
lead: "Stratum Firewall combines the battle-tested pf packet filter with a lightning-fast FastAPI management panel. Zero proprietary dependencies, absolute control, and a security-first architecture built for modern infrastructure."
full_width: true
seo_title: "Firewall Features — pf, Suricata 8 IPS, 55-Category Web Filter & Multi-WAN VPN"
seoDescription: "Explore Stratum Firewall features on FreeBSD 15.1: IPsec IKEv2/IKEv1 & WireGuard S2S VPN, stateful pf separators, Suricata 8 DPI, Unbound DNSBL, Force DNS & 2FA."
---

<!-- STRATUM-DARK-CARD-GUARD-START -->
<style>
  [style*="background:#0"], [style*="background: #0"], [style*="linear-gradient"][style*="#0"] {
    color: #E2E8F0;
  }
  [style*="background:#0"] code,
  [style*="background: #0"] code,
  [style*="linear-gradient"][style*="#0"] code,
  .section-dark code {
    background: rgba(15, 23, 42, 0.78) !important;
    color: #7DD3FC !important;
    border: 1px solid rgba(148, 163, 184, 0.28) !important;
    padding: 1px 6px !important;
    border-radius: 5px !important;
  }
  [style*="background:#0"] .card,
  [style*="background: #0"] .card,
  [style*="linear-gradient"][style*="#0"] .card,
  .section-dark .card {
    background: rgba(15, 23, 42, 0.72) !important;
    border: 1px solid rgba(148, 163, 184, 0.20) !important;
    color: #CBD5E1 !important;
  }
  [style*="background:#0"] .card h3,
  [style*="background: #0"] .card h3,
  [style*="linear-gradient"][style*="#0"] .card h3,
  .section-dark .card h3 {
    color: #F8FAFC !important;
  }
  [style*="background:#0"] .card p,
  [style*="background: #0"] .card p,
  [style*="linear-gradient"][style*="#0"] .card p,
  .section-dark .card p {
    color: #CBD5E1 !important;
  }
</style>
<!-- STRATUM-DARK-CARD-GUARD-END -->

<div style="margin:1.5rem 0;padding:1.15rem 1.4rem;background:#08101f;border:1px solid #f59e0b;border-radius:14px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem;">
<div>
<span style="font-size:0.72rem;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#fbbf24;display:block;margin-bottom:0.2rem;">NEW DEEP-DIVE &bull; SECURITY GUARD</span>
<strong style="color:#f8fafc;font-size:1rem;">See how Stratum's 5 threat-blocking layers stop attacks at $0/year without expiring subscriptions</strong>
</div>
<a href="/product/security-guard/" style="padding:0.58rem 1.1rem;background:#f59e0b;color:#0f172a;font-weight:700;font-size:0.84rem;border-radius:8px;text-decoration:none;white-space:nowrap;">Explore Security Guard &rarr;</a>
</div>


<!-- STRATUM-DPI-SHOWCASE-START -->
<style>
.stratum-dpi-showcase{position:relative;margin:2.5rem 0;border-radius:20px;overflow:hidden;background:radial-gradient(120% 90% at 50% 0%,#101f3c 0%,#08101f 52%,#060b16 100%) !important;border:1px solid rgba(245,158,11,0.24);box-shadow:0 24px 60px rgba(2,6,23,0.55),inset 0 1px 0 rgba(255,255,255,0.06);}
.stratum-dpi-top{position:relative;z-index:3;padding:1.85rem 2.25rem 0.5rem;text-align:center;}
.stratum-dpi-eyebrow{display:inline-flex;align-items:center;gap:0.5rem;padding:0.32rem 0.85rem;border-radius:999px;background:rgba(245,158,11,0.12);border:1px solid rgba(245,158,11,0.32);color:#fbbf24 !important;font-size:0.74rem;font-weight:700;letter-spacing:0.09em;text-transform:uppercase;margin-bottom:0.8rem;}
.stratum-dpi-dot{width:7px;height:7px;border-radius:50%;background:#34d399;box-shadow:0 0 10px #34d399;}
.stratum-dpi-title{margin:0 auto !important;padding:0 !important;border:0 !important;max-width:960px;color:#f8fafc !important;font-size:clamp(1.35rem,2.2vw,1.88rem) !important;font-weight:800 !important;line-height:1.24 !important;letter-spacing:-0.02em;}
.stratum-dpi-metrics{position:relative;z-index:3;max-width:980px;margin:1.15rem auto 0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:1rem;}
.stratum-dpi-metric{padding:0.9rem 1.05rem;border-radius:14px;background:rgba(10,18,35,0.86);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border:1px solid rgba(148,163,184,0.18);box-shadow:0 10px 24px rgba(2,6,23,0.4);text-align:center;}
.stratum-dpi-metric--amber{border-top:2px solid rgba(251,191,36,0.8);}
.stratum-dpi-metric--cyan{border-top:2px solid rgba(56,189,248,0.8);}
.stratum-dpi-metric--emerald{border-top:2px solid rgba(52,211,153,0.8);}
.stratum-dpi-val{display:block;font-size:clamp(1.45rem,2.05vw,1.92rem);font-weight:800;line-height:1.15;letter-spacing:-0.02em;font-variant-numeric:tabular-nums;white-space:nowrap;margin-bottom:0.28rem;}
.stratum-dpi-val--amber{color:#fbbf24 !important;}
.stratum-dpi-val--cyan{color:#38bdf8 !important;}
.stratum-dpi-val--emerald{color:#34d399 !important;}
.stratum-dpi-lbl{display:block;color:#cbd5e1 !important;font-size:0.82rem;font-weight:600;line-height:1.35;}
.stratum-dpi-visual{position:relative;z-index:1;margin:0.5rem auto 0;max-width:1100px;}
.stratum-dpi-visual img{display:block;width:100% !important;max-width:100% !important;height:auto !important;margin:0 !important;padding:0 !important;border:0 !important;border-radius:0 !important;box-shadow:none !important;-webkit-mask-image:linear-gradient(180deg,transparent 0%,#000 6%,#000 95%,transparent 100%);mask-image:linear-gradient(180deg,transparent 0%,#000 6%,#000 95%,transparent 100%);}
.stratum-dpi-bottom{position:relative;z-index:3;padding:1.4rem 2.25rem 2.05rem;background:linear-gradient(180deg,rgba(7,13,25,0.88) 0%,rgba(5,9,18,0.98) 100%);border-top:1px solid rgba(148,163,184,0.14);text-align:center;}
.stratum-dpi-desc{max-width:880px;margin:0 auto 1.1rem !important;color:#cbd5e1 !important;font-size:1rem !important;line-height:1.72 !important;}
.stratum-dpi-desc strong{color:#f8fafc !important;font-weight:700;}
.stratum-dpi-pills{display:flex;flex-wrap:wrap;justify-content:center;gap:0.55rem;}
.stratum-dpi-pill{display:inline-flex;align-items:center;padding:0.34rem 0.8rem;border-radius:999px;background:rgba(30,41,59,0.65);border:1px solid rgba(148,163,184,0.22);color:#e2e8f0 !important;font-size:0.78rem;font-weight:600;}
@media (max-width:900px){.stratum-dpi-top{padding:1.5rem 1.25rem 0.4rem;}.stratum-dpi-val{white-space:normal;}.stratum-dpi-bottom{padding:1.25rem 1.25rem 1.65rem;}}
@media (max-width:680px){.stratum-dpi-metrics{grid-template-columns:1fr;gap:0.65rem;}.stratum-dpi-visual{margin-top:0.35rem;}}
</style>
<section class="stratum-dpi-showcase">
  <div class="stratum-dpi-top">
    <div class="stratum-dpi-eyebrow"><span class="stratum-dpi-dot"></span>Live Production Telemetry</div>
    <h2 class="stratum-dpi-title">Field-Proven Deep Packet Inspection at Scale</h2>
    <div class="stratum-dpi-metrics">
      <div class="stratum-dpi-metric stratum-dpi-metric--amber">
        <span class="stratum-dpi-val stratum-dpi-val--amber">37,287</span>
        <span class="stratum-dpi-lbl">Active ET Open Suricata Rules</span>
      </div>
      <div class="stratum-dpi-metric stratum-dpi-metric--cyan">
        <span class="stratum-dpi-val stratum-dpi-val--cyan">2.11B+</span>
        <span class="stratum-dpi-lbl">Live Production Packets Inspected</span>
      </div>
      <div class="stratum-dpi-metric stratum-dpi-metric--emerald">
        <span class="stratum-dpi-val stratum-dpi-val--emerald">0.00%</span>
        <span class="stratum-dpi-lbl">Kernel Buffer Packet Drop</span>
      </div>
    </div>
  </div>
  <div class="stratum-dpi-visual">
    <img src="/images/features/dpi-telemetry.jpg" alt="Stratum Firewall FreeBSD 15.1 pf and Suricata 8 DPI Live Production Telemetry" loading="lazy" decoding="async">
  </div>
  <div class="stratum-dpi-bottom">
    <p class="stratum-dpi-desc">While conventional firewall distributions often suffer kernel buffer exhaustion and packet drops once tens of thousands of deep packet inspection signatures are enabled, <strong>Stratum Firewall</strong> pairs pure <strong>FreeBSD 15.1 pf</strong> kernel forwarding with RAM-aware <strong>Suricata 8</strong> inspection — sustaining <strong>2.11+ billion packets</strong> across live multi-WAN, multi-VLAN enterprise traffic under <strong>37,287 active ET Open rules</strong> with <strong>0.00% packet loss</strong>.</p>
    <div class="stratum-dpi-pills">
      <span class="stratum-dpi-pill">Pure FreeBSD 15.1 pf</span>
      <span class="stratum-dpi-pill">Suricata 8 Dual-Engine (netmap + pcap)</span>
      <span class="stratum-dpi-pill">RAM-Aware Auto-Scaling</span>
      <span class="stratum-dpi-pill">Multi-WAN & Multi-VLAN</span>
    </div>
  </div>
</section>
<!-- STRATUM-DPI-SHOWCASE-END -->

<!-- STRATUM-OPNSENSE-SHOWCASE-START -->
<div class="opn-feature-showcase">
  <div class="opn-showcase-head">
    <span class="opn-showcase-eyebrow">Drop-In Migration Engine &middot; Zero Rebuild Required</span>
    <h2>Direct OPNsense <code>config.xml</code> &amp; OpenVPN Migration</h2>
    <p>Switching firewall distributions shouldn't mean spending an entire weekend re-typing hundreds of rules or re-issuing VPN profiles to every laptop. Upload your existing OPNsense <code>config.xml</code> backup under <strong>System &rarr; Backup &rarr; Import from OPNsense</strong> to preview, map interfaces, and cut over cleanly in minutes.</p>
  </div>

  <div class="opn-showcase-visual">
    <img src="/images/features/opnsense-migration.jpg" alt="Direct OPNsense config.xml backup migration to Stratum Firewall FreeBSD 15.1 architecture" width="1280" height="714" loading="eager">
    <div class="opn-showcase-caption">
      <span><b>SOURCE:</b> OPNsense config.xml (Rules, VLANs, VIPs, DHCP, DNS, OpenVPN PKI)</span>
      <span><b>ENGINE:</b> Interactive Port Mapper &amp; Dry-Run Validator &rarr; Stratum FW</span>
    </div>
  </div>

  <div class="opn-showcase-grid">
    <div class="opn-mig-card">
      <h3>1. Interactive Port, VLAN &amp; VIP Mapping</h3>
      <p>Map OPNsense NICs onto your target appliance's physical ports before saving, carrying over <code>802.1Q</code> VLANs, interface groups, static routes, <code>/29</code> IP-alias Virtual IPs, and static/PPPoE/DHCP Multi-WAN interfaces.</p>
    </div>
    <div class="opn-mig-card">
      <h3>2. Stateful pf Rules, NAT &amp; Policy Routing</h3>
      <p>Imports both legacy and MVC firewall rules, outbound NAT, and port forwards with their original source restrictions intact. Per-rule WAN gateways translate to Policy Routing, while scheduled rules import safely disabled for review.</p>
    </div>
    <div class="opn-mig-card">
      <h3>3. Zero-Touch OpenVPN Server Takeover</h3>
      <p>Transfers your OpenVPN CA, server certificate, <code>tls-crypt</code> / <code>tls-auth</code> keys, client certs, and user passwords (supporting PHP <code>$2y$</code> bcrypt and <code>argon2id</code>) so existing remote laptops and phones reconnect unchanged.</p>
    </div>
    <div class="opn-mig-card">
      <h3>4. Aliases, GeoIP &amp; Threat Blocklist Feeds</h3>
      <p>Flattens nested aliases, turns FQDN entries into live 5-minute Hostname aliases, maps GeoIP rules to license-free 5-RIR Country tables, and activates matching catalog IP blocklists (such as <code>CINS Army</code> or <code>blocklist.de</code>).</p>
    </div>
    <div class="opn-mig-card">
      <h3>5. Force DNS, DHCP &amp; Shaper Continuity</h3>
      <p>Migrates <code>dnsmasq</code> and <code>ISC dhcpd</code> ranges, static MAC leases, Unbound host/domain overrides, <code>dummynet</code> bandwidth limits, and converts DNS redirect port forwards (with exception aliases) into native <strong>Force DNS</strong>.</p>
    </div>
    <div class="opn-mig-card">
      <h3>6. Privacy-Safe Audit &amp; 120s Safe-Apply</h3>
      <p>Your uploaded XML is parsed in memory and never stored on disk. A detailed pre-apply report flags translated items, LAN/WAN subnet conflicts, and unsupported objects—backed by Stratum's 120-second automatic rollback timer.</p>
    </div>
  </div>

  <div class="opn-showcase-actions">
    <span class="opn-showcase-note">Tested with production OPNsense profiles, multi-VLAN topologies, and live OpenVPN road-warrior clients.</span>
    <div class="opn-showcase-btns">
      <a href="/resources/documentation/opnsense-migration/" class="btn btn-primary">Read Migration Guide &rarr;</a>
      <a href="https://demo.stratumfw.com" target="_blank" rel="noopener" class="btn btn-secondary" style="background:#FFFFFF;color:#0F172A;">Inspect in Live Demo</a>
    </div>
  </div>
</div>
<!-- STRATUM-OPNSENSE-SHOWCASE-END -->

<!-- STRATUM-V0300-FEATURES-START -->
<!-- STRATUM-S2S-VPN-SHOWCASE-START -->
<style>
.stratum-s2s-showcase{position:relative;width:100% !important;max-width:100% !important;box-sizing:border-box;margin:2.5rem 0 !important;padding:2.35rem 2.25rem 2.25rem !important;border-radius:20px !important;overflow:hidden;background:radial-gradient(120% 90% at 50% 0%,#101f3c 0%,#08101f 52%,#060b16 100%) !important;border:1px solid rgba(56,189,248,0.26) !important;box-shadow:0 24px 60px rgba(2,6,23,0.55),inset 0 1px 0 rgba(255,255,255,0.06) !important;text-align:center;}
.stratum-s2s-eyebrow{display:inline-flex !important;align-items:center;gap:0.5rem;padding:0.32rem 0.9rem !important;margin:0 auto 0.85rem !important;border-radius:999px !important;background:rgba(56,189,248,0.12) !important;border:1px solid rgba(56,189,248,0.34) !important;color:#38bdf8 !important;font-size:0.74rem !important;font-weight:700 !important;letter-spacing:0.09em !important;text-transform:uppercase !important;}
.stratum-s2s-dot{width:7px;height:7px;border-radius:50%;background:#10b981;box-shadow:0 0 10px #10b981;}
.stratum-s2s-title{margin:0 auto 0.8rem !important;padding:0 !important;border:0 !important;max-width:940px !important;color:#f8fafc !important;font-size:clamp(1.38rem,2.3vw,1.95rem) !important;font-weight:800 !important;line-height:1.24 !important;letter-spacing:-0.02em !important;}
.stratum-s2s-lead{margin:0 auto 1.5rem !important;max-width:880px !important;color:#cbd5e1 !important;font-size:1rem !important;line-height:1.72 !important;}
.stratum-s2s-lead strong{color:#f8fafc !important;}
.stratum-s2s-media-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1.15rem;max-width:1080px;margin:0 auto 1.5rem;}
.stratum-s2s-fig{margin:0 !important;padding:0 !important;border-radius:14px;overflow:hidden;border:1px solid rgba(148,163,184,0.18);background:#070d19;}
.stratum-s2s-fig img{display:block;width:100% !important;max-width:100% !important;height:auto !important;margin:0 !important;border:0 !important;border-radius:0 !important;box-shadow:none !important;}
.stratum-s2s-cap{padding:0.55rem 0.85rem;background:rgba(10,18,35,0.92);border-top:1px solid rgba(148,163,184,0.14);color:#94a3b8 !important;font-size:0.79rem;font-weight:600;text-align:center;}
@media (max-width:860px){.stratum-s2s-showcase{padding:1.65rem 1.3rem !important;}.stratum-s2s-media-grid{grid-template-columns:1fr;}}
.stratum-s2s-showcase .stratum-subgrid{display:grid !important;grid-template-columns:repeat(auto-fit,minmax(275px,1fr)) !important;gap:1rem !important;margin-top:1.25rem !important;text-align:left !important;}
.stratum-s2s-showcase .stratum-subcard{padding:1.2rem 1.25rem !important;border-radius:14px !important;background:rgba(10,18,35,0.84) !important;border:1px solid rgba(148,163,184,0.18) !important;border-top:2px solid rgba(56,189,248,0.8) !important;box-shadow:0 10px 24px rgba(2,6,23,0.4) !important;text-align:left !important;}
.stratum-s2s-showcase .stratum-subcard:nth-child(3n+1){border-top-color:rgba(251,191,36,0.82) !important;}
.stratum-s2s-showcase .stratum-subcard:nth-child(3n+2){border-top-color:rgba(56,189,248,0.82) !important;}
.stratum-s2s-showcase .stratum-subcard:nth-child(3n+3){border-top-color:rgba(52,211,153,0.82) !important;}
.stratum-s2s-showcase .stratum-subcard h3,.stratum-s2s-showcase .stratum-subcard h4{color:#f8fafc !important;font-size:1.02rem !important;font-weight:700 !important;line-height:1.35 !important;margin:0 0 0.5rem !important;text-align:left !important;}
.stratum-s2s-showcase .stratum-subcard p,.stratum-s2s-showcase .stratum-subcard li{color:#cbd5e1 !important;font-size:0.92rem !important;line-height:1.62 !important;margin:0 !important;max-width:none !important;text-align:left !important;}
.stratum-s2s-showcase .stratum-subcard strong,.stratum-s2s-showcase .stratum-subcard em{color:#f8fafc !important;}
.stratum-s2s-showcase .stratum-subcard code{background:rgba(56,189,248,0.12) !important;color:#7dd3fc !important;border:1px solid rgba(56,189,248,0.24) !important;padding:0.1rem 0.36rem !important;border-radius:5px !important;font-size:0.84em !important;}
</style>
<!-- STRATUM-FEATURES-AI-START -->
<section id="ai-assistant" style="margin:2rem 0;padding:2.25rem;background:#08101f !important;border:1px solid #1e293b !important;border-radius:18px !important;box-shadow:0 22px 48px -12px rgba(8,16,31,0.45) !important;">
<span style="display:inline-block !important;font-size:0.73rem !important;font-weight:700 !important;letter-spacing:0.08em !important;text-transform:uppercase !important;color:#fbbf24 !important;background:rgba(245,158,11,0.12) !important;border:1px solid rgba(245,158,11,0.38) !important;padding:0.28rem 0.72rem !important;border-radius:999px !important;margin-bottom:0.75rem !important;">DIAGNOSTICS &rarr; AI ASSISTANT &bull; READ-ONLY MCP</span>
<h2 style="color:#f8fafc !important;font-size:clamp(1.45rem,2.2vw,1.85rem) !important;font-weight:800 !important;margin:0 0 0.65rem 0 !important;">Built-In Natural-Language AI Diagnostics (Cloud or Local Ollama)</h2>
<p style="color:#cbd5e1 !important;font-size:0.96rem !important;line-height:1.65 !important;margin:0 0 1.4rem 0 !important;max-width:980px !important;">Ask about blocked threats, WAN failover health, NAT rule counts, or suspicious LAN devices in your own words. Powered by 14 deterministic read-only MCP tools, the assistant cannot change any setting, masks public IPs as <code>PUB-1</code> before cloud calls, and supports Anthropic Claude, OpenAI, DeepSeek, Google Gemini, or a 100% local <strong>Ollama</strong> server where zero data leaves your network.</p>
<figure style="margin:0 0 1.4rem 0 !important;border-radius:14px !important;overflow:hidden !important;border:1px solid #1e293b !important;background:#050b16 !important;">
<img src="/images/ai-assistant-ui.jpg" alt="Stratum Firewall Diagnostics AI Assistant Showcase" loading="lazy" style="display:block !important;width:100% !important;height:auto !important;">
</figure>
<div style="display:grid !important;grid-template-columns:repeat(auto-fit,minmax(260px,1fr)) !important;gap:1.1rem !important;margin-bottom:1.35rem !important;">
<div style="background:#0f172a !important;border:1px solid #1e293b !important;border-radius:12px !important;padding:1.2rem !important;"><strong style="display:block !important;color:#f8fafc !important;margin-bottom:0.35rem !important;">Strictly Read-Only &amp; Exact Math</strong><span style="color:#cbd5e1 !important;font-size:0.86rem !important;line-height:1.5 !important;">Pre-computes exact rule/NAT totals and explains <code>0</code> packet counters accurately while citing every MCP tool used.</span></div>
<div style="background:#0f172a !important;border:1px solid #1e293b !important;border-radius:12px !important;padding:1.2rem !important;"><strong style="display:block !important;color:#f8fafc !important;margin-bottom:0.35rem !important;">Public IP Masking &amp; 1h RAM</strong><span style="color:#cbd5e1 !important;font-size:0.86rem !important;line-height:1.5 !important;">Aliases public IPs (<code>PUB-1</code>) automatically, never touches <code>0600</code> keys or passwords, and never writes chats to disk.</span></div>
<div style="background:#0f172a !important;border:1px solid #1e293b !important;border-radius:12px !important;padding:1.2rem !important;"><strong style="display:block !important;color:#f8fafc !important;margin-bottom:0.35rem !important;">5 Providers Incl. Air-Gap Ollama</strong><span style="color:#cbd5e1 !important;font-size:0.86rem !important;line-height:1.5 !important;">Run Claude, OpenAI, DeepSeek, or Gemini in the cloud, or keep 100% of queries inside your LAN with local Ollama.</span></div>
</div>
<a href="/product/ai-assistant/" style="display:inline-flex !important;align-items:center !important;padding:0.65rem 1.25rem !important;background:#f59e0b !important;color:#0f172a !important;font-weight:700 !important;font-size:0.86rem !important;border-radius:8px !important;text-decoration:none !important;">Deep-Dive: AI Assistant &amp; Privacy Architecture &rarr;</a>
</section>
<!-- STRATUM-FEATURES-AI-END -->

<section class="stratum-s2s-showcase" id="s2s-vpn">
  <div class="stratum-s2s-eyebrow"><span class="stratum-s2s-dot"></span>Site-to-Site VPN Engine · Kernel Cryptography</div>
  <h2 class="stratum-s2s-title">Multi-Vendor IPsec (IKEv2 / IKEv1) &amp; WireGuard Site-to-Site Tunnels</h2>
  <p class="stratum-s2s-lead">Interconnect headquarters, branch offices, and cloud VPCs across <strong>FortiGate, Cisco/ASA, MikroTik RouterOS 7, OPNsense, pfSense, and Linux</strong> gateways — pairing strongSwan IKEv2/IKEv1 key exchange and FreeBSD kernel ESP (<code>enc0</code>) with isolated per-tunnel WireGuard interfaces (<code>wg1, wg2…</code>).</p>
  <div class="stratum-s2s-media-grid">
    <figure class="stratum-s2s-fig">
      <img src="/images/features/s2s-vpn-topology.jpg" alt="Stratum Firewall Multi-Vendor IPsec IKEv2 IKEv1 and WireGuard S2S Topology" loading="lazy" decoding="async">
      <figcaption class="stratum-s2s-cap">Multi-Vendor Hub Architecture: FortiGate, Cisco, Cloud VPC, MikroTik RouterOS 7 &amp; OPNsense</figcaption>
    </figure>
    <figure class="stratum-s2s-fig">
      <img src="/images/features/s2s-vpn-panel.jpg" alt="Stratum Firewall Site-to-Site VPN Control Plane Status Table" loading="lazy" decoding="async">
      <figcaption class="stratum-s2s-cap">Unified Control Plane: Live IKEv2, IKEv1 &amp; WireGuard S2S Handshake and Kernel Crypto Status</figcaption>
    </figure>
  </div>
  <div class="stratum-subgrid">
    <div class="stratum-subcard">
      <h3>IPsec IKEv2 &amp; Legacy IKEv1 Interop</h3>
      <p>Policy-based strongSwan negotiation with FreeBSD kernel ESP encryption (<code>AES-GCM</code>, <code>AES-CBC</code>, <code>SHA-2</code>, DH <code>14–21</code>, <code>Curve25519</code>, PFS, DPD, auto NAT-T) plus per-subnet Phase 2 selectors for FortiGate and Cisco gateways.</p>
    </div>
    <div class="stratum-subcard">
      <h3>Dedicated WireGuard S2S (wg1, wg2…)</h3>
      <p>Each site-to-site peer runs on its own kernel interface while road-warrior <code>wg0</code> stays untouched. Verified behind NAT against MikroTik RouterOS 7 (<code>RB4011</code>) with hitless <code>wg syncconf</code> updates and optional pingable <code>/30</code> tunnel IPs.</p>
    </div>
    <div class="stratum-subcard">
      <h3>Strict enc0 &amp; AllowedIPs Isolation</h3>
      <p>Decrypted IPsec traffic lands on <code>enc0</code> and WireGuard enforces strict peer subnet <code>AllowedIPs</code>. WAN IKE/ESP/UDP ports open solely to known peers, and overlap checks protect road-warrior VPN pools from route hijacking.</p>
    </div>
    <div class="stratum-subcard">
      <h3>Auto NAT Exemption &amp; MSS Clamping</h3>
      <p>Tunnel traffic automatically bypasses outbound NAT, clamps TCP MSS (<code>1350</code> on IPsec, tunnel MTU on WireGuard) to prevent PMTU blackholes over PPPoE, and stays local across policy-routed Multi-WAN rules.</p>
    </div>
    <div class="stratum-subcard">
      <h3>0600 Root-Only Key Protection</h3>
      <p>Preshared and private keys are generated in-browser or on-appliance, stored strictly in <code>0600</code> root-only files outside <code>config.json</code>, redacted from <code>stratum-config diff</code> and API responses, and backed up in encrypted <code>.stbk</code> archives.</p>
    </div>
    <div class="stratum-subcard">
      <h3>Dashboard &amp; 30-Day VLAN Matrix</h3>
      <p>Track tunnel state, uptime, NAT-T, handshake age, and traffic counters directly on the Dashboard (<code>IPsec tunnels up: n of m</code>), with East-West flows logged as <code>IPsec</code> and <code>WireGuard S2S</code> in <em>Between networks</em>.</p>
    </div>
  </div>
</section>
<!-- STRATUM-S2S-VPN-SHOWCASE-END -->

<section class="section stratum-dark-module">
  <div class="section-head" style="max-width: 820px; margin: 0 auto 28px auto; text-align: center;">
    <span class="eyebrow stratum-module-eyebrow">New in – </span>
    <h2>Enterprise Identity, Unbypassable DNS &amp; Dynamic Multi-WAN</h2>
    <p>Every capability below ships built into Stratum Firewall on FreeBSD 15.1—with zero plugins, zero external cloud dependencies, and zero recurring license fees.</p>
  </div>
  <div class="card-grid grid-3 stratum-subgrid">
<div class="card stratum-subcard"><h3>WireGuard Site-to-Site</h3><p>Dedicated wg1/wg2 site-to-site interfaces tested behind NAT with MikroTik RouterOS 7, OPNsense, pfSense, and Linux—with hitless wg syncconf updates and strict AllowedIPs.</p></div>
<div class="card stratum-subcard"><h3>IPsec IKEv2 &amp; IKEv1 S2S VPN</h3><p>Policy-based strongSwan + FreeBSD kernel ESP (enc0) tunnels to FortiGate, Cisco/ASA, and cloud VPCs with AES-GCM, Curve25519, auto NAT-T, and live Dashboard status.</p></div>
<div class="card stratum-subcard"><h3>Inter-VLAN Traffic Matrix</h3><p>30-day East-West traffic discovery (Between networks) and 1h/24h summaries showing which VLANs talk on which destination IPs and ports—so you can lock down segmentation with certainty.</p></div>
<div class="card stratum-subcard"><h3>Rule &amp; NAT Separators + Views</h3><p>Group Firewall, Port Forward, and manual Outbound NAT rules with coloured pfSense-style separators, up/down arrows, and All / Default / Custom views—without consuming your 30 config backup slots.</p></div>
<div class="card stratum-subcard"><h3>Hitless Suricata Updates &amp; Hardened UI</h3><p>Eliminates igb/netmap WAN port resets during Suricata restarts and OS updates, flags post-update pending applies, enforces HTTPS Secure cookies, and refines the Light Theme.</p></div>
<div class="card stratum-subcard"><h3>OPNsense DNSBL &amp; Full-Span DHCP Import</h3><p>Imports OPNsense Unbound DNSBL feeds (Steven Black, AdGuard, custom HTTPS lists, allow/block/wildcards) and preserves full-span DHCP pools that cross the interface gateway IP.</p></div>
    <div class="card stratum-subcard">
      <h3>Built-In TOTP Two-Factor Sign-In</h3>
      <p>Protect administrator and operator accounts with 6-digit authenticator codes (<em>Google/Microsoft Authenticator, 1Password, Bitwarden</em>). QR codes render locally in your browser so secrets never leave the firewall—backed by single-use replay protection, 10 recovery codes, and console reset.</p>
    </div>
    <div class="card stratum-subcard">
      <h3>Force DNS with AD Exceptions</h3>
      <p>Redirect hardcoded client DNS queries (<code>8.8.8.8</code>) on selected internal VLANs to Stratum's resolver and block DNS over TLS (port 853) so DNSBL and the 55-category Web Filter cannot be bypassed—with an Exception alias for Active Directory domain controllers and zero browsing logs.</p>
    </div>
    <div class="card stratum-subcard">
      <h3>Dynamic DHCP Multi-WAN</h3>
      <p>Attach cable, 4G/5G LTE, or Starlink modems as secondary or tertiary DHCP WANs without hijacking your default route or DNS. Failover, symmetric <code>reply-to</code>, and Policy Routing follow ISP lease gateway changes within seconds without an Apply.</p>
    </div>
  </div>
</section>
<!-- STRATUM-V0300-FEATURES-END -->

<style>
.feature-showcase-page {
  width: 100%;
  max-width: 100%;
}
.feature-module {
  margin-bottom: 88px;
  padding-bottom: 72px;
  border-bottom: 1px solid #e2e8f0;
}
.feature-module:last-of-type {
  margin-bottom: 24px;
  padding-bottom: 0;
  border-bottom: none;
}
.feature-module-head {
  width: 100%;
  max-width: 100%;
  margin-bottom: 28px;
}
.feature-badge-pill {
  display: inline-block;
  padding: 6px 14px;
  background: #fffbeb;
  color: #d97706;
  border: 1px solid rgba(245, 158, 11, 0.35);
  font-size: 12.5px;
  font-weight: 700;
  border-radius: 30px;
  margin-bottom: 14px;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}
.feature-module-head h2 {
  font-family: var(--font-display);
  margin: 0 0 14px 0;
  font-size: 34px;
  font-weight: 800;
  line-height: 1.22;
  letter-spacing: -0.015em;
  color: #0f1e3d;
}
.feature-module-lead {
  font-size: 19px;
  font-weight: 600;
  color: #1e293b;
  margin: 0 0 14px 0;
  line-height: 1.6;
}
.feature-module-desc {
  font-size: 16.5px;
  color: #475569;
  line-height: 1.8;
  margin: 0;
}
.feature-visual-box {
  width: 100%;
  margin: 32px 0 36px 0;
  border-radius: 18px;
  overflow: hidden;
  box-shadow: 0 24px 48px rgba(15, 30, 61, 0.16);
  border: 1px solid rgba(15, 30, 61, 0.08);
  background: #0b1320;
}
.feature-visual-box img {
  display: block;
  width: 100%;
  height: auto;
  object-fit: cover;
}
.feature-module .card-grid.grid-3 {
  margin-top: 28px;
}
.feature-module .card h3 {
  font-family: var(--font-display);
  margin: 0 0 10px 0;
  font-size: 18.5px;
  font-weight: 700;
  color: #0f1e3d;
}
.feature-module .card p {
  margin: 0;
  font-size: 15px;
  line-height: 1.65;
  color: #475569;
}
</style>
<div class="feature-showcase-page">
<div class="feature-module stratum-dark-pillar" id="network-topology">
<div class="feature-module-head">
<span class="feature-badge-pill stratum-module-eyebrow">NETWORK TOPOLOGY &amp; VLAN SEGMENTATION</span>
<h2>Complete Network Isolation with Multi-VLAN Segmentation</h2>
<p class="feature-module-lead">Manage physical network interfaces and virtual LANs (VLANs) from a unified control plane to securely isolate office workstations, guest Wi-Fi, staff devices, and IoT traffic.</p>
<p class="feature-module-desc">Stratum Firewall provides a flexible multi-interface networking architecture designed to simplify complex enterprise and homelab topologies. Administrators can map physical network cards (such as <code>pppoe0</code> WAN, <code>igb1</code> LAN, <code>igb2</code> OPT1, and <code>igb3</code> OPT2) and carve out logically isolated 802.1Q VLAN segments—including Office LAN, Guest Wi-Fi, Staff, and Security Cameras—over shared physical cabling. With integrated DHCP Server, DNS Resolver, and NTP time synchronization services, every network zone operates with its own dedicated IP addressing, subnet boundaries, and inter-VLAN firewall policies.</p>
</div>
<div class="feature-visual-box stratum-pillar-media">
<img src="/images/features/topology-vlan.jpg" alt="Stratum Firewall multi-interface WAN, Office LAN, Guest Wi-Fi, IoT VLAN segmentation, and WireGuard VPN topology diagram" loading="lazy">
</div>
<div class="card-grid grid-3 stratum-subgrid">
<div class="card stratum-subcard">
<h3>Multi-Interface &amp; WAN Mapping</h3>
<p>Configure dedicated WAN, LAN, and optional (<code>OPT1</code>/<code>OPT2</code>) physical interfaces with native PPPoE, static IPv4, and dynamic DHCP client support.</p>
</div>
<div class="card stratum-subcard">
<h3>Granular VLAN Segmentation</h3>
<p>Isolate untrusted IoT devices, IP cameras, and guest wireless clients into separate broadcast domains to eliminate lateral threat movement across your network.</p>
</div>
<div class="card stratum-subcard">
<h3>Integrated Core Network Services</h3>
<p>Run independent DHCP address pools, static MAC leases, local DNS resolution, and NTP time synchronization seamlessly across every interface and VLAN.</p>
</div>
</div>
</div>
<div class="feature-module stratum-dark-pillar" id="pf-kernel-shield">
<div class="feature-module-head">
<span class="feature-badge-pill stratum-module-eyebrow">KERNEL-LEVEL PF PACKET FILTER</span>
<h2>Uncompromising Network Shield with Native FreeBSD pf Filtering</h2>
<p class="feature-module-lead">Powered directly by the FreeBSD 15.1/15 kernel pf engine, delivering wire-speed stateful packet inspection, dummynet bandwidth shaping, and fail-safe pfctl -n rule validation.</p>
<p class="feature-module-desc">At the core of Stratum Firewall lies FreeBSD's battle-tested kernel-level <code>pf</code> (Packet Filter) engine. Every incoming and outgoing packet is evaluated against active state tables directly inside the operating system kernel, neutralizing unauthorized connection attempts while forwarding legitimate traffic at wire speed with minimal CPU overhead. Advanced Network Address Translation (Outbound &amp; Port Forward NAT) and dummynet bandwidth shaping keep latency-sensitive applications responsive even under heavy load. Before any rule or interface modification is committed, our <strong>Safe-Apply</strong> workflow validates the generated syntax against <code>pfctl -nf</code> to guarantee you never lock yourself out.</p>
</div>
<div class="feature-visual-box stratum-pillar-media">
<img src="/images/features/pf-kernel-shield.jpg" alt="Stratum Firewall FreeBSD kernel-level pf packet filtering and multi-layered network defense shield illustration" loading="lazy">
</div>
<div class="card-grid grid-3 stratum-subgrid">
<div class="card stratum-subcard">
<h3>Native Kernel Stateful Inspection</h3>
<p>High-throughput stateful packet filtering executed directly in the FreeBSD 15.1/15 kernel with zero user-space packet copying bottlenecks.</p>
</div>
<div class="card stratum-subcard">
<h3>Safe-Apply Syntax Validation</h3>
<p>Automatic pre-flight verification of all firewall rulesets and interface assignments before applying changes to the active kernel state.</p>
</div>
<div class="card stratum-subcard">
<h3>NAT, dummynet &amp; Live Rule Telemetry</h3>
<p>Manage reusable IP/Port Aliases, granular <code>Pass / Block / Reject</code> rules, colored separators, real-time rule hit counters, and dummynet bandwidth limiters from a single view.</p>
</div>
</div>
</div>
<div class="feature-module stratum-dark-pillar" id="dnsbl-web-filter">
<div class="feature-module-head">
<span class="feature-badge-pill stratum-module-eyebrow">THREAT INTELLIGENCE &amp; DNSBL</span>
<h2>Proactive Web Filtering (DNSBL) and Automated IP Blocklists</h2>
<p class="feature-module-lead">Neutralize malicious domains and known attacker IPs before they ever reach your endpoints using DNS-level sinkholing and automated threat intelligence feeds.</p>
<p class="feature-module-desc">Stratum Firewall reinforces traditional port and protocol rules with dual-layer threat intelligence. The <strong>IP Blocklists</strong> module automatically fetches and parses public or custom threat intelligence feeds, loading known botnet command-and-control servers, scanners, and abusive IP ranges into high-speed kernel <code>pf</code> tables to drop hostile packets on sight. Simultaneously, the <strong>DNS-Based Web Filtering (DNSBL)</strong> engine intercepts outbound DNS queries for phishing, malware, telemetry, and advertising domains—returning an immediate <code>NXDOMAIN</code> response across every device on your network without installing client-side software.</p>
</div>
<div class="feature-visual-box stratum-pillar-media">
<img src="/images/features/dnsbl-web-filter.jpg" alt="Stratum Firewall DNSBL domain sinkholing and threat intelligence IP blocklist filtration layers" loading="lazy">
</div>
<div class="card-grid grid-3 stratum-subgrid">
<div class="card stratum-subcard">
<h3>Network-Wide DNS Sinkholing</h3>
<p>Block malware, phishing, tracking, and ad domains at the DNS resolution layer with instant <code>NXDOMAIN</code> responses for all connected clients.</p>
</div>
<div class="card stratum-subcard">
<h3>Automated Threat Feed IP Blocking</h3>
<p>Ingest external IP reputation feeds into kernel-level <code>pf</code> tables to drop traffic from hostile networks at the perimeter with zero latency penalty.</p>
</div>
<div class="card stratum-subcard">
<h3>Real-Time Domain Lookup Tool</h3>
<p>Instantly query and verify whether any specific domain name is blocked or permitted by your active DNSBL policies directly from the management UI.</p>
</div>
</div>
</div>
<div class="feature-module stratum-dark-pillar" id="modern-api-architecture">
<div class="feature-module-head">
<span class="feature-badge-pill stratum-module-eyebrow">MODERN ARCHITECTURE &amp; API CONTROL</span>
<h2>Declarative FreeBSD Security Architecture with Modern FastAPI Control</h2>
<p class="feature-module-lead">"Pure FreeBSD power. Modern API control." Experience a lightweight Python 3.12 &amp; FastAPI backend, declarative config.json state management, and audited kernel WireGuard & IPsec cryptography.</p>
<p class="feature-module-desc">Engineered from the ground up to replace bloated legacy PHP/XML firewall interfaces, Stratum Firewall pairs raw FreeBSD kernel performance with a clean, developer-first control plane. Its asynchronous <strong>Python 3.12</strong> and <strong>FastAPI</strong> backend serves both a responsive web UI and a comprehensive <strong>REST API</strong> while maintaining an ultra-low memory footprint. The entire system state lives in a single human-readable, declarative <code>config.json</code> file that dynamically compiles into native <code>pf.conf</code>, DHCP, and DNS files. Combined with kernel <strong>WireGuard VPN</strong> (keys generated with OpenSSL) and <strong>OpenVPN</strong> support, Role-Based Access Control (RBAC), and live hardware/log telemetry, Stratum brings true Infrastructure-as-Code simplicity to network security.</p>
</div>
<div class="feature-visual-box stratum-pillar-media">
<img src="/images/features/api-architecture.jpg" alt="Stratum Firewall Python FastAPI REST API control plane, kernel WireGuard, and live telemetry architecture" loading="lazy">
</div>
<div class="card-grid grid-3 stratum-subgrid">
<div class="card stratum-subcard">
<h3>FastAPI &amp; Declarative config.json</h3>
<p>Control the entire appliance state through a single auditable JSON source of truth and automate every firewall operation via an asynchronous REST API.</p>
</div>
<div class="card stratum-subcard">
<h3>Kernel WireGuard & OpenVPN</h3>
<p>WireGuard runs in the FreeBSD kernel (if_wg) and IPsec uses strongSwan + kernel ESP (enc0); keys are generated with OpenSSL (via Python cryptography). Stratum FW implements no cryptography of its own.</p>
</div>
<div class="card stratum-subcard">
<h3>RBAC &amp; Live System Telemetry</h3>
<p>Enforce Administrator, Operator, and Read-Only access roles while monitoring real-time CPU, memory, disk, thermal, traffic, and live firewall logs.</p>
</div>
</div>
</div>
</div>

<!-- STRATUM-UNIFIED-DARK-STYLE-START -->
<style>
.opn-feature-showcase,.stratum-dark-module,.stratum-dark-pillar{position:relative;width:100% !important;max-width:100% !important;box-sizing:border-box;margin:2.5rem 0 !important;border-radius:20px !important;overflow:hidden;background:radial-gradient(120% 90% at 50% 0%,#101f3c 0%,#08101f 52%,#060b16 100%) !important;border:1px solid rgba(56,189,248,0.22) !important;box-shadow:0 24px 60px rgba(2,6,23,0.55),inset 0 1px 0 rgba(255,255,255,0.06) !important;}
.stratum-dark-module,.stratum-dark-pillar{padding:2.3rem 2.25rem 2.2rem !important;text-align:center;}
.stratum-dark-module > .wrap,.stratum-dark-module > .container,.stratum-dark-pillar > .wrap,.stratum-dark-pillar > .container{max-width:100% !important;width:100% !important;padding:0 !important;margin:0 !important;}
.feature-showcase-page{max-width:100% !important;width:100% !important;margin:0 !important;padding:0 !important;background:transparent !important;border:0 !important;box-shadow:none !important;}
.feature-showcase-page hr,.stratum-dark-pillar hr{display:none !important;}
.stratum-dark-module .stratum-module-eyebrow,.stratum-dark-pillar .stratum-module-eyebrow{display:inline-flex !important;align-items:center;justify-content:center;gap:0.45rem;padding:0.32rem 0.9rem !important;margin:0 auto 0.85rem !important;border-radius:999px !important;background:rgba(56,189,248,0.12) !important;border:1px solid rgba(56,189,248,0.32) !important;color:#38bdf8 !important;font-size:0.74rem !important;font-weight:700 !important;letter-spacing:0.09em !important;text-transform:uppercase !important;width:auto !important;}
.stratum-dark-module .stratum-module-eyebrow{background:rgba(245,158,11,0.12) !important;border-color:rgba(245,158,11,0.34) !important;color:#fbbf24 !important;}
.stratum-dark-module h1,.stratum-dark-module h2,.stratum-dark-pillar h2{margin:0 auto 0.8rem !important;padding:0 !important;border:0 !important;max-width:920px !important;color:#f8fafc !important;font-size:clamp(1.38rem,2.25vw,1.92rem) !important;font-weight:800 !important;line-height:1.24 !important;letter-spacing:-0.02em !important;text-align:center !important;}
.stratum-dark-module p,.stratum-dark-pillar p{color:#cbd5e1 !important;font-size:1rem !important;line-height:1.7 !important;margin:0 auto 1.5rem !important;max-width:860px;text-align:center;}
.stratum-dark-pillar .stratum-pillar-media{background:transparent !important;border:0 !important;box-shadow:none !important;padding:0 !important;margin:0.4rem auto 1.65rem !important;max-width:1040px !important;border-radius:16px !important;overflow:hidden;}
.stratum-dark-pillar img{display:block;width:100% !important;max-width:100% !important;height:auto !important;margin:0 auto !important;padding:0 !important;border:0 !important;border-radius:14px !important;box-shadow:none !important;-webkit-mask-image:linear-gradient(180deg,transparent 0%,#000 5%,#000 95%,transparent 100%);mask-image:linear-gradient(180deg,transparent 0%,#000 5%,#000 95%,transparent 100%);}
.stratum-s2s-showcase .stratum-subgrid,.stratum-dark-module .stratum-subgrid,.stratum-dark-pillar .stratum-subgrid{display:grid !important;grid-template-columns:repeat(auto-fit,minmax(275px,1fr)) !important;gap:1rem !important;margin-top:1.25rem !important;text-align:left !important;}
.stratum-s2s-showcase .stratum-subcard,.stratum-dark-module .stratum-subcard,.stratum-dark-pillar .stratum-subcard{padding:1.2rem 1.25rem !important;border-radius:14px !important;background:rgba(10,18,35,0.84) !important;backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border:1px solid rgba(148,163,184,0.18) !important;border-top:2px solid rgba(56,189,248,0.75) !important;box-shadow:0 10px 24px rgba(2,6,23,0.4) !important;text-align:left !important;transition:transform 0.18s ease,border-color 0.18s ease;}
.stratum-dark-module .stratum-subcard:nth-child(3n+1),.stratum-dark-pillar .stratum-subcard:nth-child(3n+1){border-top-color:rgba(251,191,36,0.8) !important;}
.stratum-dark-module .stratum-subcard:nth-child(3n+2),.stratum-dark-pillar .stratum-subcard:nth-child(3n+2){border-top-color:rgba(56,189,248,0.8) !important;}
.stratum-dark-module .stratum-subcard:nth-child(3n+3),.stratum-dark-pillar .stratum-subcard:nth-child(3n+3){border-top-color:rgba(52,211,153,0.8) !important;}
.stratum-dark-module .stratum-subcard:hover,.stratum-dark-pillar .stratum-subcard:hover{transform:translateY(-2px);border-color:rgba(148,163,184,0.34) !important;}
.stratum-dark-module .stratum-subcard h3,.stratum-dark-module .stratum-subcard h4,.stratum-dark-pillar .stratum-subcard h3,.stratum-dark-pillar .stratum-subcard h4{color:#f8fafc !important;font-size:1.02rem !important;font-weight:700 !important;line-height:1.35 !important;margin:0 0 0.5rem !important;text-align:left !important;}
.stratum-dark-module .stratum-subcard p,.stratum-dark-module .stratum-subcard li,.stratum-dark-pillar .stratum-subcard p,.stratum-dark-pillar .stratum-subcard li{color:#cbd5e1 !important;font-size:0.92rem !important;line-height:1.62 !important;margin:0 !important;max-width:none !important;text-align:left !important;}
.stratum-dark-module .stratum-subcard strong,.stratum-dark-module .stratum-subcard em,.stratum-dark-pillar .stratum-subcard strong,.stratum-dark-pillar .stratum-subcard em{color:#f8fafc !important;}
.stratum-dark-module .stratum-subcard code,.stratum-dark-pillar .stratum-subcard code{background:rgba(56,189,248,0.12) !important;color:#7dd3fc !important;border:1px solid rgba(56,189,248,0.24) !important;padding:0.1rem 0.36rem !important;border-radius:5px !important;font-size:0.84em !important;}
@media (max-width:900px){.stratum-dark-module,.stratum-dark-pillar{padding:1.65rem 1.3rem 1.65rem !important;}}
@media (max-width:680px){.stratum-s2s-showcase .stratum-subgrid,.stratum-dark-module .stratum-subgrid,.stratum-dark-pillar .stratum-subgrid{grid-template-columns:1fr !important;gap:0.75rem !important;}}
</style>
<!-- STRATUM-UNIFIED-DARK-STYLE-END -->

<div id="security-dns-antivirus" style="background:#FFFFFF !important;border:1px solid #CBD5E1 !important;border-left:4px solid #10B981 !important;border-radius:16px;padding:28px;margin:36px 0;box-shadow:0 8px 24px rgba(15,23,42,0.06);">
<div style="color:#047857 !important;font-size:12.5px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;margin-bottom:6px;">UNIFIED SECURITY MENU • DNS SECURITY (850K THREAT FEED &amp; DGA) • CLAMAV PROXY ANTI VIRUS • SMART APPLY</div>
<h3 style="color:#0F172A !important;margin:0 0 10px 0 !important;font-size:22px !important;font-weight:700 !important;">Pre-Connection DNS Security (HaGeZi, Quad9 &amp; DGA Detection), In-Stream ClamAV Anti Virus &amp; Instant Rule Apply</h3>
<p style="color:#1E293B !important;margin:0 0 18px 0 !important;line-height:1.68;font-size:15.5px;">Manage all seven threat engines under one <strong style="color:#0F172A !important;">Security</strong> menu: check every lookup before devices connect in <strong style="color:#0F172A !important;">Security &gt; DNS Security</strong> (up to <code style="background:#F1F5F9 !important;color:#0F172A !important;border:1px solid #CBD5E1 !important;padding:2px 6px;border-radius:4px;">850,000</code> domains refreshed every 6 hours, privacy-preserving <code style="background:#F1F5F9 !important;color:#0F172A !important;border:1px solid #CBD5E1 !important;padding:2px 6px;border-radius:4px;">Quad9</code> online checks, <code style="background:#F1F5F9 !important;color:#0F172A !important;border:1px solid #CBD5E1 !important;padding:2px 6px;border-radius:4px;">DoH</code> / <code style="background:#F1F5F9 !important;color:#0F172A !important;border:1px solid #CBD5E1 !important;padding:2px 6px;border-radius:4px;">DoT:853</code> bypass blocking, and <strong style="color:#0F172A !important;">DGA / DNS-tunneling</strong> infected-device alerts), scan HTTP/HTTPS downloads in stream with <strong style="color:#0F172A !important;">Security &gt; Anti Virus</strong> (<code style="background:#F1F5F9 !important;color:#0F172A !important;border:1px solid #CBD5E1 !important;padding:2px 6px;border-radius:4px;">ClamAV</code> + <strong style="color:#0F172A !important;">Cisco Talos</strong> signatures updated 12x daily, fail-open up to 100 MB), and apply everyday rules immediately with <strong style="color:#0F172A !important;">Smart Apply</strong> (120s Keep asked only when access could be cut). <a href="/manual/security-dns-security/" style="color:#047857 !important;font-weight:700;text-decoration:underline;">Read Chapter 06.11 &rarr;</a></p>
<img src="/images/security-menu-dns-security-antivirus-architecture.svg" alt="Stratum Firewall Unified Security Menu, DNS Security Threat Intelligence, ClamAV Proxy Anti Virus and Smart Apply Architecture" style="width:100%;height:auto;border-radius:12px;border:1px solid #CBD5E1;display:block;">
</div>

<div id="traffic-log-objects-users" style="background:#FFFFFF !important;border:1px solid #CBD5E1 !important;border-left:4px solid #F59E0B !important;border-radius:16px;padding:28px;margin:36px 0;box-shadow:0 8px 24px rgba(15,23,42,0.06);">
<div style="color:#B45309 !important;font-size:12.5px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;margin-bottom:6px;">TRAFFIC LOG &amp; SANKEY FLOWS • UNIFIED PORTS &amp; FORTIGATE OBJECTS • NETWORK USERS &amp; DNS HEALTH</div>
<h3 style="color:#0F172A !important;margin:0 0 10px 0 !important;font-size:22px !important;font-weight:700 !important;">Full Connection Traffic Log (World Map &amp; Sankey), Sophos-Style Port0/VLAN Screen, FortiGate Objects &amp; Per-User Web Filter</h3>
<p style="color:#1E293B !important;margin:0 0 18px 0 !important;line-height:1.68;font-size:15.5px;">Record every allowed and blocked connection via native <code style="background:#F1F5F9 !important;color:#0F172A !important;border:1px solid #CBD5E1 !important;padding:2px 6px;border-radius:4px;">pflow</code> in <strong style="color:#0F172A !important;">Log &amp; Monitor &gt; Traffic Log</strong> — with <strong style="color:#0F172A !important;">Overview</strong> trends, <strong style="color:#0F172A !important;">Live sessions</strong> (<code style="background:#F1F5F9 !important;color:#0F172A !important;border:1px solid #CBD5E1 !important;padding:2px 6px;border-radius:4px;">Open now</code>), glowing <strong style="color:#0F172A !important;">World map</strong> arcs, and <strong style="color:#0F172A !important;">Interface flows</strong> Sankey diagrams — while managing ports and VLANs on a single <code style="background:#F1F5F9 !important;color:#0F172A !important;border:1px solid #CBD5E1 !important;padding:2px 6px;border-radius:4px;">Port0</code> / <code style="background:#F1F5F9 !important;color:#0F172A !important;border:1px solid #CBD5E1 !important;padding:2px 6px;border-radius:4px;">Port1 VLAN 10</code> screen, writing rules with <strong style="color:#0F172A !important;">FortiGate-style address objects</strong> (<code style="background:#F1F5F9 !important;color:#0F172A !important;border:1px solid #CBD5E1 !important;padding:2px 6px;border-radius:4px;">LAN address</code>) and built-in service groups (<code style="background:#F1F5F9 !important;color:#0F172A !important;border:1px solid #CBD5E1 !important;padding:2px 6px;border-radius:4px;">Web Access</code>, <code style="background:#F1F5F9 !important;color:#0F172A !important;border:1px solid #CBD5E1 !important;padding:2px 6px;border-radius:4px;">Windows AD</code>), targeting <strong style="color:#0F172A !important;">Web Filter</strong> policies per user/group (plus agentless <code style="background:#F1F5F9 !important;color:#0F172A !important;border:1px solid #CBD5E1 !important;padding:2px 6px;border-radius:4px;">WinRM</code> Active Directory sign-in preview), and pinpointing upstream failures with the <strong style="color:#0F172A !important;">DNS Resolver health check</strong>. <a href="/manual/log-monitor-traffic-log/" style="color:#B45309 !important;font-weight:700;text-decoration:underline;">Read Chapter 10.8 &rarr;</a></p>
<img src="/images/traffic-log-objects-users-architecture.svg" alt="Stratum Firewall Traffic Log, FortiGate-Style Objects, Unified Interfaces, Network Users and DNS Health Architecture" style="width:100%;height:auto;border-radius:12px;border:1px solid #CBD5E1;display:block;">
</div>

<div id="cloud-ipv6-hotspot" style="background:#FFFFFF !important;border:1px solid #CBD5E1 !important;border-left:4px solid #0EA5E9 !important;border-radius:16px;padding:28px;margin:36px 0;box-shadow:0 8px 24px rgba(15,23,42,0.06);">
<div style="color:#0369A1 !important;font-size:12.5px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;margin-bottom:6px;">STRATUM HOTSPOT CAPTIVE PORTAL • WAN IPV6 &amp; PPPOE • CLOUD EDITION</div>
<h3 style="color:#0F172A !important;margin:0 0 10px 0 !important;font-size:22px !important;font-weight:700 !important;">Drop-In Stratum Hotspot Gateway (MAC &amp; 5651 Syslog), Closed-by-Default WAN IPv6 &amp; Zero-Touch Cloud Edition</h3>
<p style="color:#1E293B !important;margin:0 0 18px 0 !important;line-height:1.68;font-size:15.5px;">Replace a MikroTik router directly in front of <strong style="color:#0F172A !important;">Stratum Hotspot</strong> with zero server changes — featuring automatic <strong style="color:#0F172A !important;">MAC-address sign-in</strong> (<code style="background:#F1F5F9 !important;color:#0F172A !important;border:1px solid #CBD5E1 !important;padding:2px 6px;border-radius:4px;">AA:BB:CC:DD:EE:FF</code>), <strong style="color:#0F172A !important;">5651 connection logging</strong> over UDP <code style="background:#F1F5F9 !important;color:#0F172A !important;border:1px solid #CBD5E1 !important;padding:2px 6px;border-radius:4px;">5514</code> (up to 3,000 records/s), per-zone <code style="background:#F1F5F9 !important;color:#0F172A !important;border:1px solid #CBD5E1 !important;padding:2px 6px;border-radius:4px;">Called-Station-Id</code>, and dual <code style="background:#F1F5F9 !important;color:#0F172A !important;border:1px solid #CBD5E1 !important;padding:2px 6px;border-radius:4px;">WISPr</code> / <code style="background:#F1F5F9 !important;color:#0F172A !important;border:1px solid #CBD5E1 !important;padding:2px 6px;border-radius:4px;">Mikrotik-Rate-Limit</code> enforcement — alongside closed-by-default <strong style="color:#0F172A !important;">WAN IPv6 &amp; IPv6 over PPPoE</strong> (<code style="background:#F1F5F9 !important;color:#0F172A !important;border:1px solid #CBD5E1 !important;padding:2px 6px;border-radius:4px;">DHCPv6</code>, <code style="background:#F1F5F9 !important;color:#0F172A !important;border:1px solid #CBD5E1 !important;padding:2px 6px;border-radius:4px;">SLAAC</code>, <code style="background:#F1F5F9 !important;color:#0F172A !important;border:1px solid #CBD5E1 !important;padding:2px 6px;border-radius:4px;">Static</code>, <code style="background:#F1F5F9 !important;color:#0F172A !important;border:1px solid #CBD5E1 !important;padding:2px 6px;border-radius:4px;">IPv6CP</code>) and <strong style="color:#0F172A !important;">Stratum FW Cloud Edition</strong> (<code style="background:#F1F5F9 !important;color:#0F172A !important;border:1px solid #CBD5E1 !important;padding:2px 6px;border-radius:4px;">cidata</code> auto-config, 22 <code style="background:#F1F5F9 !important;color:#0F172A !important;border:1px solid #CBD5E1 !important;padding:2px 6px;border-radius:4px;">stratum.*</code> JSON agent ops &amp; <code style="background:#F1F5F9 !important;color:#0F172A !important;border:1px solid #CBD5E1 !important;padding:2px 6px;border-radius:4px;">plusclouds-agent</code>). <a href="/manual/services-captive-portal/" style="color:#0369A1 !important;font-weight:700;text-decoration:underline;">Read Chapter 07.6 &rarr;</a></p>
<img src="/images/cloud-ipv6-hotspot-architecture.svg" alt="Stratum Firewall Hotspot Captive Portal, WAN IPv6 over PPPoE and Cloud Edition Architecture" style="width:100%;height:auto;border-radius:12px;border:1px solid #CBD5E1;display:block;">
</div>

<div id="download-control" style="background:#FFFFFF !important;border:1px solid #CBD5E1 !important;border-left:4px solid #F59E0B !important;border-radius:16px;padding:28px;margin:36px 0;box-shadow:0 8px 24px rgba(15,23,42,0.06);">
<div style="color:#B45309 !important;font-size:12.5px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;margin-bottom:6px;">NEW • FIREWALL &gt; DOWNLOAD CONTROL, INSPECTION CA &amp; CLOSED-BY-DEFAULT INTERFACES</div>
<h3 style="color:#0F172A !important;margin:0 0 10px 0 !important;font-size:22px !important;font-weight:700 !important;">Magic-Byte HTTP/HTTPS Download Control, Disguised Executable Detection &amp; Zero-Trust VLAN Defaults</h3>
<p style="color:#1E293B !important;margin:0 0 18px 0 !important;line-height:1.68;font-size:15.5px;">Check and block programs, scripts, archives, and disguised executables (<code style="background:#F1F5F9 !important;color:#0F172A !important;border:1px solid #CBD5E1 !important;padding:2px 6px;border-radius:4px;">.exe</code> renamed <code style="background:#F1F5F9 !important;color:#0F172A !important;border:1px solid #CBD5E1 !important;padding:2px 6px;border-radius:4px;">.pdf</code> or <code style="background:#F1F5F9 !important;color:#0F172A !important;border:1px solid #CBD5E1 !important;padding:2px 6px;border-radius:4px;">.jpg</code>) over HTTP and HTTPS via the built-in Squid proxy (<code style="background:#F1F5F9 !important;color:#0F172A !important;border:1px solid #CBD5E1 !important;padding:2px 6px;border-radius:4px;">:3128</code>) and dedicated <strong style="color:#0F172A !important;">Inspection CA</strong> (<code style="background:#F1F5F9 !important;color:#0F172A !important;border:1px solid #CBD5E1 !important;padding:2px 6px;border-radius:4px;">.cer</code> GPO / <code style="background:#F1F5F9 !important;color:#0F172A !important;border:1px solid #CBD5E1 !important;padding:2px 6px;border-radius:4px;">.crt</code>) — with <strong style="color:#0F172A !important;">Monitor</strong> and <strong style="color:#0F172A !important;">Block</strong> modes, a 1-click <strong style="color:#0F172A !important;">Bypass list</strong> (<code style="background:#F1F5F9 !important;color:#0F172A !important;border:1px solid #CBD5E1 !important;padding:2px 6px;border-radius:4px;">gov.tr</code>, banks, OS updates), fail-open resilience, instant mid-Apply error undo, and <strong style="color:#0F172A !important;"> closed-by-default interfaces</strong> with one-click <strong style="color:#0F172A !important;">Allow internet access</strong> (<code style="background:#F1F5F9 !important;color:#0F172A !important;border:1px solid #CBD5E1 !important;padding:2px 6px;border-radius:4px;">Internet (not private networks)</code>). <a href="/manual/firewall-download-control/" style="color:#B45309 !important;font-weight:700;text-decoration:underline;">Read Chapter 06.9 &rarr;</a></p>
<div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(290px, 1fr));gap:16px;align-items:stretch;">
  <img src="/images/download-control-hero.jpg" alt="Stratum Firewall HTTP and HTTPS Download Control Magic-Byte Inspection" style="width:100%;height:100%;object-fit:cover;border-radius:12px;border:1px solid #CBD5E1;display:block;">
  <img src="/images/manual/dlctl-downloads.png" alt="Firewall > Download Control > Downloads Tab Catching Disguised Executables" style="width:100%;height:100%;object-fit:cover;border-radius:12px;border:1px solid #CBD5E1;display:block;">
</div>
</div>

<div id="web-filter-keywords" style="background:#FFFFFF !important;border:1px solid #CBD5E1 !important;border-left:4px solid #F59E0B !important;border-radius:16px;padding:28px;margin:36px 0;box-shadow:0 8px 24px rgba(15,23,42,0.06);">
<div style="color:#B45309 !important;font-size:12.5px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;margin-bottom:6px;">NEW • FIREWALL &gt; WEB FILTER &gt; KEYWORDS</div>
<h3 style="color:#0F172A !important;margin:0 0 10px 0 !important;font-size:22px !important;font-weight:700 !important;">Real-Time Domain Keyword Catching for Rotating &amp; Numbered Sites</h3>
<p style="color:#1E293B !important;margin:0 0 18px 0 !important;line-height:1.68;font-size:15.5px;">Stop numbered, domain-hopping betting, casino, and copycat sites (<code style="background:#F1F5F9 !important;color:#0F172A !important;border:1px solid #CBD5E1 !important;padding:2px 6px;border-radius:4px;">site1234.com</code> &rarr; <code style="background:#F1F5F9 !important;color:#0F172A !important;border:1px solid #CBD5E1 !important;padding:2px 6px;border-radius:4px;">site1235.com</code>) on the very first Unbound DNS lookup without waiting for tomorrow's blocklist feed. Inspect only the domain's own label (ignoring subdomains and TLDs while honoring <strong style="color:#0F172A !important;">Exceptions</strong>), audit matches safely in <strong style="color:#0F172A !important;">List them only</strong> with one-click Block / Ignore / Exception actions, or switch to <strong style="color:#0F172A !important;">Block them at once</strong> to add new domains straight into <strong style="color:#0F172A !important;">Your own list</strong> within seconds — even with Web Activity switched off and zero query logging. <a href="/manual/firewall-web-filter/" style="color:#B45309 !important;font-weight:700;text-decoration:underline;">Read Chapter 06.6 &rarr;</a></p>
<div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(300px, 1fr));gap:16px;align-items:stretch;">
  <img src="/images/web-filter-keywords-hero.jpg" alt="Stratum Firewall Real-Time Web Filter Domain Keyword Interception" style="width:100%;height:100%;object-fit:cover;border-radius:12px;border:1px solid #CBD5E1;display:block;">
  <img src="/images/manual/wf-keywords.png" alt="Firewall > Web Filter > Keywords Panel in Stratum Firewall" style="width:100%;height:100%;object-fit:cover;border-radius:12px;border:1px solid #CBD5E1;display:block;">
</div>
</div>

<div id="application-control" style="background:#FFFFFF !important;border:1px solid #CBD5E1 !important;border-left:4px solid #F59E0B !important;border-radius:16px;padding:28px;margin:36px 0;box-shadow:0 8px 24px rgba(15,23,42,0.06);">
<div style="color:#B45309 !important;font-size:12.5px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;margin-bottom:6px;">NEW • FIREWALL &gt; APPLICATION CONTROL &amp; CUSTOM HTTPS BLOCK PAGE</div>
<h3 style="color:#0F172A !important;margin:0 0 10px 0 !important;font-size:22px !important;font-weight:700 !important;">Capsicum-Sandboxed Application Control, Branded HTTPS Block Page &amp; Shared-CDN-Safe Blocking</h3>
<p style="color:#1E293B !important;margin:0 0 18px 0 !important;line-height:1.68;font-size:15.5px;">Identify and control hundreds of applications across internal VLANs with an out-of-path <code style="background:#F1F5F9 !important;color:#0F172A !important;border:1px solid #CBD5E1 !important;padding:2px 6px;border-radius:4px;">stratum-dpi</code> engine locked inside a <strong style="color:#0F172A !important;">FreeBSD Capsicum</strong> sandbox. Audit rules in <strong style="color:#0F172A !important;">Monitor only</strong>, enforce shared-CDN-safe TLS/QUIC &amp; VPN tunnel blocking, or display a <strong style="color:#0F172A !important;">customizable HTTPS Block Page</strong> (your own logo, top banner, any language &amp; live preview via <code style="background:#F1F5F9 !important;color:#0F172A !important;border:1px solid #CBD5E1 !important;padding:2px 6px;border-radius:4px;">_stratumbp</code> and Group Policy <strong style="color:#0F172A !important;">Block Page CA</strong> <code style="background:#F1F5F9 !important;color:#0F172A !important;border:1px solid #CBD5E1 !important;padding:2px 6px;border-radius:4px;">.cer</code>/<code style="background:#F1F5F9 !important;color:#0F172A !important;border:1px solid #CBD5E1 !important;padding:2px 6px;border-radius:4px;">.crt</code>) — plus the <strong style="color:#0F172A !important;">16th read-only MCP tool (<code style="background:#F1F5F9 !important;color:#0F172A !important;border:1px solid #CBD5E1 !important;padding:2px 6px;border-radius:4px;">Application usage</code>)</strong>. <a href="/manual/firewall-application-control/" style="color:#B45309 !important;font-weight:700;text-decoration:underline;">Read Chapter 06.8 &rarr;</a></p>
<img src="/images/application-control-architecture.svg" alt="Stratum Firewall Application Control and Custom HTTPS Block Page Architecture" style="width:100%;border-radius:12px;border:1px solid #E2E8F0;display:block;">
</div>

<div id="captive-portal" style="background:#FFFFFF !important;border:1px solid #CBD5E1 !important;border-left:4px solid #F59E0B !important;border-radius:16px;padding:28px;margin:36px 0;box-shadow:0 8px 24px rgba(15,23,42,0.06);">
<div style="color:#B45309 !important;font-size:12.5px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;margin-bottom:6px;">NEW • SERVICES &gt; CAPTIVE PORTAL &amp; RADIUS NAS</div>
<h3 style="color:#0F172A !important;margin:0 0 10px 0 !important;font-size:22px !important;font-weight:700 !important;">Privilege-Separated Captive Portal, FreeRADIUS Accounting &amp; MikroTik Rate Limits</h3>
<p style="color:#1E293B !important;margin:0 0 18px 0 !important;line-height:1.68;font-size:15.5px;">Onboard guest Wi-Fi, hotels, and visitor VLANs in the manner of pfSense without exposing secrets to untrusted clients: the customizable English/Turkish mobile &amp; dark-mode portal runs as an <strong style="color:#0F172A !important;">unprivileged user</strong> holding zero secrets and verifies sign-ins over a local root socket. Supports passwordless terms acceptance, local <code style="background:#F1F5F9 !important;color:#0F172A !important;border:1px solid #CBD5E1 !important;padding:2px 6px;border-radius:4px;">bcrypt</code> accounts (expiry dates, device limits, brute-force lockouts), or <strong style="color:#0F172A !important;">RADIUS</strong> (<code style="background:#F1F5F9 !important;color:#0F172A !important;border:1px solid #CBD5E1 !important;padding:2px 6px;border-radius:4px;">Message-Authenticator</code>, secondary failover, Start/Interim/Stop accounting, <code style="background:#F1F5F9 !important;color:#0F172A !important;border:1px solid #CBD5E1 !important;padding:2px 6px;border-radius:4px;">WISPr</code> &amp; drop-in <code style="background:#F1F5F9 !important;color:#0F172A !important;border:1px solid #CBD5E1 !important;padding:2px 6px;border-radius:4px;">Mikrotik-Rate-Limit</code>) with per-device <code style="background:#F1F5F9 !important;color:#0F172A !important;border:1px solid #CBD5E1 !important;padding:2px 6px;border-radius:4px;">dummynet</code> queues, MAC takeover checks, printer/TV bypasses, and hitless guest persistence across <code style="background:#F1F5F9 !important;color:#0F172A !important;border:1px solid #CBD5E1 !important;padding:2px 6px;border-radius:4px;">pf</code> reloads and <code style="background:#F1F5F9 !important;color:#0F172A !important;border:1px solid #CBD5E1 !important;padding:2px 6px;border-radius:4px;">Apply</code>. <a href="/manual/services-captive-portal/" style="color:#B45309 !important;font-weight:700;text-decoration:underline;">Read Chapter 07.6 &rarr;</a></p>
<img src="/images/captive-portal-architecture.svg" alt="Stratum Firewall Captive Portal and RADIUS Architecture" style="width:100%;border-radius:12px;border:1px solid #E2E8F0;display:block;">
</div>
