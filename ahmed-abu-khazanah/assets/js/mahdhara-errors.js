
/* MAHDHARA-LIVE-ERRORS-BRIDGE-V66 */
(function(){
  const ERR_KEY   = 'mutqinan_verse_errors_v1';
  const SNAP_ID   = '__verse_errors_snap__';
  const SNAP_TYPE = 'verse_errors_snapshot';
  const SURAH_NAMES_AR = [
    'الفاتحة','البقرة','آل عمران','النساء','المائدة','الأنعام','الأعراف','الأنفال','التوبة','يونس',
    'هود','يوسف','الرعد','إبراهيم','الحجر','النحل','الإسراء','الكهف','مريم','طه',
    'الأنبياء','الحج','المؤمنون','النور','الفرقان','الشعراء','النمل','القصص','العنكبوت','الروم',
    'لقمان','السجدة','الأحزاب','سبأ','فاطر','يس','الصافات','ص','الزمر','غافر',
    'فصلت','الشورى','الزخرف','الدخان','الجاثية','الأحقاف','محمد','الفتح','الحجرات','ق',
    'الذاريات','الطور','النجم','القمر','الرحمن','الواقعة','الحديد','المجادلة','الحشر','الممتحنة',
    'الصف','الجمعة','المنافقون','التغابن','الطلاق','التحريم','الملك','القلم','الحاقة','المعارج',
    'نوح','الجن','المزمل','المدثر','القيامة','الإنسان','المرسلات','النبأ','النازعات','عبس',
    'التكوير','الانفطار','المطففين','الانشقاق','البروج','الطارق','الأعلى','الغاشية','الفجر','البلد',
    'الشمس','الليل','الضحى','الشرح','التين','العلق','القدر','البينة','الزلزلة','العاديات',
    'القارعة','التكاثر','العصر','الهمزة','الفيل','قريش','الماعون','الكوثر','الكافرون','النصر',
    'المسد','الإخلاص','الفلق','الناس'
  ];
  const SURAH_COUNTS = [
    7,286,200,176,120,165,206,75,129,109,
    123,111,43,52,99,128,111,110,98,135,
    112,78,118,64,77,227,93,88,69,60,
    34,30,73,54,45,83,182,88,75,85,
    54,53,89,59,37,35,38,29,18,45,
    60,49,62,55,78,96,29,22,24,13,
    14,11,11,18,12,12,30,52,52,44,
    28,28,20,56,40,31,50,40,46,42,
    29,19,36,25,22,17,19,26,30,20,
    15,21,11,8,8,19,5,8,8,11,
    11,8,3,9,5,4,7,3,6,3,
    5,4,5,6
  ];

  let _lastPushSig = '';
  let _lastPullTs  = 0;
  let _lastShownCode = '';
  let _sheikhDraft = {};

  function _rt(){ return (window.__seRtdb && window.__seRtdb.db) ? window.__seRtdb : null; }
  function _getSelfCode(){
    for (const k of ['mutqinan_student_linked_v1', 'mahdhara_linked_student_v1', 'mahdhara_linked_student']) {
      try {
        const raw = localStorage.getItem(k);
        if (!raw) continue;
        const o = JSON.parse(raw);
        if (o && o.inviteCode) return String(o.inviteCode).trim().toUpperCase();
      } catch(e){}
    }
    return '';
  }

  function _parseLocalErrors(){
    try {
      const raw = JSON.parse(localStorage.getItem(ERR_KEY) || '{}');
      const items = [];
      const pushItem = (sNum, surah, ayah, count) => {
        const c = Number(count) || 1;
        if (c <= 0) return;
        items.push({ sn: Number(sNum) || 0, s: String(surah || ''), a: Number(ayah) || 0, c: c });
      };
      if (Array.isArray(raw)) {
        raw.forEach(x => {
          if (!x) return;
          pushItem(x.surahNum || x.surahNumber || 0, x.surahName || x.surah || '', x.ayah || x.verse || 0, x.count || x.errors || 1);
        });
      } else if (raw && typeof raw === 'object') {
        Object.keys(raw).forEach(k => {
          const v = raw[k];
          const m = String(k).match(/^(\d+)[:_-](\d+)$/);
          const sn = m ? Number(m[1]) : 0;
          const ay = m ? Number(m[2]) : 0;
          const sName = (sn >= 1 && sn <= 114) ? SURAH_NAMES_AR[sn - 1] : k;
          if (v && typeof v === 'object') {
            pushItem(v.surahNum || sn, v.surahName || v.surah || sName, v.verse || v.ayah || ay, v.count || v.errors || 1);
          } else if (typeof v === 'number' && v > 0) {
            pushItem(sn, sName, ay, v);
          }
        });
      }
      return items.sort((x, y) => y.c - x.c).slice(0, 30);
    } catch(e){ return []; }
  }

  async function _syncStudentSide(){
    if (window.__mahdharaSupervisorMode) return;
    const code = _getSelfCode();
    const rt = _rt();
    if (!code || !rt) return;
    try {
      const pathRef = rt.ref(rt.db, 'mahdhara_students_cloud/' + code + '/tasks');
      const snap = await rt.get(pathRef);
      const list = Array.isArray(snap.val()) ? snap.val() : [];
      // استقبال السجلات المعتمدة من الشيخ وإضافتها مباشرة لـ quran_entries عند الطالب
      try {
        const _appItems = list.filter(x => x && x.type === 'sheikh_approved_entry' && x.entry && x.id);
        if (_appItems.length) {
          const _APPLIED_KEY = 'se_applied_approved_entries_v66';
          let _applied = [];
          try { _applied = JSON.parse(localStorage.getItem(_APPLIED_KEY) || '[]'); if (!Array.isArray(_applied)) _applied = []; } catch(_e){ _applied = []; }
          let _entries = [];
          try { _entries = JSON.parse(localStorage.getItem('quran_entries') || '[]'); if (!Array.isArray(_entries)) _entries = []; } catch(_e){ _entries = []; }
          let _added = false;
          _appItems.forEach(item => {
            if (_applied.includes(item.id)) return;
            _applied.push(item.id);
            const _ie = item.entry || {};
            const _normSS = (s) => String(s || '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/^سورة\s+/, '').replace(/\s+/g, '').trim();
            const _mIdx = _entries.findIndex(e =>
              e &&
              _normSS(e.surah) === _normSS(_ie.surah) &&
              String(e.type || '').trim() === String(_ie.type || '').trim() &&
              Number(e.from) === Number(_ie.from) &&
              Number(e.to) === Number(_ie.to)
            );
            if (_mIdx >= 0) {
              _entries[_mIdx] = Object.assign({}, _entries[_mIdx], _ie);
              if (_ie.approvedBySheikh) delete _entries[_mIdx].returnedBySheikh;
              if (_ie.returnedBySheikh) delete _entries[_mIdx].approvedBySheikh;
              /* SE_RETURNED_TOAST_V66 */
              if (_ie.returnedBySheikh && typeof window.showToast === 'function') {
                try { window.showToast('🔄 أعاد الشيخ (' + (_ie.surah || '') + ' ' + _ie.from + '–' + _ie.to + ') للمراجعة — راجعها وأعد الإرسال للتعميد.'); } catch (_e) {}
              }
            } else {
              _entries.unshift(_ie);
            }
            _added = true;
          });
          if (_added) {
            localStorage.setItem(_APPLIED_KEY, JSON.stringify(_applied));
            localStorage.setItem('quran_entries', JSON.stringify(_entries)); if (Array.isArray(window.entries)) window.entries = _entries;
            if (typeof window.__seRenderTable === 'function') window.__seRenderTable(); else if (typeof window.renderEntries === 'function') window.renderEntries();
            if (typeof window.__schedulePrivatePush === 'function') window.__schedulePrivatePush();
          }
        }
      } catch(_e){}

      /* SE_STUDENT_RECEIVE_UNLINK_V66 */
      if (list.some(x => x && x.type === 'sheikh_removed_student')) {
        try {
          localStorage.removeItem('mutqinan_student_linked_v1');
          localStorage.removeItem('mutqinan_sheikh_tasks_v1');
          localStorage.removeItem('se_err_snap_owner_code_v66');
          const _emDel = JSON.parse(localStorage.getItem('mutqinan_verse_errors_v1') || '{}') || {};
          Object.keys(_emDel).forEach(ek => { if (_emDel[ek] && _emDel[ek].fromSheikh) delete _emDel[ek]; });
          localStorage.setItem('mutqinan_verse_errors_v1', JSON.stringify(_emDel));
          if (typeof window.__renderVerseErrorsSection === 'function') window.__renderVerseErrorsSection();
          const _hubEl = document.getElementById('mhdStudentHubBdV66');
          if (_hubEl) _hubEl.remove();
          if (typeof window.__seRenderTable === 'function') window.__seRenderTable();
          if (typeof window.showToast === 'function') window.showToast('تم إنهاء ارتباطك بالمحضرة من قِبَل المشرف.');
        } catch (_e) {}
        return;
      }
      /* SE_ERR_OWNER_SCOPE_V66 */
      try {
        const _OWNER_K = 'se_err_snap_owner_code_v66';
        const _prevOwner = String(localStorage.getItem(_OWNER_K) || '').trim().toUpperCase();
        const _curOwner = String(code || '').trim().toUpperCase();
        if (_curOwner && _prevOwner !== _curOwner) {
          const _emRaw = JSON.parse(localStorage.getItem('mutqinan_verse_errors_v1') || '{}') || {};
          let _cleaned = false;
          Object.keys(_emRaw).forEach(ek => {
            if (_emRaw[ek] && _emRaw[ek].fromSheikh) {
              delete _emRaw[ek];
              _cleaned = true;
            }
          });
          localStorage.setItem(_OWNER_K, _curOwner);
          if (_cleaned) {
            localStorage.setItem('mutqinan_verse_errors_v1', JSON.stringify(_emRaw));
            if (typeof window.__renderVerseErrorsSection === 'function') window.__renderVerseErrorsSection();
          }
        }
      } catch (_e) {}
      const remoteSnap = list.find(x => x && x.type === SNAP_TYPE);

      if (remoteSnap && remoteSnap.fromSheikh) { const _rItems = Array.isArray(remoteSnap.items) ? remoteSnap.items : [];
        const appliedKey = 'se_err_snap_applied_ts_v66_' + code;
        const lastAppliedTs = Number(localStorage.getItem(appliedKey) || '0') || 0;
        const remoteTs = Number(remoteSnap.updatedAt || 0) || 0;
        if (remoteTs > lastAppliedTs) {
          const dNow = new Date();
          const todayIso = dNow.getFullYear() + '-' + String(dNow.getMonth() + 1).padStart(2, '0') + '-' + String(dNow.getDate()).padStart(2, '0');
          const nextObj = {};
          try {
            const prevAll = JSON.parse(localStorage.getItem(ERR_KEY) || '{}') || {};
            if (prevAll && typeof prevAll === 'object' && !Array.isArray(prevAll)) {
              Object.keys(prevAll).forEach(k => {
                const pv = prevAll[k];
                if (pv && typeof pv === 'object' && !pv.fromSheikh && Number(pv.count || 0) > 0) {
                  nextObj[k] = pv;
                }
              });
            }
          } catch(e){}
          _rItems.forEach(it => {
            if (!it || !it.sn || !it.a) return;
            const sNum = Number(it.sn) || 0;
            const vNum = Number(it.a) || 0;
            const cnt = Number(it.c) || 0;
            if (!sNum || !vNum || cnt <= 0) return;
            const sName = String(it.s || SURAH_NAMES_AR[sNum - 1] || ('سورة ' + sNum)).replace(/^\d+\.\s*/, '').trim();
            nextObj[sNum + ':' + vNum] = {
              surahNum: sNum,
              surahName: sName,
              verse: vNum,
              count: cnt,
              lastErrorDate: todayIso,
              fromSheikh: true
            };
          });
          localStorage.setItem(ERR_KEY, JSON.stringify(nextObj));
          localStorage.setItem(appliedKey, String(remoteTs));
          _lastPullTs = remoteTs;
          if (typeof window.__renderVerseErrorsSection === 'function') window.__renderVerseErrorsSection();
          if (typeof window.__schedulePrivatePush === 'function') window.__schedulePrivatePush();
        }
        return;
      }

      const items = _parseLocalErrors();
      const sig = code + '|' + JSON.stringify(items);
      if (sig === _lastPushSig) return;
      _lastPushSig = sig;
      if (items.length > 0 && !(remoteSnap && remoteSnap.fromSheikh)) {
        const clean = list.filter(x => x && x.type !== SNAP_TYPE);
        clean.push({ id: SNAP_ID, type: SNAP_TYPE, items: items, updatedAt: Date.now() });
        await rt.set(pathRef, clean);
      }
    } catch(e){}
  }

  async function _fetchErrorsForCode(code){
    const rt = _rt();
    if (!rt || !code) return [];
    try {
      const snap = await rt.get(rt.ref(rt.db, 'mahdhara_students_cloud/' + String(code).trim().toUpperCase() + '/tasks'));
      const list = Array.isArray(snap.val()) ? snap.val() : [];
      const found = list.find(x => x && x.type === SNAP_TYPE);
      return (found && Array.isArray(found.items)) ? found.items : [];
    } catch(e){ return []; }
  }

  async function _saveSheikhErrors(code, items){
    const rt = _rt();
    if (!rt || !code) return false;
    try {
      const cleanCode = String(code).trim().toUpperCase();
      const pathRef = rt.ref(rt.db, 'mahdhara_students_cloud/' + cleanCode + '/tasks');
      const snap = await rt.get(pathRef);
      const list = Array.isArray(snap.val()) ? snap.val().filter(x => x && x.type !== SNAP_TYPE) : [];
      if (items.length > 0) {
        list.push({ id: SNAP_ID, type: SNAP_TYPE, fromSheikh: true, items: items, updatedAt: Date.now() });
      }
      await rt.set(pathRef, list);
      return true;
    } catch(e){ return false; }
  }

  const _seAyahCache = {};
  const _SE_THR_KEY = 'mahdhara_err_threshold_v66';

  function _toArDigits(n){
    return String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
  }

  async function _getSurahVerses(sn){
    if (_seAyahCache[sn]) return _seAyahCache[sn];
    const res = await fetch('https://api.alquran.cloud/v1/surah/' + sn + '/quran-uthmani');
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const json = await res.json();
    const list = (json && json.data && Array.isArray(json.data.ayahs))
      ? json.data.ayahs.map(a => ({ num: Number(a.numberInSurah), text: String(a.text || '').trim() }))
      : [];
    if (list.length) _seAyahCache[sn] = list;
    return list;
  }

  window.__sePushApprovedEntryV66 = async function(cleanCode, entryObj) {
    try {
      const _rt2 = _rt();
      const c = String(cleanCode || '').trim().toUpperCase();
      if (!_rt2 || !c || !entryObj) return false;
      const _tRef = _rt2.ref(_rt2.db, 'mahdhara_students_cloud/' + c + '/tasks');
      const _tSnap = await _rt2.get(_tRef);
      const _tList = Array.isArray(_tSnap.val()) ? _tSnap.val() : [];
      const now = Date.now();
      _tList.push({
        id: (entryObj.approvedBySheikh ? 'app_' : 'ret_') + now,
        type: 'sheikh_approved_entry',
        fromSheikh: true,
        entry: Object.assign({}, entryObj, { createdAt: now })
      });
      await _rt2.set(_tRef, _tList);
      return true;
    } catch (_) { return false; }
  };
  function _openRecorderModal(code, name, existingItems){
    _sheikhDraft = {};
    let defaultSurah = 1;
    (existingItems || []).forEach(it => {
      if (!it || !it.a) return;
      const sn = it.sn || (SURAH_NAMES_AR.indexOf(it.s) + 1);
      if (sn > 0) {
        _sheikhDraft[sn + ':' + it.a] = Number(it.c) || 1;
        defaultSurah = sn;
      }
    });

    let curSurah = defaultSurah;
    let curMode = 'text'; // 'text' | 'grid'
    let fromAy = 1;
    let toAy = SURAH_COUNTS[curSurah - 1] || 7;
    const _cleanCInit = String(code || '').trim().toUpperCase();
    const _allStusInit = (() => { try { const r = JSON.parse(localStorage.getItem('mutqinan_mahdhara_students_v1') || '[]'); return Array.isArray(r) ? r : []; } catch (_) { return []; } })();
    const _stuObjInit = _allStusInit.find(st => st && _cleanCInit && String(st.inviteCode || '').trim().toUpperCase() === _cleanCInit) ||
                        _allStusInit.find(st => st && name && String(st.name || '').trim() === String(name || '').trim()) || null;
    const _allSubsInit = (() => { try { const r = JSON.parse(localStorage.getItem('mutqinan_mahdhara_submissions_v1') || '[]'); return Array.isArray(r) ? r : []; } catch (_) { return []; } })();
    const _normS = (s) => String(s || '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/^سورة\s+/, '').replace(/\s+/g, '').trim();
    const _pendingSubsInit = _allSubsInit.filter(sb => {
      if (!sb || sb.status !== 'pending') return false;
      if (_stuObjInit && sb.studentId && sb.studentId === _stuObjInit.id) return true;
      if (_cleanCInit && String(sb.inviteCode || '').trim().toUpperCase() === _cleanCInit) return true;
      return false;
    }).map(sb => {
      const target = _normS(sb.surah);
      let snIdx = -1;
      for (let i = 0; i < SURAH_NAMES_AR.length; i++) {
        if (_normS(SURAH_NAMES_AR[i]) === target) { snIdx = i; break; }
      }
      const snNum = snIdx >= 0 ? (snIdx + 1) : (Number(sb.surahNum) || 0);
      const maxAy = snNum > 0 ? (SURAH_COUNTS[snNum - 1] || 286) : 286;
      const fA = Math.max(1, Number(sb.from) || 1);
      const tA = Math.max(fA, Math.min(maxAy, Number(sb.to) || maxAy));
      return {
        id: sb.id || '',
        type: String(sb.type || 'مراجعة').trim(),
        surah: sb.surah || (snNum > 0 ? SURAH_NAMES_AR[snNum - 1] : ''),
        sn: snNum,
        from: fA,
        to: tA
      };
    }).filter(x => x.sn > 0);
    if (_pendingSubsInit.length > 0) {
      curSurah = _pendingSubsInit[0].sn;
      fromAy = _pendingSubsInit[0].from;
      toAy = _pendingSubsInit[0].to;
    }
    const _pendingBarHtml = _pendingSubsInit.length > 0
      ? '<div id="sePendingSubsBarV66" style="flex-shrink:0;padding:8px 14px;background:rgba(16,185,129,.1);border-bottom:1px solid rgba(16,185,129,.3);display:flex;align-items:center;gap:6px;flex-wrap:wrap;">' +
          '<span style="color:#6ee7b7;font-size:.76rem;font-weight:800;white-space:nowrap;">📌 طلبات التعميد المعلّقة (' + _pendingSubsInit.length + '):</span>' +
          _pendingSubsInit.map((ps, idx) =>
            '<button type="button" data-se-pend-idx="' + idx + '" style="padding:5px 10px;border-radius:9px;border:1px solid ' + (idx === 0 ? 'rgba(245,158,11,.85)' : 'rgba(52,211,153,.45)') + ';background:' + (idx === 0 ? 'rgba(245,158,11,.22)' : 'rgba(15,23,42,.75)') + ';color:' + (idx === 0 ? '#fde68a' : '#d1fae5') + ';font-size:.75rem;font-weight:800;cursor:pointer;white-space:nowrap;">' +
              ps.type + ' · ' + ps.surah + ' (' + ps.from + '–' + ps.to + ')' +
            '</button>'
          ).join('') +
        '</div>'
      : '';
    let savedThreshold = parseInt(localStorage.getItem(_SE_THR_KEY) || '2', 10);
    if (!Number.isFinite(savedThreshold) || savedThreshold < 0) savedThreshold = 2;

    let bd = document.getElementById('seLiveErrPadBd');
    if (bd) bd.remove();
    bd = document.createElement('div');
    bd.id = 'seLiveErrPadBd';
    bd.addEventListener('click', (ev) => {
      const btn = ev.target && ev.target.closest ? ev.target.closest('[data-se-pend-idx]') : null;
      if (!btn) return;
      const idx = Number(btn.getAttribute('data-se-pend-idx'));
      const ps = _pendingSubsInit[idx];
      if (!ps) return;
      const sSel = document.getElementById('seErrSurahSel');
      const fInp = document.getElementById('seErrFromInp');
      const tInp = document.getElementById('seErrToInp');
      if (fInp) { fInp.value = String(ps.from); }
      if (tInp) { tInp.value = String(ps.to); }
      if (sSel) {
        sSel.value = String(ps.sn);
        sSel.dispatchEvent(new Event('change', { bubbles: true }));
      }
      if (fInp) { fInp.dispatchEvent(new Event('input', { bubbles: true })); fInp.dispatchEvent(new Event('change', { bubbles: true })); }
      if (tInp) { tInp.dispatchEvent(new Event('input', { bubbles: true })); tInp.dispatchEvent(new Event('change', { bubbles: true })); }
      bd.querySelectorAll('[data-se-pend-idx]').forEach((b, bi) => {
        const active = bi === idx;
        b.style.borderColor = active ? 'rgba(245,158,11,.85)' : 'rgba(52,211,153,.45)';
        b.style.background = active ? 'rgba(245,158,11,.22)' : 'rgba(15,23,42,.75)';
        b.style.color = active ? '#fde68a' : '#d1fae5';
      });
    });
    bd.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:rgba(2,6,23,.82);display:flex;align-items:center;justify-content:center;padding:12px;backdrop-filter:blur(4px);direction:rtl;';

    const optsHtml = SURAH_NAMES_AR.map((sn, idx) =>
      '<option value="' + (idx + 1) + '"' + ((idx + 1) === curSurah ? ' selected' : '') + '>' + (idx + 1) + '. ' + sn + ' (' + SURAH_COUNTS[idx] + ')</option>'
    ).join('');

    bd.innerHTML =
      '<div style="width:min(820px,100%);max-height:94vh;background:#0f172a;border:1px solid rgba(245,158,11,.45);border-radius:16px;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 24px 60px rgba(0,0,0,.6);font-family:inherit;">' +
        '<div style="flex-shrink:0;padding:10px 14px;background:#1e293b;border-bottom:1px solid rgba(148,163,184,.2);display:flex;align-items:center;justify-content:space-between;gap:8px;">' +
          '<div>' +
            '<div style="color:#fde68a;font-size:.95rem;font-weight:800;">📖 تسجيل أخطاء: ' + (name || 'الطالب') + '</div>' +
            '<div style="color:#94a3b8;font-size:.72rem;">اضغط على الآية مباشرة لتسجيل خطأ (+1) — واضغط (−) للتراجع</div>' +
          '</div>' +
          '<button type="button" id="seErrCloseX" style="width:32px;height:32px;border-radius:8px;border:1px solid rgba(148,163,184,.3);background:#0f172a;color:#e2e8f0;font-size:1.1rem;cursor:pointer;">✕</button>' +
        '</div>' +

        _pendingBarHtml +
        '<div style="flex-shrink:0;padding:9px 14px;display:flex;flex-wrap:wrap;gap:8px;align-items:center;border-bottom:1px solid rgba(148,163,184,.15);background:#0b1220;">' +
          '<select id="seErrSurahSel" style="flex:1;min-width:165px;padding:7px 10px;border-radius:10px;border:1px solid #334155;background:#1e293b;color:#f8fafc;font-size:.82rem;font-weight:700;">' + optsHtml + '</select>' +
          '<div style="display:flex;align-items:center;gap:4px;font-size:.76rem;color:#cbd5e1;">' +
            '<span>من</span><input id="seErrFromInp" type="number" min="1" value="' + fromAy + '" style="width:54px;padding:5px 6px;border-radius:8px;border:1px solid #334155;background:#1e293b;color:#fff;text-align:center;">' +
            '<span>إلى</span><input id="seErrToInp" type="number" min="1" value="' + toAy + '" style="width:54px;padding:5px 6px;border-radius:8px;border:1px solid #334155;background:#1e293b;color:#fff;text-align:center;">' +
          '</div>' +
          '<div style="display:flex;border-radius:10px;overflow:hidden;border:1px solid #334155;">' +
            '<button type="button" id="seModeTextBtn" style="padding:6px 10px;font-size:.75rem;font-weight:800;border:none;cursor:pointer;background:#f59e0b;color:#0f172a;">📖 نص الآيات</button>' +
            '<button type="button" id="seModeGridBtn" style="padding:6px 10px;font-size:.75rem;font-weight:800;border:none;cursor:pointer;background:#1e293b;color:#cbd5e1;">🔢 أرقام</button>' +
          '</div>' +
        '</div>' +

        '<div id="seErrSummaryChips" style="flex-shrink:0;min-height:42px;max-height:92px;padding:9px 14px;display:flex;flex-wrap:wrap;align-items:center;gap:7px;overflow-y:auto;background:rgba(15,23,42,.95);border-bottom:1px solid rgba(245,158,11,.25);"></div>' +

        '<div id="seErrContentArea" style="flex:1;min-height:0;overflow-y:auto;padding:12px 14px;"></div>' +

        '<div id="seErrDecisionBox" style="flex-shrink:0;display:none;padding:12px 14px;background:rgba(15,23,42,.98);border-top:2px solid #f59e0b;"></div>' +

        '<div id="seErrFooterBar" style="flex-shrink:0;padding:10px 14px;background:#1e293b;border-top:1px solid rgba(148,163,184,.2);display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between;">' +
          '<div style="display:flex;align-items:center;gap:8px;font-size:.78rem;color:#e2e8f0;">' +
            '<span style="font-weight:800;color:#fde68a;">الحد المسموح للأخطاء:</span>' +
            '<input id="seErrThrInp" type="number" min="0" max="50" value="' + savedThreshold + '" style="width:48px;padding:4px 6px;border-radius:8px;border:1px solid #475569;background:#0f172a;color:#fde68a;text-align:center;font-weight:800;">' +
            '<span id="seErrLiveBadge" style="padding:4px 9px;border-radius:999px;font-size:.74rem;font-weight:800;"></span>' +
          '</div>' +
          '<div style="display:flex;gap:6px;">' +
            '<button type="button" id="seErrCancelBtn" style="padding:7px 12px;border-radius:10px;border:1px solid #475569;background:#0f172a;color:#cbd5e1;font-size:.8rem;font-weight:700;cursor:pointer;">إغلاق</button>' +
            '<button type="button" id="seErrSaveFinishBtn" style="padding:7px 14px;border-radius:10px;border:1px solid #10b981;background:#059669;color:#fff;font-size:.82rem;font-weight:800;cursor:pointer;">💾 حفظ وإنهاء التسميع</button>' +
          '</div>' +
        '</div>' +
      '</div>';

    document.body.appendChild(bd);

    const sel = bd.querySelector('#seErrSurahSel');
    const fromInp = bd.querySelector('#seErrFromInp');
    const toInp = bd.querySelector('#seErrToInp');
    const modeTextBtn = bd.querySelector('#seModeTextBtn');
    const modeGridBtn = bd.querySelector('#seModeGridBtn');
    const chipsBox = bd.querySelector('#seErrSummaryChips');
    const content = bd.querySelector('#seErrContentArea');
    const thrInp = bd.querySelector('#seErrThrInp');
    const liveBadge = bd.querySelector('#seErrLiveBadge');
    const decisionBox = bd.querySelector('#seErrDecisionBox');
    const footerBar = bd.querySelector('#seErrFooterBar');

    function _totalErrors(){
      return Object.values(_sheikhDraft).reduce((acc, v) => acc + (Number(v) || 0), 0);
    }

    function _getThr(){
      const n = parseInt(thrInp.value || '0', 10);
      return (Number.isFinite(n) && n >= 0) ? n : 2;
    }

    function _refreshHeaderStats(){
      const total = _totalErrors();
      const thr = _getThr();
      const ok = total <= thr;
      liveBadge.textContent = 'الأخطاء: ' + total + ' / الحد: ' + thr;
      liveBadge.style.background = ok ? 'rgba(16,185,129,.2)' : 'rgba(244,63,94,.22)';
      liveBadge.style.border = ok ? '1px solid rgba(16,185,129,.5)' : '1px solid rgba(244,63,94,.55)';
      liveBadge.style.color = ok ? '#a7f3d0' : '#fecdd3';

      const keys = Object.keys(_sheikhDraft).filter(k => _sheikhDraft[k] > 0);
      if (!keys.length) {
        chipsBox.innerHTML = '<span style="font-size:.74rem;color:#64748b;">لا توجد أخطاء مسجّلة حتى الآن.</span>';
        return;
      }
      chipsBox.innerHTML = keys.map(k => {
        const parts = k.split(':');
        const sn = Number(parts[0]), ay = Number(parts[1]), cnt = _sheikhDraft[k];
        return '<span style="display:inline-flex;align-items:center;gap:5px;padding:3px 8px;border-radius:999px;background:rgba(244,63,94,.18);border:1px solid rgba(244,63,94,.45);color:#fecdd3;font-size:.72rem;font-weight:700;">' +
          (SURAH_NAMES_AR[sn - 1] || ('س' + sn)) + ' ' + ay + ' (×' + cnt + ')' +
          '<button type="button" data-del-k="' + k + '" style="background:none;border:none;color:#fda4af;cursor:pointer;font-weight:900;padding:0 2px;">×</button>' +
        '</span>';
      }).join('');
      chipsBox.querySelectorAll('[data-del-k]').forEach(b => {
        b.onclick = () => {
          delete _sheikhDraft[b.getAttribute('data-del-k')];
          _refreshHeaderStats();
          _renderContent();
        };
      });
    }

    async function _renderContent(){
      const maxAy = SURAH_COUNTS[curSurah - 1] || 7;
      let f = Math.max(1, Math.min(maxAy, parseInt(fromInp.value || '1', 10) || 1));
      let tEnd = Math.max(f, Math.min(maxAy, parseInt(toInp.value || String(maxAy), 10) || maxAy));
      fromAy = f; toAy = tEnd;

      if (curMode === 'grid') {
        let html = '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(54px,1fr));gap:6px;">';
        for (let i = f; i <= tEnd; i++) {
          const k = curSurah + ':' + i;
          const cnt = _sheikhDraft[k] || 0;
          const bg = cnt > 0 ? 'rgba(244,63,94,.28)' : '#1e293b';
          const br = cnt > 0 ? '#f43f5e' : '#334155';
          html += '<button type="button" data-ay="' + i + '" style="padding:8px 4px;border-radius:10px;border:1px solid ' + br + ';background:' + bg + ';color:#f8fafc;font-size:.82rem;font-weight:800;cursor:pointer;position:relative;">' +
            i + (cnt > 0 ? '<div style="font-size:.66rem;color:#fecdd3;">×' + cnt + '</div>' : '') +
          '</button>';
        }
        html += '</div>';
        content.innerHTML = html;
        content.querySelectorAll('[data-ay]').forEach(btn => {
          btn.onclick = () => {
            const ay = Number(btn.getAttribute('data-ay'));
            const k = curSurah + ':' + ay;
            _sheikhDraft[k] = (_sheikhDraft[k] || 0) + 1;
            _refreshHeaderStats();
            _renderContent();
          };
          btn.oncontextmenu = (ev) => {
            ev.preventDefault();
            const ay = Number(btn.getAttribute('data-ay'));
            const k = curSurah + ':' + ay;
            if ((_sheikhDraft[k] || 0) > 1) _sheikhDraft[k]--;
            else delete _sheikhDraft[k];
            _refreshHeaderStats();
            _renderContent();
          };
        });
        return;
      }

      content.innerHTML = '<div style="padding:28px;text-align:center;color:#94a3b8;font-size:.85rem;">⏳ جاري تحميل نص آيات سورة ' + (SURAH_NAMES_AR[curSurah - 1] || '') + '...</div>';
      try {
        const verses = await _getSurahVerses(curSurah);
        const filtered = verses.filter(v => v.num >= f && v.num <= tEnd);
        if (!filtered.length) {
          content.innerHTML = '<div style="padding:20px;text-align:center;color:#fca5a5;">لا توجد آيات في هذا النطاق.</div>';
          return;
        }
        content.innerHTML = '<div style="display:flex;flex-direction:column;gap:8px;">' +
          filtered.map(v => {
            const k = curSurah + ':' + v.num;
            const cnt = _sheikhDraft[k] || 0;
            const bg = cnt > 0 ? 'rgba(225,29,72,.2)' : 'rgba(30,41,59,.65)';
            const br = cnt > 0 ? 'rgba(244,63,94,.75)' : 'rgba(148,163,184,.18)';
            return '<div data-v-row="' + v.num + '" style="padding:10px 12px;border-radius:12px;border:1px solid ' + br + ';background:' + bg + ';display:flex;align-items:flex-start;justify-content:space-between;gap:10px;cursor:pointer;transition:.12s;">' +
              '<div style="flex:1;color:#f8fafc;font-size:1.55rem;line-height:2.35;font-family:\'Amiri\',\'Scheherazade New\',\'Traditional Arabic\',serif;">' +
                v.text + ' <span style="color:#fbbf24;font-size:1.2rem;font-weight:700;">﴿' + _toArDigits(v.num) + '﴾</span>' +
              '</div>' +
              '<div style="display:flex;flex-direction:column;align-items:center;gap:4px;min-width:44px;">' +
                (cnt > 0
                  ? '<span style="padding:2px 8px;border-radius:999px;background:#e11d48;color:#fff;font-size:.72rem;font-weight:900;">×' + cnt + '</span>' +
                    '<button type="button" data-dec-v="' + v.num + '" style="width:28px;height:24px;border-radius:7px;border:1px solid #475569;background:#0f172a;color:#e2e8f0;font-weight:900;cursor:pointer;">−</button>'
                  : '<span style="font-size:.66rem;color:#64748b;">+ خطأ</span>') +
              '</div>' +
            '</div>';
          }).join('') +
        '</div>';

        content.querySelectorAll('[data-v-row]').forEach(row => {
          row.onclick = (ev) => {
            if (ev.target && ev.target.closest && ev.target.closest('[data-dec-v]')) return;
            const ay = Number(row.getAttribute('data-v-row'));
            const k = curSurah + ':' + ay;
            _sheikhDraft[k] = (_sheikhDraft[k] || 0) + 1;
            _refreshHeaderStats();
            _renderContent();
          };
        });
        content.querySelectorAll('[data-dec-v]').forEach(btn => {
          btn.onclick = (ev) => {
            ev.stopPropagation();
            const ay = Number(btn.getAttribute('data-dec-v'));
            const k = curSurah + ':' + ay;
            if ((_sheikhDraft[k] || 0) > 1) _sheikhDraft[k]--;
            else delete _sheikhDraft[k];
            _refreshHeaderStats();
            _renderContent();
          };
        });
      } catch(e) {
        content.innerHTML = '<div style="padding:24px;text-align:center;color:#fde68a;font-size:.82rem;">⚠️ تعذر تحميل نص الآيات (تأكد من الاتصال بالإنترنت).<br>تم تحويلك لوضع الأرقام.</div>';
        setTimeout(() => { curMode = 'grid'; _updateModeButtons(); _renderContent(); }, 900);
      }
    }

    function _updateModeButtons(){
      if (curMode === 'text') {
        modeTextBtn.style.background = '#f59e0b'; modeTextBtn.style.color = '#0f172a';
        modeGridBtn.style.background = '#1e293b'; modeGridBtn.style.color = '#cbd5e1';
      } else {
        modeGridBtn.style.background = '#f59e0b'; modeGridBtn.style.color = '#0f172a';
        modeTextBtn.style.background = '#1e293b'; modeTextBtn.style.color = '#cbd5e1';
      }
    }

    sel.onchange = () => {
      curSurah = Number(sel.value) || 1;
      fromInp.value = '1';
      toInp.value = String(SURAH_COUNTS[curSurah - 1] || 7);
      _renderContent();
    };
    fromInp.onchange = () => _renderContent();
    toInp.onchange = () => _renderContent();
    thrInp.onchange = () => {
      localStorage.setItem(_SE_THR_KEY, String(_getThr()));
      _refreshHeaderStats();
    };
    modeTextBtn.onclick = () => { curMode = 'text'; _updateModeButtons(); _renderContent(); };
    modeGridBtn.onclick = () => { curMode = 'grid'; _updateModeButtons(); _renderContent(); };

    const closeAll = () => bd.remove();
    bd.querySelector('#seErrCloseX').onclick = closeAll;
    bd.querySelector('#seErrCancelBtn').onclick = closeAll;

    bd.querySelector('#seErrSaveFinishBtn').onclick = async () => {
      const saveBtn = bd.querySelector('#seErrSaveFinishBtn');
      saveBtn.disabled = true;
      saveBtn.textContent = '⏳ جاري الحفظ...';
      const items = Object.keys(_sheikhDraft)
        .filter(k => _sheikhDraft[k] > 0)
        .map(k => {
          const parts = k.split(':');
          const sn = Number(parts[0]), ay = Number(parts[1]);
          return { sn: sn, s: SURAH_NAMES_AR[sn - 1] || ('سورة ' + sn), a: ay, c: _sheikhDraft[k] };
        });

      try {
        const rt = _rt();
        const cleanCode = String(code || '').trim().toUpperCase();
        if (rt && cleanCode) {
          const pathRef = rt.ref(rt.db, 'mahdhara_students_cloud/' + cleanCode + '/tasks');
          const snap = await rt.get(pathRef);
          const list = Array.isArray(snap.val()) ? snap.val() : [];
          const clean = list.filter(x => x && x.type !== SNAP_TYPE);
          clean.push({ id: SNAP_ID, type: SNAP_TYPE, fromSheikh: true, items: items, updatedAt: Date.now() });
          await rt.set(pathRef, clean);
        }
        const liveBody = document.getElementById('seLiveBody');
        if (liveBody && typeof _renderErrorsCard === 'function') {
          _renderErrorsCard(liveBody, cleanCode, name, items);
        }
      } catch(e){}

      const total = _totalErrors();
      const thr = _getThr();
      const suggestApprove = total <= thr;

      footerBar.style.display = 'none';
      decisionBox.style.display = 'block';
      const _SUBS_KEY = 'mutqinan_mahdhara_submissions_v1';
      const _STUS_KEY = 'mutqinan_mahdhara_students_v1';
      function _loadArr(k){ try { const a = JSON.parse(localStorage.getItem(k) || '[]'); return Array.isArray(a) ? a : []; } catch(e){ return []; } }
      function _normSurahName(s){ return String(s || '').replace(/^\d+\.\s*/, '').replace(/^سورة\s+/, '').trim(); }

      const allStus = _loadArr(_STUS_KEY);
      const cleanC = String(code || '').trim().toUpperCase();
      const stuObj = allStus.find(st => st && (String(st.inviteCode || '').trim().toUpperCase() === cleanC || String(st.code || '').trim().toUpperCase() === cleanC)) ||
                     allStus.find(st => st && name && String(st.name || '').trim() === String(name || '').trim()) || null;

      const allSubs = _loadArr(_SUBS_KEY);
      const curSName = SURAH_NAMES_AR[curSurah - 1] || '';
      const pendingForStu = allSubs.filter(sb => {
        if (!sb || sb.status !== 'pending') return false;
        if (stuObj && sb.studentId && sb.studentId === stuObj.id) return true;
        if (cleanC && String(sb.inviteCode || '').trim().toUpperCase() === cleanC) return true;
        // تم إيقاف المطابقة برقم الجوال لتفادي التقاط سجلات قديمة
        return false;
      });
      const matchedSub = pendingForStu.find(sb => _normSurahName(sb.surah) === _normSurahName(curSName)) || pendingForStu[0] || null;

      const linkLine = matchedSub
        ? '<div style="margin-top:4px;font-size:.74rem;color:#6ee7b7;font-weight:700;">📌 مرتبط بطلب تعميد معلّق: ' + (matchedSub.surah || curSName) + ' (' + (matchedSub.from || 1) + '–' + (matchedSub.to || '') + ')</div>'
        : '<div style="margin-top:4px;font-size:.74rem;color:#93c5fd;font-weight:700;">ℹ️ لا يوجد طلب تعميد معلّق — النوع عند الاعتماد: <select id="seDecTypeSel" style="margin-right:4px;padding:2px 8px;border-radius:7px;border:1px solid #3b82f6;background:#0f172a;color:#e0f2fe;font-weight:800;font-size:.74rem;"><option value="حفظ">حفظ</option><option value="مراجعة">مراجعة</option><option value="قراءة">قراءة</option></select> (' + curSName + ' ' + fromAy + '–' + toAy + ')</div>';

      decisionBox.innerHTML =
        '<div style="text-align:center;margin-bottom:10px;">' +
          '<div style="color:#f8fafc;font-size:.9rem;font-weight:800;">✅ تم حفظ ومزامنة الأخطاء (' + total + ' خطأ / الحد: ' + thr + ')</div>' +
          '<div style="color:#fde68a;font-size:.76rem;margin-top:3px;">' +
            (suggestApprove ? 'الاقتراح التلقائي: قبول التعميد (ضمن الحد المسموح).' : 'الاقتراح التلقائي: إرجاع للمراجعة (تجاوز الحد المسموح).') +
          '</div>' +
          linkLine +
        '</div>' +
        '<div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">' +
          '<button type="button" id="seDecApproveBtn" style="flex:1;min-width:140px;padding:10px 14px;border-radius:10px;border:2px solid ' + (suggestApprove ? '#10b981' : '#334155') + ';background:' + (suggestApprove ? '#059669' : '#1e293b') + ';color:#fff;font-size:.85rem;font-weight:800;cursor:pointer;">' + (matchedSub ? '✅ قبول التعميد' : '✅ اعتماد المقطع مباشرة') + (suggestApprove ? ' (مقترح)' : '') + '</button>' +
          '<button type="button" id="seDecReviewBtn" style="flex:1;min-width:140px;padding:10px 14px;border-radius:10px;border:2px solid ' + (!suggestApprove ? '#f59e0b' : '#334155') + ';background:' + (!suggestApprove ? '#b45309' : '#1e293b') + ';color:#fff;font-size:.85rem;font-weight:800;cursor:pointer;">🔄 إرجاع للمراجعة' + (!suggestApprove ? ' (مقترح)' : '') + '</button>' +
        '</div>';

      function _persistSubs(nextList){
        if (typeof window.__saveMahdharaSubmissions === 'function') { window.__saveMahdharaSubmissions(nextList); } else { localStorage.setItem(_SUBS_KEY, JSON.stringify(nextList)); }
        try { if (typeof window.__schedulePrivatePush === 'function') window.__schedulePrivatePush(); } catch(e){}
        try { if (typeof window.renderMahdharaSubmissions === 'function') window.renderMahdharaSubmissions(); } catch(e){}
        try { if (typeof window.renderMahdhara === 'function') window.renderMahdhara(); } catch(e){}
      }

      decisionBox.querySelector('#seDecApproveBtn').onclick = () => {
        const list = _loadArr(_SUBS_KEY);
        const now = Date.now();
        const _dt = new Date(); const dIso = _dt.getFullYear() + '-' + String(_dt.getMonth() + 1).padStart(2, '0') + '-' + String(_dt.getDate()).padStart(2, '0'); const _chosenType = (decisionBox.querySelector('#seDecTypeSel')?.value) || 'حفظ';
        if (matchedSub) {
          const target = list.find(x => x && x.id === matchedSub.id);
          if (target) {
            target.status = 'approved';
            target.reviewedAt = now;
            target.errorCount = total;
            target.reviewNote = 'اعتماد من التسميع المباشر (' + total + ' أخطاء)';
            _persistSubs(list);
          }
          if (typeof window.showToast === 'function') window.showToast('✅ تم تعميد طلب ' + (name || 'الطالب') + ' بنجاح (' + total + ' أخطاء).');
        } else {
          list.unshift({
            id: 'sub_live_' + now,
            studentId: stuObj ? stuObj.id : '',
            studentName: (stuObj && stuObj.name) ? stuObj.name : (name || 'الطالب'),
            phone: stuObj ? (stuObj.phone || '') : '',
            inviteCode: cleanC,
            type: _chosenType,
            createdAt: now,
            surah: curSName,
            from: fromAy,
            to: toAy,
            date: dIso,
            status: 'approved',
            reviewedAt: now,
            errorCount: total,
            source: 'live_recitation',
            reviewNote: 'اعتماد مباشر من جلسة التسميع (' + total + ' أخطاء)'
          });
          _persistSubs(list);
          // إرسال السجل مباشرة ليُضاف تلقائياً في سجل الإنجازات اليومية (quran_entries) عند الطالب
          (async function(){
            try {
              const _rt2 = _rt();
              if (!_rt2 || !cleanC) return;
              const _tRef = _rt2.ref(_rt2.db, 'mahdhara_students_cloud/' + cleanC + '/tasks');
              const _tSnap = await _rt2.get(_tRef);
              const _tList = Array.isArray(_tSnap.val()) ? _tSnap.val() : [];
              const _ayCnt = Math.max(1, (Number(toAy) || 1) - (Number(fromAy) || 1) + 1);
              _tList.push({
                id: 'app_' + now,
                type: 'sheikh_approved_entry',
                fromSheikh: true,
                entry: {
                  date: dIso,
                  type: _chosenType,
                  surah: curSName,
                  from: Number(fromAy) || 1,
                  to: Number(toAy) || 1,
                  count: _ayCnt,
                  pages: Number((_ayCnt / 6).toFixed(1)),
                  approvedBySheikh: true,
                  createdAt: now
                }
              });
              await _rt2.set(_tRef, _tList);
            } catch(_e){}
          })();
          if (typeof window.showToast === 'function') window.showToast('✅ تم اعتماد المقطع وإرساله لسجل الطالب (' + curSName + ' ' + fromAy + '–' + toAy + ').');
        }
        closeAll();
      };

      decisionBox.querySelector('#seDecReviewBtn').onclick = () => {
        const list = _loadArr(_SUBS_KEY);
        const now = Date.now();
        if (matchedSub) {
          const target = list.find(x => x && x.id === matchedSub.id);
          if (target) {
            target.status = 'rejected';
            target.reviewedAt = now;
            target.errorCount = total;
            target.reviewNote = 'أُعيد للمراجعة بعد التسميع (' + total + ' أخطاء)';
            _persistSubs(list);
          }
          if (typeof window.showToast === 'function') window.showToast('🔄 تم إرجاع طلب ' + (name || 'الطالب') + ' للمراجعة مع إرفاق الأخطاء (' + total + ' أخطاء).');
        } else {
          (async function(){
            try {
              const _rt2 = _rt();
              if (!_rt2 || !cleanC) return;
              const _dt = new Date();
              const _dIso = _dt.getFullYear() + '-' + String(_dt.getMonth() + 1).padStart(2, '0') + '-' + String(_dt.getDate()).padStart(2, '0');
              const _chosenType = (decisionBox.querySelector('#seDecTypeSel')?.value) || 'حفظ';
              const _ayCnt = Math.max(1, (Number(toAy) || 1) - (Number(fromAy) || 1) + 1);
              const _tRef = _rt2.ref(_rt2.db, 'mahdhara_students_cloud/' + cleanC + '/tasks');
              const _tSnap = await _rt2.get(_tRef);
              const _tList = Array.isArray(_tSnap.val()) ? _tSnap.val() : [];
              _tList.push({
                id: 'ret_' + now,
                type: 'sheikh_approved_entry',
                fromSheikh: true,
                entry: {
                  date: _dIso,
                  type: _chosenType,
                  surah: curSName,
                  from: Number(fromAy) || 1,
                  to: Number(toAy) || 1,
                  count: _ayCnt,
                  pages: Number((_ayCnt / 6).toFixed(1)),
                  errorCount: total,
                  returnedBySheikh: true,
                  createdAt: now
                }
              });
              await _rt2.set(_tRef, _tList);
            } catch(_e){}
          })();
          if (typeof window.showToast === 'function') window.showToast('🔄 تم إرجاع المقطع للمراجعة وإرساله لسجل الطالب (' + curSName + ' ' + fromAy + '–' + toAy + ').');
        }
        closeAll();
      };
    };

    _refreshHeaderStats();
    _renderContent();
  }

  function _renderErrorsCard(host, code, name, items){
    if (!host) return;
    let card = document.getElementById('seLiveErrorsCard');
    if (!card) {
      card = document.createElement('div');
      card.id = 'seLiveErrorsCard';
      card.style.cssText = 'margin:8px 0;padding:10px 12px;border-radius:12px;background:rgba(120,53,15,.28);border:1px solid rgba(245,158,11,.45);color:#fef3c7;font-size:.78rem;direction:rtl;';
      host.prepend(card);
    }
    const listHtml = items.length
      ? '<div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:6px">' +
          items.slice(0, 8).map(it =>
            '<span style="background:rgba(2,6,23,.65);border:1px solid rgba(245,158,11,.4);border-radius:8px;padding:2px 7px;font-weight:700">' +
              it.s + (it.a ? (' : ' + it.a) : '') + ' <span style="color:#fb7185">(' + it.c + ')</span>' +
            '</span>'
          ).join('') +
        '</div>'
      : '<div style="font-size:.73rem;color:#fde68a;margin-top:4px">لا توجد أخطاء مسجّلة لـ ' + (name || 'الطالب') + ' بعد.</div>';

    card.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">' +
        '<div style="font-weight:900;color:#fbbf24">⚠️ أخطاء ' + (name || 'الطالب') + '</div>' +
        '<button type="button" id="seOpenErrPadBtn" style="padding:5px 10px;border-radius:8px;border:1px solid #f59e0b;background:rgba(180,83,9,.45);color:#fef3c7;font-size:.74rem;font-weight:800;cursor:pointer">✍️ تسجيل أخطاء الآيات</button>' +
      '</div>' +
      listHtml;

    card.querySelector('#seOpenErrPadBtn').onclick = () => _openRecorderModal(code, name, items);
  }

  async function _checkLiveModalSelection(){
    const bd = document.getElementById('seLiveBd');
    if (!bd || !bd.classList.contains('is-open')) return;
    const body = bd.querySelector('#seLiveBody');
    if (!body) return;
    const checked = body.querySelector('input[type="radio"]:checked, input[type="checkbox"]:checked');
    const selectedCode = checked ? (checked.getAttribute('data-code') || checked.value || '') : '';
    const cleanCode = String(selectedCode).trim().toUpperCase();
    if (!cleanCode || !/^MHD-/.test(cleanCode)) return;
    if (cleanCode === _lastShownCode && document.getElementById('seLiveErrorsCard')) return;
    _lastShownCode = cleanCode;
    const rowText = (checked.closest('label') || checked.parentElement || {}).textContent || 'الطالب';
    const stuName = rowText.split('(')[0].trim();
    const items = await _fetchErrorsForCode(cleanCode);
    _renderErrorsCard(body, cleanCode, stuName, items);
  }

  setInterval(_syncStudentSide, 15000);
  setTimeout(_syncStudentSide, 3500);
  setInterval(_checkLiveModalSelection, 2500);
})();
