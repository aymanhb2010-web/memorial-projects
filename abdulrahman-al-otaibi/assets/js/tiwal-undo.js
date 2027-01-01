(function () {
    if (window.__tiwalCardUndoReady) return;
    window.__tiwalCardUndoReady = true;

    const UNDO_TTL_MS = 20000;
    const STORAGE_KEYS = [
        'mutqinan_tiwal_planner_v1',
        'mutqinan_tiwal_streak_v1',
        'mutqinan_tiwal_pinned_surah_v1'
    ];

    const cardSnapshots = new Map();

    function getLocalDateStr() {
        const now = new Date();
        return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    }

    function getSurahNameFromCard(card) {
        if (!card || !card.querySelector) return '';
        const heading = card.querySelector('h3, h4, .font-black, .font-bold');
        const rawTitle = heading ? heading.textContent.trim().split('\n')[0] : '';
        return rawTitle.replace(/^\d+\.\s*/, '').split('(')[0].trim();
    }

    function getCardKey(card, idx) {
        const inp = card && card.querySelector ? card.querySelector('[id^="tiwalNoteInput_"]') : null;
        if (inp) return inp.id.replace(/^tiwalNoteInput_/, '');
        const title = card && card.textContent ? card.textContent.trim().split('\n')[0].slice(0, 24) : '';
        return title || `tiwal_card_${idx}`;
    }

    function captureSnapshot() {
        const data = {};
        STORAGE_KEYS.forEach((k) => {
            try {
                const v = localStorage.getItem(k);
                data[k] = v === null ? null : v;
            } catch (_) {
                data[k] = null;
            }
        });
        return { at: Date.now(), data };
    }

    function restoreSnapshot(snap) {
        if (!snap || !snap.data) return false;
        STORAGE_KEYS.forEach((k) => {
            try {
                const v = snap.data[k];
                if (v === null || v === undefined) localStorage.removeItem(k);
                else localStorage.setItem(k, v);
            } catch (_) {}
        });

        try {
            window.tiwalPinnedSurah = snap.data['mutqinan_tiwal_pinned_surah_v1'] || '';
        } catch (_) {}

        if (typeof window.renderTiwalReviewGrid === 'function') {
            window.renderTiwalReviewGrid();
        }
        if (typeof window.applyTiwalFilters === 'function') {
            setTimeout(window.applyTiwalFilters, 60);
        }
        return true;
    }

    function cleanupExpired() {
        const now = Date.now();
        cardSnapshots.forEach((entry, key) => {
            if (!entry || now - entry.snap.at > UNDO_TTL_MS) {
                cardSnapshots.delete(key);
            }
        });
    }

    function renderCardUndoButtons() {
        cleanupExpired();
        const grid = document.getElementById('tiwalReviewCardsGrid');
        if (!grid) return;

        function getEntriesArray() {
            if (typeof entries !== 'undefined' && Array.isArray(entries)) return entries;
            if (Array.isArray(window.entries)) return window.entries;
            return null;
        }

        function fallbackUndoEntry(surahName) {
            const allEntries = getEntriesArray();
            if (!allEntries) return false;

            const localDate = getLocalDateStr();
            const cleanTarget = String(surahName || '')
                .replace(/^\d+\.\s*/, '')
                .split('(')[0]
                .trim();

            for (let i = allEntries.length - 1; i >= 0; i--) {
                const e = allEntries[i];
                if (!e || e.date !== localDate) continue;
                const entrySurah = String(e.surah || '').replace(/^\d+\.\s*/, '').trim();
                if (!cleanTarget || entrySurah === cleanTarget || entrySurah.includes(cleanTarget)) {
                    const removed = allEntries.splice(i, 1)[0];

                    try { localStorage.setItem('quran_entries', JSON.stringify(allEntries)); } catch (_) {}
                    try { delete window[`__tiwalLogGuard_${entrySurah}_${localDate}`]; } catch (_) {}
                    try { delete window[`__tiwalLogGuard_${cleanTarget}_${localDate}`]; } catch (_) {}

                    if (removed && typeof window.updateCloudVerses === 'function' && Number(removed.count) > 0) {
                        try { window.updateCloudVerses(-Math.abs(Number(removed.count))); } catch (_) {}
                    }

                    if (typeof saveToLocalStorage === 'function') {
                        try { saveToLocalStorage(); } catch (_) {}
                    }
                    if (typeof renderAll === 'function') {
                        try { renderAll(); } catch (_) {}
                    }
                    if (typeof showToast === 'function') {
                        showToast(`تم التراجع عن تسجيل ${entrySurah} لليوم`);
                    }
                    return true;
                }
            }
            return false;
        }

        if (typeof window.undoTiwalTodayEntry !== 'function') {
            window.undoTiwalTodayEntry = fallbackUndoEntry;
        }

        const cards = Array.from(grid.querySelectorAll('div.bg-slate-950\\/90.rounded-xl'));
        cards.forEach((card, idx) => {
            const key = getCardKey(card, idx);
            const entry = cardSnapshots.get(key);
            const existing = card.querySelector('[data-tiwal-card-undo]');

            const isDoneToday = /✓ مسجّل اليوم|أُنجزت اليوم/.test(card.textContent || '');
            if (!entry || !isDoneToday) {
                if (existing) existing.remove();
                return;
            }

            if (existing) return;

            card.classList.add('relative');

            const btn = document.createElement('button');
            btn.type = 'button';
            btn.setAttribute('data-tiwal-card-undo', '1');
            btn.title = 'تراجع عن تسجيل اليوم لهذه السورة';
            btn.textContent = '↩ تراجع';
            btn.className = 'px-2 py-0.5 rounded-md border border-slate-500/60 bg-slate-800/90 text-slate-200 hover:bg-rose-500 hover:text-white text-[10px] font-black transition shrink-0 whitespace-nowrap';

            btn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                const current = cardSnapshots.get(key);
                if (!current) return;

                const cleanSurah = getSurahNameFromCard(card);
                let undoneEntry = false;

                if (typeof window.undoTiwalTodayEntry === 'function') {
                    undoneEntry = window.undoTiwalTodayEntry(cleanSurah || undefined);
                }
                if (!undoneEntry) {
                    undoneEntry = fallbackUndoEntry(cleanSurah || undefined);
                }

                if (!undoneEntry && current && current.snap) {
                    restoreSnapshot(current.snap);
                }

                const localDate = getLocalDateStr();
                if (cleanSurah) {
                    try { delete window[`__tiwalLogGuard_${cleanSurah}_${localDate}`]; } catch (_) {}
                }

                cardSnapshots.delete(key);
                setTimeout(() => {
                    if (typeof window.renderTiwalReviewGrid === 'function') {
                        window.renderTiwalReviewGrid();
                    }
                    renderCardUndoButtons();
                }, 80);

                if (!undoneEntry && typeof showToast === 'function') {
                    showToast('تم التراجع عن تسجيل السورة');
                }
            });

            const doneBadge = Array.from(card.querySelectorAll('span, div')).find((el) =>
                el.children.length === 0 && /أُنجزت اليوم|✓ مسجّل اليوم/.test((el.textContent || '').trim())
            );

            if (doneBadge && doneBadge.parentElement) {
                doneBadge.parentElement.classList.add('flex-wrap', 'items-center', 'gap-1.5');
                doneBadge.insertAdjacentElement('afterend', btn);
            } else {
                btn.classList.add('absolute', 'top-2', 'left-11', 'z-10');
                card.prepend(btn);
            }
        });
    }

    function recordBeforeLog(targetCard) {
        const grid = document.getElementById('tiwalReviewCardsGrid');
        const cards = grid ? Array.from(grid.querySelectorAll('div.bg-slate-950\\/90.rounded-xl')) : [];
        const card = targetCard || cards[0];
        if (!card) return;

        const idx = Math.max(0, cards.indexOf(card));
        const key = getCardKey(card, idx);
        cardSnapshots.set(key, { snap: captureSnapshot() });
        setTimeout(renderCardUndoButtons, 180);
        setTimeout(renderCardUndoButtons, 500);
    }

    const origQuickLog = window.quickLogTiwalToday;
    if (typeof origQuickLog === 'function' && !origQuickLog._cardUndoHooked) {
        window.quickLogTiwalToday = function (...args) {
            const snap = captureSnapshot();
            const res = origQuickLog.apply(this, args);
            const grid = document.getElementById('tiwalReviewCardsGrid');
            const cards = grid ? Array.from(grid.querySelectorAll('div.bg-slate-950\\/90.rounded-xl')) : [];
            const firstArg = args && args.length ? String(args[0]) : '';
            const matched = cards.find((c) => firstArg && (c.textContent || '').includes(firstArg)) || cards[0];
            if (matched) {
                const key = getCardKey(matched, Math.max(0, cards.indexOf(matched)));
                cardSnapshots.set(key, { snap });
            }
            setTimeout(renderCardUndoButtons, 180);
            return res;
        };
        window.quickLogTiwalToday._cardUndoHooked = true;
    }

    document.addEventListener('click', (e) => {
        const btn = e.target && e.target.closest ? e.target.closest('button') : null;
        if (!btn || btn.hasAttribute('data-tiwal-card-undo')) return;
        if (!/تسجيل اليوم/.test((btn.textContent || '').trim())) return;

        const card = btn.closest('div.bg-slate-950\\/90.rounded-xl');
        if (!card) return;
        recordBeforeLog(card);
    }, true);

    const origRender = window.renderTiwalReviewGrid;
    if (typeof origRender === 'function' && !origRender._cardUndoRenderHooked) {
        window.renderTiwalReviewGrid = function (...args) {
            const res = origRender.apply(this, args);
            requestAnimationFrame(renderCardUndoButtons);
            setTimeout(renderCardUndoButtons, 100);
            return res;
        };
        window.renderTiwalReviewGrid._cardUndoRenderHooked = true;
    }

    const section = document.getElementById('smartSecTiwal') || document.body;
    if (typeof MutationObserver === 'function' && section) {
        const obs = new MutationObserver(() => {
            requestAnimationFrame(renderCardUndoButtons);
        });
        obs.observe(section, { childList: true, subtree: true });
    }

    renderCardUndoButtons();
})();

