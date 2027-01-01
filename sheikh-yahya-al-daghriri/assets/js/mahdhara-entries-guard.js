(function () {
    if (window.__mahdharaUnifiedEntriesGuard) return;
    window.__mahdharaUnifiedEntriesGuard = true;

    const KEY_STUDENTS = 'mutqinan_mahdhara_students_v1';
    const KEY_SUBS = 'mutqinan_mahdhara_submissions_v1';
    const KEY_LINK = 'mutqinan_student_linked_v1';
    const KEY_MAP = 'mutqinan_mahdhara_student_entries_v1';
    const KEY_QURAN = 'quran_entries';
    const KEY_ENDORSED = 'mutqinan_endorsed_entries_v1';
    const SNAPSHOT_KEY = 'mutqinan_mahdhara_entries_backup_v1';
    const ARCHIVE_KEY = 'mutqinan_mahdhara_reset_archive_v1';
    const SUP_SESSION_KEY = 'mutqinan_supervisor_local_session_v1';
    const SB_TABLE = 'mahdhara_state';
    const SB_ROW_ID = 'default';
    const SURAH_CARDS_ID = 'surahCardsSection';

    const PROTECTED_KEYS = [KEY_QURAN, KEY_ENDORSED, KEY_MAP];
    window.__mahdharaProtectedStorageKeys = PROTECTED_KEYS;
    window.__mahdharaCleanEntriesSync = true;
    window.__mahdharaLivePageSwapWired = true;
    window.__mahdharaResetGuardWiredV2 = true;

    let _backupEntriesRef = null;
    let _backupEntriesClone = null;
    let _backupSurahCardsHtml = null;
    let _activeMirrorStudentId = '';
    let _realtimeChannel = null;

    const readJson = (key, fallback) => {
        try {
            const raw = localStorage.getItem(key);
            return raw ? JSON.parse(raw) : fallback;
        } catch (_) {
            return fallback;
        }
    };

    const writeJson = (key, val) => {
        try {
            localStorage.setItem(key, JSON.stringify(val));
        } catch (_) {}
    };

    const esc = (s) => String(s || '').replace(/[&<>"']/g, (c) => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));

    const normCode = (v) => String(v || '').trim().toUpperCase();

    function getStudentRecord(idOrCode, requireActive = false) {
        const students = readJson(KEY_STUDENTS, []);
        if (!Array.isArray(students) || !students.length) return null;

        if (idOrCode) {
            const target = normCode(idOrCode);
            return students.find((s) => {
                if (!s) return false;
                const match = s.id === idOrCode || normCode(s.inviteCode) === target;
                return match && (!requireActive || s.codeStatus === 'active');
            }) || null;
        }

        const link = readJson(KEY_LINK, null);
        if (!link) return null;
        const targetId = String(link.studentId || link.id || '').trim();
        const targetCode = normCode(link.inviteCode);
        return students.find((s) => {
            if (!s) return false;
            const match = (targetId && s.id === targetId) || (targetCode && normCode(s.inviteCode) === targetCode);
            return match && (!requireActive || s.codeStatus === 'active');
        }) || null;
    }

    function getCurrentEntriesArray() {
        if (typeof window.entries !== 'undefined' && Array.isArray(window.entries)) return window.entries;
        if (typeof entries !== 'undefined' && Array.isArray(entries)) return entries;
        return null;
    }

    function readLocalQuranEntries() {
        const fromLs = readJson(KEY_QURAN, null);
        if (Array.isArray(fromLs)) return fromLs.slice(-1000);
        const arr = getCurrentEntriesArray();
        return Array.isArray(arr) ? arr.slice(-1000) : [];
    }

    function getActiveStudentId() {
        const linked = readJson(KEY_LINK, null);
        return String(
            window.__mahdharaActiveStudentId ||
            window._mahdharaActiveChartStudentId ||
            (linked && (linked.studentId || linked.id)) ||
            ''
        ).trim();
    }

    function isSameLocalStudent(student) {
        if (!student) return false;
        const link = readJson(KEY_LINK, null);
        if (!link) return false;
        const linkId = String(link.studentId || link.id || '').trim();
        const linkCode = normCode(link.inviteCode);
        return (linkId && linkId === student.id) || (linkCode && linkCode === normCode(student.inviteCode));
    }

    function isSupervisorMode() {
        const sup = readJson(SUP_SESSION_KEY, null);
        return Boolean(
            window.__isSupervisor ||
            window.__mahdharaSupervisorMode ||
            document.body.getAttribute('data-mahdhara-role') === 'supervisor' ||
            (sup && sup.activeSessionId)
        );
    }

    function extractMapEntries(map, student) {
        if (!map || typeof map !== 'object' || !student) return [];
        const direct = map[student.id];
        if (Array.isArray(direct)) return direct;
        if (Array.isArray(direct?.entries)) return direct.entries;

        const code = normCode(student.inviteCode);
        if (code) {
            for (const [k, v] of Object.entries(map)) {
                if (normCode(k) === code || normCode(v?.inviteCode) === code) {
                    if (Array.isArray(v)) return v;
                    if (Array.isArray(v?.entries)) return v.entries;
                }
            }
        }
        return [];
    }

    function getStudentEntriesWithFallback(studentId) {
        const student = getStudentRecord(studentId, false) || (studentId ? { id: String(studentId), inviteCode: '' } : null);
        if (!student) return [];

        const map = readJson(KEY_MAP, {});
        const mapped = extractMapEntries(map, student);
        if (mapped.length) return mapped;

        const subs = readJson(KEY_SUBS, []);
        const snapFromSubs = (Array.isArray(subs) ? subs : [])
            .filter((x) => x && (x.studentId === student.id || (student.inviteCode && normCode(x.inviteCode) === normCode(student.inviteCode))))
            .flatMap((x) => Array.isArray(x.entriesSnapshot) ? x.entriesSnapshot : []);
        if (snapFromSubs.length) return snapFromSubs;

        if (isSameLocalStudent(student)) {
            return readLocalQuranEntries();
        }
        return [];
    }

    function saveBackupSnapshot(activeId, list) {
        try {
            const map = readJson(KEY_MAP, {});
            const snap = readJson(SNAPSHOT_KEY, { savedAt: Date.now(), map: {} });
            snap.map = Object.assign({}, snap.map || {}, map && typeof map === 'object' ? map : {});
            if (activeId && Array.isArray(list) && list.length > 0) {
                snap.map[activeId] = Object.assign({}, snap.map[activeId] || {}, { entries: list.slice() });
            }
            if (Object.keys(snap.map).length) {
                snap.savedAt = Date.now();
                writeJson(SNAPSHOT_KEY, snap);
            }
        } catch (_) {}
    }

    async function rawSyncStudentEntries(customEntries, targetStudentId) {
        const student = getStudentRecord(targetStudentId, false) || getStudentRecord(null, false);
        if (!student) return { ok: false, reason: 'student_not_found' };

        const list = Array.isArray(customEntries) ? customEntries.slice(-1000) : readLocalQuranEntries();
        if (typeof window.checkMahdharaAutoBackup990 === 'function' && Array.isArray(list) && list.length >= 990) { window.checkMahdharaAutoBackup990(student.id, student.name, list); }
        const isSupervisor = isSupervisorMode();
        const map = readJson(KEY_MAP, {});
        const prevEntries = extractMapEntries(map, student);

        if (!isSupervisor && prevEntries.length > 0 && list.length === 0) {
            console.warn('تم إيقاف مزامنة فارغة لطالب نشط؛ يرجى مراجعة المشرف.');
            return { ok: false, reason: 'blocked_empty_reset_for_active_student' };
        }

        const nextMap = Object.assign({}, map && typeof map === 'object' ? map : {});
        nextMap[student.id] = {
            studentId: student.id,
            inviteCode: student.inviteCode,
            updatedAt: new Date().toISOString(),
            entries: list
        };
        writeJson(KEY_MAP, nextMap);
        saveBackupSnapshot(student.id, list);

        const subs = readJson(KEY_SUBS, []);
        let attached = false;
        const nextSubs = (Array.isArray(subs) ? subs : []).map((sub) => {
            if (attached || !sub) return sub;
            const match = sub.studentId === student.id || (student.inviteCode && normCode(sub.inviteCode) === normCode(student.inviteCode));
            if (match) {
                attached = true;
                return Object.assign({}, sub, { entriesSnapshot: list, entriesSyncedAt: new Date().toISOString() });
            }
            return sub;
        });
        if (attached) writeJson(KEY_SUBS, nextSubs);

        if (typeof window.pushMahdharaToCloud === 'function') {
            try {
                await window.pushMahdharaToCloud({ submissions: nextSubs, student_entries: nextMap });
            } catch (_) {}
        }
        return { ok: true, count: list.length };
    }

    window.syncRegisteredStudentEntriesToCloud = async function (customEntries, targetStudentId) {
        const activeId = targetStudentId || getActiveStudentId();
        const list = Array.isArray(customEntries) ? customEntries : readLocalQuranEntries();
        saveBackupSnapshot(activeId, list);
        return await rawSyncStudentEntries(list, activeId);
    };
    window.syncRegisteredStudentEntriesToCloud.__mahdharaSafeWrappedV2 = true;

    function mountSurahCardsForStudent(studentEntries) {
        const sec = document.getElementById(SURAH_CARDS_ID);
        if (!sec) return;
        if (_backupSurahCardsHtml === null) _backupSurahCardsHtml = sec.innerHTML;

        const scopedEntries = Array.isArray(studentEntries) ? studentEntries : [];
        const renderOriginal =
            (typeof window.renderKhatmahCards === 'function' && window.renderKhatmahCards) ||
            (typeof renderKhatmahCards === 'function' && renderKhatmahCards) ||
            null;

        if (renderOriginal) {
            const prevWindowEntries = window.entries;
            const hasLocalEntries = typeof entries !== 'undefined';
            const prevLocalEntries = hasLocalEntries ? entries : undefined;

            try {
                window.entries = scopedEntries;
                if (hasLocalEntries) entries = scopedEntries;
                renderOriginal(scopedEntries);

                if (typeof window.applyShineForSurahCards === 'function') {
                    window.applyShineForSurahCards();
                }

                const heading = sec.querySelector('h2, h3, [data-surah-cards-title]');
                if (heading && !heading.dataset.previewTagged) {
                    heading.dataset.previewTagged = '1';
                    heading.insertAdjacentHTML(
                        'beforeend',
                        ' <span class="text-xs font-bold text-amber-300">(معاينة حية للطالب)</span>'
                    );
                }
                return;
            } finally {
                window.entries = prevWindowEntries;
                if (hasLocalEntries) entries = prevLocalEntries;
            }
        }

        const bySurah = new Map();
        for (const e of scopedEntries) {
            if (!e || e.type === 'صلاة على النبي') continue;
            const surah = String(e?.surah || e?.type || '').trim();
            if (!surah) continue;
            const from = Number(e?.from);
            const to = Number(e?.to);
            const verses = Number.isFinite(from) && Number.isFinite(to) && to >= from
                ? (to - from + 1)
                : (Number(e?.versesCount) || 0);
            const type = String(e?.type || '').trim();
            const cur = bySurah.get(surah) || { surah, verses: 0, records: 0, types: new Set() };
            cur.verses += verses;
            cur.records += 1;
            if (type) cur.types.add(type);
            bySurah.set(surah, cur);
        }

        const list = Array.from(bySurah.values());
        sec.innerHTML = `
            <div class="rounded-2xl bg-slate-950/90 border border-amber-500/40 p-4 space-y-3" dir="rtl">
                <div class="flex items-center justify-between gap-2">
                    <div class="font-bold text-amber-300 text-sm">بطاقات السور (معاينة حية للطالب)</div>
                    <div class="text-xs text-slate-400">${list.length} سورة</div>
                </div>
                ${list.length
                    ? `<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">${list.map((item) => `
                        <div class="rounded-xl bg-slate-900/90 border border-slate-800 p-3.5 text-right space-y-1.5">
                            <div class="flex items-center justify-between">
                                <span class="font-bold text-amber-300">سورة ${esc(item.surah)}</span>
                                <span class="text-xs text-cyan-300">${item.records} سجل</span>
                            </div>
                            <div class="text-xs text-slate-300">إجمالي الآيات: <strong class="text-white">${item.verses}</strong></div>
                            ${item.types.size ? `<div class="text-[11px] text-slate-400">${esc(Array.from(item.types).join(' · '))}</div>` : ''}
                        </div>
                    `).join('')}</div>`
                    : `<div class="text-center text-slate-400 py-5 text-xs">لا توجد سجلات سور مرفوعة لهذا الطالب بعد.</div>`}
            </div>
        `;
    }

    function restoreSurahCards() {
        if (_backupSurahCardsHtml === null) return;
        const sec = document.getElementById(SURAH_CARDS_ID);
        if (sec) sec.innerHTML = _backupSurahCardsHtml;
        _backupSurahCardsHtml = null;
    }

    function rebuildAllPageViews() {
        for (const fnName of [
            'recomputeDerivedStats', 'rebuildSurahCards', 'renderBadges',
            'renderAchievements', 'renderSummaryCards', 'renderStats',
            'renderTable', 'renderCharts', 'updateCharts', 'refreshAll'
        ]) {
            if (typeof window[fnName] === 'function') {
                try { window[fnName](); } catch (_) {}
            }
        }
        applyResetButtonLock();
        window.dispatchEvent(new CustomEvent('mahdhara:live-student-swap', {
            detail: { active: Boolean(_activeMirrorStudentId), studentId: _activeMirrorStudentId || null }
        }));
    }

    async function pullStudentEntriesFromCloud() {
        const sb = window.__opinionsSb;
        if (!sb) return null;
        try {
            const { data, error } = await sb
                .from(SB_TABLE)
                .select('student_entries')
                .eq('id', SB_ROW_ID)
                .maybeSingle();
            if (error || !data || !data.student_entries || typeof data.student_entries !== 'object') return null;
            const localMap = readJson(KEY_MAP, {});
            const merged = Object.assign({}, localMap && typeof localMap === 'object' ? localMap : {}, data.student_entries);
            writeJson(KEY_MAP, merged);
            return merged;
        } catch (_) {
            return null;
        }
    }

    window.renderStudentEntriesDrawer = function (studentId) {
        const section = document.getElementById('chartsSection');
        if (!section) return;
        let box = document.getElementById('mahdharaStudentEntriesBox');
        const student = getStudentRecord(studentId, false);
        if (!student) { box?.remove(); return; }

        const snapEntries = getStudentEntriesWithFallback(student.id);
        const subs = readJson(KEY_SUBS, []).filter((x) =>
            x && (x.studentId === student.id || (student.inviteCode && normCode(x.inviteCode) === normCode(student.inviteCode)))
        );

        if (!box) {
            box = document.createElement('div');
            box.id = 'mahdharaStudentEntriesBox';
            section.prepend(box);
        }
        box.setAttribute('dir', 'rtl');
        box.className = 'mb-4 rounded-2xl bg-slate-950/90 border border-amber-500/40 p-4 text-xs text-slate-200 space-y-2';
        box.innerHTML = `
            <div class="flex items-center justify-between gap-2">
                <div class="font-bold text-amber-300">سجلات الطالب المسجّل: ${esc(student.name)} (${snapEntries.length} سجل تفصيلي)</div>
                <button type="button" onclick="window.syncMahdharaFromCloud?.(true).then(()=>window.mountStudentLiveOnPage?.('${esc(student.id)}',true))" class="px-2.5 py-1 rounded bg-cyan-500/15 text-cyan-200 border border-cyan-400/40 cursor-pointer">↻ تحديث</button>
            </div>
            ${snapEntries.length
                ? `<div class="max-h-48 overflow-auto space-y-1">${snapEntries.slice(0, 20).map((e) => `<div class="px-2.5 py-1.5 rounded bg-slate-900 border border-slate-800 flex justify-between"><span>${esc(e.date || '')} · ${esc(e.type || '')} · ${esc(e.surah || '')}</span><span class="font-mono text-amber-300">${esc(e.from ?? '')}-${esc(e.to ?? '')}</span></div>`).join('')}</div>`
                : `<div class="text-slate-400">لم يعمّد الطالب سجلاته التفصيلية بعد (الإقرارات في المحضرة: ${subs.length}).</div>`}
        `;
    };

    window.mountStudentLiveOnPage = async function (studentId, fromCloudFirst = true) {
        const id = String(studentId || window._mahdharaActiveChartStudentId || '').trim();
        if (!id) return;

        if (fromCloudFirst) {
            await pullStudentEntriesFromCloud();
        }

        const studentEntries = getStudentEntriesWithFallback(id);
        const targetArr = getCurrentEntriesArray();

        if (!_activeMirrorStudentId && targetArr) {
            _backupEntriesRef = targetArr;
            _backupEntriesClone = targetArr.slice();
        }

        _activeMirrorStudentId = id;
        window.__mahdharaActiveMirrorStudentId = id;
        document.body.setAttribute('data-mahdhara-live-student', id);
        document.getElementById('mahdharaStudentEntriesBox')?.remove();

        if (targetArr) {
            targetArr.splice(0, targetArr.length, ...studentEntries);
        }

        rebuildAllPageViews();
        mountSurahCardsForStudent(studentEntries);
    };

    window.restoreSupervisorLiveOnPage = function () {
        if (!_activeMirrorStudentId) return;
        const targetArr = getCurrentEntriesArray();

        if (_backupEntriesRef && _backupEntriesClone) {
            _backupEntriesRef.splice(0, _backupEntriesRef.length, ..._backupEntriesClone);
        } else if (targetArr) {
            const ownEntries = readJson(KEY_QURAN, []);
            if (Array.isArray(ownEntries)) {
                targetArr.splice(0, targetArr.length, ...ownEntries);
            }
        }

        _backupEntriesRef = null;
        _backupEntriesClone = null;
        _activeMirrorStudentId = '';
        window.__mahdharaActiveMirrorStudentId = null;
        document.body.removeAttribute('data-mahdhara-live-student');

        rebuildAllPageViews();
        restoreSurahCards();
    };

    function applyResetButtonLock() {
    const locked = false;
    document.querySelectorAll('button, [role="button"]').forEach((el) => {
        const label = (el.textContent || '').trim();
        const onclickAttr = el.getAttribute('onclick') || '';
        if (!/إعادة\s*ضبط|تصفير|reset/i.test(label + ' ' + onclickAttr)) return;

        el.disabled = false;
        el.removeAttribute('disabled');
        el.setAttribute('aria-disabled', 'false');
        el.style.pointerEvents = '';
        el.title = 'إعادة ضبط البيانات المحلية';
        el.classList.remove('opacity-50', 'cursor-not-allowed');
    });
}

    window.canResetEntries = function () {
        return true;
    };

    for (const fnName of ['resetAllData', 'resetEntries', 'clearAllEntries', 'factoryReset']) {
        const orig = window[fnName];
        if (typeof orig === 'function' && !orig.__mahdharaGuarded) {
            const guarded = async function (...args) {
                if (!window.canResetEntries()) {
                    alert('إعادة الضبط مقفلة لأنك نشط في المحضرة؛ يرجى مراجعة المشرف.');
                    return false;
                }
                if (isSupervisorMode() && !confirm('تأكيد: سيتم تصفير السجلات المرتبطة. هل تريد المتابعة؟')) {
                    return false;
                }
                return await orig.apply(this, args);
            };
            guarded.__mahdharaGuarded = true;
            window[fnName] = guarded;
        }
    }

    window.supervisorResetStudentEntries = async function (studentId) {
        if (!isSupervisorMode()) return false;
        const id = String(studentId || window._mahdharaActiveChartStudentId || '').trim();
        if (!id) return false;
        if (!confirm(`تأكيد إعادة ضبط سجلات الطالب (${id}) من المحضرة؟`)) return false;

        const map = readJson(KEY_MAP, {});
        if (map && typeof map === 'object' && id in map) {
            const archive = readJson(ARCHIVE_KEY, []);
            archive.unshift({ id, archivedAt: new Date().toISOString(), data: map[id] });
            writeJson(ARCHIVE_KEY, archive.slice(0, 20));
            delete map[id];
            writeJson(KEY_MAP, map);
        }

        await rawSyncStudentEntries([], id);
        return true;
    };

    const origOpen = window.openStudentChartsSnapshot;
    if (typeof origOpen === 'function' && !window.__mahdharaSwapOpenHooked) {
        window.__mahdharaSwapOpenHooked = true;
        window.openStudentChartsSnapshot = async function () {
            const res = origOpen.apply(this, arguments);
            const activeId = window._mahdharaActiveChartStudentId;
            window.renderStudentEntriesDrawer(activeId);
            await window.mountStudentLiveOnPage(activeId, true);
            return res;
        };
    }

    const origReturn = window.returnToMahdharaPerformance;
    if (typeof origReturn === 'function' && !window.__mahdharaSwapReturnHooked) {
        window.__mahdharaSwapReturnHooked = true;
        window.returnToMahdharaPerformance = function () {
            document.getElementById('mahdharaStudentEntriesBox')?.remove();
            window.restoreSupervisorLiveOnPage();
            return origReturn.apply(this, arguments);
        };
    }

    async function subscribeRealtime() {
        if (_realtimeChannel) return;
        const sb = window.__opinionsSb;
        if (!sb || typeof sb.channel !== 'function') return;

        _realtimeChannel = sb
            .channel('mahdhara-live-student-entries')
            .on(
                'postgres_changes',
                { event: '*', schema: 'public', table: SB_TABLE, filter: `id=eq.${SB_ROW_ID}` },
                async () => {
                    if (_activeMirrorStudentId) {
                        await window.mountStudentLiveOnPage(_activeMirrorStudentId, true);
                    }
                }
            )
            .subscribe();
    }

    setTimeout(subscribeRealtime, 1200);
    setInterval(() => {
        if (document.visibilityState === 'visible' && _activeMirrorStudentId) {
            window.mountStudentLiveOnPage(_activeMirrorStudentId, true);
        }
    }, 8000);

    document.addEventListener('DOMContentLoaded', applyResetButtonLock);
    setTimeout(applyResetButtonLock, 800);
})();

window.jumpToAppSection = window.jumpToAppSection || function (target) {
    if (!target) return;
    const raw = String(target).replace(/^#/, '').trim();
    const map = { charts: 'chartsSection', cards: 'surahCardsSection', table: 'entriesSection' };
    /* SE_FIX_JUMP_TO_SECTION_V66 */ const _tEl = document.getElementById(map[raw] || raw); if (_tEl) { const _y = Math.max(0, _tEl.getBoundingClientRect().top + window.scrollY - 18); window.scrollTo({ top: _y, behavior: 'smooth' }); }
};