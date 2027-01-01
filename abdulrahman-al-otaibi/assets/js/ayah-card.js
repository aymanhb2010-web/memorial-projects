(function () {
  if (window.__quranAyahCardModuleInstalled) return;
  window.__quranAyahCardModuleInstalled = true;

  const MAIN_DOMAIN = "114surah.com";

  const THEMES = {
    royal: {
      label: "ليلي ذهبي",
      bg1: "#0b1224",
      bg2: "#162447",
      border: "#d4af37",
      borderSoft: "rgba(212, 175, 55, 0.35)",
      text: "#f8fafc",
      accent: "#facc15",
      muted: "#cbd5e1",
      pillBg: "rgba(212, 175, 55, 0.14)"
    },
    emerald: {
      label: "أخضر زمردي",
      bg1: "#052e23",
      bg2: "#0a4f3b",
      border: "#e2c06b",
      borderSoft: "rgba(226, 192, 107, 0.35)",
      text: "#f8fafc",
      accent: "#f6d365",
      muted: "#d1fae5",
      pillBg: "rgba(226, 192, 107, 0.16)"
    },
    burgundy: {
      label: "عنابي ملكي",
      bg1: "#260912",
      bg2: "#541428",
      border: "#e6c675",
      borderSoft: "rgba(230, 198, 117, 0.35)",
      text: "#fff7ed",
      accent: "#f3d58d",
      muted: "#f1d6dc",
      pillBg: "rgba(230, 198, 117, 0.14)"
    },
    bronze: {
      label: "فحمي برونزي",
      bg1: "#141312",
      bg2: "#2d2620",
      border: "#d6b07a",
      borderSoft: "rgba(214, 176, 122, 0.35)",
      text: "#faf7f2",
      accent: "#e8c896",
      muted: "#d6ccc2",
      pillBg: "rgba(214, 176, 122, 0.14)"
    },
    ivory: {
      label: "عاجي فاخر",
      bg1: "#fbf7ef",
      bg2: "#efe6d3",
      border: "#8c6d1f",
      borderSoft: "rgba(140, 109, 31, 0.3)",
      text: "#1e293b",
      accent: "#7a5b12",
      muted: "#475569",
      pillBg: "rgba(140, 109, 31, 0.10)"
    }
  };

  let currentTheme = "royal";
  let cardMode = "none"; // none | sadaqah | gift
  let keepTashkeel = true;
  const tashkeelCache = {};

  function stripTashkeel(str) {
    return String(str || "").replace(/[\u064B-\u065F\u0670\u0640]/g, "").trim();
  }

  function hasTashkeel(str) {
    return /[\u064B-\u065F\u0670]/.test(String(str || ""));
  }

  async function autoTashkeel(text) {
    const clean = stripTashkeel(text);
    if (!clean) return "";
    if (tashkeelCache[clean]) return tashkeelCache[clean];
    try {
      const url = "https://tahadz.com/mishkal/ajaxGet?text=" + encodeURIComponent(clean) + "&action=TashkeelText";
      const res = await fetch(url);
      const data = await res.json();
      const result = String(data?.result || "").trim();
      if (result) {
        tashkeelCache[clean] = result;
        return result;
      }
    } catch (_) {}
    return text.trim();
  }

  function getActiveSurahInfo() {
    const sel = document.getElementById("quranReaderSurahSelect");
    const num = Number(sel?.value || window.currentSurah || 2);
    const rawText = sel?.options?.[sel.selectedIndex]?.textContent || "سورة البقرة";
    const cleanName = rawText.replace(/^\d+[\.\-\s]*/, "").trim();
    const name = cleanName.startsWith("سورة ") ? cleanName : `سورة ${cleanName}`;
    return { num, name };
  }

  function getDedicationText() {
    if (cardMode === "none") return "";
    const inp = document.getElementById("cardCustomDedicationName");
    let name = (inp?.value || "").trim();
    if (!name) return "";
    if (!keepTashkeel) name = stripTashkeel(name);
    if (cardMode === "sadaqah") return `صدقة جارية عن: ${name}`;
    if (cardMode === "gift") return `إهداء إلى: ${name}`;
    return "";
  }

  function getAyahsText(fromNum, toNum) {
    const parts = [];
    for (let a = fromNum; a <= toNum; a++) {
      const el = document.querySelector(`[id^="ayah-text-"][data-ayah-num="${a}"]`);
      if (el) {
        const txt = el.textContent.replace(/\s+/g, " ").trim();
        if (txt) parts.push(`${txt} ﴿${a}﴾`);
      }
    }
    return parts.join(" ");
  }

  async function fetchAyahsFallback(surahNum, fromNum, toNum) {
    const parts = [];
    for (let a = fromNum; a <= toNum; a++) {
      try {
        const res = await fetch(`https://api.alquran.cloud/v1/ayah/${surahNum}:${a}/quran-uthmani`);
        const json = await res.json();
        const txt = json?.data?.text?.trim();
        if (txt) parts.push(`${txt} ﴿${a}﴾`);
      } catch (_) {}
    }
    return parts.join(" ");
  }

  function wrapArabicLines(ctx, text, maxWidth) {
    const words = text.split(/\s+/).filter(Boolean);
    const lines = [];
    let line = "";
    for (let i = 0; i < words.length; i++) {
      const test = line ? `${line} ${words[i]}` : words[i];
      if (ctx.measureText(test).width > maxWidth && line) {
        lines.push(line);
        line = words[i];
      } else {
        line = test;
      }
    }
    if (line) lines.push(line);
    return lines;
  }

  function drawCornerOrnament(ctx, x, y, size, color) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(x, y, size, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawCard(canvas, { surahName, rangeLabel, verseText, themeKey }) {
    const ctx = canvas.getContext("2d");
    const W = 1080, H = 1080;
    canvas.width = W;
    canvas.height = H;
    const t = THEMES[themeKey] || THEMES.royal;

    const grad = ctx.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, t.bg1);
    grad.addColorStop(1, t.bg2);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    const rad = ctx.createRadialGradient(W / 2, H / 2 - 40, 80, W / 2, H / 2 - 40, 560);
    rad.addColorStop(0, t.pillBg);
    rad.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = rad;
    ctx.fillRect(0, 0, W, H);
    if (window.drawSacredMosqueBg) { const mColor = themeKey === 'ivory' ? '#6b4f1d' : (t.border || '#d4af37'); const mAlpha = themeKey === 'ivory' ? 0.12 : 0.15; window.drawSacredMosqueBg(ctx, W, H, window.__selectedMosqueBg || 'auto', mColor, mAlpha); }

    ctx.strokeStyle = t.border;
    ctx.lineWidth = 4;
    ctx.strokeRect(48, 48, W - 96, H - 96);

    ctx.strokeStyle = t.borderSoft;
    ctx.lineWidth = 2;
    ctx.strokeRect(66, 66, W - 132, H - 132);

    drawCornerOrnament(ctx, 66, 66, 14, t.border);
    drawCornerOrnament(ctx, W - 66, 66, 14, t.border);
    drawCornerOrnament(ctx, 66, H - 66, 14, t.border);
    drawCornerOrnament(ctx, W - 66, H - 66, 14, t.border);

    ctx.direction = "rtl";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    const headerLabel = `${surahName}  •  ${rangeLabel}`;
    ctx.font = "bold 32px 'Cairo', 'Tajawal', 'Segoe UI', sans-serif";
    const pillW = Math.min(820, Math.max(360, ctx.measureText(headerLabel).width + 90));
    const pillH = 66;
    const pillX = (W - pillW) / 2;
    const pillY = 118;

    ctx.fillStyle = t.pillBg;
    ctx.strokeStyle = t.border;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(pillX, pillY, pillW, pillH, 33);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = t.accent;
    ctx.fillText(headerLabel, W / 2, pillY + pillH / 2 + 2);

    const maxTextWidth = W - 210;
    const areaTop = 240;
    const areaBottom = 810;
    const maxAreaHeight = areaBottom - areaTop;

    let fontSize = 56;
    let lines = [];
    let lineHeight = 0;
    const fontFamily = "'Amiri Quran', 'Amiri', 'Scheherazade New', 'Traditional Arabic', serif";

    while (fontSize >= 26) {
      ctx.font = `${fontSize}px ${fontFamily}`;
      lines = wrapArabicLines(ctx, verseText, maxTextWidth);
      lineHeight = fontSize * 1.95;
      if (lines.length * lineHeight <= maxAreaHeight) break;
      fontSize -= 2;
    }

    ctx.fillStyle = t.text;
    const totalH = lines.length * lineHeight;
    let y = areaTop + (maxAreaHeight - totalH) / 2 + lineHeight / 2;
    for (let i = 0; i < lines.length; i++) {
      ctx.fillText(lines[i], W / 2, y);
      y += lineHeight;
    }

    ctx.strokeStyle = t.borderSoft;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(220, 858);
    ctx.lineTo(W - 220, 858);
    ctx.stroke();

    const dedicationLine = getDedicationText();
    if (dedicationLine) {
      ctx.fillStyle = t.accent;
      ctx.font = "bold 30px 'Cairo', 'Tajawal', 'Segoe UI', sans-serif";
      ctx.fillText(dedicationLine, W / 2, 912);

      ctx.direction = "ltr";
      ctx.fillStyle = t.muted;
      ctx.font = "600 28px 'Segoe UI', sans-serif";
      ctx.fillText(MAIN_DOMAIN, W / 2, 964);
    } else {
      ctx.direction = "ltr";
      ctx.fillStyle = t.accent;
      ctx.font = "600 32px 'Segoe UI', sans-serif";
      ctx.fillText(MAIN_DOMAIN, W / 2, 932);
    }
  }

  function ensureCardModal() {
    let modal = document.getElementById("ayahCardShareModal");
    if (modal) return modal;

    modal = document.createElement("div");
    modal.id = "ayahCardShareModal";
    modal.style.cssText = "position:fixed;inset:0;z-index:99999;background:rgba(2,6,23,.82);backdrop-filter:blur(6px);display:none;align-items:center;justify-content:center;padding:14px;direction:rtl;";

    modal.innerHTML = `
      <div style="width:100%;max-width:560px;max-height:94vh;overflow:auto;background:#0f172a;border:1px solid rgba(251,191,36,.35);border-radius:18px;padding:16px;color:#f8fafc;box-shadow:0 20px 60px rgba(0,0,0,.6);">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;">
          <div style="font-weight:800;font-size:17px;color:#fbbf24;">🖼️ بطاقة مشاركة آية للواتساب</div>
          <button id="btnCloseAyahCard" type="button" style="background:#1e293b;color:#f8fafc;border:1px solid #334155;border-radius:10px;padding:4px 12px;cursor:pointer;font-weight:700;transition:all .18s ease;" onmouseenter="this.style.background='#dc2626';this.style.borderColor='#ef4444';" onmouseleave="this.style.background='#1e293b';this.style.borderColor='#334155';">إغلاق ✕</button>
        </div>

        <div style="display:grid;grid-template-columns:1fr 1fr auto;gap:8px;margin-bottom:10px;">
          <input id="cardAyahFrom" type="number" min="1" value="1" placeholder="من آية" style="background:#020617;border:1px solid #334155;border-radius:10px;padding:8px 10px;color:#f8fafc;text-align:center;" />
          <input id="cardAyahTo" type="number" min="1" value="1" placeholder="إلى آية" style="background:#020617;border:1px solid #334155;border-radius:10px;padding:8px 10px;color:#f8fafc;text-align:center;" />
          <button id="btnRenderAyahCard" type="button" style="background:#0f766e;color:#fff;border:none;border-radius:10px;padding:8px 14px;font-weight:700;cursor:pointer;">تحديث</button>
        </div>

        <div id="cardThemeButtons" style="display:flex;gap:8px;margin-bottom:10px;flex-wrap:wrap;"></div>

        <!-- خيارات اختيارية: بدون اسم / صدقة جارية / إهداء -->
        <div style="background:#020617;border:1px solid #1e293b;border-radius:12px;padding:10px;margin-bottom:12px;">
          <div style="font-size:12px;color:#94a3b8;margin-bottom:6px;font-weight:700;">نص اختياري فوق رابط ${MAIN_DOMAIN}:</div>
          <div id="cardModeButtons" style="display:flex;gap:6px;flex-wrap:wrap;">
            <button type="button" data-mode="none" style="padding:5px 12px;border-radius:8px;font-size:12px;font-weight:700;cursor:pointer;border:1px solid #fbbf24;background:rgba(251,191,36,.18);color:#fde68a;">بدون اسم</button>
            <button type="button" data-mode="sadaqah" style="padding:5px 12px;border-radius:8px;font-size:12px;font-weight:700;cursor:pointer;border:1px solid #475569;background:#1e293b;color:#e2e8f0;">صدقة جارية</button>
            <button type="button" data-mode="gift" style="padding:5px 12px;border-radius:8px;font-size:12px;font-weight:700;cursor:pointer;border:1px solid #475569;background:#1e293b;color:#e2e8f0;">إهداء</button>
          </div>
          <div id="cardCustomDedicationBox" style="display:none;margin-top:8px;">
            <input id="cardCustomDedicationName" type="text" placeholder="اكتب الاسم هنا..." style="width:100%;background:#0f172a;border:1px solid #334155;border-radius:9px;padding:8px 10px;color:#f8fafc;font-size:14px;margin-bottom:8px;box-sizing:border-box;" />
            <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
              <span style="font-size:12px;color:#94a3b8;">الاسم:</span>
              <button id="btnTashkeelOn" type="button" style="padding:4px 10px;border-radius:8px;font-size:12px;font-weight:700;cursor:pointer;border:1px solid #10b981;background:rgba(16,185,129,.2);color:#a7f3d0;">بالتشكيل تلقائياً ✨</button>
              <button id="btnTashkeelOff" type="button" style="padding:4px 10px;border-radius:8px;font-size:12px;font-weight:700;cursor:pointer;border:1px solid #475569;background:#1e293b;color:#e2e8f0;">بدون تشكيل</button>
              <span id="cardTashkeelStatus" style="font-size:11px;color:#fbbf24;"></span>
            </div>
          </div>
        </div>

        <canvas id="ayahCardCanvas" style="width:100%;height:auto;border-radius:14px;border:1px solid rgba(255,255,255,.1);display:block;margin-bottom:12px;"></canvas>

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
          <button id="btnShareAyahCard" type="button" style="background:#16a34a;color:#fff;border:none;border-radius:12px;padding:11px;font-weight:800;cursor:pointer;">📤 مشاركة (واتساب)</button>
          <button id="btnDownloadAyahCard" type="button" style="background:#d97706;color:#fff;border:none;border-radius:12px;padding:11px;font-weight:800;cursor:pointer;">💾 تحميل الصورة</button>
        </div>
      </div>
    `;

    document.body.appendChild(modal);

    const themesWrap = modal.querySelector("#cardThemeButtons");
    Object.keys(THEMES).forEach((key) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = THEMES[key].label;
      btn.dataset.theme = key;
      btn.style.cssText = "padding:6px 12px;border-radius:10px;font-size:13px;font-weight:700;cursor:pointer;border:1px solid #475569;background:#1e293b;color:#e2e8f0;";
      btn.addEventListener("click", () => {
        currentTheme = key;
        highlightThemeButtons();
        renderCurrentCard();
      });
      themesWrap.appendChild(btn);
    });

    function highlightThemeButtons() {
      themesWrap.querySelectorAll("button").forEach((b) => {
        const active = b.dataset.theme === currentTheme;
        b.style.borderColor = active ? "#fbbf24" : "#475569";
        b.style.background = active ? "rgba(251,191,36,.18)" : "#1e293b";
        b.style.color = active ? "#fde68a" : "#e2e8f0";
      });
    }
    highlightThemeButtons();

    const modeWrap = modal.querySelector("#cardModeButtons");
    const customBox = modal.querySelector("#cardCustomDedicationBox");
    const customInput = modal.querySelector("#cardCustomDedicationName");
    const btnTashOn = modal.querySelector("#btnTashkeelOn");
    const btnTashOff = modal.querySelector("#btnTashkeelOff");
    const tashStatus = modal.querySelector("#cardTashkeelStatus");

    try {
      const savedName = localStorage.getItem("ayah_card_custom_name_v1");
      if (savedName) customInput.value = savedName;
    } catch (_) {}

    function updateModeUI() {
      modeWrap.querySelectorAll("button").forEach((b) => {
        const active = b.dataset.mode === cardMode;
        b.style.borderColor = active ? "#fbbf24" : "#475569";
        b.style.background = active ? "rgba(251,191,36,.18)" : "#1e293b";
        b.style.color = active ? "#fde68a" : "#e2e8f0";
      });
      customBox.style.display = cardMode === "none" ? "none" : "block";
      customInput.placeholder = cardMode === "gift"
        ? "اكتب اسم المهدى إليه (مثال: أخي محمد...)"
        : "اكتب الاسم (مثال: والدي / والدتي...)";
    }

    function updateTashkeelUI() {
      btnTashOn.style.borderColor = keepTashkeel ? "#10b981" : "#475569";
      btnTashOn.style.background = keepTashkeel ? "rgba(16,185,129,.2)" : "#1e293b";
      btnTashOn.style.color = keepTashkeel ? "#a7f3d0" : "#e2e8f0";

      btnTashOff.style.borderColor = !keepTashkeel ? "#10b981" : "#475569";
      btnTashOff.style.background = !keepTashkeel ? "rgba(16,185,129,.2)" : "#1e293b";
      btnTashOff.style.color = !keepTashkeel ? "#a7f3d0" : "#e2e8f0";
    }

    async function applyAutoTashkeelIfNeeded() {
      const raw = customInput.value.trim();
      if (!raw) return;
      if (keepTashkeel && !hasTashkeel(raw)) {
        tashStatus.textContent = "جاري التشكيل...";
        const vocalized = await autoTashkeel(raw);
        if (vocalized && customInput.value.trim() === raw) {
          customInput.value = vocalized;
          try { localStorage.setItem("ayah_card_custom_name_v1", vocalized); } catch (_) {}
        }
        tashStatus.textContent = "";
      }
      renderCurrentCard();
    }

    modeWrap.querySelectorAll("button").forEach((b) => {
      b.addEventListener("click", () => {
        cardMode = b.dataset.mode;
        updateModeUI();
        renderCurrentCard();
      });
    });

    btnTashOn.addEventListener("click", async () => {
      keepTashkeel = true;
      updateTashkeelUI();
      await applyAutoTashkeelIfNeeded();
    });

    btnTashOff.addEventListener("click", () => {
      keepTashkeel = false;
      updateTashkeelUI();
      const plain = stripTashkeel(customInput.value);
      customInput.value = plain;
      try { localStorage.setItem("ayah_card_custom_name_v1", plain); } catch (_) {}
      renderCurrentCard();
    });

    let inputTimer = null;
    customInput.addEventListener("input", () => {
      try { localStorage.setItem("ayah_card_custom_name_v1", customInput.value); } catch (_) {}
      clearTimeout(inputTimer);
      inputTimer = setTimeout(renderCurrentCard, 120);
    });

    modal.querySelector("#btnCloseAyahCard").onclick = () => { modal.style.display = "none"; };
    modal.addEventListener("click", (e) => { if (e.target === modal) modal.style.display = "none"; });
    modal.querySelector("#btnRenderAyahCard").onclick = renderCurrentCard;

    modal.querySelector("#btnDownloadAyahCard").onclick = () => {
      const canvas = modal.querySelector("#ayahCardCanvas");
      const info = getActiveSurahInfo();
      const from = Number(modal.querySelector("#cardAyahFrom").value) || 1;
      const a = document.createElement("a");
      a.download = `ayah-${info.num}-${from}.png`;
      a.href = canvas.toDataURL("image/png");
      a.click();
    };

    modal.querySelector("#btnShareAyahCard").onclick = async () => {
      const canvas = modal.querySelector("#ayahCardCanvas");
      const info = getActiveSurahInfo();
      const from = Number(modal.querySelector("#cardAyahFrom").value) || 1;
      const dLine = getDedicationText();
      canvas.toBlob(async (blob) => {
        if (!blob) return;
        const file = new File([blob], `ayah-${info.num}-${from}.png`, { type: "image/png" });
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          try {
            await navigator.share({
              files: [file],
              title: `${info.name} — الآية ${from}`,
              text: dLine ? `${dLine}\nhttps://${MAIN_DOMAIN}` : `https://${MAIN_DOMAIN}`
            });
            return;
          } catch (_) {}
        }
        const a = document.createElement("a");
        a.download = file.name;
        a.href = URL.createObjectURL(blob);
        a.click();
      }, "image/png");
    };

    return modal;
  }

  async function renderCurrentCard() {
    const modal = ensureCardModal();
    const fromInput = modal.querySelector("#cardAyahFrom");
    const toInput = modal.querySelector("#cardAyahTo");
    let fromNum = Math.max(1, Number(fromInput.value) || 1);
    let toNum = Math.max(fromNum, Number(toInput.value) || fromNum);
    if (toNum - fromNum > 5) toNum = fromNum + 5;
    fromInput.value = fromNum;
    toInput.value = toNum;

    const info = getActiveSurahInfo();
    const rangeLabel = fromNum === toNum ? `الآية ${fromNum}` : `الآيات ${fromNum} - ${toNum}`;
    let verseText = getAyahsText(fromNum, toNum);
    if (!verseText) {
      verseText = await fetchAyahsFallback(info.num, fromNum, toNum);
    }
    if (!verseText) {
      verseText = "تعذّر جلب نص الآية حالياً، تأكد من رقم الآية.";
    }

    if (document.fonts && document.fonts.ready) {
      try { await document.fonts.ready; } catch (_) {}
    }

    drawCard(modal.querySelector("#ayahCardCanvas"), {
      surahName: info.name,
      rangeLabel,
      verseText,
      themeKey: currentTheme
    });
  }

  window.openAyahCardModal = function () {
    const modal = ensureCardModal();
    modal.style.display = "flex";
    renderCurrentCard();
  };

  function injectToolbarButton() {
    if (document.getElementById("btnOpenAyahCardShare")) return;
    const anchor = document.getElementById("btnQuranMutashabihat");
    if (!anchor || !anchor.parentNode) return;

    const btn = document.createElement("button");
    btn.id = "btnOpenAyahCardShare";
    btn.type = "button";
    btn.className = anchor.className;
    btn.style.background = "linear-gradient(135deg, #065f46, #0d9488)";
    btn.style.borderColor = "rgba(251,191,36,0.45)";
    btn.innerHTML = "🖼️ بطاقة آية";
    btn.onclick = window.openAyahCardModal;

    anchor.parentNode.insertBefore(btn, anchor.nextSibling);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => setTimeout(injectToolbarButton, 400));
  } else {
    setTimeout(injectToolbarButton, 400);
  }
  setInterval(injectToolbarButton, 2000);
})();