(() => {
    const BACKUP_INDEX_KEY = 'mutqinan_tiwal_backup_index_v1';
    const BACKUP_PREFIX = 'mutqinan_tiwal_backup_';
    const MAX_BACKUPS = 3;

    const TIWAL_KEYS = [
        'mutqinan_tiwal_streak_v1',
        'mutqinan_tiwal_plan_collapsed_v1',
        'mutqinan_tiwal_days_mode_v1',
        'mutqinan_tiwal_status_filter_v1',
        'mutqinan_tiwal_goal_value_v1',
        'mutqinan_tiwal_filter_v1',
        'mutqinan_tiwal_planner_v1',
        'mutqinan_tiwal_days_v1',
        'mutqinan_tiwal_goal_unit_v1',
        'mutqinan_verse_errors_v1',
        'mutqinan_verse_error_threshold_v1',
        'mutqinan_error_review_v1',
        'mutanafisun_synced_review',
        'mutanafisun_synced_khatmat',
        'quran_multi_bookmarks_v66',
        'quran_bookmark_surah',
        'quran_bookmark_ayah'
    ];

    function pad2(n) {
        return String(n).padStart(2, '0');
    }

    function formatStamp(d = new Date()) {
        return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}_${pad2(d.getHours())}-${pad2(d.getMinutes())}-${pad2(d.getSeconds())}`;
    }

    function getEntriesRef() {
        if (typeof entries !== 'undefined' && Array.isArray(entries)) return entries;
        if (Array.isArray(window.entries)) return window.entries;
        try {
            const raw = localStorage.getItem('quran_entries');
            const parsed = raw ? JSON.parse(raw) : [];
            if (Array.isArray(parsed)) {
                window.entries = parsed;
                return parsed;
            }
        } catch (_) {}
        window.entries = [];
        return window.entries;
    }

    function readIndex() {
        try {
            const raw = localStorage.getItem(BACKUP_INDEX_KEY);
            const arr = raw ? JSON.parse(raw) : [];
            return Array.isArray(arr) ? arr : [];
        } catch (_) {
            return [];
        }
    }

    function writeIndex(arr) {
        try {
            localStorage.setItem(BACKUP_INDEX_KEY, JSON.stringify(arr.slice(0, MAX_BACKUPS)));
        } catch (_) {}
    }

    window.createTiwalDatedBackup = function (reason = 'manual_reset') {
        const now = new Date();
        const stamp = formatStamp(now);
        const key = `${BACKUP_PREFIX}${stamp}`;

        const storageSnapshot = {};
        TIWAL_KEYS.forEach((k) => {
            const val = localStorage.getItem(k);
            if (val !== null) storageSnapshot[k] = val;
        });

        const payload = {
            key,
            createdAt: now.toISOString(),
            label: `${now.getFullYear()}-${pad2(now.getMonth() + 1)}-${pad2(now.getDate())} ${pad2(now.getHours())}:${pad2(now.getMinutes())}`,
            reason,
            entriesCount: getEntriesRef().length,
            entries: JSON.parse(JSON.stringify(getEntriesRef())),
            storage: storageSnapshot
        };

        try {
            localStorage.setItem(key, JSON.stringify(payload));
        } catch (err) {
            const idx = readIndex();
            const oldest = idx.pop();
            if (oldest && oldest.key) {
                try { localStorage.removeItem(oldest.key); } catch (_) {}
                writeIndex(idx);
                try { localStorage.setItem(key, JSON.stringify(payload)); } catch (_) { return null; }
            } else {
                return null;
            }
        }

        const idx = readIndex().filter((item) => item && item.key !== key);
        idx.unshift({
            key,
            label: payload.label,
            reason,
            entriesCount: payload.entriesCount
        });

        while (idx.length > MAX_BACKUPS) {
            const removed = idx.pop();
            if (removed && removed.key) {
                try { localStorage.removeItem(removed.key); } catch (_) {}
            }
        }
        writeIndex(idx);

        if (typeof showToast === 'function') {
            showToast(`تم حفظ لقطة احتياطية مؤرّخة (${payload.label})`);
        }
        return payload;
    };

    window.listTiwalBackups = function () {
        return readIndex();
    };

    window.restoreTiwalBackup = function (key) {
        const idx = readIndex();
        const targetKey = key || (idx[0] && idx[0].key);
        if (!targetKey) return false;

        try {
            const raw = localStorage.getItem(targetKey);
            if (!raw) return false;
            const payload = JSON.parse(raw);

            if (Array.isArray(payload.entries)) {
                const targetArr = getEntriesRef();
                targetArr.length = 0;
                payload.entries.forEach((e) => targetArr.push(e));
                window.entries = targetArr;
                try { localStorage.setItem('quran_entries', JSON.stringify(targetArr)); } catch (_) {}
            }

            if (payload.storage && typeof payload.storage === 'object') {
                Object.keys(payload.storage).forEach((k) => {
                    localStorage.setItem(k, payload.storage[k]);
                });
            }

            if (typeof saveToLocalStorage === 'function') {
                try { saveToLocalStorage(); } catch (_) {}
            }
            if (typeof renderAll === 'function') {
                try { renderAll(); } catch (_) {}
            }
            if (typeof renderTiwalReviewGrid === 'function') {
                try { renderTiwalReviewGrid(); } catch (_) {}
            }
            if (typeof window.renderVerseErrorsSection === 'function') {
                try { window.renderVerseErrorsSection(); } catch (_) {}
            }
            if (typeof showToast === 'function') {
                showToast(`تم استرجاع اللقطة (${payload.label || targetKey})`);
            }
            return true;
        } catch (_) {
            return false;
        }
    };

    window.downloadTiwalBackup = function (key) {
        const idx = readIndex();
        const targetKey = key || (idx[0] && idx[0].key);
        if (!targetKey) return false;
        const raw = localStorage.getItem(targetKey);
        if (!raw) return false;

        const blob = new Blob([raw], { type: 'application/json;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${targetKey}.json`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        return true;
    };

    document.addEventListener('click', (e) => {
        const el = e.target && e.target.closest ? e.target.closest('button, [role="button"]') : null;
        if (!el) return;
        const txt = (el.textContent || '').trim();
        if (/بدء من جديد|إعادة ضبط|reset/i.test(txt)) {
            window.createTiwalDatedBackup('before_reset_click');
        }
    }, true);
})();

