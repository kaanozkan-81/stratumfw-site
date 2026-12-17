(function () {
  "use strict";

  // Mobile header menu toggle
  var header = document.querySelector(".sfw-header");
  var burger = document.querySelector(".sfw-burger");
  if (header && burger) {
    burger.addEventListener("click", function () {
      var open = header.classList.toggle("is-open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  var home = document.querySelector(".sfw-home");
  if (!home) return;
  var isTR = home.getAttribute("data-lang") === "tr";

  // 1. Eight Protection Layers Threat Simulator
  var chips = home.querySelectorAll(".sfw-threat-chip");
  var rows = home.querySelectorAll(".sfw-layer-row");
  var verdictText = home.querySelector("#sfw-verdict-text");
  var verdictPacket = home.querySelector("#sfw-verdict-packet");

  function selectThreat(stopLayer, label, packetInfo) {
    var target = parseInt(stopLayer, 10);
    rows.forEach(function (row) {
      var num = parseInt(row.getAttribute("data-layer"), 10);
      var badge = row.querySelector(".sfw-layer-status");
      row.classList.remove("is-passed", "is-caught", "is-shielded");
      if (num < target) {
        row.classList.add("is-passed");
        if (badge) badge.textContent = isTR ? "Geçti" : "Passed";
      } else if (num === target) {
        row.classList.add("is-caught");
        if (badge) {
          if (num === 9) {
            badge.textContent = isTR ? "İzinli trafik ulaştı" : "Allowed traffic delivered";
          } else {
            badge.textContent = isTR ? ("Katman " + num + " durdurdu") : ("Stopped at Layer " + num);
          }
        }
      } else {
        row.classList.add("is-shielded");
        if (badge) badge.textContent = isTR ? "Korundu" : "Shielded";
      }
    });
    if (verdictText) {
      if (target === 9) {
        verdictText.innerHTML = isTR
          ? "<strong>8 katmandan temiz geçti:</strong> Yalnızca açıkça izin verdiğiniz bağlantı ağınıza ulaştı."
          : "<strong>Cleared all 8 layers:</strong> Only traffic explicitly permitted by your rule reached your network.";
      } else {
        var rowEl = home.querySelector('.sfw-layer-row[data-layer="' + target + '"]');
        var layerTitle = rowEl ? rowEl.querySelector(".sfw-layer-name").textContent : "";
        verdictText.innerHTML = isTR
          ? ("<strong>" + label + "</strong> &rarr; <strong>" + target + ". katmanda (" + layerTitle + ")</strong> ağa ulaşmadan düşürüldü.")
          : ("<strong>" + label + "</strong> &rarr; dropped at <strong>Layer " + target + " (" + layerTitle + ")</strong> before reaching your network.");
      }
    }
    if (verdictPacket && packetInfo) {
      verdictPacket.textContent = packetInfo;
    }
  }

  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      chips.forEach(function (c) { c.classList.remove("is-active"); });
      chip.classList.add("is-active");
      selectThreat(
        chip.getAttribute("data-stop"),
        chip.getAttribute("data-label"),
        chip.getAttribute("data-packet")
      );
    });
  });

  rows.forEach(function (row) {
    row.addEventListener("click", function () {
      var layerNum = row.getAttribute("data-layer");
      var matchingChip = home.querySelector('.sfw-threat-chip[data-stop="' + layerNum + '"]');
      if (matchingChip) {
        matchingChip.click();
      }
    });
  });

  // Trigger default selected threat (Layer 6: PDF disguised .exe)
  var initialChip = home.querySelector(".sfw-threat-chip.is-active") || chips[0];
  if (initialChip) {
    selectThreat(
      initialChip.getAttribute("data-stop"),
      initialChip.getAttribute("data-label"),
      initialChip.getAttribute("data-packet")
    );
  }

  // 2. Traffic Log Map Mode Toggle (Blocked Attacks vs Outbound Traffic)
  var mapTabs = home.querySelectorAll("[data-map-mode]");
  var groupBlocked = home.querySelector("#sfw-map-blocked");
  var groupOutbound = home.querySelector("#sfw-map-outbound");
  mapTabs.forEach(function (btn) {
    btn.addEventListener("click", function () {
      mapTabs.forEach(function (b) { b.classList.remove("is-active"); });
      btn.classList.add("is-active");
      var mode = btn.getAttribute("data-map-mode");
      if (groupBlocked && groupOutbound) {
        groupBlocked.style.display = mode === "blocked" ? "block" : "none";
        groupOutbound.style.display = mode === "outbound" ? "block" : "none";
      }
    });
  });

  // 3. 120-Second Auto-Rollback Simulator (10x speed: 120s in 12s)
  var applyBtn = home.querySelector("#sfw-rb-apply");
  var keepBtn = home.querySelector("#sfw-rb-keep");
  var secEl = home.querySelector("#sfw-rb-sec");
  var stateEl = home.querySelector("#sfw-rb-state");
  var barEl = home.querySelector("#sfw-rb-bar");
  var fieldEl = home.querySelector("#sfw-rb-field");
  var rbTimer = null;
  var remaining = 120;

  function resetRollbackView(stateMsg, isReverted) {
    if (rbTimer) {
      clearInterval(rbTimer);
      rbTimer = null;
    }
    remaining = 120;
    if (secEl) secEl.textContent = isTR ? "120 saniye" : "120 seconds";
    if (barEl) barEl.style.width = isReverted ? "0%" : "100%";
    if (stateEl) stateEl.textContent = stateMsg;
    if (fieldEl) {
      if (isReverted) fieldEl.classList.add("is-reverted");
      else fieldEl.classList.remove("is-reverted");
    }
    if (applyBtn) applyBtn.disabled = false;
    if (keepBtn) keepBtn.disabled = true;
  }

  if (applyBtn) {
    applyBtn.addEventListener("click", function () {
      if (rbTimer) clearInterval(rbTimer);
      remaining = 120;
      if (fieldEl) fieldEl.classList.remove("is-reverted");
      applyBtn.disabled = true;
      if (keepBtn) keepBtn.disabled = false;
      if (barEl) barEl.style.width = "100%";
      if (stateEl) {
        stateEl.textContent = isTR
          ? "Onay bekleniyor (10x hızlı sayıyor)..."
          : "Waiting for Keep confirmation (counting 10x faster)...";
      }
      rbTimer = setInterval(function () {
        remaining -= 1;
        if (secEl) {
          secEl.textContent = remaining + (isTR ? " saniye" : " seconds");
        }
        if (barEl) {
          barEl.style.width = Math.max(0, (remaining / 120) * 100).toFixed(1) + "%";
        }
        if (remaining <= 0) {
          resetRollbackView(
            isTR
              ? "Onaylanmadı — 192.168.1.1/24 ayarına kendiliğinden döndü."
              : "Unconfirmed — automatically reverted to 192.168.1.1/24.",
            true
          );
        }
      }, 100);
    });
  }

  if (keepBtn) {
    keepBtn.addEventListener("click", function () {
      if (rbTimer) {
        clearInterval(rbTimer);
        rbTimer = null;
      }
      if (barEl) barEl.style.width = "100%";
      if (secEl) secEl.textContent = isTR ? "Kalıcı kaydedildi" : "Committed";
      if (stateEl) {
        stateEl.textContent = isTR
          ? "Erişim doğrulandı; 10.20.0.1/24 kalıcı oldu."
          : "Access confirmed; 10.20.0.1/24 saved permanently.";
      }
      if (applyBtn) {
        applyBtn.disabled = false;
        applyBtn.textContent = isTR ? "Tekrar dene (Apply)" : "Try again (Apply)";
      }
      keepBtn.disabled = true;
    });
  }

  // 4. AI Assistant IP Masking Toggle ("Sizin gördüğünüz" vs "Modelin gördüğü")
  var aiTabs = home.querySelectorAll("[data-ai-view]");
  var ip1 = home.querySelector("#sfw-ai-ip1");
  var ip2 = home.querySelector("#sfw-ai-ip2");
  var aiNote = home.querySelector("#sfw-ai-note");
  aiTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      aiTabs.forEach(function (t) { t.classList.remove("is-active"); });
      tab.classList.add("is-active");
      var view = tab.getAttribute("data-ai-view");
      if (view === "model") {
        if (ip1) { ip1.textContent = "PUB_IP_1"; ip1.classList.add("is-masked"); }
        if (ip2) { ip2.textContent = "WAN2_PUB_IP"; ip2.classList.add("is-masked"); }
        if (aiNote) {
          aiNote.textContent = isTR
            ? "Bulut modeline giden metin (gerçek genel IP adresleri cihazdan çıkmaz)"
            : "Payload sent to cloud model (real public IPs never leave the appliance)";
        }
      } else {
        if (ip1) { ip1.textContent = "198.51.100.24"; ip1.classList.remove("is-masked"); }
        if (ip2) { ip2.textContent = "203.0.113.10"; ip2.classList.remove("is-masked"); }
        if (aiNote) {
          aiNote.textContent = isTR ? "Örnek konuşma" : "Sample conversation";
        }
      }
    });
  });
})();
