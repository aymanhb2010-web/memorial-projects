(function () {
  window.QURAN_MUTASHABIHAT = [];

  const MUTASHABIHAT_BOOKS = {
    "درة التنزيل": {
      book: "درة التنزيل وغرر التأويل",
      author: "الخطيب الإسكافي",
      url: "https://turath.io/book/1340"
    },
    "كشف المعاني": {
      book: "كشف المعاني في المتشابه من المثاني",
      author: "بدر الدين بن جماعة",
      url: "https://app.turath.io/book/1403"
    },
    "هداية المرتاب": {
      book: "هداية المرتاب وغاية الحفاظ والطلاب",
      author: "علم الدين السخاوي",
      url: "https://archive.org/details/20231102_20231102_1748"
    },
    "إدريس العاصم": {
      book: "متشابهات الحفاظ",
      author: "القارئ إدريس العاصم",
      url: ""
    }
  };

  let selectedSurah = "الكل";
  let selectedBook = "الكل";
  let mutashabihatSearch = "";

  function getMutashabihatSource(rule = "") {
    for (const key of Object.keys(MUTASHABIHAT_BOOKS)) {
      if (rule.includes("[" + key + "]") || rule.includes(key)) {
        return {
          key,
          book: MUTASHABIHAT_BOOKS[key].book,
          author: MUTASHABIHAT_BOOKS[key].author,
          url: MUTASHABIHAT_BOOKS[key].url,
          label: MUTASHABIHAT_BOOKS[key].book + " — " + MUTASHABIHAT_BOOKS[key].author
        };
      }
    }
    return {
      key: "غير محدد",
      book: "مرجع غير محدد",
      author: "مؤلف غير محدد",
      url: "",
      label: "مرجع غير محدد"
    };
  }

  function extractVerseTargets(versesText = "") {
    const matches = [...versesText.matchAll(/(\d{1,3}):(\d{1,3})/g)];
    const seen = new Set();
    const targets = [];

    for (const m of matches) {
      const surah = Number(m[1]);
      const ayah = Number(m[2]);
      const ref = `${surah}:${ayah}`;
      if (surah >= 1 && surah <= 114 && ayah >= 1 && !seen.has(ref)) {
        seen.add(ref);
        targets.push({ surah, ayah, ref });
      }
    }
    return targets;
  }

  function goToQuranVerse(target) {
    if (!target || !target.surah) return;

    const surahNum = Number(target.surah);
    const ayahNum = Number(target.ayah || 1);

    try {
      localStorage.setItem("quran_bookmark_surah", String(surahNum));
      localStorage.setItem("quran_bookmark_ayah", String(ayahNum));
    } catch (_) {}

    const readerSelect = document.getElementById("quranReaderSurahSelect");
    if (readerSelect) {
      readerSelect.value = String(surahNum);
    }

    window.closeQuranMutashabihatModal();

    if (typeof window.fetchSurah === "function") {
      try {
        window.fetchSurah(surahNum);
        return;
      } catch (_) {}
    }

    if (typeof window.openSurahFromSmartAddons === "function") {
      try {
        window.openSurahFromSmartAddons(surahNum);
        return;
      } catch (_) {}
    }

    if (readerSelect) {
      readerSelect.dispatchEvent(new Event("change", { bubbles: true }));
    }
  }

  function ensureMutashabihatModal() {
    document.querySelectorAll("#quranMutashabihatModal").forEach(el => {
      if (!el.dataset.cleanMutashabihatModal) document.documentElement.classList.remove('has-friday-banner'); el.remove();
    });

    let modal = document.getElementById("quranMutashabihatModal");
    if (modal) return modal;

    modal = document.createElement("div");
    modal.id = "quranMutashabihatModal";
    modal.dataset.cleanMutashabihatModal = "1";
    modal.style.cssText = "display:none;position:fixed;inset:0;z-index:2147483647;align-items:center;justify-content:center;background:rgba(2,6,23,0.88);padding:16px;backdrop-filter:blur(4px);";

    const box = document.createElement("div");
    box.style.cssText = "width:100%;max-width:760px;border-radius:16px;border:1px solid #334155;background:#0f172a;color:#f1f5f9;box-shadow:0 25px 50px -12px rgba(0,0,0,0.7);overflow:hidden;";

    const header = document.createElement("div");
    header.style.cssText = "display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #1e293b;padding:12px 16px;";

    const titleWrap = document.createElement("div");
    const h3 = document.createElement("h3");
    h3.textContent = "المتشابهات القرآنية";
    h3.style.cssText = "margin:0;font-size:15px;font-weight:700;color:#67e8f9;";
    const sub = document.createElement("p");
    sub.textContent = "مرتّبة على سور المصحف — أكثر من 1,300 موضع من متشابهات الحفّاظ";
    sub.style.cssText = "margin:2px 0 0;font-size:12px;color:#94a3b8;";
    titleWrap.appendChild(h3);
    titleWrap.appendChild(sub);

    const closeBtn = document.createElement("button");
    closeBtn.id = "closeQuranMutashabihatBtn";
    closeBtn.type = "button";
    closeBtn.textContent = "إغلاق ✕";
    closeBtn.style.cssText = "border-radius:8px;border:1px solid #334155;background:#1e293b;padding:5px 12px;font-size:12px;font-weight:700;color:#e2e8f0;cursor:pointer;";
    closeBtn.addEventListener("click", function () {
      window.closeQuranMutashabihatModal();
    });

    header.appendChild(titleWrap);
    header.appendChild(closeBtn);

    const body = document.createElement("div");
    body.style.cssText = "padding:16px;display:flex;flex-direction:column;gap:12px;";

    const toolbar = document.createElement("div");
    toolbar.id = "quranMutashabihatToolbar";
    toolbar.style.cssText = "display:flex;flex-wrap:wrap;gap:8px;align-items:center;";

    const count = document.createElement("div");
    count.id = "quranMutashabihatCount";
    count.style.cssText = "font-size:12px;color:#94a3b8;";

    const list = document.createElement("div");
    list.id = "quranMutashabihatList";
    list.style.cssText = "max-height:380px;overflow-y:auto;display:flex;flex-direction:column;gap:10px;padding-left:4px;";

    body.appendChild(toolbar);
    body.appendChild(count);
    body.appendChild(list);

    box.appendChild(header);
    box.appendChild(body);
    modal.appendChild(box);
    document.body.appendChild(modal);

    modal.addEventListener("click", function (e) {
      if (e.target === modal) window.closeQuranMutashabihatModal();
    });

    return modal;
  }

  function buildMutashabihatToolbar() {
    const bar = document.getElementById("quranMutashabihatToolbar");
    if (!bar) return;
    bar.innerHTML = "";

    const surahSelect = document.createElement("select");
    surahSelect.id = "mutashabihatSurahSelect";
    surahSelect.style.cssText = "flex:1;min-width:165px;border-radius:8px;border:1px solid #334155;background:#020617;padding:8px 10px;font-size:12px;font-weight:700;color:#f1f5f9;";
    surahSelect.addEventListener("change", function () {
      selectedSurah = surahSelect.value;
      renderMutashabihat(false);
    });

    const bookSelect = document.createElement("select");
    bookSelect.id = "mutashabihatBookSelect";
    bookSelect.style.cssText = "flex:1;min-width:190px;border-radius:8px;border:1px solid #334155;background:#020617;padding:8px 10px;font-size:12px;font-weight:700;color:#f1f5f9;";
    bookSelect.addEventListener("change", function () {
      selectedBook = bookSelect.value;
      renderMutashabihat(false);
    });

    const searchInput = document.createElement("input");
    searchInput.id = "mutashabihatSearchInput";
    searchInput.type = "text";
    searchInput.autocomplete = "off";
    searchInput.placeholder = "ابحث بكلمة أو سورة أو كتاب أو مؤلف...";
    searchInput.style.cssText = "flex:1;min-width:190px;border-radius:8px;border:1px solid #334155;background:#020617;padding:8px 10px;font-size:12px;color:#f1f5f9;";
    searchInput.addEventListener("input", function () {
      mutashabihatSearch = searchInput.value;
      renderMutashabihat(true);
    });

    const resetBtn = document.createElement("button");
    resetBtn.type = "button";
    resetBtn.textContent = "إعادة ضبط";
    resetBtn.style.cssText = "border-radius:8px;border:1px solid #334155;background:#1e293b;padding:8px 12px;font-size:12px;font-weight:700;color:#fcd34d;cursor:pointer;";
    resetBtn.addEventListener("click", function () {
      selectedSurah = "الكل";
      selectedBook = "الكل";
      mutashabihatSearch = "";
      renderMutashabihat(false);
    });

    bar.appendChild(surahSelect);
    bar.appendChild(bookSelect);
    bar.appendChild(searchInput);
    bar.appendChild(resetBtn);
  }

  function syncMutashabihatOptions() {
    const items = Array.isArray(window.QURAN_MUTASHABIHAT) ? window.QURAN_MUTASHABIHAT : [];
    const surahs = ["الكل", ...Array.from(new Set(items.map(x => x.surah)))];
    const books = ["الكل", ...Object.keys(MUTASHABIHAT_BOOKS)];

    const surahSelect = document.getElementById("mutashabihatSurahSelect");
    const bookSelect = document.getElementById("mutashabihatBookSelect");
    const searchInput = document.getElementById("mutashabihatSearchInput");

    if (surahSelect) {
      surahSelect.innerHTML = "";
      surahs.forEach(s => {
        const opt = document.createElement("option");
        opt.value = s;
        opt.textContent = s === "الكل" ? "جميع السور (الكل)" : s;
        opt.selected = s === selectedSurah;
        surahSelect.appendChild(opt);
      });
    }

    


    if (bookSelect) {
      bookSelect.innerHTML = "";
      books.forEach(b => {
        const opt = document.createElement("option");
        opt.value = b;
        opt.textContent = b === "الكل"
          ? "جميع الكتب والمؤلفين"
          : MUTASHABIHAT_BOOKS[b].book + " — " + MUTASHABIHAT_BOOKS[b].author;
        opt.selected = b === selectedBook;
        bookSelect.appendChild(opt);
      });
    }

    if (searchInput && searchInput.value !== mutashabihatSearch) {
      searchInput.value = mutashabihatSearch;
    }
  }

  function renderMutashabihat(keepFocus = false) {
    if (!document.getElementById("mutashabihatSearchInput")) {
      buildMutashabihatToolbar();
    }
    syncMutashabihatOptions();

    const listEl = document.getElementById("quranMutashabihatList");
    const countEl = document.getElementById("quranMutashabihatCount");
    const items = Array.isArray(window.QURAN_MUTASHABIHAT) ? window.QURAN_MUTASHABIHAT : [];
    if (!listEl) return;

    const q = mutashabihatSearch.trim().toLowerCase();
    const filtered = items.filter(item => {
      const src = getMutashabihatSource(item.rule || "");
      const matchSurah = selectedSurah === "الكل" || item.surah === selectedSurah;
      const matchBook = selectedBook === "الكل" || src.key === selectedBook;
      if (!matchSurah || !matchBook) return false;
      if (!q) return true;
      return [item.surah, item.title, item.verses, item.rule, src.book, src.author]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(q);
    });

    if (countEl) {
      const bookText = selectedBook === "الكل"
        ? "جميع الكتب"
        : MUTASHABIHAT_BOOKS[selectedBook].book + " — " + MUTASHABIHAT_BOOKS[selectedBook].author;
      countEl.textContent = "عدد المواضع المعروضة: " + filtered.length + " | السورة: " + selectedSurah + " | المصدر: " + bookText;
    }

    listEl.innerHTML = "";
    if (filtered.length === 0) {
      const empty = document.createElement("div");
      empty.style.cssText = "border-radius:12px;border:1px solid #1e293b;background:rgba(2,6,23,0.7);padding:20px;text-align:center;font-size:12px;color:#94a3b8;";
      empty.textContent = "لا توجد متشابهات مطابقة للتصفية الحالية.";
      listEl.appendChild(empty);
    } else {
      filtered.forEach((item, idx) => {
        const src = getMutashabihatSource(item.rule || "");

        const card = document.createElement("div");
        card.style.cssText = "border-radius:12px;border:1px solid #1e293b;background:rgba(2,6,23,0.8);padding:14px;display:flex;flex-direction:column;gap:6px;";

        const top = document.createElement("div");
        top.style.cssText = "display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;";

        const title = document.createElement("div");
        title.textContent = (idx + 1) + ". " + item.title;
        title.style.cssText = "font-size:13px;font-weight:700;color:#fcd34d;";

        const badge = document.createElement("span");
        badge.textContent = item.surah + " • " + src.book + " (" + src.author + ")";
        badge.style.cssText = "border-radius:6px;background:rgba(6,182,212,0.16);padding:2px 8px;font-size:11px;font-weight:600;color:#67e8f9;";

        top.appendChild(title);
        top.appendChild(badge);

        const v1 = document.createElement("p");
        v1.textContent = item.verses;
        v1.style.cssText = "margin:0;font-size:13px;color:#f8fafc;line-height:1.7;";

        const targets = extractVerseTargets(item.verses || "");
        let navRow = null;
        if (targets.length > 0) {
          navRow = document.createElement("div");
          navRow.style.cssText = "display:flex;flex-direction:column;gap:6px;margin-top:4px;";

          const buttonsLine = document.createElement("div");
          buttonsLine.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;align-items:center;";

          const navLabel = document.createElement("span");
          navLabel.textContent = "الانتقال في المصحف:";
          navLabel.style.cssText = "font-size:11px;color:#94a3b8;font-weight:600;";
          buttonsLine.appendChild(navLabel);

          targets.forEach(t => {
            const goBtn = document.createElement("button");
            goBtn.type = "button";
            goBtn.textContent = `انتقال (${t.ref}) ↗`;
            goBtn.style.cssText = "border-radius:6px;border:1px solid rgba(16,185,129,0.45);background:rgba(16,185,129,0.12);padding:3px 9px;font-size:11px;font-weight:700;color:#6ee7b7;cursor:pointer;";
            goBtn.addEventListener("click", function (ev) {
              ev.stopPropagation();
              goToQuranVerse(t);
            });
            buttonsLine.appendChild(goBtn);
          });

          const compareBtn = document.createElement("button");
          compareBtn.type = "button";
          compareBtn.textContent = "📖 مقارنة النصوص";
          compareBtn.style.cssText = "border-radius:6px;border:1px solid rgba(245,158,11,0.5);background:rgba(245,158,11,0.14);padding:3px 10px;font-size:11px;font-weight:700;color:#fcd34d;cursor:pointer;";

          const previewBox = document.createElement("div");
          previewBox.style.cssText = "display:none;flex-direction:column;gap:6px;margin-top:4px;padding:10px;border-radius:10px;border:1px solid #334155;background:rgba(15,23,42,0.92);";

          compareBtn.addEventListener("click", async function (ev) {
            ev.stopPropagation();
            if (previewBox.style.display === "flex") {
              previewBox.style.display = "none";
              compareBtn.textContent = "📖 مقارنة النصوص";
              return;
            }
            previewBox.style.display = "flex";
            compareBtn.textContent = "إخفاء النصوص ▲";
            if (previewBox.dataset.loaded === "1") return;

            previewBox.innerHTML = `<div style="font-size:12px;color:#94a3b8;">جاري جلب نص الآيات...</div>`;
            window.__mutAyahTextCache = window.__mutAyahTextCache || new Map();

            const getSurahLabel = (sNum) => {
              const sEl = document.getElementById("quranReaderSurahSelect");
              const opt = sEl ? Array.from(sEl.options).find(o => Number(o.value) === Number(sNum)) : null;
              if (opt?.textContent) return opt.textContent.replace(/^\d+\.\s*/, "").trim();
              return `سورة ${sNum}`;
            };

            const results = await Promise.all(targets.map(async (t) => {
              let text = window.__mutAyahTextCache.get(t.ref) || (window.__mushafAyahsMap && window.__mushafAyahsMap.get(t.ref));
              if (!text) {
                try {
                  const res = await fetch(`https://api.alquran.cloud/v1/ayah/${t.ref}/quran-uthmani`).then(r => r.json());
                  text = res?.data?.text || "";
                  if (text) window.__mutAyahTextCache.set(t.ref, text);
                } catch (_) {
                  text = "";
                }
              }
              return { target: t, text, surahLabel: getSurahLabel(t.surah) };
            }));

            previewBox.innerHTML = "";
            results.forEach(({ target, text, surahLabel }) => {
              const row = document.createElement("div");
              row.style.cssText = "padding:8px 10px;border-radius:8px;border:1px solid #1e293b;background:rgba(2,6,23,0.75);display:flex;flex-direction:column;gap:4px;";

              const head = document.createElement("div");
              head.style.cssText = "display:flex;align-items:center;justify-content:space-between;gap:8px;";

              const refLabel = document.createElement("span");
              refLabel.textContent = `${surahLabel} (${target.ref})`;
              refLabel.style.cssText = "font-size:11px;font-weight:700;color:#67e8f9;";

              const miniGo = document.createElement("button");
              miniGo.type = "button";
              miniGo.textContent = "انتقال ↗";
              miniGo.style.cssText = "border-radius:6px;border:1px solid rgba(16,185,129,0.45);background:rgba(16,185,129,0.12);padding:2px 8px;font-size:10px;font-weight:700;color:#6ee7b7;cursor:pointer;";
              miniGo.addEventListener("click", function (e) {
                e.stopPropagation();
                goToQuranVerse(target);
              });

              head.appendChild(refLabel);
              head.appendChild(miniGo);

              const ayahTxt = document.createElement("p");
              ayahTxt.textContent = text || "تعذر تحميل نص الآية";
              ayahTxt.style.cssText = "margin:0;font-family:'Amiri Quran',serif;font-size:18px;line-height:2;color:#f8fafc;direction:rtl;text-align:right;";

              row.appendChild(head);
              row.appendChild(ayahTxt);
              previewBox.appendChild(row);
            });
            previewBox.dataset.loaded = "1";
          });

          buttonsLine.appendChild(compareBtn);
          navRow.appendChild(buttonsLine);
          navRow.appendChild(previewBox);
        }

        const sourceRow = document.createElement("div");
        sourceRow.style.cssText = "display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;";

        const sourceLine = document.createElement("span");
        sourceLine.textContent = "الكتاب والمؤلف: " + src.book + " — تأليف: " + src.author;
        sourceLine.style.cssText = "font-size:12px;font-weight:600;color:#67e8f9;";
        sourceRow.appendChild(sourceLine);

        if (src.url) {
          const bookLink = document.createElement("a");
          bookLink.href = src.url;
          bookLink.target = "_blank";
          bookLink.rel = "noopener noreferrer";
          bookLink.textContent = "فتح مصدر الكتاب ↗";
          bookLink.style.cssText = "border-radius:6px;border:1px solid rgba(56,189,248,0.45);background:rgba(56,189,248,0.12);padding:2px 8px;font-size:11px;font-weight:700;color:#7dd3fc;text-decoration:none;";
          bookLink.addEventListener("click", function (ev) {
            ev.stopPropagation();
          });
          sourceRow.appendChild(bookLink);
        }

        const rule = document.createElement("p");
        rule.textContent = "الضبط: " + item.rule;
        rule.style.cssText = "margin:0;border-top:1px solid rgba(30,41,59,0.85);padding-top:6px;font-size:12px;color:#94a3b8;line-height:1.6;";

        card.appendChild(top);
        card.appendChild(v1);
        if (navRow) card.appendChild(navRow);
        card.appendChild(sourceRow);
        card.appendChild(rule);
        listEl.appendChild(card);
      });
}

    if (keepFocus) {
      const input = document.getElementById("mutashabihatSearchInput");
      if (input && document.activeElement !== input) input.focus();
    }
  }

  window.openQuranMutashabihatModal = async function () {
    if (typeof window.__ensureMutashabihatLoaded === "function") {
      await window.__ensureMutashabihatLoaded();
      if (typeof renderMutashabihat === "function") renderMutashabihat(false);
    }
    const modal = ensureMutashabihatModal();
    renderMutashabihat(false);
    modal.style.display = "flex";
  };

  window.closeQuranMutashabihatModal = function () {
    const modal = document.getElementById("quranMutashabihatModal");
    if (modal) modal.style.display = "none";
  };

  document.addEventListener("click", function (e) {
    const btn = e.target && e.target.closest ? e.target.closest("#btnQuranMutashabihat") : null;
    if (btn) {
      e.preventDefault();
      e.stopPropagation();
      window.openQuranMutashabihatModal();
    }
  }, true);
})();