(() => {
    function mountRestoreBtn() {
        const resetBtn = Array.from(document.querySelectorAll('#smartSecTiwal button'))
            .find((b) => /بدء من جديد/.test((b.textContent || '').trim()));
        if (!resetBtn || !resetBtn.parentElement) return;
        if (resetBtn.parentElement.querySelector('[data-tiwal-restore-btn]')) return;

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.setAttribute('data-tiwal-restore-btn', '1');
        btn.textContent = '♻ استرجاع آخر نسخة';
        btn.className = 'px-3 py-1.5 rounded-lg border border-emerald-400/50 bg-emerald-500/15 text-emerald-200 hover:bg-emerald-400 hover:text-slate-950 text-xs font-bold transition';

        btn.addEventListener('click', () => {
            const list = typeof window.listTiwalBackups === 'function' ? window.listTiwalBackups() : [];
            if (!list.length) {
                if (typeof showToast === 'function') showToast('لا توجد نسخة احتياطية محفوظة');
                return;
            }
            const latest = list[0];
            const ok = confirm(`استرجاع آخر نسخة احتياطية (${latest.entriesCount} سجل)؟`);
            if (ok && typeof window.restoreTiwalBackup === 'function') {
                window.restoreTiwalBackup(latest.key);
            }
        });

        resetBtn.insertAdjacentElement('afterend', btn);
    }

    setTimeout(mountRestoreBtn, 300);
    const sec = document.getElementById('smartSecTiwal');
    if (sec && typeof MutationObserver === 'function') {
        new MutationObserver(mountRestoreBtn).observe(sec, { childList: true, subtree: true });
    }
})();

