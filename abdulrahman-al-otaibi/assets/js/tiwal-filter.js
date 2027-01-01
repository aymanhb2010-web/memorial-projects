window.tiwalStabilityFilter = window.tiwalStabilityFilter || 'all';
window.getTiwalStabilityKey = window.getTiwalStabilityKey || function (repeatCount) {
    const r = Number(repeatCount || 0);
    if (r >= 200) return 'master';
    if (r >= 150) return 'near';
    if (r >= 100) return 'firm';
    if (r >= 50) return 'mid';
    return 'start';
};
window.setTiwalStabilityFilter = window.setTiwalStabilityFilter || function (key) {
    window.tiwalStabilityFilter = key || 'all';
    document.querySelectorAll('#tiwalStabilityFilterBar [data-tiwal-stability]').forEach(btn => {
        const active = btn.getAttribute('data-tiwal-stability') === window.tiwalStabilityFilter;
        btn.style.outline = active ? '2px solid rgba(153, 246, 228, 0.85)' : 'none';
        btn.style.outlineOffset = active ? '1px' : '0px';
    });
    if (typeof renderTiwalReviewGrid === 'function') {
        renderTiwalReviewGrid();
    }
};

(function () {
    const TIWAL_STORAGE_KEY = 'mutqinan_tiwal_planner_v1';
    const TIWAL_DAYS_KEY = 'mutqinan_tiwal_days_v1';
    const TIWAL_DAYS_MODE_KEY = 'mutqinan_tiwal_days_mode_v1';
    const TIWAL_ORDER_MODE_KEY = 'mutqinan_tiwal_order_mode_v1';
    const TIWAL_GOAL_UNIT_KEY = 'mutqinan_tiwal_goal_unit_v1';
    const TIWAL_GOAL_VALUE_KEY = 'mutqinan_tiwal_goal_value_v1';
    const TIWAL_JUMP_KEY = 'mutqinan_tiwal_jump_v1';
    const TIWAL_ERROR_REVIEW_KEY = 'mutqinan_error_review_v1';
    const TOTAL_QURAN_VERSES = 6236;
    const TIWAL_FALLBACK_TOTALS = {
        1: 7, 2: 286, 3: 200, 4: 176, 5: 120, 6: 165, 7: 206, 8: 75
    };

    const TIWAL_GOAL_UNITS = {
        none:    { label: 'بدون هدف',   versesPerUnit: 0,                        step: 1,    min: 0,    max: 0,    defaultVal: 0,    placeholder: '—',          presets: [] },
        ayah:    { label: 'آيات',        versesPerUnit: 1,                        step: 50,   min: 1,    max: 6236, defaultVal: 1000, placeholder: 'مثال: 1000', presets: [200, 500, 1000, 1500, 2000] },
        page:    { label: 'صفحات',       versesPerUnit: TOTAL_QURAN_VERSES / 604, step: 5,    min: 1,    max: 604,  defaultVal: 20,   placeholder: 'مثال: 20',   presets: [10, 20, 40, 60, 100] },
        quarter: { label: 'أرباع حزب',  versesPerUnit: TOTAL_QURAN_VERSES / 240, step: 1,    min: 1,    max: 240,  defaultVal: 1,    placeholder: 'مثال: 4',    presets: [1, 2, 3, 4, 8] },
        hizb:    { label: 'أحزاب',       versesPerUnit: TOTAL_QURAN_VERSES / 60,  step: 0.25, min: 0.25, max: 60,   defaultVal: 0.25, placeholder: 'مثال: 0.5',  presets: [0.25, 0.5, 0.75, 1, 1.5, 2, 3] },
        juz:     { label: 'أجزاء',       versesPerUnit: TOTAL_QURAN_VERSES / 30,  step: 0.5,  min: 0.5,  max: 30,   defaultVal: 1,    placeholder: 'مثال: 5',    presets: [0.5, 1, 2, 3, 5] }
    };

    const TIWAL_HIZB_LABELS = {
        0.25: 'ربع حزب',
        0.5:  'نصف حزب',
        0.75: 'ثلاثة أرباع',
        1:    'حزب كامل',
        1.5:  'حزب ونصف',
        2:    'حزبان',
        3:    '3 أحزاب'
    };

    function getTiwalOrderMode() {
        try {
            return localStorage.getItem(TIWAL_ORDER_MODE_KEY) === 'sequential' ? 'sequential' : 'random';
        } catch (_) {
            return 'random';
        }
    }

    function reshufflePlannerKeys(state, keysList) {
        const nextState = Object.assign({}, state || {});
        const targets = Array.isArray(keysList) && keysList.length
            ? keysList
            : Object.keys(nextState).filter(k => /^surah_\d+$/.test(k));
        targets.forEach((k) => {
            const cur = Object.assign(
                { note: '', anchorVerse: 0, anchorDate: '', baselineDate: '' },
                nextState[k] || {}
            );
            cur.orderShuffleKey = Math.random();
            nextState[k] = cur;
        });
        return nextState;
    }

    window.toggleTiwalOrderMode = function () {
        const next = getTiwalOrderMode() === 'random' ? 'sequential' : 'random';
        try { localStorage.setItem(TIWAL_ORDER_MODE_KEY, next); } catch (_) {}
        if (next === 'random') {
            const st = reshufflePlannerKeys(loadTiwalState());
            saveTiwalState(st);
        }
        renderTiwalReviewGrid();
    };

    function buildShuffledTiwalChunks(totalVerses, thresholdDays) {
        const pace = Math.max(1, Math.ceil(totalVerses / Math.max(1, thresholdDays)));
        const chunks = [];
        for (let start = 1; start <= totalVerses; start += pace) {
            chunks.push({
                from: start,
                to: Math.min(totalVerses, start + pace - 1),
                done: false
            });
        }
        /* TIWAL-DETERMINISTIC-SHUFFLE-V66 */
        let __seed = (totalVerses * 2654435761 + thresholdDays * 97) >>> 0;
        const __seededRand = () => {
            __seed = (__seed * 1664525 + 1013904223) >>> 0;
            return __seed / 4294967296;
        };
        for (let i = chunks.length - 1; i > 0; i--) {
            const j = Math.floor(__seededRand() * (i + 1));
            [chunks[i], chunks[j]] = [chunks[j], chunks[i]];
        }
        return chunks;
    }

    function shuffleArrayInPlace(arr) {
        for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        return arr;
    }

    function normalizeChunkQueue(queue, totalVerses, thresholdDays, options = {}) {
        const pace = Math.max(1, Math.ceil(totalVerses / Math.max(1, thresholdDays)));
        const {
            allChunksDone = false,
            lastCompletedAt = '',
            today = ''
        } = options || {};

        if (allChunksDone && lastCompletedAt && today && lastCompletedAt < today) {
            return buildShuffledTiwalChunks(totalVerses, thresholdDays);
        }

        if (!Array.isArray(queue) || !queue.length) {
            return buildShuffledTiwalChunks(totalVerses, thresholdDays);
        }

        const valid = queue
            .map(c => ({
                from: Math.max(1, Math.min(totalVerses, parseInt(c && c.from, 10) || 1)),
                to: Math.max(1, Math.min(totalVerses, parseInt(c && c.to, 10) || totalVerses)),
                done: Boolean(c && c.done)
            }))
            .filter(c => c.to >= c.from);

        const expectedCount = Math.ceil(totalVerses / pace);
        if (valid.length !== expectedCount) {
            return buildShuffledTiwalChunks(totalVerses, thresholdDays);
        }

        return valid;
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

    function loadTiwalErrorReviewState() {
        try {
            const raw = localStorage.getItem(TIWAL_ERROR_REVIEW_KEY);
            const obj = raw ? JSON.parse(raw) : {};
            return obj && typeof obj === 'object' ? obj : {};
        } catch (_) {
            return {};
        }
    }

    function saveTiwalErrorReviewState(state) {
        try { localStorage.setItem(TIWAL_ERROR_REVIEW_KEY, JSON.stringify(state)); } catch (_) {}
    }

    function getVerseErrorsMapBySurahNum(todayStr) {
        const map = new Map();
        let rawMap = {};
        try {
            const parsed = JSON.parse(localStorage.getItem('mutqinan_verse_errors_v1') || '{}');
            if (parsed && typeof parsed === 'object') rawMap = parsed;
        } catch (_) {}

        let threshold = 3;
        try {
            const t = parseInt(localStorage.getItem('mutqinan_verse_error_threshold_v1') || '3', 10);
            if (Number.isFinite(t) && t >= 1) threshold = t;
        } catch (_) {}

        const reviewState = loadTiwalErrorReviewState();

        Object.entries(rawMap).forEach(([key, rec]) => {
            if (!rec || Number(rec.count || 0) <= 0) return;
            const sNum = Number(rec.surahNum || String(key).split(':')[0] || 0);
            const vNum = Number(rec.verse || String(key).split(':')[1] || 0);
            if (!sNum || !vNum) return;

            const reviewKey = `${sNum}:${vNum}`;
            if (reviewState[reviewKey]?.lastReviewedDate === todayStr) return;

            const count = Number(rec.count || 0);
            const isHeavy = count >= threshold;
            if (!map.has(sNum)) {
                map.set(sNum, { items: [], heavyCount: 0, totalErrors: 0 });
            }
            const entry = map.get(sNum);
            entry.items.push({ key: reviewKey, verse: vNum, count, isHeavy, lastErrorDate: rec.lastErrorDate || '' });
            entry.totalErrors += count;
            if (isHeavy) entry.heavyCount += 1;
        });

        map.forEach((entry) => {
            entry.items.sort((a, b) => (b.count - a.count) || (a.verse - b.verse));
        });

        return { map, threshold };
    }

    window.markTiwalSurahErrorsReviewedToday = function (surahNum, versesCsv) {
        const sNum = Number(surahNum) || 0;
        if (!sNum) return;
        const today = getTodayDateStr();
        const state = loadTiwalErrorReviewState();
        String(versesCsv || '')
            .split(',')
            .map((x) => parseInt(x.trim(), 10))
            .filter((v) => Number.isFinite(v) && v > 0)
            .forEach((v) => {
                state[`${sNum}:${v}`] = { lastReviewedDate: today };
            });
        saveTiwalErrorReviewState(state);
        if (typeof renderTiwalReviewGrid === 'function') renderTiwalReviewGrid();
        showToastSafe('تم تعليم أخطاء السورة كمُراجعة لليوم');
    };

    function sanitizeTiwalGoalValue(unit, val) {
        const cfg = TIWAL_GOAL_UNITS[unit];
        if (!cfg || unit === 'none') return 0;
        const n = parseFloat(val);
        if (!Number.isFinite(n) || n <= 0) return cfg.defaultVal;
        if (cfg.max > 0 && n > cfg.max) return cfg.defaultVal;
        return Math.max(cfg.min, n);
    }

    let isTiwalGoalSelectInteracting = false;
    let pendingTiwalRender = false;
    let tiwalReleaseTimer = null;

    function bindTiwalGoalInteractionGuards() {
        const sel = document.getElementById('tiwalGoalUnitSelect');
        const presetSel = document.getElementById('tiwalGoalPresetSelect');
        const inp = document.getElementById('tiwalGoalValueInput');

        [sel, presetSel, inp].forEach((el) => {
            if (!el || el.dataset.tiwalGuardBound) return;
            el.dataset.tiwalGuardBound = '1';

            const markActive = () => {
                if (tiwalReleaseTimer) {
                    clearTimeout(tiwalReleaseTimer);
                    tiwalReleaseTimer = null;
                }
                isTiwalGoalSelectInteracting = true;
            };

            const releaseActive = () => {
                if (tiwalReleaseTimer) clearTimeout(tiwalReleaseTimer);
                tiwalReleaseTimer = setTimeout(() => {
                    isTiwalGoalSelectInteracting = false;
                    tiwalReleaseTimer = null;
                    if (pendingTiwalRender) {
                        pendingTiwalRender = false;
                        renderTiwalReviewGrid();
                    }
                }, 150);
            };

            el.addEventListener('pointerdown', markActive);
            el.addEventListener('mousedown', markActive);
            el.addEventListener('focus', markActive);
            el.addEventListener('blur', releaseActive);
            el.addEventListener('change', releaseActive);
        });
    }

    function getTiwalGoalUnit() {
        try {
            const u = localStorage.getItem(TIWAL_GOAL_UNIT_KEY) || 'none';
            return Object.prototype.hasOwnProperty.call(TIWAL_GOAL_UNITS, u) ? u : 'none';
        } catch (e) {
            return 'none';
        }
    }

    function getTiwalGoalValue(unit) {
        const cfg = TIWAL_GOAL_UNITS[unit] || TIWAL_GOAL_UNITS.none;
        if (unit === 'none') return 0;
        try {
            const raw = localStorage.getItem(TIWAL_GOAL_VALUE_KEY) || '';
            if (raw !== '') {
                return sanitizeTiwalGoalValue(unit, raw);
            }
        } catch (e) {}
        return cfg.defaultVal;
    }

    function formatGoalNumber(num, unit) {
        if (!Number.isFinite(num)) return '0';
        if (unit === 'ayah') return String(Math.round(num));
        const rounded = Math.round(num * 100) / 100;
        return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(2).replace(/\.?0+$/, '');
    }

    window.setTiwalGoalUnit = function (unit) {
        const safeUnit = Object.prototype.hasOwnProperty.call(TIWAL_GOAL_UNITS, unit) ? unit : 'none';
        const cfg = TIWAL_GOAL_UNITS[safeUnit];
        try {
            localStorage.setItem(TIWAL_GOAL_UNIT_KEY, safeUnit);
            if (safeUnit !== 'none') {
                localStorage.setItem(TIWAL_GOAL_VALUE_KEY, String(cfg.defaultVal));
            }
        } catch (e) {}
        isTiwalGoalSelectInteracting = false;
        pendingTiwalRender = false;
        renderTiwalReviewGrid();
    };

    window.setTiwalGoalValue = function (val) {
        const unit = getTiwalGoalUnit();
        if (unit === 'none') return;
        if (val === '__custom__') {
            const inp = document.getElementById('tiwalGoalValueInput');
            if (inp) inp.focus();
            return;
        }
        const cfg = TIWAL_GOAL_UNITS[unit];
        const parsed = parseFloat(val);
        if (!Number.isFinite(parsed) || parsed <= 0) return;
        const clamped = sanitizeTiwalGoalValue(unit, Math.max(cfg.min, parsed));
        try {
            localStorage.setItem(TIWAL_GOAL_VALUE_KEY, String(clamped));
        } catch (e) {}
        const inp = document.getElementById('tiwalGoalValueInput');
        if (inp && document.activeElement !== inp) inp.value = String(clamped);
        renderTiwalGoalProgressOnly();
    };

    function showToastSafe(message) {
        if (typeof showToast === 'function') {
            try { showToast(message); return; } catch (_) {}
        }
        if (typeof window.showToast === 'function') {
            try { window.showToast(message); return; } catch (_) {}
        }
    }

    function clearPendingTiwalJump() {
        window.__tiwalPendingJump = null;
        try { localStorage.removeItem(TIWAL_JUMP_KEY); } catch (_) {}
    }

    function getScrollableAncestor(el) {
        let cur = el ? el.parentElement : null;
        while (cur && cur !== document.body) {
            const st = window.getComputedStyle(cur);
            const oy = st.overflowY;
            if ((oy === 'auto' || oy === 'scroll' || oy === 'overlay') && cur.scrollHeight > cur.clientHeight + 20) {
                return cur;
            }
            cur = cur.parentElement;
        }
        return document.getElementById('quranReaderContainer') || document.getElementById('quranModal');
    }

    function scrollAyahCenter(el) {
        if (!el) return;
        const scroller = getScrollableAncestor(el);
        if (scroller) {
            const elRect = el.getBoundingClientRect();
            const sRect = scroller.getBoundingClientRect();
            const top = scroller.scrollTop + (elRect.top - sRect.top) - (sRect.height * 0.42);
            scroller.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
        } else {
            el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        el.classList.add('ring-2', 'ring-emerald-400', 'bg-emerald-950/60', 'rounded-lg', 'px-1');
        setTimeout(() => {
            el.classList.remove('ring-2', 'ring-emerald-400', 'bg-emerald-950/60', 'rounded-lg', 'px-1');
        }, 3200);
    }

    function jumpToAyahWhenReady(surahName, verseNum) {
        const targetIdx = Math.max(0, (parseInt(verseNum, 10) || 1) - 1);
        const content = document.getElementById('quranReaderContent') || document.getElementById('quranModal');
        let attempts = 0;
        let lastHeight = 0;
        let settledTicks = 0;
        let observer = null;
        let done = false;

        const stop = (found) => {
            if (done) return;
            done = true;
            if (observer) observer.disconnect();
            clearInterval(timer);
            clearPendingTiwalJump();
            if (found) {
                showToastSafe(`الانتقال إلى ${surahName} — آية ${verseNum}`);
            } else {
                const container = document.getElementById('quranReaderContainer');
                if (container) container.scrollTo({ top: 0, behavior: 'smooth' });
            }
        };

        const runCheck = () => {
            if (done) return;
            attempts += 1;
            const el = document.getElementById(`ayah-text-${targetIdx}`)
                || document.querySelector(`[data-ayah-num="${verseNum}"], [data-ayah="${verseNum}"], [data-verse="${verseNum}"]`)
                || document.querySelector(`[onclick*="playAyahByIndex(${targetIdx})"]`);

            if (el) {
                const h = content ? content.scrollHeight : document.body.scrollHeight;
                if (h === lastHeight) {
                    settledTicks += 1;
                } else {
                    lastHeight = h;
                    settledTicks = 0;
                }

                if (settledTicks === 1 || settledTicks === 3) {
                    scrollAyahCenter(el);
                }
                if (settledTicks >= 4 || attempts >= 60) {
                    scrollAyahCenter(el);
                    stop(true);
                }
                return;
            }

            if (attempts >= 60) {
                stop(false);
            }
        };

        if (content && typeof MutationObserver === 'function') {
            observer = new MutationObserver(() => {
                settledTicks = 0;
            });
            observer.observe(content, { childList: true, subtree: true });
        }

        const timer = setInterval(runCheck, 200);
        setTimeout(runCheck, 80);
    }

    window.navigateToTiwalSurah = function (surahName, fromVerse, toVerse) {
        const listData = (typeof surahsData !== 'undefined' && Array.isArray(surahsData))
            ? surahsData
            : (Array.isArray(window.surahsData) ? window.surahsData : []);
        const sIdx = listData.findIndex((s) => s && s.name === surahName);
        const surahObj = sIdx >= 0 ? listData[sIdx] : null;
        const surahNum = surahObj ? Number(surahObj.number || surahObj.num || surahObj.id || (sIdx + 1)) : 0;
        const safeFrom = Math.max(1, parseInt(fromVerse, 10) || 1);
        const safeTo = Math.max(safeFrom, parseInt(toVerse, 10) || safeFrom);

        const payload = { surahNum, surahName, fromVerse: safeFrom, toVerse: safeTo, at: Date.now() };
        window.__tiwalPendingJump = payload;
        try { localStorage.setItem(TIWAL_JUMP_KEY, JSON.stringify(payload)); } catch (_) {}

        /* TIWAL-AUTOFILL-QUICK-ENTRY-V66 */
        const fillMainAndQuickEntry = () => {
            try {
                // 1) نموذج الإنجاز في الرئيسية
                if (typeof selectEntryTypePill === 'function') {
                    selectEntryTypePill('مراجعة');
                } else {
                    const typeEl = document.getElementById('entryType');
                    if (typeEl) typeEl.value = 'مراجعة';
                }
                const surahSel = document.getElementById('entrySurah');
                if (surahSel) {
                    let matchedVal = null;
                    for (let i = 0; i < surahSel.options.length; i++) {
                        const opt = surahSel.options[i];
                        const txt = (opt.textContent || '').trim();
                        if (opt.value === surahName || (surahNum && String(opt.value) === String(surahNum)) || txt === surahName || txt.includes(surahName)) {
                            matchedVal = opt.value;
                            break;
                        }
                    }
                    if (matchedVal !== null) {
                        surahSel.value = matchedVal;
                        surahSel.dispatchEvent(new Event('change', { bubbles: true }));
                    }
                }
                const fromEl = document.getElementById('entryFrom');
                const toEl = document.getElementById('entryTo');
                if (fromEl) {
                    fromEl.value = String(safeFrom);
                    fromEl.dispatchEvent(new Event('input', { bubbles: true }));
                    fromEl.dispatchEvent(new Event('change', { bubbles: true }));
                }
                if (toEl) {
                    toEl.value = String(safeTo);
                    toEl.dispatchEvent(new Event('input', { bubbles: true }));
                    toEl.dispatchEvent(new Event('change', { bubbles: true }));
                }

                // 2) شريط التسجيل السريع داخل المصحف
                const qTypeBtn = document.querySelector('#quickEntryTypePills [data-type="مراجعة"]');
                if (qTypeBtn) {
                    qTypeBtn.click();
                } else {
                    const qTypeEl = document.getElementById('quickEntryType');
                    if (qTypeEl) qTypeEl.value = 'مراجعة';
                }
                const qFromEl = document.getElementById('quickEntryFrom');
                const qToEl = document.getElementById('quickEntryTo');
                if (qFromEl) {
                    qFromEl.value = String(safeFrom);
                    qFromEl.dispatchEvent(new Event('input', { bubbles: true }));
                    qFromEl.dispatchEvent(new Event('change', { bubbles: true }));
                }
                if (qToEl) {
                    qToEl.value = String(safeTo);
                    qToEl.dispatchEvent(new Event('input', { bubbles: true }));
                    qToEl.dispatchEvent(new Event('change', { bubbles: true }));
                }
            } catch (_) {}
        };
        fillMainAndQuickEntry();
        [150, 450, 900].forEach((ms) => {
            setTimeout(() => {
                if (window.__tiwalPendingJump && window.__tiwalPendingJump.at === payload.at) {
                    fillMainAndQuickEntry();
                }
            }, ms);
        });

        const addonsModal = document.getElementById('smartAddonsModal');
        if (addonsModal && !addonsModal.classList.contains('hidden') && typeof window.toggleSmartAddonsModal === 'function') {
            try { window.toggleSmartAddonsModal(); } catch (_) {}
        }

        const quranModal = document.getElementById('quranModal');
        if (quranModal && quranModal.classList.contains('hidden') && typeof window.toggleQuranModal === 'function') {
            try { window.toggleQuranModal(); } catch (_) {}
        }

        const sel = document.getElementById('quranReaderSurahSelect');
        if (sel && surahNum > 0) {
            sel.value = String(surahNum);
            sel.dispatchEvent(new Event('change', { bubbles: true }));
        }

        jumpToAyahWhenReady(surahName, safeFrom);
    };

    function computeTodayDoneVersesFromEntries(allEntries, todayStr) {
        const bySurahDateSet = new Map();
        let total = 0;

        (allEntries || []).forEach((e) => {
            if (!e || e.date !== todayStr) return;
            if (e.type !== 'مراجعة' && e.type !== 'حفظ' && e.type !== 'قراءة') return;

            const listData = (typeof surahsData !== 'undefined' && Array.isArray(surahsData))
                ? surahsData
                : (Array.isArray(window.surahsData) ? window.surahsData : []);
            const sObj = listData.find((s) => s.name === e.surah);
            const totalVerses = sObj ? Number(sObj.total || sObj.verses || 1) : TOTAL_QURAN_VERSES;

            const rawFrom = parseInt(e.from ?? e.startVerse, 10);
            const rawTo = parseInt(e.to ?? e.endVerse, 10);
            if (!isNaN(rawFrom) && !isNaN(rawTo)) {
                const lo = Math.max(1, Math.min(rawFrom, rawTo));
                const hi = Math.min(totalVerses, Math.max(rawFrom, rawTo));
                const key = `${e.type}__${e.surah || 'عام'}`;
                if (!bySurahDateSet.has(key)) bySurahDateSet.set(key, new Set());
                const set = bySurahDateSet.get(key);
                for (let v = lo; v <= hi; v++) set.add(v);
            } else {
                const c = typeof getEntryCount === 'function' ? Number(getEntryCount(e)) : Number(e.count);
                if (Number.isFinite(c) && c > 0) total += Math.abs(c);
            }
        });

        bySurahDateSet.forEach((set) => {
            total += set.size;
        });

        return total;
    }

    window.__renderTiwalGoalProgressOnly = renderTiwalGoalProgressOnly;
function renderTiwalGoalProgressOnly() {
        const goalBox = document.getElementById('tiwalGoalProgressBar');
        if (!goalBox) return;

        const unit = getTiwalGoalUnit();
        if (unit === 'none') {
            goalBox.classList.add('hidden');
            goalBox.innerHTML = '';
            return;
        }

        const cfg = TIWAL_GOAL_UNITS[unit];
        const targetUnits = getTiwalGoalValue(unit);
        const allEntries = getEntriesRef();
        const todayVerses = computeTodayDoneVersesFromEntries(allEntries, getTodayDateStr());
        const doneUnits = todayVerses / cfg.versesPerUnit;
        const remainingUnits = Math.max(0, targetUnits - doneUnits);
        const pct = Math.min(100, Math.round((doneUnits / Math.max(0.0001, targetUnits)) * 100));
        const isDone = remainingUnits <= 0.0001;

        goalBox.classList.remove('hidden');
        goalBox.innerHTML = `
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span class="font-bold text-slate-200">
                    🎯 هدف اليوم (${cfg.label}): <strong class="text-cyan-300">${formatGoalNumber(targetUnits, unit)}</strong>
                </span>
                <span class="font-bold ${isDone ? 'text-emerald-300' : 'text-amber-300'}">
                    ${isDone
                        ? `✅ اكتمل الهدف (${formatGoalNumber(doneUnits, unit)} ${cfg.label})`
                        : `منجز اليوم: ${formatGoalNumber(doneUnits, unit)} ${cfg.label} • متبقي: ${formatGoalNumber(remainingUnits, unit)} ${cfg.label}`}
                </span>
                <span class="text-[11px] text-slate-400">${pct}% (${todayVerses} آية)</span>
            </div>
            <div class="w-full bg-slate-900 h-2 rounded-full overflow-hidden border border-slate-800">
                <div class="h-full transition-all duration-500 ${isDone ? 'bg-emerald-500' : 'bg-cyan-500'}" style="width: ${pct}%"></div>
            </div>
        `;
    }

    function getTodayDateStr() {
        const d = new Date();
        const yyyy = d.getFullYear();
        const mm = String(d.getMonth() + 1).padStart(2, '0');
        const dd = String(d.getDate()).padStart(2, '0');
        return `${yyyy}-${mm}-${dd}`;
    }

    function maxDateStr(a, b) {
        if (!a) return b || '';
        if (!b) return a || '';
        return a >= b ? a : b;
    }

    function formatArabicDays(days, options = {}) {
        const n = Math.max(0, Math.abs(parseInt(days, 10) || 0));
        if (typeof formatArabicDaysPhrase === 'function' && !options.singleAsOneWord) {
            return formatArabicDaysPhrase(n);
        }
        if (n === 1) return options.singleAsOneWord ? 'يوم واحد' : 'يوم';
        if (n === 2) return 'يومان';
        if (n >= 3 && n <= 10) return `${n} أيام`;
        return `${n} يوماً`;
    }

    function formatArabicDaysCountOnly(days) {
        const n = Math.max(0, Math.abs(parseInt(days, 10) || 0));
        if (n === 1) return 'يوم';
        if (n === 2) return 'يومان';
        if (n >= 3 && n <= 10) return `${n} أيام`;
        return `${n} يوماً`;
    }

    function formatArabicDaysParen(days) {
        const n = Math.max(0, Math.abs(parseInt(days, 10) || 0));
        if (n === 1) return '(يوم)';
        if (n === 2) return '(يومان)';
        if (n >= 3 && n <= 10) return `(${n} أيام)`;
        return `(${n} يوماً)`;
    }

    function pad2(n) {
        return String(Math.max(0, Math.floor(n))).padStart(2, '0');
    }

    function parseDeadlineMs(dateStr, thresholdDays) {
        if (!dateStr) return null;
        const parts = String(dateStr).split('-').map(Number);
        if (parts.length !== 3 || parts.some(isNaN)) return null;
        const deadline = new Date(parts[0], parts[1] - 1, parts[2] + thresholdDays, 0, 0, 0, 0);
        return isNaN(deadline.getTime()) ? null : deadline.getTime();
    }

    function formatLiveCountdown(deadlineMs, isAlertMode) {
        if (deadlineMs === null || !Number.isFinite(deadlineMs)) {
            return {
                html: '<span class="inline-flex items-center justify-center gap-1.5"><span dir="ltr" class="font-mono tabular-nums">--:--:--</span><span dir="rtl">(0 يوم)</span></span>',
                className: 'text-red-300 font-bold',
                boxClass: 'bg-red-950/75 border-red-500/40'
            };
        }

        const diffMs = deadlineMs - Date.now();
        const absSec = Math.max(0, Math.floor(Math.abs(diffMs) / 1000));

        const days = Math.floor(absSec / 86400);
        const hours = Math.floor((absSec % 86400) / 3600);
        const mins = Math.floor((absSec % 3600) / 60);
        const secs = absSec % 60;

        const clock = `${pad2(hours)}:${pad2(mins)}:${pad2(secs)}`;
        const dayParen = formatArabicDaysParen(days);
        const content = `<span class="inline-flex items-center justify-center gap-1.5"><span dir="ltr" class="font-mono tabular-nums">${clock}</span><span dir="rtl">${dayParen}</span></span>`;

        if (isAlertMode) {
            return {
                html: content,
                className: 'text-red-500 font-bold',
                boxClass: 'bg-slate-900/90 border-red-500/50'
            };
        }

        return {
            html: content,
            className: 'text-red-500 font-bold',
            boxClass: 'bg-slate-900/90 border-red-500/50'
        };
    }

    function getTiwalDaysMode() {
        try {
            return localStorage.getItem(TIWAL_DAYS_MODE_KEY) === 'independent' ? 'independent' : 'linked';
        } catch (e) {
            return 'linked';
        }
    }

    function getMutafallitDaysValue() {
        if (typeof getMutafallitThresholdDays === 'function') {
            const v = parseInt(getMutafallitThresholdDays(), 10);
            if (!isNaN(v) && v >= 1) return v;
        }
        const inp = document.getElementById('mutafallitDaysInput');
        if (inp) {
            const v = parseInt(inp.value, 10);
            if (!isNaN(v) && v >= 1) return v;
        }
        return 7;
    }

    function getThresholdDaysSafe() {
        if (getTiwalDaysMode() === 'independent') {
            try {
                const saved = parseInt(localStorage.getItem(TIWAL_DAYS_KEY) || '', 10);
                if (!isNaN(saved) && saved >= 1) return saved;
            } catch (e) {}
        }
        return getMutafallitDaysValue();
    }

    window.setTiwalIndependentDays = function (val) {
        const n = parseInt(val, 10);
        if (isNaN(n) || n < 1) return;
        try {
            localStorage.setItem(TIWAL_DAYS_MODE_KEY, 'independent');
            localStorage.setItem(TIWAL_DAYS_KEY, String(n));
        } catch (e) {}
        renderTiwalReviewGrid();
    };

    window.toggleTiwalDaysMode = function () {
        const currentMode = getTiwalDaysMode();
        const nextMode = currentMode === 'independent' ? 'linked' : 'independent';
        try {
            if (nextMode === 'independent') {
                const existing = parseInt(localStorage.getItem(TIWAL_DAYS_KEY) || '', 10);
                if (isNaN(existing) || existing < 1) {
                    localStorage.setItem(TIWAL_DAYS_KEY, String(getMutafallitDaysValue()));
                }
            }
            localStorage.setItem(TIWAL_DAYS_MODE_KEY, nextMode);
        } catch (e) {}
        renderTiwalReviewGrid();
    };

    function computeDaysAgoSafe(dateStr) {
        if (!dateStr) return null;
        if (typeof getLocalTodayMidnightMs === 'function' && typeof parseLocalDateMidnightMs === 'function') {
            const nowMs = getLocalTodayMidnightMs();
            const lastMs = parseLocalDateMidnightMs(dateStr);
            if (!isNaN(nowMs) && !isNaN(lastMs)) {
                return Math.max(0, Math.floor((nowMs - lastMs) / (1000 * 60 * 60 * 24)));
            }
        }
        const parsed = new Date(`${dateStr}T00:00:00`);
        if (isNaN(parsed.getTime())) return null;
        const now = new Date();
        const todayMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
        return Math.max(0, Math.floor((todayMidnight - parsed.getTime()) / (1000 * 60 * 60 * 24)));
    }

    function computeCoveredVersesInRange(verseSet, startVerse, endVerse) {
        if (endVerse < startVerse) return 0;
        let count = 0;
        for (let v = startVerse; v <= endVerse; v++) {
            if (verseSet.has(v)) count++;
        }
        return count;
    }

    function computeSurahsRepeatStatsFromEntries(listData, allEntries) {
        const repeatBySurahNum = {};
        let totalSurahRepeats = 0;

        listData.forEach((s, idx) => {
            const surahNum = Number(s.number || s.num || s.id || (idx + 1));
            const totalVerses = Number(s.total || s.verses || TIWAL_FALLBACK_TOTALS[surahNum] || 1);

            const byDateSet = new Map();
            let cumulativeVerses = 0;
            let fullCompletions = 0;

            allEntries.forEach((e) => {
                if (!e || e.surah !== s.name) return;
                if (e.type !== 'حفظ' && e.type !== 'مراجعة') return;
                const fromV = Math.max(1, parseInt(e.from || e.startVerse || 1, 10) || 1);
                const toV = Math.min(totalVerses, parseInt(e.to || e.endVerse || totalVerses, 10) || totalVerses);
                const span = Math.max(0, toV - fromV + 1);

                cumulativeVerses += span;

                if (e.type === 'مراجعة') {
                    const key = e.date || 'no-date';
                    if (!byDateSet.has(key)) byDateSet.set(key, new Set());
                    const set = byDateSet.get(key);
                    for (let v = fromV; v <= toV; v++) set.add(v);
                }
            });

            byDateSet.forEach((set) => {
                if (set.size >= totalVerses) fullCompletions++;
            });

            const estimatedFromCum = Math.floor(cumulativeVerses / totalVerses);
            const repeats = Math.max(fullCompletions, estimatedFromCum);

            repeatBySurahNum[surahNum] = repeats;
            totalSurahRepeats += repeats;
        });

        const counts114 = [];
        for (let n = 1; n <= 114; n++) {
            counts114.push(repeatBySurahNum[n] || 0);
        }
        const fullQuranKhatmas = listData.length >= 114 ? Math.min(...counts114) : 0;

        return {
            repeatBySurahNum,
            totalSurahRepeats,
            fullQuranKhatmas
        };
    }

    function getCompletedSurahs() {
        const listData = (typeof surahsData !== 'undefined' && Array.isArray(surahsData))
            ? surahsData
            : (Array.isArray(window.surahsData) ? window.surahsData : []);
        const allEntries = getEntriesRef();
        const today = getTodayDateStr();
        const repeatStats = computeSurahsRepeatStatsFromEntries(listData, allEntries);
        const result = [];

        listData.forEach((s, idx) => {
            const surahNum = Number(s.number || s.num || s.id || (idx + 1));
            const totalVerses = Number(s.total || s.verses || TIWAL_FALLBACK_TOTALS[surahNum] || 1);
            const hifzSet = new Set();
            const hifzReviewSet = new Set();
            const todayReviewSet = new Set();
            const reviewDates = new Set();

            let lastEntryDate = '';
            let lastReviewDate = '';
            let reviewedTodayInEntries = false;
            let todayMaxReviewedVerse = 0;
            let latestDayMaxReviewedVerse = 0;
            let lastReviewFrom = 0;
            let lastReviewTo = 0;

            allEntries.forEach((e) => {
                if (!e || e.surah !== s.name) return;
                if (e.date && (!lastEntryDate || e.date > lastEntryDate)) {
                    lastEntryDate = e.date;
                }
                if (e.type !== 'حفظ' && e.type !== 'مراجعة') return;
                const fromV = Math.max(1, parseInt(e.from || e.startVerse || 1, 10) || 1);
                const toV = Math.min(totalVerses, parseInt(e.to || e.endVerse || totalVerses, 10) || totalVerses);

                for (let i = fromV; i <= toV; i++) {
                    if (e.type === 'حفظ') {
                        hifzSet.add(i);
                    }
                    hifzReviewSet.add(i);
                }

                if (e.type === 'مراجعة') {
                    if (e.date) reviewDates.add(e.date);
                    if (e.date && (!lastReviewDate || e.date >= lastReviewDate)) {
                        lastReviewDate = e.date;
                        lastReviewFrom = fromV;
                        lastReviewTo = toV;
                    }
                    if (e.date === today) {
                        reviewedTodayInEntries = true;
                        if (toV > todayMaxReviewedVerse) {
                            todayMaxReviewedVerse = toV;
                        }
                        for (let i = fromV; i <= toV; i++) {
                            todayReviewSet.add(i);
                        }
                    }
                }
            });

            if (lastReviewDate) {
                allEntries.forEach((e) => {
                    if (!e || e.surah !== s.name || e.type !== 'مراجعة' || e.date !== lastReviewDate) return;
                    const toV = Math.min(totalVerses, parseInt(e.to || e.endVerse || totalVerses, 10) || totalVerses);
                    if (toV > latestDayMaxReviewedVerse) {
                        latestDayMaxReviewedVerse = toV;
                    }
                });
            }

            const pct = Math.min(100, Math.round((hifzReviewSet.size / totalVerses) * 100));
            const hifzPct = Math.min(100, Math.round((hifzSet.size / totalVerses) * 100));
                        const isCompleted = (hifzPct >= 100 || pct >= 100);
            const hasActiveHifz = hifzSet.size > 0;
            const maxHifzVerse = hasActiveHifz ? Math.max.apply(null, Array.from(hifzSet)) : 0;

            /* TIWAL-INCLUDE-IN-PROGRESS-HIFZ-V66 */
            if (isCompleted || hasActiveHifz) {
                const effectiveTotal = isCompleted ? totalVerses : maxHifzVerse;
                const sortedReviewDates = Array.from(reviewDates).sort();
                const previousReviewDate = sortedReviewDates.filter((d) => d < today).pop() || '';
                const maxReviewedVerse = Math.min(effectiveTotal, Math.max(todayMaxReviewedVerse, latestDayMaxReviewedVerse));

                result.push({
                    id: `surah_${surahNum}`,
                    num: surahNum,
                    name: s.name,
                    total: effectiveTotal,
                    originalTotal: totalVerses,
                    isInProgressHifz: !isCompleted,
                    hifzPct: hifzPct,
                    repeatCount: repeatStats.repeatBySurahNum[surahNum] || 0,
                    lastEntryDate: lastReviewDate || lastEntryDate,
                    previousReviewDate,
                    reviewedTodayInEntries,
                    todayReviewSet,
                    todayMaxReviewedVerse,
                    maxReviewedVerse,
                    lastReviewFrom,
                    lastReviewTo
                });
            }
        });

        result._khatmaSummary = {
            fullQuranKhatmas: repeatStats.fullQuranKhatmas,
            totalSurahRepeats: repeatStats.totalSurahRepeats
        };

        return result;
    }

    function loadTiwalState() {
        try {
            const raw = localStorage.getItem(TIWAL_STORAGE_KEY);
            return raw ? JSON.parse(raw) : {};
        } catch (e) {
            return {};
        }
    }

    function saveTiwalState(state) {
        try {
            const __nextTiwal = JSON.stringify(state); /* SKIP-UNCHANGED-TIWAL-V66 */ if (localStorage.getItem(TIWAL_STORAGE_KEY) === __nextTiwal) return; localStorage.setItem(TIWAL_STORAGE_KEY, __nextTiwal);
        } catch (e) {}
    }

    function escapeHtmlAttr(str) {
        return String(str || '')
            .replace(/&/g, '&amp;')
            .replace(/"/g, '&quot;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;');
    }

    function getTaskTotalColorClass(item) {
        if (item.doneToday) return 'text-emerald-300 font-bold';
        if (item.hasAccumulated || item.coveredVersesToday > 0) return 'text-red-400 font-bold';
        return 'text-amber-300 font-bold';
    }

    window.updateTiwalNote = function (surahId, value) {
        const state = loadTiwalState();
        const current = state[surahId] || { note: '', anchorVerse: 0, anchorDate: '', baselineDate: '', previousBaselineDate: '' };
        current.note = value;
        state[surahId] = current;
        saveTiwalState(state);
    };

    window.resetTiwalBaseline = function () {
        const today = getTodayDateStr();
        const completed = getCompletedSurahs();
        const thresholdDays = getThresholdDaysSafe();
        const state = loadTiwalState();

        completed.forEach((surah) => {
            const current = Object.assign(
                { note: '', anchorVerse: 0, anchorDate: today, baselineDate: '', previousBaselineDate: '' },
                state[surah.id] || {}
            );
            current.previousBaselineDate = current.baselineDate || '';
            current.baselineDate = today;
            current.anchorVerse = 0;
            current.anchorDate = today;
            current.chunkQueue = buildShuffledTiwalChunks(surah.total, thresholdDays);
            current.orderShuffleKey = Math.random();
            state[surah.id] = current;
        });

        saveTiwalState(state);
        renderTiwalReviewGrid();
    };

    window.undoTiwalBaseline = function () {
        const today = getTodayDateStr();
        const state = loadTiwalState();
        let hadBackup = false;

        Object.keys(state).forEach((k) => {
            const current = state[k];
            if (!current || typeof current !== 'object') return;
            if (Object.prototype.hasOwnProperty.call(current, 'previousBaselineDate')) {
                current.baselineDate = current.previousBaselineDate || '';
                delete current.previousBaselineDate;
                current.anchorDate = today;
                hadBackup = true;
            }
        });

        if (hadBackup) {
            saveTiwalState(state);
            renderTiwalReviewGrid();
        }
    };

    function hasUndoableBaseline(state, completedSurahs) {
        return completedSurahs.some((s) => {
            const cur = state[s.id];
            return cur && typeof cur === 'object' && Object.prototype.hasOwnProperty.call(cur, 'previousBaselineDate');
        });
    }

    function ensureToolbarContainer(gridEl) {
        let bar = document.getElementById('tiwalActionsToolbar');
        if (!bar && gridEl && gridEl.parentElement) {
            bar = document.createElement('div');
            bar.id = 'tiwalActionsToolbar';
            bar.className = 'flex flex-wrap items-center justify-between gap-2 bg-slate-950/90 border border-slate-800 rounded-xl px-3.5 py-2.5';
            gridEl.parentElement.insertBefore(bar, gridEl);
        }
        return bar;
    }

    function ensureGoalProgressContainer(gridEl) {
        let goalBox = document.getElementById('tiwalGoalProgressBar');
        if (!goalBox && gridEl && gridEl.parentElement) {
            goalBox = document.createElement('div');
            goalBox.id = 'tiwalGoalProgressBar';
            goalBox.className = 'hidden bg-slate-950/90 border border-emerald-500/30 rounded-xl px-3.5 py-2.5 space-y-1.5';
            gridEl.parentElement.insertBefore(goalBox, gridEl);
        }
        return goalBox;
    }

    function ensureSummaryContainer(gridEl) {
        let bar = document.getElementById('tiwalSummaryBar');
        if (!bar && gridEl && gridEl.parentElement) {
            bar = document.createElement('div');
            bar.id = 'tiwalSummaryBar';
            bar.className = 'grid grid-cols-2 lg:grid-cols-4 gap-2.5';
            gridEl.parentElement.insertBefore(bar, gridEl);
        }
        return bar;
    }

    function ensurePlanBannerContainer(gridEl) {
        let planBox = document.getElementById('tiwalDailyPlanBox');
        if (!planBox && gridEl && gridEl.parentElement) {
            planBox = document.createElement('div');
            planBox.id = 'tiwalDailyPlanBox';
            planBox.className = 'bg-slate-950/90 border border-cyan-500/30 rounded-xl p-3.5 space-y-2.5';
            gridEl.parentElement.insertBefore(planBox, gridEl);
        }
        return planBox;
    }

    function tickTiwalCountdowns() {
        const container = document.getElementById('tiwalReviewCardsGrid');
        if (!container) return;

        container.querySelectorAll('[data-tiwal-deadline]').forEach((el) => {
            const rawMs = Number(el.getAttribute('data-tiwal-deadline'));
            const deadlineMs = Number.isFinite(rawMs) && rawMs > 0 ? rawMs : null;
            const isAlertMode = el.getAttribute('data-tiwal-alert') === '1';
            const info = formatLiveCountdown(deadlineMs, isAlertMode) || {};
            el.innerHTML = info.html || '';
            const boxClass = info.boxClass || '';
            const extraClass = info.className || '';
            el.className = `text-[11px] border rounded-lg px-2.5 py-1.5 text-center whitespace-nowrap ${boxClass} ${extraClass}`.trim();
        });
    }

    window.quickLogTiwalToday = function (surahName, fromVerse, toVerse, surahId) {
        const now = new Date();
        const localDate = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;

        const listData = (typeof surahsData !== 'undefined' && Array.isArray(surahsData))
            ? surahsData
            : (Array.isArray(window.surahsData) ? window.surahsData : []);
        const allEntries = getEntriesRef();

        const surahIndex = listData.findIndex((s, idx) => {
            if (!s) return false;
            const sNum = Number(s.number || s.num || s.id || (idx + 1));
            return (`surah_${sNum}` === String(surahId))
                || (String(sNum) === String(surahId))
                || (surahName && s.name === surahName);
        });
        const sObj = surahIndex >= 0 ? listData[surahIndex] : null;
        if (!sObj) {
            showToastSafe('تعذّر تحديد بيانات السورة للتسجيل السريع');
            return;
        }

        const guardKey = `__tiwalLogGuard_${sObj.name}_${localDate}`;
        const lastStamp = Number(window[guardKey] || 0);
        if (Date.now() - lastStamp < 1200) return;
        window[guardKey] = Date.now();

        const totalVerses = Number(sObj.total || sObj.verses || 1);
        const rawFrom = parseInt(fromVerse, 10) || 1;
        const rawTo = parseInt(toVerse, 10) || totalVerses;
        const from = Math.max(1, Math.min(rawFrom, rawTo));
        const to = Math.min(totalVerses, Math.max(rawFrom, rawTo));

        const surahNum = Number(sObj.number || sObj.num || sObj.id || (surahIndex + 1));
        const plannerState = loadTiwalState();
        const plannerKey = `surah_${surahNum}`;
        const thresholdDays = getThresholdDaysSafe();
        const prevInfo = Object.assign(
            { note: '', anchorVerse: 0, anchorDate: localDate, baselineDate: '' },
            plannerState[plannerKey] || {}
        );

        const alreadyLoggedSameRange = allEntries.some((e) =>
            e
            && e.date === localDate
            && e.surah === sObj.name
            && Number(e.from) === from
            && Number(e.to) === to
        );

        let entryAdded = false;

        if (!alreadyLoggedSameRange) {
            const totalLoggedVerses = allEntries
                .filter((e) => e && e.surah === sObj.name)
                .reduce((sum, e) => sum + (Number(e.count) || 0), 0);
            if (totalVerses > 0 && totalLoggedVerses >= totalVerses) {
                showToastSafe(`${sObj.name} متجاوزة لإجمالي الآيات في السجلات — سيتم تسجيل ورد اليوم فقط`);
            }

            const count = Math.abs((to - from) + 1);
            const pages = parseFloat((count / 6).toFixed(1));
            const lettersPerVerse = (sObj.letters && totalVerses) ? (sObj.letters / totalVerses) : 0;
            const letters = Math.round(count * lettersPerVerse);

            const dateEl = document.getElementById('quickEntryDate');
            const typeEl = document.getElementById('quickEntryType');
            const fromEl = document.getElementById('quickEntryFrom');
            const toEl = document.getElementById('quickEntryTo');
            const entryType = (typeEl && typeEl.value) ? typeEl.value : 'مراجعة';

            if (dateEl) dateEl.value = localDate;
            if (typeEl) typeEl.value = entryType;
            if (typeof selectQuickEntryTypePill === 'function') {
                try { selectQuickEntryTypePill(entryType); } catch (_) {}
            }
            if (fromEl) fromEl.value = from;
            if (toEl) toEl.value = to;

            const entryObj = {
                date: localDate,
                type: entryType,
                surah: sObj.name,
                from,
                to,
                count,
                pages,
                letters
            };
            window.__lastTiwalQuickEntry = { date: localDate, surah: sObj.name, at: Date.now() };

            if (typeof window.updateCloudVerses === 'function') {
                try { window.updateCloudVerses(count); } catch (_) {}
            }

            allEntries.push(entryObj);
            try { localStorage.setItem('quran_entries', JSON.stringify(allEntries)); } catch (_) {}
            entryAdded = true;
        }

        prevInfo.anchorDate = localDate;
        prevInfo.anchorVerse = (to >= totalVerses) ? 0 : Math.max(Number(prevInfo.anchorVerse) || 0, to);
        prevInfo.lastCompletedFrom = from;
        prevInfo.lastCompletedTo = to;
        prevInfo.lastCompletedAt = localDate;

        let chunkUpdated = false;
        if (Array.isArray(prevInfo.chunkQueue)) {
            const nextQueue = prevInfo.chunkQueue.map((c) => {
                const overlaps = Math.max(c.from, from) <= Math.min(c.to, to);
                if (overlaps && !c.done) chunkUpdated = true;
                return {
                    ...c,
                    done: c.done || overlaps
                };
            });
            const nextAllDone = nextQueue.length > 0 && nextQueue.every((c) => c.done);
            if (Boolean(prevInfo.allChunksDone) !== nextAllDone) chunkUpdated = true;

                        /* TIWAL-KEEP-ROUND-DONE-TODAY-V66 */
            if (nextAllDone) {
                const isNewDayAfterDone = Boolean(prevInfo.allChunksDone && prevInfo.completedRoundDate && prevInfo.completedRoundDate < localDate);
                if (isNewDayAfterDone) {
                    prevInfo.chunkQueue = buildShuffledTiwalChunks(totalVerses, thresholdDays);
                    prevInfo.allChunksDone = false;
                    prevInfo.completedRoundDate = '';
                    prevInfo.anchorVerse = 0;
                } else {
                    prevInfo.chunkQueue = nextQueue;
                    prevInfo.allChunksDone = true;
                    if (!prevInfo.completedRoundDate) {
                        prevInfo.completedRoundDate = localDate;
                        prevInfo.completedRounds = (Number(prevInfo.completedRounds) || 0) + 1;
                    }
                }
            } else if (getTiwalOrderMode() === 'random') {
                const remaining = shuffleArrayInPlace(nextQueue.filter(c => !c.done));
                const doneOnes = nextQueue.filter(c => c.done);
                prevInfo.chunkQueue = [...remaining, ...doneOnes];
                prevInfo.allChunksDone = false;
            } else {
                prevInfo.chunkQueue = nextQueue;
                prevInfo.allChunksDone = nextAllDone;
            }
        }

        prevInfo.orderShuffleKey = Math.random();

        if (!entryAdded && !chunkUpdated) {
            plannerState[plannerKey] = prevInfo;
            saveTiwalState(plannerState);
            if (typeof renderTiwalReviewGrid === 'function') renderTiwalReviewGrid();
            showToastSafe(`مهمة ${sObj.name} (${from}–${to}) مسجّلة لليوم`);
            return;
        }

        plannerState[plannerKey] = prevInfo;
        saveTiwalState(plannerState);

        if (entryAdded && typeof saveToLocalStorage === 'function') {
            try { saveToLocalStorage(); } catch (_) {}
        }
        if (entryAdded && typeof renderAll === 'function') {
            try { renderAll(); } catch (_) {}
        }
        if (typeof renderTiwalReviewGrid === 'function') {
            renderTiwalReviewGrid();
        }
        if (typeof window.renderSmartAddonsDashboard === 'function') {
            try { window.renderSmartAddonsDashboard(); } catch (_) {}
        }

        showToastSafe(
            entryAdded
                ? `تم تسجيل ورد ${sObj.name} (${from}–${to}) لليوم (${localDate})`
                : `تم تحديث حالة مقاطع ${sObj.name} لليوم`
        );
    };

    window.__renderTiwalReviewGrid = renderTiwalReviewGrid;
function renderTiwalReviewGrid() {
        if (isTiwalGoalSelectInteracting) {
            pendingTiwalRender = true;
            return;
        }

        const container = document.getElementById('tiwalReviewCardsGrid');
        if (!container) return;
        const toolbar = ensureToolbarContainer(container);
        ensureGoalProgressContainer(container);
        const summaryBar = ensureSummaryContainer(container);
        const planBox = ensurePlanBannerContainer(container);

        const completedSurahs = getCompletedSurahs();
        const khatmaSummary = completedSurahs._khatmaSummary || { fullQuranKhatmas: 0, totalSurahRepeats: 0 };
        const daysMode = getTiwalDaysMode();
        const orderMode = getTiwalOrderMode();
        const thresholdDays = getThresholdDaysSafe();
        const thresholdPhrase = formatArabicDays(thresholdDays, { singleAsOneWord: true });
        const goalUnit = getTiwalGoalUnit();
        const goalCfg = TIWAL_GOAL_UNITS[goalUnit] || TIWAL_GOAL_UNITS.none;
        const goalValue = getTiwalGoalValue(goalUnit);
        const state = loadTiwalState();
        const today = getTodayDateStr();
        let stateMutated = false;

        if (toolbar) {
            const canUndo = hasUndoableBaseline(state, completedSurahs);
            const isIndependent = daysMode === 'independent';
            const modeBtnClass = isIndependent
                ? 'bg-amber-950/90 text-amber-200 border-amber-500/50 hover:bg-amber-900/80'
                : 'bg-slate-900 text-slate-200 border-slate-700 hover:border-slate-500';
            const modeLabel = isIndependent ? '🔓 مستقل للطوال' : '🔗 مرتبط بالمتفلتات';

            const orderBtnClass = orderMode === 'random'
                ? 'bg-indigo-950/90 text-indigo-200 border-indigo-500/50 hover:bg-indigo-900/80'
                : 'bg-slate-900 text-slate-200 border-slate-700 hover:border-slate-500';
            const orderLabel = orderMode === 'random' ? '🔀 عشوائي' : '⬇️ تسلسلي';

            const unitOptionsHtml = Object.entries(TIWAL_GOAL_UNITS)
                .map(([key, cfg]) => `<option value="${key}" ${key === goalUnit ? 'selected' : ''}>${cfg.label}</option>`)
                .join('');

            const presetOptionsHtml = (goalCfg.presets || []).map((p) => {
                const label = (goalUnit === 'hizb' && TIWAL_HIZB_LABELS[p]) ? TIWAL_HIZB_LABELS[p] : `${p} ${goalCfg.label}`;
                const selected = Math.abs(goalValue - p) < 0.001 ? 'selected' : '';
                return `<option value="${p}" ${selected}>${label}</option>`;
            }).join('');

            const goalInputHtml = goalUnit === 'none'
                ? ''
                : `
                    <label class="inline-flex items-center gap-1.5 text-[11px] text-slate-300 bg-slate-900 border border-emerald-500/40 rounded-lg px-2 py-1">
                        <span>المقدار:</span>
                        <select
                            id="tiwalGoalPresetSelect"
                            onchange="setTiwalGoalValue(this.value)"
                            class="bg-slate-950 border border-slate-700 rounded px-1.5 py-0.5 text-xs text-emerald-300 outline-none"
                        >
                            ${presetOptionsHtml}
                            <option value="__custom__">مخصص...</option>
                        </select>
                        <input
                            id="tiwalGoalValueInput"
                            type="number"
                            min="${goalCfg.min}"
                            step="${goalCfg.step}"
                            value="${goalValue}"
                            placeholder="${goalCfg.placeholder}"
                            onchange="setTiwalGoalValue(this.value)"
                            class="w-20 bg-slate-950 border border-slate-700 rounded px-1.5 py-0.5 text-center text-xs text-emerald-300 outline-none"
                        />
                    </label>
                `;

            const controlsSignature = `${goalUnit}|${canUndo}|${isIndependent}|${thresholdDays}|${orderMode}`;
            if (toolbar.dataset.tiwalSig !== controlsSignature) {
                toolbar.dataset.tiwalSig = controlsSignature;
                toolbar.innerHTML = `
                    <div class="text-[11px] text-slate-400">
                        ضبط البداية الوقائية (لا يمس سجل الإنجازات)
                    </div>
                    <div class="flex flex-wrap items-center gap-2">
                        <button
                            type="button"
                            onclick="toggleTiwalOrderMode()"
                            class="text-xs font-bold px-3 py-1.5 rounded-lg border transition ${orderBtnClass}"
                            title="تبديل ترتيب المهام بين عشوائي وتسلسلي"
                        >
                            ${orderLabel}
                        </button>
                        <label class="inline-flex items-center gap-1.5 text-[11px] text-slate-300 bg-slate-900 border border-slate-700 rounded-lg px-2 py-1">
                            <span>وحدة اليوم:</span>
                            <select
                                id="tiwalGoalUnitSelect"
                                onchange="setTiwalGoalUnit(this.value)"
                                class="bg-slate-950 border border-slate-700 rounded px-1.5 py-0.5 text-xs text-emerald-300 outline-none"
                            >
                                ${unitOptionsHtml}
                            </select>
                        </label>
                        ${goalInputHtml}
                        <label class="inline-flex items-center gap-1.5 text-[11px] text-slate-300 bg-slate-900 border border-slate-700 rounded-lg px-2 py-1">
                            <span>أيام الطوال:</span>
                            <input
                                id="tiwalDaysInput"
                                type="number"
                                min="1"
                                max="365"
                                value="${thresholdDays}"
                                onchange="setTiwalIndependentDays(this.value)"
                                class="w-12 bg-slate-950 border border-slate-700 rounded px-1.5 py-0.5 text-center text-xs text-cyan-200 outline-none"
                            />
                        </label>
                        <button
                            type="button"
                            onclick="toggleTiwalDaysMode()"
                            class="text-xs font-bold px-3 py-1.5 rounded-lg border transition ${modeBtnClass}"
                        >
                            ${modeLabel}
                        </button>
                        <button
                            type="button"
                            onclick="resetTiwalBaseline()"
                            class="text-xs font-bold px-3 py-1.5 rounded-lg border bg-sky-950/90 text-sky-200 border-sky-500/50 hover:bg-sky-900/80 transition"
                        >
                            🔄 بدء من جديد بدون تراكم
                        </button>

                        <span id="tiwalPlanIndicator" class="text-xs font-bold px-2.5 py-1.5 rounded-lg border bg-slate-900/90 text-cyan-200 border-cyan-500/40 select-none">خطة ${thresholdPhrase}</span>
                        <button
                            type="button"
                            onclick="resetTiwalGridToSelectedPlan()"
                            class="text-xs font-bold px-3 py-1.5 rounded-lg border bg-amber-950/90 text-amber-200 border-amber-500/50 hover:bg-amber-900/80 transition"
                            title="إعادة بناء مهام الجدول من اليوم حسب الخطة المختارة دون حذف السجلات"
                        >
                            ♻️ إعادة الخطة
                        </button>

                        <button
                            type="button"
                            onclick="openTiwalNotesReviewModal()"
                            class="text-xs font-bold px-3 py-1.5 rounded-lg border bg-emerald-950/90 text-emerald-200 border-emerald-500/50 hover:bg-emerald-900/80 transition"
                        >
                            📝 مراجعة المتشابهات
                        </button>
                        ${canUndo ? `
                            <button
                                type="button"
                                onclick="undoTiwalBaseline()"
                                class="text-xs font-bold px-3 py-1.5 rounded-lg border bg-violet-950/90 text-violet-200 border-violet-500/50 hover:bg-violet-900/80 transition"
                            >
                                ↩️ تراجع عن التصفير
                            </button>
                        ` : ''}
                    </div>
                `;
            } else {
                const selEl = document.getElementById('tiwalGoalUnitSelect');
                if (selEl && selEl.value !== goalUnit) selEl.value = goalUnit;
                const valEl = document.getElementById('tiwalGoalValueInput');
                if (valEl && document.activeElement !== valEl && String(valEl.value) !== String(goalValue)) {
                    valEl.value = String(goalValue);
                }
                const daysEl = document.getElementById('tiwalDaysInput');
                if (daysEl && document.activeElement !== daysEl && String(daysEl.value) !== String(thresholdDays)) {
                    daysEl.value = String(thresholdDays);
                }
            }
        }

        bindTiwalGoalInteractionGuards();
        renderTiwalGoalProgressOnly();

        const activeElement = document.activeElement;
        const activeId = activeElement && activeElement.id && activeElement.id.startsWith('tiwalNoteInput_')
            ? activeElement.id
            : null;
        const activeSelectionStart = activeId ? activeElement.selectionStart : null;
        const activeSelectionEnd = activeId ? activeElement.selectionEnd : null;

        if (!completedSurahs.length) {
            if (summaryBar) {
                summaryBar.className = 'grid grid-cols-2 lg:grid-cols-4 gap-2.5';
                summaryBar.innerHTML = `
                    <div class="bg-slate-950/90 border border-slate-800 rounded-xl p-3 text-xs text-slate-300 flex items-center justify-center text-center min-h-[46px] whitespace-nowrap">
                        <span>السور المجدولة: <strong class="text-emerald-400">0</strong></span>
                    </div>
                    <div class="bg-slate-950/90 border border-slate-800 rounded-xl p-3 text-xs text-slate-300 flex items-center justify-center text-center min-h-[46px] whitespace-nowrap">
                        <span>نافذة الأمان: <strong class="text-cyan-300">${thresholdPhrase}</strong></span>
                    </div>
                    <div class="bg-slate-950/90 border border-slate-800 rounded-xl p-3 text-xs text-slate-300 flex items-center justify-center text-center min-h-[46px] whitespace-nowrap">
                        <span>إجمالي تكرار السور: <strong class="text-violet-300">${khatmaSummary.totalSurahRepeats}</strong></span>
                    </div>
                    <div class="bg-slate-950/90 border border-slate-800 rounded-xl p-3 text-xs text-slate-300 flex items-center justify-center text-center min-h-[46px] whitespace-nowrap">
                        <span>ختمات القرآن (114): <strong class="text-amber-300">${khatmaSummary.fullQuranKhatmas}</strong></span>
                    </div>
                `;
            }
            if (planBox) {
                planBox.innerHTML = `
                    <div class="text-xs text-slate-300">
                        <strong class="text-cyan-300">موزّع المهام الوقائية:</strong> ستُوزّع مهام الطوال تلقائياً بعد اكتمال حفظ أي سورة.
                    </div>
                `;
            }
            container.innerHTML = `
                <div class="col-span-full bg-slate-950/90 border border-slate-800 rounded-xl p-5 text-center space-y-1.5">
                    <div class="text-sm font-black text-emerald-300">لا توجد سور مكتملة الحفظ في جدول المهام حالياً</div>
                    <p class="text-xs text-slate-400">بمجرد اكتمال حفظ أي سورة ستظهر هنا لتوزيع مهامها اليومية اعتماداً على السجلات.</p>
                </div>
            `;
            return;
        }

        const nearWindowDays = Math.max(1, Math.floor(thresholdDays / 2));

        const enrichedSurahs = completedSurahs.map((surah) => {
            const info = Object.assign(
                { note: '', anchorVerse: 0, anchorDate: '', baselineDate: '', chunkQueue: null, orderShuffleKey: Math.random() },
                state[surah.id] || {}
            );
            if (typeof info.orderShuffleKey !== 'number') {
                info.orderShuffleKey = Math.random();
                state[surah.id] = info;
                stateMutated = true;
            }

            const rawLastDate = surah.lastEntryDate || '';
            const effectiveLastDate = maxDateStr(rawLastDate, info.baselineDate);
            const daysAgo = computeDaysAgoSafe(effectiveLastDate);
            const remainingDaysToWindow = (daysAgo !== null) ? (thresholdDays - daysAgo) : thresholdDays;

            const baseDailyPace = Math.max(1, Math.ceil(surah.total / Math.max(1, thresholdDays)));

            let anchorVerse = Math.min(surah.total, Math.max(0, Number(info.anchorVerse) || 0));
            if (info.anchorDate && info.anchorDate !== today) {
                const prevDayWasFull = (surah.previousReviewDate === info.anchorDate && surah.maxReviewedVerse >= surah.total);
                const fallbackAnchor = (surah.maxReviewedVerse && surah.maxReviewedVerse < surah.total)
                    ? Math.max(Number(info.anchorVerse) || 0, surah.maxReviewedVerse)
                    : Math.min(surah.total, Math.max(0, Number(info.anchorVerse) || 0));
                anchorVerse = prevDayWasFull ? 0 : fallbackAnchor;
                info.anchorVerse = anchorVerse;
                info.anchorDate = today;
                state[surah.id] = info;
                stateMutated = true;
            } else if (!info.anchorDate) {
                info.anchorDate = today;
                state[surah.id] = info;
                stateMutated = true;
            }

            const missedDays = (daysAgo === null) ? 0 : Math.max(0, daysAgo - 1);
            const accumulatedDays = Math.min(thresholdDays, 1 + missedDays);

            let plannedStartVerse;
            let requiredEndVerse;
            let activeChunkSpan = 0;

            let randomAllDone = false;
            let lastCompletedRange = null;

            if (orderMode === 'random') {
                const wasRecycled = Boolean(
                    info.allChunksDone
                    && info.lastCompletedAt
                    && info.lastCompletedAt < today
                );

                const queue = normalizeChunkQueue(info.chunkQueue, surah.total, thresholdDays, {
                    allChunksDone: Boolean(info.allChunksDone),
                    lastCompletedAt: info.lastCompletedAt || '',
                    today
                });

                /* TIWAL-ENTRIES-SINGLE-TRUTH-V66 */
                const __winEntries = (typeof getEntriesRef === 'function') ? getEntriesRef() : [];
                const __winStartObj = new Date();
                __winStartObj.setDate(__winStartObj.getDate() - Math.max(0, Number(thresholdDays) - 1));
                const __winStartStr = __winStartObj.getFullYear() + '-' + String(__winStartObj.getMonth() + 1).padStart(2, '0') + '-' + String(__winStartObj.getDate()).padStart(2, '0');
                const __recentReviewSet = new Set();
                for (let __ei = 0; __ei < __winEntries.length; __ei++) {
                    const __e = __winEntries[__ei];
                    if (!__e || __e.surah !== surah.name || __e.type !== 'مراجعة') continue;
                    if (!__e.date || __e.date < __winStartStr) continue;
                    const __f = Math.max(1, parseInt(__e.from || __e.startVerse || 1, 10) || 1);
                    const __t = Math.min(surah.total, parseInt(__e.to || __e.endVerse || surah.total, 10) || surah.total);
                    for (let __vi = __f; __vi <= __t; __vi++) __recentReviewSet.add(__vi);
                }

                const syncedQueue = queue.map((c) => {
                    const __coveredFromEntries = computeCoveredVersesInRange(__recentReviewSet, c.from, c.to) >= (c.to - c.from + 1);
                    return {
                        ...c,
                        done: __coveredFromEntries
                    };
                });

                const prevQueueJson = JSON.stringify(info.chunkQueue || null);
                const nextQueueJson = JSON.stringify(syncedQueue);
                const prevAllDone = Boolean(info.allChunksDone);
                const activeChunks = syncedQueue.filter(c => !c.done);
                randomAllDone = syncedQueue.length > 0 && activeChunks.length === 0;

                info.chunkQueue = syncedQueue;
                info.allChunksDone = randomAllDone;
                if (wasRecycled) {
                    info.anchorVerse = 0;
                    info.anchorDate = today;
                }

                if (prevQueueJson !== nextQueueJson || prevAllDone !== randomAllDone || wasRecycled) {
                    state[surah.id] = info;
                    stateMutated = true;
                }

                const lastDoneChunk = [...syncedQueue].reverse().find(c => c.done);
                if (info.lastCompletedFrom && info.lastCompletedTo) {
                    lastCompletedRange = {
                        from: Number(info.lastCompletedFrom),
                        to: Number(info.lastCompletedTo)
                    };
                } else if (lastDoneChunk) {
                    lastCompletedRange = { from: lastDoneChunk.from, to: lastDoneChunk.to };
                }

                if (randomAllDone) {
                    const lastChunk = syncedQueue[syncedQueue.length - 1] || { from: 1, to: surah.total };
                    plannedStartVerse = lastChunk.from;
                    requiredEndVerse = lastChunk.to;
                    activeChunkSpan = Math.max(1, lastChunk.to - lastChunk.from + 1);
                } else {
                    const firstChunk = activeChunks[0];
                    const extraChunks = activeChunks.slice(0, accumulatedDays);
                    plannedStartVerse = firstChunk.from;
                    requiredEndVerse = extraChunks.length > 1
                        ? Math.min(surah.total, Math.max(...extraChunks.map(c => c.to)))
                        : firstChunk.to;
                    activeChunkSpan = Math.max(1, firstChunk.to - firstChunk.from + 1);
                }
            } else {
                plannedStartVerse = Math.min(surah.total, anchorVerse + 1);
                const remainingInSurah = Math.max(0, surah.total - plannedStartVerse + 1);
                const dailyQuota = baseDailyPace * accumulatedDays;
                const plannedSpan = Math.min(remainingInSurah, dailyQuota);
                requiredEndVerse = remainingInSurah > 0
                    ? Math.min(surah.total, plannedStartVerse + Math.max(1, plannedSpan) - 1)
                    : surah.total;

                if (info.lastCompletedFrom && info.lastCompletedTo) {
                    lastCompletedRange = {
                        from: Number(info.lastCompletedFrom),
                        to: Number(info.lastCompletedTo)
                    };
                } else if (surah.reviewedTodayInEntries && surah.lastReviewFrom && surah.lastReviewTo) {
                    lastCompletedRange = { from: surah.lastReviewFrom, to: surah.lastReviewTo };
                }
            }

            const totalRequiredInPlan = Math.max(1, requiredEndVerse - plannedStartVerse + 1);

            const taskStartVerse = (orderMode === 'sequential' && surah.reviewedTodayInEntries && anchorVerse > 0)
                ? Math.max(1, Math.min(anchorVerse, surah.todayMaxReviewedVerse || anchorVerse))
                : plannedStartVerse;
            const taskEndVerse = (orderMode === 'sequential' && surah.reviewedTodayInEntries && anchorVerse > 0)
                ? Math.min(surah.total, Math.max(taskStartVerse, anchorVerse))
                : requiredEndVerse;
            const taskRequiredCount = Math.max(1, taskEndVerse - taskStartVerse + 1);

            // TIWAL-FREE-LENGTH-V64
            const coveredVersesToday = surah.reviewedTodayInEntries
                ? Math.max(
                    computeCoveredVersesInRange(surah.todayReviewSet, plannedStartVerse, requiredEndVerse),
                    (orderMode === 'sequential' && anchorVerse > 0) ? computeCoveredVersesInRange(surah.todayReviewSet, 1, anchorVerse) : 0,
                    surah.todayReviewSet.size
                )
                : 0;

            const completedFullSurahToday = surah.reviewedTodayInEntries && ((surah.todayReviewSet.size >= surah.total) || (orderMode === 'random' && randomAllDone));
            const completedPartialTaskToday = (orderMode === 'sequential')
                && surah.reviewedTodayInEntries
                && anchorVerse > 0
                && surah.todayReviewSet.size >= taskRequiredCount
                && surah.todayMaxReviewedVerse >= anchorVerse;

            const loggedLastRangeToday = Boolean(
                info.lastCompletedAt === today
                && info.lastCompletedFrom
                && info.lastCompletedTo
                && computeCoveredVersesInRange(
                    surah.todayReviewSet,
                    Number(info.lastCompletedFrom),
                    Number(info.lastCompletedTo)
                ) >= Math.max(1, Math.floor((Number(info.lastCompletedTo) - Number(info.lastCompletedFrom) + 1) * 0.85))
            );

            const completedRandomChunkToday = (orderMode === 'random') /* TIWAL-RANDOM-DONE-FROM-ENTRIES-V66 */ && (randomAllDone || (
                    surah.reviewedTodayInEntries
                    && activeChunkSpan > 0
                    && surah.todayReviewSet.size >= activeChunkSpan
                ));

            const completedFreeLengthToday = surah.reviewedTodayInEntries && (surah.todayReviewSet.size >= totalRequiredInPlan);
            const doneToday = completedFullSurahToday
                || completedPartialTaskToday
                || completedRandomChunkToday
                || completedFreeLengthToday
                || (coveredVersesToday >= totalRequiredInPlan);

            /* TIWAL-SYNC-LAST-ENTRY-V64-SEQ */ if (orderMode === 'sequential' && surah.reviewedTodayInEntries && surah.todayMaxReviewedVerse > (Number(info.anchorVerse) || 0) && !completedFullSurahToday) { info.anchorVerse = surah.todayMaxReviewedVerse; info.anchorDate = today; if (surah.lastReviewFrom) info.lastCompletedFrom = surah.lastReviewFrom; if (surah.lastReviewTo) info.lastCompletedTo = surah.lastReviewTo; info.lastCompletedAt = today; state[surah.id] = info; stateMutated = true; } if (completedFullSurahToday && info.anchorVerse !== 0) {
                info.anchorVerse = 0;
                info.anchorDate = today;
                state[surah.id] = info;
                stateMutated = true;
            }

            if (surah.reviewedTodayInEntries && surah.lastReviewFrom && surah.lastReviewTo) {
                const actualSpan = Math.max(1, Number(surah.lastReviewTo) - Number(surah.lastReviewFrom) + 1);
                const curSpan = lastCompletedRange ? Math.max(1, Number(lastCompletedRange.to) - Number(lastCompletedRange.from) + 1) : 0;
                if (!lastCompletedRange || info.lastCompletedAt !== today || actualSpan > curSpan) {
                    lastCompletedRange = { from: surah.lastReviewFrom, to: surah.lastReviewTo };
                }
            }

            const remainingVersesInPlan = doneToday ? 0 : Math.max(0, totalRequiredInPlan - coveredVersesToday);
            const nextUnreviewedVerse = (() => {
                if (doneToday) return plannedStartVerse;
                for (let v = plannedStartVerse; v <= requiredEndVerse; v++) {
                    if (!surah.todayReviewSet.has(v)) return v;
                }
                return requiredEndVerse;
            })();

            const hasAccumulated = !doneToday && accumulatedDays > 1;
            const isCountdownAlert = !doneToday && (hasAccumulated || (daysAgo !== null && daysAgo > 0) || coveredVersesToday > 0);
            const isNearWindow = (daysAgo !== null && remainingDaysToWindow <= nearWindowDays && remainingDaysToWindow > 0);
            const isAssignedToday = !doneToday && remainingVersesInPlan > 0;
            const deadlineMs = parseDeadlineMs(effectiveLastDate, thresholdDays);

            return {
                surah,
                info,
                rawLastDate,
                effectiveLastDate,
                daysAgo,
                deadlineMs,
                remainingDaysToWindow,
                doneToday,
                completedFullSurahToday,
                coveredVersesToday,
                totalRequiredInPlan,
                remainingVersesInPlan,
                plannedStartVerse,
                requiredEndVerse,
                nextUnreviewedVerse,
                lastCompletedRange,
                accumulatedDays,
                hasAccumulated,
                isCountdownAlert,
                isNearWindow,
                isAssignedToday
            };
        });

        if (stateMutated) {
            saveTiwalState(state);
        }

        enrichedSurahs.sort((a, b) => {
            if (a.doneToday !== b.doneToday) return a.doneToday ? 1 : -1;
            if (orderMode === 'random') {
                return Number(a.info?.orderShuffleKey || 0) - Number(b.info?.orderShuffleKey || 0);
            }
            if (a.hasAccumulated !== b.hasAccumulated) return a.hasAccumulated ? -1 : 1;
            if (a.remainingDaysToWindow !== b.remainingDaysToWindow) {
                return a.remainingDaysToWindow - b.remainingDaysToWindow;
            }
            return a.surah.num - b.surah.num;
        });

        const assignedTasks = enrichedSurahs.filter((item) => item.isAssignedToday);
        const doneCount = enrichedSurahs.filter((item) => item.doneToday).length;

        if (planBox) {
            if (!assignedTasks.length) {
                planBox.innerHTML = `
                    <div class="flex items-center justify-between gap-2 text-xs">
                        <span class="font-bold text-emerald-300">✅ أُنجزت جميع مهام الطوال المجدولة لليوم — تبدأ المهام الجديدة غداً (${orderMode === 'random' ? 'مقاطع عشوائية جديدة' : 'دورة جديدة للمكتملة وتكملة للبقية'})</span>
                        <span class="text-slate-400">نافذة الأمان: ${thresholdPhrase}</span>
                    </div>
                `;
            } else {
                const itemsHtml = assignedTasks.map((item) => {
                    const accPhrase = formatArabicDaysCountOnly(item.accumulatedDays);
                    const totalColor = getTaskTotalColorClass(item);
                    const coveredToday = Boolean(item.doneToday) || Number(item.coveredVersesToday || 0) > 0;
                    const tag = item.hasAccumulated
                        ? `<span class="text-[10px] font-bold px-2 py-0.5 rounded bg-zinc-950 text-red-300 border border-red-500/60">متراكم (${accPhrase})</span>`
                        : coveredToday
                            ? `<span class="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-500/60">تم اليوم</span>`
                            : `<span class="text-[10px] font-bold px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-500/40">${orderMode === 'random' ? 'عشوائي' : 'مهمة اليوم'}</span>`;

                    return `
                        <div class="bg-slate-900/90 border border-slate-800 rounded-lg px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-xs">
                            <div class="min-w-0">
                                <span class="font-black text-white">${item.surah.num}. ${item.surah.name}</span>
                                <span class="text-cyan-300 font-semibold mr-2">آية ${item.nextUnreviewedVerse} ← ${item.requiredEndVerse} <span class="${totalColor}">(${item.remainingVersesInPlan} آية)</span></span>
                            </div>
                            <div class="flex items-center gap-1.5 shrink-0">
                                ${tag}
                                <button
                                    type="button"
                                    onclick="navigateToTiwalSurah('${escapeHtmlAttr(item.surah.name)}', ${item.nextUnreviewedVerse}, ${item.requiredEndVerse})"
                                    class="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-900/80 transition"
                                    title="الانتقال إلى السورة والآية في المصحف"
                                >↗️ انتقال</button>
                            </div>
                        </div>
                    `;
                }).join('');

                planBox.innerHTML = `
                    <div class="flex flex-wrap items-center justify-between gap-2 text-xs border-b border-slate-800/80 pb-2">
                        <span class="font-black text-cyan-300">🎯 مهام اليوم الوقائية (${orderMode === 'random' ? 'توزيع عشوائي للمقاطع' : 'تُحدّث تلقائياً من سجل الإنجازات'})</span>
                        <span class="text-[11px] text-slate-400">مهلة التوزيع: ${thresholdPhrase}</span>
                    </div>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-2">
                        ${itemsHtml}
                    </div>
                `;
            }
        }

        const activeStabilityFilter = window.tiwalStabilityFilter || 'all';
        const getStabilityKey = window.getTiwalStabilityKey || ((r) => {
            const n = Number(r || 0);
            if (n >= 200) return 'master';
            if (n >= 150) return 'near';
            if (n >= 100) return 'firm';
            if (n >= 50) return 'mid';
            return 'start';
        });
        const visibleSurahs = activeStabilityFilter === 'all'
            ? enrichedSurahs
            : enrichedSurahs.filter((item) => getStabilityKey(item?.surah?.repeatCount ?? item?.repeatCount ?? 0) === activeStabilityFilter);

        const { map: verseErrorsBySurahNum, threshold: verseErrorThreshold } = getVerseErrorsMapBySurahNum(today);

        const cardsHtml = visibleSurahs.length
            ? visibleSurahs.map((item) => {
            const {
                surah,
                info,
                rawLastDate,
                effectiveLastDate,
                daysAgo,
                deadlineMs,
                remainingDaysToWindow,
                doneToday,
                completedFullSurahToday,
                coveredVersesToday,
                totalRequiredInPlan,
                remainingVersesInPlan,
                plannedStartVerse,
                requiredEndVerse,
                nextUnreviewedVerse,
                lastCompletedRange,
                accumulatedDays,
                hasAccumulated,
                isCountdownAlert,
                isNearWindow
            } = item;

            const countdownInfo = formatLiveCountdown(deadlineMs, isCountdownAlert);
            const totalColor = getTaskTotalColorClass(item);
            const repeatBadge = `<span class="text-[10px] font-bold px-2 py-0.5 rounded" style="background: rgba(49, 46, 129, 0.50); color: rgba(199, 210, 254, 0.92); border: 1px solid rgba(129, 140, 248, 0.50); box-shadow: 0 0 6px rgba(99, 102, 241, 0.22);">تكرار: ${surah.repeatCount || 0}</span>`;
            const repeats = Number(surah.repeatCount || 0);
            const stabilityMeta = repeats >= 200
                ? { label: 'متقن · 200', style: 'background: rgba(15, 118, 110, 0.32); color: rgba(153, 246, 228, 0.92); border: 1px solid rgba(45, 212, 191, 0.35);' }
                : repeats >= 150
                    ? { label: 'على أعتاب 200', style: 'background: rgba(14, 116, 144, 0.30); color: rgba(165, 243, 252, 0.92); border: 1px solid rgba(34, 211, 238, 0.32);' }
                    : repeats >= 100
                        ? { label: 'رسوخ', style: 'background: rgba(20, 83, 45, 0.35); color: rgba(187, 247, 208, 0.92); border: 1px solid rgba(74, 222, 128, 0.32);' }
                        : repeats >= 50
                            ? { label: 'تمكين', style: 'background: rgba(30, 58, 138, 0.32); color: rgba(191, 219, 254, 0.92); border: 1px solid rgba(96, 165, 250, 0.32);' }
                            : { label: 'بداية', style: 'background: rgba(51, 65, 85, 0.45); color: rgba(203, 213, 225, 0.88); border: 1px solid rgba(148, 163, 184, 0.28);' };
            const stabilityTooltip = `هدف الإتقان 200 تكرار (${repeats}/200)`;
            const stabilityBadge = `<span class="text-[10px] font-bold px-2 py-0.5 rounded" style="${stabilityMeta.style}" title="${stabilityTooltip}">${stabilityMeta.label}</span>`;
            const navFrom = doneToday ? 1 : nextUnreviewedVerse;
            const navTo = doneToday ? surah.total : requiredEndVerse;
            const quickLogBtnClass = doneToday
                ? 'bg-emerald-950/60 text-emerald-200/80 border-emerald-500/25 hover:bg-emerald-900/60'
                : 'bg-emerald-700/80 text-white border-emerald-400/40 hover:bg-emerald-600';
            const quickLogLabel = doneToday ? '✓ مسجّل اليوم' : '⚡ تسجيل اليوم';

            let badgeText = '🗓️ مُجدولة';
            let badgeClass = 'bg-slate-800 text-slate-300 border-slate-700';
            let cardBorderStyle = 'border: 1px solid rgba(51, 65, 85, 0.85); box-shadow: none;';

            if (completedFullSurahToday) {
                badgeText = '<span class="text-amber-300 font-extrabold drop-shadow-[0_0_8px_rgba(251,191,36,0.65)]" style="color:#fbbf24;">👑 أُنجزت السورة</span>';
                badgeClass = 'bg-amber-950/80 text-amber-300 border-amber-400/60 shadow-[0_0_12px_rgba(251,191,36,0.35)]';
                cardBorderStyle = 'border: 2px solid rgba(16, 185, 129, 0.85); box-shadow: 0 0 0 1px rgba(16, 185, 129, 0.28), 0 0 16px rgba(16, 185, 129, 0.34), inset 0 0 8px rgba(16, 185, 129, 0.1);';
            } else if (doneToday) {
                badgeText = '✅ أُنجزت اليوم';
                badgeClass = 'bg-emerald-950 text-emerald-300 border-emerald-500/40';
                cardBorderStyle = 'border: 2px solid rgba(16, 185, 129, 0.85); box-shadow: 0 0 0 1px rgba(16, 185, 129, 0.28), 0 0 16px rgba(16, 185, 129, 0.34), inset 0 0 8px rgba(16, 185, 129, 0.1);';
            } else if (hasAccumulated) {
                badgeText = `📥 متراكم (${formatArabicDaysCountOnly(accumulatedDays)})`;
                badgeClass = 'bg-zinc-950 text-red-300 border-red-500/60';
                cardBorderStyle = 'border: 1.5px solid rgba(239, 68, 68, 0.85); box-shadow: 0 0 0 1px rgba(239, 68, 68, 0.25), 0 0 16px rgba(239, 68, 68, 0.35);';
            } else if (coveredVersesToday > 0) {
                badgeText = `🔸 متبقٍ ${remainingVersesInPlan} آية`;
                badgeClass = 'bg-red-900/95 text-red-100 border-red-400 shadow-[0_0_10px_rgba(239,68,68,0.55)]';
                cardBorderStyle = 'border: 1.5px solid rgba(239, 68, 68, 0.95); box-shadow: 0 0 0 1px rgba(239, 68, 68, 0.35), 0 0 18px rgba(239, 68, 68, 0.42), inset 0 0 10px rgba(239, 68, 68, 0.14);';
            } else if (isNearWindow) {
                badgeText = `⏳ متبقٍ ${formatArabicDaysCountOnly(Math.max(1, remainingDaysToWindow))}`;
                badgeClass = 'bg-red-900/95 text-red-100 border-red-400 shadow-[0_0_10px_rgba(239,68,68,0.48)]';
                cardBorderStyle = 'border: 1.5px solid rgba(239, 68, 68, 0.9); box-shadow: 0 0 0 1px rgba(239, 68, 68, 0.3), 0 0 16px rgba(239, 68, 68, 0.34), inset 0 0 8px rgba(239, 68, 68, 0.12);';
            }

            const progressPct = doneToday
                ? 100
                : Math.min(100, Math.max(0, Math.round(((coveredVersesToday || 0) / Math.max(1, totalRequiredInPlan || surah.total || 1)) * 100)));

            const progressBarColor = doneToday
                ? 'rgba(16, 185, 129, 0.92)'
                : (hasAccumulated || coveredVersesToday > 0 || isNearWindow)
                    ? 'rgba(239, 68, 68, 0.92)'
                    : 'rgba(100, 116, 139, 0.65)';

            const progressBarHtml = `
                <div class="h-1 w-full rounded-full bg-slate-800/90 overflow-hidden" title="نسبة الإنجاز: ${progressPct}%">
                    <div class="h-full rounded-full" style="width: ${progressPct}%; background: ${progressBarColor};"></div>
                </div>
            `;

            const lastRangeText = lastCompletedRange
                ? `آخر إنجاز: آية <span class="text-emerald-400 font-bold tabular-nums px-0.5">${lastCompletedRange.from}</span> ← <span class="text-amber-300 font-bold tabular-nums px-0.5">${lastCompletedRange.to}</span> <span class="text-emerald-400 font-bold tabular-nums mr-1">( ${Math.max(1, lastCompletedRange.to - lastCompletedRange.from + 1)} آية )</span>`
                : '';

            const taskPrefix = hasAccumulated ? 'المهمة المتراكمة' : (orderMode === 'random' ? 'مقطع عشوائي' : 'مهمة اليوم');
            const taskLine = completedFullSurahToday
                ? `اكتملت السورة في السجلات (1 ← ${surah.total}) — تبدأ دورة جديدة غداً من الآية 1`
                : (doneToday
                    ? (orderMode === 'random'
                       ? `<span class="text-amber-300 font-semibold leading-relaxed">اكتمل المقطع العشوائي${lastCompletedRange ? ` <span class="mr-0.5">(</span> آية <span class="text-emerald-400 font-bold tabular-nums px-0.5">${lastCompletedRange.from}</span> ← <span class="text-red-500 font-bold tabular-nums px-0.5">${lastCompletedRange.to}</span> <span class="ml-0.5">)</span>` : ''}<br><span class="text-emerald-400 font-semibold">يبدأ مقطع عشوائي آخر غداً</span></span>`
                        : `اكتمل ورد اليوم${lastCompletedRange ? ` (آية ${lastCompletedRange.from} ← ${lastCompletedRange.to})` : ''} — تبدأ التكملة التالية غداً من الآية ${plannedStartVerse}`)
                    : (coveredVersesToday > 0
                        ? `سُجّل اليوم ${coveredVersesToday}/${totalRequiredInPlan} — المتبقي: ${nextUnreviewedVerse} ← ${requiredEndVerse} <span class="${totalColor}">(${remainingVersesInPlan} آية)</span>`
                        : `${taskPrefix}: آية ${plannedStartVerse} ← ${requiredEndVerse} <span class="${totalColor}">(${totalRequiredInPlan} آية)</span>`));

            const achievementLineHtml = lastRangeText
                ? `<div class="text-[11px] text-slate-300 font-semibold leading-relaxed">${lastRangeText}</div>`
                : '';

            const agoText = (daysAgo === null)
                ? 'بانتظار أول سجل'
                : (daysAgo === 0 ? 'مُحدّث اليوم' : `مضى ${formatArabicDays(daysAgo, { singleAsOneWord: true })}`);

            const lastReviewLabel = rawLastDate
                ? `${escapeHtmlAttr(rawLastDate)}${info.baselineDate && info.baselineDate > rawLastDate ? ` <span class="text-sky-300">(بداية: ${escapeHtmlAttr(info.baselineDate)})</span>` : ''}`
                : (info.baselineDate ? `<span class="text-sky-300">بداية: ${escapeHtmlAttr(info.baselineDate)}</span>` : 'لم تُسجّل بعد');

            const surahErrData = verseErrorsBySurahNum.get(Number(surah.num)) || null;
            const hasHeavyErrors = Boolean(surahErrData && surahErrData.heavyCount > 0);
            const topErrItem = surahErrData?.items?.[0] || null;
            const versesCsv = surahErrData ? surahErrData.items.map((x) => x.verse).join(',') : '';
            const errorBoxHtml = surahErrData ? `
    <div class="rounded-lg px-2.5 py-2 text-[11px] border space-y-1.5 ${hasHeavyErrors ? 'bg-rose-950/60 border-rose-500/50 text-rose-200' : 'bg-amber-950/40 border-amber-500/35 text-amber-200'}">
        <div class="leading-relaxed">
            <span class="font-bold">⚠️ أخطاء (${surahErrData.items.length} · حد ${verseErrorThreshold}):</span>
            <span class="text-slate-200">${surahErrData.items.slice(0, 3).map((x) => `آية ${x.verse} (${x.count}×)`).join('، ')}</span>
        </div>
        <div class="flex items-center justify-end gap-1.5">
            <button
                type="button"
                onclick="event.stopPropagation(); window.jumpToErrorVerse(${surah.num}, '${escapeHtmlAttr(surah.name)}', ${topErrItem ? topErrItem.verse : navFrom})"
                class="px-2 py-0.5 rounded bg-slate-900/90 hover:bg-slate-800 border border-rose-400/40 text-[10px] font-bold whitespace-nowrap transition"
            >↗️ للخطأ</button>
            <button
                type="button"
                onclick="event.stopPropagation(); window.markTiwalSurahErrorsReviewedToday(${surah.num}, '${escapeHtmlAttr(versesCsv)}')"
                class="px-2 py-0.5 rounded bg-emerald-950 hover:bg-emerald-900 border border-emerald-500/40 text-emerald-200 text-[10px] font-bold whitespace-nowrap transition"
            >✓ رُوجع</button>
        </div>
    </div>
` : '';

            return `
                <div class="bg-slate-950/90 rounded-xl p-3.5 space-y-2.5" style="${cardBorderStyle}">
                    <div class="flex items-start justify-between gap-2">
                        <div class="min-w-0 flex-1 space-y-1.5">
                            <div class="flex flex-wrap items-center gap-1.5">
                                <span class="font-black text-sm text-white">${surah.num}. ${surah.name} <span class="text-[11px] text-slate-400 font-normal">(${surah.total} آية)</span></span>
                                ${repeatBadge}
                                ${stabilityBadge}
                            </div>
                            <div class="text-[11px] text-emerald-400/90 flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
                                <span>${taskLine}</span>
                            </div>
                            ${achievementLineHtml}
                            ${progressBarHtml}
                        </div>
                        <div class="flex flex-col items-end gap-1 shrink-0">
                            <span class="text-[10px] font-bold px-2 py-1 rounded-lg border ${badgeClass}">${badgeText}</span>
                            <button
                                type="button"
                                onclick="navigateToTiwalSurah('${escapeHtmlAttr(surah.name)}', ${navFrom}, ${navTo})"
                                class="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-900/80 transition"
                                title="الانتقال إلى السورة والآية في المصحف"
                            >↗️ انتقال</button>
                            <button
                                type="button"
                                onclick="event.stopPropagation(); quickLogTiwalToday('${escapeHtmlAttr(surah.name)}', ${navFrom}, ${navTo}, '${surah.id}')"
                                class="text-[10px] font-bold px-2 py-0.5 rounded border transition ${quickLogBtnClass}"
                                title="تسجيل ورد اليوم لهذه السورة بنقرة واحدة"
                            >${quickLogLabel}</button>
                        </div>
                    </div>

                    <div
                        data-tiwal-deadline="${deadlineMs !== null ? deadlineMs : ''}"
                        data-tiwal-alert="${isCountdownAlert ? '1' : '0'}"
                        class="text-[11px] border rounded-lg px-2.5 py-1.5 text-center whitespace-nowrap ${countdownInfo.boxClass} ${countdownInfo.className}"
                    >
                        ${countdownInfo.html}
                    </div>

                    <div class="text-[11px] text-slate-400 flex flex-wrap justify-between gap-1">
                        <span>آخر مراجعة: <span class="text-slate-200 font-semibold">${lastReviewLabel}</span></span>
                        <span class="${daysAgo === null ? 'text-slate-400' : daysAgo === 0 ? 'text-emerald-400 font-semibold' : remainingDaysToWindow <= 0 ? 'text-red-400 font-semibold' : 'text-amber-400 font-semibold'}">${agoText}</span>
                    </div>

                    ${errorBoxHtml}

                    <input
                        id="tiwalNoteInput_${surah.id}"
                        type="text"
                        value="${escapeHtmlAttr(info.note)}"
                        oninput="updateTiwalNote('${surah.id}', this.value)"
                        placeholder="مواضع تحتاج تكراراً أو متشابهات..."
                        class="w-full bg-slate-900 border border-slate-800 focus:border-emerald-500/60 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 placeholder-slate-500 outline-none"
                    />
                </div>
            `;
        }).join('')
            : '<div class="col-span-full text-center text-xs text-slate-400 py-6 bg-slate-950/60 rounded-xl border border-slate-800">لا توجد سور في هذا المستوى حالياً.</div>';

        if (summaryBar) {
            summaryBar.className = 'grid grid-cols-2 lg:grid-cols-4 gap-2.5';
            summaryBar.innerHTML = `
                <div class="bg-slate-950/90 border border-emerald-500/30 rounded-xl p-3 text-xs text-slate-300 flex items-center justify-center text-center min-h-[46px] whitespace-nowrap">
                    <span>السور المجدولة: <strong class="text-emerald-400">${completedSurahs.length}</strong></span>
                </div>
                <div class="bg-slate-950/90 border border-cyan-500/30 rounded-xl p-3 text-xs text-slate-300 flex items-center justify-center text-center min-h-[46px] whitespace-nowrap">
                    <span>نافذة الأمان: <strong class="text-cyan-300">${thresholdPhrase}</strong></span>
                </div>
                <div class="bg-slate-950/90 border border-violet-500/30 rounded-xl p-3 text-xs text-slate-300 flex items-center justify-center text-center min-h-[46px] whitespace-nowrap">
                    <span>إجمالي تكرار السور: <strong class="text-violet-300">${khatmaSummary.totalSurahRepeats}</strong></span>
                </div>
                <div class="bg-slate-950/90 border border-amber-500/30 rounded-xl p-3 text-xs text-slate-300 flex items-center justify-center text-center min-h-[46px] whitespace-nowrap">
                    <span>ختمات القرآن (114): <strong class="text-amber-300">${khatmaSummary.fullQuranKhatmas}</strong> <span class="text-slate-400">(اليوم: ${doneCount})</span></span>
                </div>
            `;
        }

        container.innerHTML = cardsHtml;

        if (activeId) {
            const restored = document.getElementById(activeId);
            if (restored && typeof restored.focus === 'function') {
                restored.focus();
                if (activeSelectionStart !== null && activeSelectionEnd !== null && typeof restored.setSelectionRange === 'function') {
                    try { restored.setSelectionRange(activeSelectionStart, activeSelectionEnd); } catch (e) {}
                }
            }
        }
    }

    function isTiwalSectionVisible() {
        const sec = document.getElementById('smartSecTiwal');
        if (!sec) return false;

        const style = window.getComputedStyle(sec);
        if (style.display === 'none' || style.visibility === 'hidden' || Number(style.opacity) === 0) {
            return false;
        }

        const rect = sec.getBoundingClientRect();
        const hasSize = rect.width > 0 && rect.height > 0;
        if (!hasSize) return false;

        const scrollParent = sec.closest('[class*="overflow-y"], [class*="overflow-auto"], .modal-body');
        if (scrollParent) {
            const pRect = scrollParent.getBoundingClientRect();
            const overlapsY = rect.bottom > pRect.top && rect.top < pRect.bottom;
            const overlapsX = rect.right > pRect.left && rect.left < pRect.right;
            return overlapsX && overlapsY;
        }

        return true;
    }

    function syncTiwalOnInteraction() {
        renderTiwalReviewGrid();
    }

    window.renderTiwalReviewGrid = renderTiwalReviewGrid;

    const daysInp = document.getElementById('mutafallitDaysInput');
    if (daysInp && !daysInp.dataset.tiwalBound) {
        daysInp.dataset.tiwalBound = '1';
        daysInp.addEventListener('input', () => setTimeout(syncTiwalOnInteraction, 0));
        daysInp.addEventListener('change', () => setTimeout(syncTiwalOnInteraction, 0));
    }

    ['checkMutafallitSurahs', 'openSmartAddonsModal', 'renderEntries', 'renderDailyEntries', 'saveEntries'].forEach((fnName) => {
        const origFn = window[fnName];
        if (typeof origFn === 'function' && !origFn._tiwalWrapped) {
            window[fnName] = function (...args) {
                const res = origFn.apply(this, args);
                setTimeout(syncTiwalOnInteraction, 20);
                return res;
            };
            window[fnName]._tiwalWrapped = true;
        }
    });

    document.addEventListener('click', (ev) => {
        if (ev && ev.target && (ev.target.closest('#tiwalActionsToolbar') || ev.target.closest('#smartSecVerseErrors'))) return;
        const target = ev && ev.target ? ev.target.closest('button, [onclick], [data-open-smart], #smartSecTiwal') : null;
        if (target) {
            setTimeout(syncTiwalOnInteraction, 40);
        }
    });

    window.addEventListener('storage', (ev) => {
        if (!ev || !ev.key) return;
        if (ev.key.includes('entries') || ev.key.includes('mutafallit') || ev.key.includes('khatmah')) {
            syncTiwalOnInteraction();
        }
        if (ev.key === 'mutqinan_verse_errors_v1' || ev.key === 'mutqinan_verse_error_threshold_v1') {
            if (typeof window.renderVerseErrorsSection === 'function') window.renderVerseErrorsSection();
            syncTiwalOnInteraction();
        }
    });

    let lastEntriesSnapshot = '';
    setInterval(() => {
        if (isTiwalGoalSelectInteracting) return;
        const arr = getEntriesRef();
        const snap = `${arr.length}:${arr.length ? JSON.stringify(arr[arr.length - 1]) : ''}`;
        if (snap !== lastEntriesSnapshot) {
            lastEntriesSnapshot = snap;
            syncTiwalOnInteraction();
        }
    }, 600);

    setInterval(() => {
        if (isTiwalSectionVisible()) {
            tickTiwalCountdowns();
        }
    }, 1000);

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', syncTiwalOnInteraction);
    } else {
        syncTiwalOnInteraction();
    }
})();