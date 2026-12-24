---
title: "Dokümantasyon"
description: "Stratum Firewall resmi dokümantasyonu — VGA ISO ve Serial IMG kurulumu, OPNsense geçişi, TOTP 2FA, Zorunlu DNS, 1:1 NAT, zamanlamalı pf kuralları, DHCP Çoklu WAN, Suricata IPS ve WireGuard/OpenVPN."
lead: "FreeBSD 15.1 tabanlı Stratum Firewall sistemini kurmak, taşımak, yapılandırmak ve işletmek için ihtiyacınız olan tüm teknik rehberler."
full_width: true
hide_pages: true
---

<div class="docs-layout">

<div class="manual-doc-callout" style="margin:0 0 28px 0;padding:18px 22px;background:#FFFBEB;border:1px solid #FDE68A;border-left:4px solid #D97706;border-radius:12px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:14px;"><div style="color:#1E293B;font-size:15px;line-height:1.55;flex:1 1 320px;"><strong style="color:#0F172A;">Stratum FW Kullanım Kılavuzu</strong> 0.55.14 sürümünü kurulumdan AI Assistant'a kadar anlatır. Çevrimiçi okuyun veya PDF olarak indirin.</div><div style="display:flex;flex-wrap:wrap;gap:10px;"><a href="/tr/manual/" style="display:inline-flex;align-items:center;padding:9px 16px;border-radius:8px;background:#B45309;color:#FFFFFF;font-weight:700;font-size:13.5px;text-decoration:none;">Çevrimiçi oku</a><a href="/docs/Stratum-FW-Kullanim-Kilavuzu-TR.pdf" download style="display:inline-flex;align-items:center;padding:9px 16px;border-radius:8px;background:#FFFFFF;color:#92400E;border:1px solid #D97706;font-weight:700;font-size:13.5px;text-decoration:none;">PDF, Türkçe (11 MB)</a><a href="/docs/Stratum-FW-User-Manual-EN.pdf" download style="display:inline-flex;align-items:center;padding:9px 16px;border-radius:8px;background:#FFFFFF;color:#92400E;border:1px solid #D97706;font-weight:700;font-size:13.5px;text-decoration:none;">PDF, English (11 MB)</a></div></div>


<div class="docs-intro">
  <p>Stratum Firewall; ZFS Önyükleme Ortamları (Boot Environments), yerleşik iki aşamalı giriş (TOTP 2FA) ve uygulanmadan önce denetlenen ayarlarıyla anahtar teslim bir FreeBSD 15.1 güvenlik duvarı işletim sistemi olarak sunulur. Kuruluma başlamak için <a href="/tr/download/">VGA ISO veya Serial IMG imajını indirin</a> ya da önce <a href="https://demo.stratumfw.com" target="_blank" rel="noopener">Canlı Tarayıcı Demosu</a> üzerinden arayüzü inceleyin.</p>
</div>

<section id="getting-started" class="docs-section">
  <div class="docs-section-head">
    <span class="eyebrow">01</span>
    <h2>Başlarken ve Geçiş</h2>
    <p>ISO/IMG medyasından kurulum yapın, TOTP 2FA ile yönetici girişini koruyun veya mevcut OPNsense cihazınızı taşıyın.</p>
  </div>
  <div class="card-grid grid-3">
    <div class="card">
      <h3>Kurulum Rehberi (.iso &amp; .img)</h3>
      <p>SHA-256 doğrulaması yapın, VGA ISO veya Seri Konsol USB imajını yazdırın ve ZFS üzerine kurun.</p>
      <a href="/tr/resources/documentation/installation/" class="card-link">Rehberi Oku →</a>
    </div>
    <div class="card">
      <h3>İlk Yapılandırma ve 2FA</h3>
      <p>WAN/LAN arayüzlerini atayın, kurtarma kodlu TOTP 2FA doğrulamasını açın ve imzalı güncellemeleri uygulayın.</p>
      <a href="/tr/resources/documentation/initial-configuration/" class="card-link">Rehberi Oku →</a>
    </div>
    <div class="card">
      <h3>OPNsense'den Geçiş</h3>
      <p>OPNsense <code>config.xml</code> kurallarını, DHCP WAN2, Zorunlu DNS, URL tablo listelerini ve OpenVPN sunucusunu kesintisiz devralın.</p>
      <a href="/tr/resources/documentation/opnsense-migration/" class="card-link">Rehberi Oku →</a>
    </div>
  </div>
</section>