(() => {
    const JUMP_KEY = 'mutqinan_tiwal_active_jump_v1';
    const normDigits = (s) => String(s ?? '').replace(/[٠-٩]/g, (d) => '0123456789'['٠١٢٣٤٥٦٧٨٩'.indexOf(d)]);

    function refreshReaderBookmarkUI(surahNum, verseNum) {
        const fnNames = [
            'renderQuranBookmark',
            'updateBookmarkUI',
            'highlightBookmarkedAyah',
            'renderSurahVerses',
            'renderReader',
            'openQuranAt'
        ];
        for (const name of fnNames) {
            if (typeof window[name] === 'function') {
                try { window[name](Number(surahNum), Number(verseNum)); } catch (_) {}
            }
        }

        setTimeout(() => {
            window.dispatchEvent(new CustomEvent('quran:bookmark-updated', {
                detail: { surah: Number(surahNum), ayah: Number(verseNum) }
            }));
        }, 250);
    }

    function setExactQuranBookmark(surahNum, verseNum) {
        if (!surahNum || !verseNum) return;
        localStorage.setItem('quran_bookmark_surah', String(surahNum));
        localStorage.setItem('quran_bookmark_ayah', String(verseNum));
        localStorage.setItem('quran_last_surah', String(surahNum));
        refreshReaderBookmarkUI(surahNum, verseNum);
    }

    function parseJump(btn) {
        const card = btn.closest('div.bg-slate-950\\/90, div[class*="rounded-xl"]') || btn.parentElement;
        let text = (card?.textContent || '').replace(/\s+/g, ' ').trim();
        if (!/آية/.test(text)) {
            let cur = btn;
            for (let i = 0; i < 6 && cur; i++) {
                text = (cur.textContent || '').replace(/\s+/g, ' ').trim();
                if (/آية/.test(text) && /\d+\.\s*[^\s]+/.test(text)) break;
                cur = cur.parentElement;
            }
        }
        const nText = normDigits(text);
        const surahNum = Number((nText.match(/(\d+)\s*\./) || [])[1] || 0) || null;
        const range = nText.match(/آية\s*(\d+)\s*(?:←|->|-|إلى)\s*(\d+)/);
        return {
            surahNum,
            fromVerse: range ? Number(range[1]) : null,
            toVerse: range ? Number(range[2]) : null
        };
    }

    function syncFromButton(btn) {
        const meta = parseJump(btn);
        try { localStorage.setItem(JUMP_KEY, JSON.stringify(meta)); } catch (_) {}
        if (meta.surahNum && meta.toVerse) {
            setExactQuranBookmark(meta.surahNum, meta.toVerse);
        }
    }

    document.addEventListener('click', (e) => {
        const btn = e.target && e.target.closest ? e.target.closest('#smartSecTiwal button') : null;
        if (!btn) return;
        if (!/انتقال/.test((btn.textContent || '').trim())) return;
        syncFromButton(btn);
    }, true);
})();