<section id="networking" class="docs-section">
  <div class="docs-section-head">
    <span class="eyebrow">02</span>
    <h2>Panel, Güvenlik Duvarı ve Yönlendirme</h2>
    <p>Özelleştirilebilir web panelini yönetin, zamanlamalı pf kuralları ve 1:1 NAT tanımlayın, Çoklu WAN trafiğini yönlendirin.</p>
  </div>
  <div class="card-grid grid-3">
    <div class="card">
      <h3>Panel Turu ve Operasyonlar</h3>
      <p>Control center sayfasını okuyun, servisleri yönetin, TOTP 2FA/RBAC ve şifreli SFTP yedeklerini kurun.</p>
      <a href="/tr/resources/documentation/panel-tour/" class="card-link">Rehberi Oku →</a>
    </div>
    <div class="card">
      <h3>pf Kuralları, Zamanlama, 1:1 NAT ve Takma Adlar</h3>
      <p>Saat aralıklı kural zamanlamaları, çift yönlü 1:1 NAT, port yönlendirme, Ülke (GeoIP) takma adları ve hız sınırı tanımlayın.</p>
      <a href="/tr/resources/documentation/pf-rules/" class="card-link">Rehberi Oku →</a>
    </div>
    <div class="card">
      <h3>Çoklu WAN (DHCP/PPPoE), Politika Yönlendirme ve VIP</h3>
      <p>1 saniyelik ağ geçidi izleme, dinamik DHCP ikincil WAN hatları, otomatik failover, Sanal IP ve statik rota kurun.</p>
      <a href="/tr/resources/documentation/multi-wan/" class="card-link">Rehberi Oku →</a>
    </div>
  </div>
</section>

<section id="security-vpn" class="docs-section">
  <div class="docs-section-head">
    <span class="eyebrow">03</span>
    <h2>Tehdit Koruması ve VPN</h2>
    <p>Zorunlu DNS ile filtre aşmayı önleyin, IP/DNS/paket katmanlarında tehditleri durdurun ve VPN tünelleri kurun.</p>
  </div>
  <div class="card-grid grid-3">
    <div class="card">
      <h3>Engelleme Listeleri, Zorunlu DNS, Web Filtresi ve IPS</h3>
      <p>63 IP beslemesini, AD istisnalı Zorunlu DNS'i, Unbound DNSBL, 55 kategorili Web Filtresi ve Suricata IPS'i açın.</p>
      <a href="/tr/resources/documentation/blocklists/" class="card-link">Rehberi Oku →</a>
    </div>
    <div class="card">
      <h3>VPN Genel Bakış (WireGuard &amp; OpenVPN)</h3>
      <p>WireGuard ve OpenVPN'i karşılaştırın, çift WAN OpenVPN erişimini ve VPN-only hesapları yapılandırın.</p>
      <a href="/tr/resources/documentation/vpn/" class="card-link">Rehberi Oku →</a>
    </div>
    <div class="card">
      <h3>WireGuard VPN Kurulumu</h3>
      <p>Çekirdek tabanlı <code>if_wg</code> tünellerini cihaz içi anahtar üretimi, QR kod ve VLAN izinleriyle devreye alın.</p>
      <a href="/tr/resources/documentation/wireguard-vpn/" class="card-link">Rehberi Oku →</a>
    </div>
  </div>
</section>

<section id="reference" class="docs-section">
  <div class="docs-section-head">
    <span class="eyebrow">04</span>
    <h2>Otomasyon, Tanılama ve Referans</h2>
    <p>REST API ile otomatikleştirin, 24 saatlik Güvenlik Duvarı Günlük Özetini inceleyin ve dosya yapısını denetleyin.</p>
  </div>
  <div class="card-grid grid-3">
    <div class="card">
      <h3>REST API, MCP ve SNMP</h3>
      <p>FastAPI uç noktalarıyla otomasyon kurun, MCP ile yapay zeka tanılama yapın ve SNMP ile izleyin.</p>
      <a href="/tr/resources/documentation/rest-api/" class="card-link">Rehberi Oku →</a>
    </div>
    <div class="card">
      <h3>Tanılama, Günlük Özeti ve CLI</h3>
      <p>Güvenlik Duvarı Günlük Özeti grafikleri, Wireshark <code>.pcap</code> yakalama, ARP/Wake-on-LAN ve CLI araçlarını kullanın.</p>
      <a href="/tr/resources/documentation/command-line/" class="card-link">Rehberi Oku →</a>
    </div>
    <div class="card">
      <h3>Dosya ve Yol Referansı</h3>
      <p><code>config.json</code> kaynağını, izole 2FA/VPN anahtar dizinlerini, üretilen dosyaları ve ZFS önyükleme ortamlarını tanıyın.</p>
      <a href="/tr/resources/documentation/file-paths/" class="card-link">Rehberi Oku →</a>
    </div>
  </div>
</section>

<section class="docs-contact">
  <h3>Kurulum veya yapılandırma konusunda sorunuz mu var?</h3>
  <p><a href="/tr/resources/faq/">Sıkça Sorulan Sorular</a> ve <a href="/tr/download/#changelog">Sürüm Notları</a> sayfalarına göz atabilir veya doğrudan ekibimize ulaşabilirsiniz.</p>
  <a href="/tr/company/contact/" class="btn btn-primary">Bize Ulaşın</a>
</section>

</div>