/* إدارة سجل أخطاء المراجعة والآيات المحتاجة للتكرار */
(() => {
    const ERR_KEY = 'mutqinan_verse_errors_v1';
    const THR_KEY = 'mutqinan_verse_error_threshold_v1';
    let heavyOnly = false;

    function todayStr() {
        const d = new Date();
        return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    }

    function loadMap() {
        try {
            const raw = localStorage.getItem(ERR_KEY);
            const obj = raw ? JSON.parse(raw) : {};
            return obj && typeof obj === 'object' ? obj : {};
        } catch (_) {
            return {};
        }
    }

    function saveMap(map) {
        try { localStorage.setItem(ERR_KEY, JSON.stringify(map)); } catch (_) {}
    }

    function getThreshold() {
        try {
            const n = parseInt(localStorage.getItem(THR_KEY) || '3', 10);
            return Number.isFinite(n) && n >= 1 ? n : 3;
        } catch (_) {
            return 3;
        }
    }

    function esc(s) {
        return String(s || '').replace(/[&<>"']/g, (c) => ({
            '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
        }[c]));
    }

    function closeSmartExtrasIfOpen() {
        const closeFns = ['closeSmartExtrasModal', 'closeSmartExtras', 'toggleSmartExtrasModal'];
        for (const fn of closeFns) {
            if (typeof window[fn] === 'function') {
                try {
                    const modal = document.getElementById('smartExtrasModal');
                    if (fn === 'toggleSmartExtrasModal') {
                        if (modal && !modal.classList.contains('hidden')) window[fn]();
                    } else {
                        window[fn]();
                    }
                    return;
                } catch (_) {}
            }
        }
        const modal = document.getElementById('smartExtrasModal');
        if (modal && !modal.classList.contains('hidden')) {
            modal.classList.add('hidden');
        }
    }

    function notifyTiwalErrorSync() {
        if (typeof window.renderTiwalReviewGrid === 'function') {
            setTimeout(() => window.renderTiwalReviewGrid(), 20);
        }
    }

    window.jumpToErrorVerse = function (surahNum, surahName, verseNum) {
        const sNum = Number(surahNum) || 0;
        const vNum = Math.max(1, Number(verseNum) || 1);
        if (!sNum) return;

        const cleanName = String(surahName || '').replace(/^\d+\.\s*/, '').trim() || `سورة ${sNum}`;

        try {
            localStorage.setItem('quran_last_surah', String(sNum));
            localStorage.setItem('quran_bookmark_surah', String(sNum));
            localStorage.setItem('quran_bookmark_ayah', String(vNum));
        } catch (_) {}

        closeSmartExtrasIfOpen();

        if (typeof window.navigateToTiwalSurah === 'function') {
            window.navigateToTiwalSurah(cleanName, vNum, vNum);
            return;
        }

        const sel = document.getElementById('quranReaderSurahSelect');
        if (sel) {
            sel.value = String(sNum);
            sel.dispatchEvent(new Event('change', { bubbles: true }));
        }
    };

    window.setVerseErrorThreshold = function (val) {
        const n = Math.max(1, Math.min(50, parseInt(val, 10) || 3));
        try { localStorage.setItem(THR_KEY, String(n)); } catch (_) {}
        syncVerseErrorButtons();
        renderVerseErrorsSection();
        notifyTiwalErrorSync();
    };

    window.toggleVerseErrorsHeavyOnly = function () {
        heavyOnly = !heavyOnly;
        const btn = document.getElementById('verseErrorsHeavyOnlyBtn');
        if (btn) {
            btn.className = heavyOnly
                ? 'px-2.5 py-1.5 rounded-lg border border-rose-400 bg-rose-700 text-white font-bold transition'
                : 'px-2.5 py-1.5 rounded-lg border border-rose-500/40 bg-rose-950/60 text-rose-200 hover:bg-rose-900/70 transition';
        }
        renderVerseErrorsSection();
    };

    window.recordVerseError = function (surahNum, surahName, verseNum, delta = 1) {
        const sNum = Number(surahNum) || 0;
        const vNum = Number(verseNum) || 0;
        if (!sNum || !vNum) return;

        const cleanName = String(surahName || '').replace(/^\d+\.\s*/, '').trim() || `سورة ${sNum}`;
        const map = loadMap();
        const key = `${sNum}:${vNum}`;
        const cur = map[key] || {
            surahNum: sNum,
            surahName: cleanName,
            verse: vNum,
            count: 0,
            lastErrorDate: ''
        };

        cur.surahName = cleanName;
        cur.count = Math.max(0, (Number(cur.count) || 0) + Number(delta || 1));
        cur.lastErrorDate = todayStr();

        if (cur.count === 0) delete map[key];
        else map[key] = cur;

        saveMap(map);
        syncVerseErrorButtons(sNum);
        renderVerseErrorsSection();
        notifyTiwalErrorSync();
    };

    window.markVerseErrorFixed = function (key) {
        const map = loadMap();
        if (!map[key]) return;
        delete map[key];
        saveMap(map);
        syncVerseErrorButtons();
        renderVerseErrorsSection();
        notifyTiwalErrorSync();
    };

    window.clearAllVerseErrors = function () {
        if (!confirm('تصفير سجل أخطاء المراجعة بالكامل؟')) return;
        saveMap({});
        syncVerseErrorButtons();
        renderVerseErrorsSection();
        notifyTiwalErrorSync();
    };

    let selectedSurahNum = 'all';

    window.setVerseErrorsSurahFilter = function (surahVal) {
        selectedSurahNum = (!surahVal || surahVal === 'all') ? 'all' : String(Number(surahVal) || 'all');
        renderVerseErrorsSection();
        syncVerseErrorButtons();
    };

    function syncVerseErrorsSurahSelect(allRows) {
        const sel = document.getElementById('verseErrorsSurahFilter');
        if (!sel) return;

        const surahsMap = new Map();
        allRows.forEach((r) => {
            const sNum = Number(r.surahNum || 0);
            if (!sNum) return;
            const cleanName = String(r.surahName || '').replace(/^\d+\.\s*/, '').trim() || `سورة ${sNum}`;
            const cur = surahsMap.get(sNum) || { num: sNum, name: cleanName, count: 0 };
            cur.count += Number(r.count || 0);
            surahsMap.set(sNum, cur);
        });

        const sortedSurahs = Array.from(surahsMap.values()).sort((a, b) => a.num - b.num);
        if (selectedSurahNum !== 'all' && !surahsMap.has(Number(selectedSurahNum))) {
            selectedSurahNum = 'all';
        }

        sel.innerHTML = `<option value="all">كل السور (${allRows.length})</option>` + sortedSurahs.map((s) =>
            `<option value="${s.num}" ${String(s.num) === selectedSurahNum ? 'selected' : ''}>${s.num}. ${esc(s.name)} (${s.count})</option>`
        ).join('');
    }

    function syncVerseErrorButtons(targetSurahNum) {
        const map = loadMap();
        const thr = getThreshold();
        document.querySelectorAll('[data-error-verse]').forEach((btn) => {
            const sNum = Number(btn.getAttribute('data-error-surah') || 0);
            if (targetSurahNum && sNum && sNum !== Number(targetSurahNum)) return;
            const vNum = Number(btn.getAttribute('data-error-verse') || 0);
            const rec = map[`${sNum}:${vNum}`];
            const cnt = rec ? Number(rec.count || 0) : 0;
            const needsRepeat = cnt >= thr;

            btn.textContent = cnt > 0 ? `⚠️ ${cnt}` : '+ خطأ';
            btn.className = needsRepeat
                ? 'text-[10px] font-bold px-1.5 py-0.5 rounded bg-rose-950 text-rose-200 border border-rose-500/70'
                : cnt > 0
                    ? 'text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-800/90 text-rose-200 border border-rose-500/35'
                    : 'text-[10px] px-1.5 py-0.5 rounded bg-slate-900 text-slate-400 border border-slate-700/70 hover:text-rose-200';
        });

        const clearSurahBtn = document.getElementById('verseErrorsClearSurahBtn');
        if (clearSurahBtn) {
            clearSurahBtn.classList.toggle('hidden', selectedSurahNum === 'all');
        }
    }

    window.__renderVerseErrorsSection = renderVerseErrorsSection;
function renderVerseErrorsSection() {
        const thr = getThreshold();
        const thrInp = document.getElementById('verseErrorThresholdInput');
        if (thrInp && document.activeElement !== thrInp) thrInp.value = String(thr);

        const map = loadMap();
        const allRows = Object.entries(map)
            .map(([key, v]) => Object.assign({ key }, v))
            .filter((x) => Number(x.count || 0) > 0)
            .sort((a, b) => (b.count - a.count) || (a.surahNum - b.surahNum) || (a.verse - b.verse));

        syncVerseErrorsSurahSelect(allRows);

        const visibleRows = allRows.filter((r) => {
            if (heavyOnly && Number(r.count || 0) < thr) return false;
            if (selectedSurahNum !== 'all' && Number(r.surahNum) !== Number(selectedSurahNum)) return false;
            return true;
        });

        const totalErr = allRows.reduce((acc, r) => acc + Number(r.count || 0), 0);
        const heavyCount = allRows.filter((r) => Number(r.count || 0) >= thr).length;

        const summary = document.getElementById('verseErrorsSummaryBar');
        if (summary) {
            summary.innerHTML = `
                <div class="bg-slate-950/90 border border-slate-800 rounded-xl p-3 text-center">إجمالي الأخطاء: <strong class="text-rose-300">${totalErr}</strong></div>
                <div class="bg-slate-950/90 border border-slate-800 rounded-xl p-3 text-center">الآيات المسجلة: <strong class="text-slate-200">${allRows.length}</strong></div>
                <div class="bg-slate-950/90 border border-slate-800 rounded-xl p-3 text-center">تجاوزت الحد (${thr}): <strong class="text-rose-300">${heavyCount}</strong></div>
            `;
        }

        const tbody = document.getElementById('verseErrorsTableBody');
        if (!tbody) return;

        if (!visibleRows.length) {
            const emptyMsg = selectedSurahNum !== 'all'
                ? 'لا توجد أخطاء مطابقة للسورة المختارة.'
                : (heavyOnly ? 'لا توجد آيات تجاوزت حد التكرار حالياً.' : 'لا توجد أخطاء مسجلة حالياً.');
            tbody.innerHTML = `<tr><td colspan="5" class="py-6 text-center text-xs text-slate-400">${emptyMsg}</td></tr>`;
            return;
        }

        tbody.innerHTML = visibleRows.map((r) => {
            const heavy = Number(r.count || 0) >= thr;
            const cleanName = String(r.surahName || '').replace(/^\d+\.\s*/, '').trim() || `سورة ${r.surahNum}`;
            const safeName = esc(cleanName).replace(/'/g, "\\'");
            return `
                <tr class="border-b border-slate-800/80 text-xs">
                    <td class="py-2 px-3 font-bold text-white">${r.surahNum}. ${esc(cleanName)}</td>
                    <td class="py-2 px-3 text-cyan-300">آية ${r.verse}</td>
                    <td class="py-2 px-3 whitespace-nowrap">
                        <span class="px-2 py-0.5 rounded font-bold ${heavy ? 'bg-rose-950 text-rose-200 border border-rose-500/60' : 'bg-slate-800/90 text-slate-200 border border-slate-600/60'}">
                            ${r.count}${heavy ? ' · تكرار مطلوب' : ''}
                        </span>
                    </td>
                    <td class="py-2 px-3 text-slate-400 whitespace-nowrap">${esc(r.lastErrorDate || '—')}</td>
                    <td class="py-2 px-3 whitespace-nowrap">
                        <div class="flex flex-wrap items-center gap-1.5">
                            <button type="button" onclick="window.jumpToErrorVerse(${r.surahNum}, '${safeName}', ${r.verse});" class="px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-500/40">↗️ انتقال</button>
                            <button type="button" onclick="recordVerseError(${r.surahNum}, '${safeName}', ${r.verse}, 1)" class="px-2 py-0.5 rounded bg-slate-800 text-rose-200">+1</button>
                            <button type="button" onclick="markVerseErrorFixed('${esc(r.key)}')" class="px-2 py-0.5 rounded bg-sky-950 text-sky-200 border border-sky-500/40">✓ أُتقنت</button>
                        </div>
                    </td>
                </tr>
            `;
        }).join('');
    }

    window.syncVerseErrorButtons = syncVerseErrorButtons;
    window.renderVerseErrorsSection = renderVerseErrorsSection;
    syncVerseErrorButtons();
    renderVerseErrorsSection();
})();