
/* MAHDHARA-STUDENT-HUB-V66 */
(function(){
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

  let _activeTab = 'tasks';

  function _getLinked(){
    for (const k of ['quran_username','mahdhara_title_v1','mutqinan_student_linked_v1', 'mahdhara_linked_student_v1', 'mahdhara_linked_student']) {
      try {
        const raw = localStorage.getItem(k);
        if (!raw) continue;
        const o = JSON.parse(raw);
        if (o && o.inviteCode && /^MHD-/i.test(String(o.inviteCode).trim())) return o;
      } catch(e){}
    }
    return null;
  }

  function _esc(s){
    return String(s || '').replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));
  }

  function _surahNumByName(name){
    const clean = String(name || '').replace(/^\d+\.\s*/, '').replace(/^سورة\s+/, '').trim();
    const idx = SURAH_NAMES_AR.indexOf(clean);
    return idx >= 0 ? (idx + 1) : 0;
  }

  function _periodAr(p){
    if (p === 'morning') return 'الصباح';
    if (p === 'mid') return 'الظهر/العصر';
    if (p === 'evening') return 'المساء';
    return p || '';
  }

  function _statusMeta(st){
    if (st === 'present') return { label: 'حاضر', color: '#34d399', bg: 'rgba(16,185,129,.18)', br: 'rgba(16,185,129,.5)' };
    if (st === 'late')    return { label: 'متأخر', color: '#fbbf24', bg: 'rgba(245,158,11,.2)', br: 'rgba(245,158,11,.5)' };
    if (st === 'excused') return { label: 'مستأذن', color: '#38bdf8', bg: 'rgba(2,132,199,.2)', br: 'rgba(56,189,248,.5)' };
    if (st === 'absent')  return { label: 'غائب', color: '#fb7185', bg: 'rgba(225,29,72,.2)', br: 'rgba(244,63,94,.5)' };
    return { label: String(st || ''), color: '#cbd5e1', bg: 'rgba(51,65,85,.4)', br: 'rgba(148,163,184,.3)' };
  }

  function _getData(linked){
    let tasks = [];
    try {
      const raw = JSON.parse(localStorage.getItem('mutqinan_sheikh_tasks_v1') || '[]');
      if (Array.isArray(raw)) {
        tasks = raw.filter(x => x && x.type !== 'verse_errors_snapshot' && x.type !== 'sheikh_approved_entry' && x.type !== 'period_change_request');
        /* SE_HIDE_APPROVED_TASKS_V66 */
        try {
          const _qeAll = JSON.parse(localStorage.getItem('quran_entries') || '[]');
          const _normST = (s) => String(s || '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/^سورة\s+/, '').replace(/\s+/g, '').trim();
          const _subAll = (() => { try { const r = JSON.parse(localStorage.getItem('mutqinan_mahdhara_submissions_v1') || '[]'); return Array.isArray(r) ? r : []; } catch (_) { return []; } })();
          const _mySidT = (linked && linked.studentId) ? String(linked.studentId) : '';
          const _myCodeT = (linked && linked.inviteCode) ? String(linked.inviteCode).trim().toUpperCase() : '';
          const _appSubs = _subAll.filter(s => s && s.status === 'approved' && s.surah && ((_mySidT && s.studentId === _mySidT) || (_myCodeT && String(s.inviteCode || '').trim().toUpperCase() === _myCodeT)));
          const _appEntries = (Array.isArray(_qeAll) ? _qeAll.filter(e => e && (e.approvedBySheikh === true || e.endorsed === true)) : []).concat(_appSubs);
          if (_appEntries.length) {
            tasks = tasks.filter(tk => {
              if (!tk || tk.type === 'live_session' || !tk.surah) return true;
              const _tS = _normST(tk.surah);
              const _tType = String(tk.type || '').trim();
              const _tF = Math.max(1, Number(tk.from) || 1);
              const _tT = Math.max(_tF, Number(tk.to) || _tF);
              /* SE_ALLOW_REPEAT_REVIEW_TASK_V66 */
              const _tkTs = (() => {
                const raw = tk.createdAt || tk.sentAt || tk.updatedAt || '';
                const n = Number(raw);
                if (Number.isFinite(n) && n > 1000000000) return n;
                const p = Date.parse(String(raw || ''));
                return Number.isFinite(p) ? p : 0;
              })();
              const _tkDate = String(tk.due || tk.date || '').slice(0, 10);
              const _isDone = _appEntries.some(ae => {
                if (_normST(ae.surah) !== _tS) return false;
                if (_tType && String(ae.type || '').trim() !== _tType) return false;
                const _aF = Math.max(1, Number(ae.from) || 1);
                const _aT = Math.max(_aF, Number(ae.to) || _aF);
                if (!(_aF <= _tF && _aT >= _tT)) return false;
                if (_tType === 'مراجعة') {
                  const _aeRawTs = ae.reviewedAt || ae.approvedAt || ae.updatedAt || ae.submittedAt || ae.createdAt || '';
                  const _aeNum = Number(_aeRawTs);
                  const _aeTs = (Number.isFinite(_aeNum) && _aeNum > 1000000000) ? _aeNum : (Number.isFinite(Date.parse(String(_aeRawTs || ''))) ? Date.parse(String(_aeRawTs || '')) : 0);
                  const _aeDate = String(ae.date || '').slice(0, 10);
                  if (_tkTs && _aeTs) return _aeTs >= _tkTs;
                  if (_tkDate && _aeDate) return _aeDate > _tkDate;
                  return false;
                }
                return true;
              });
              return !_isDone;
            });
          }
        } catch (_) {}
      }
    } catch(e){}

    let errors = [];
    try {
      const em = JSON.parse(localStorage.getItem('mutqinan_verse_errors_v1') || '{}') || {};
      Object.keys(em).forEach(k => {
        const v = em[k];
        if (v && typeof v === 'object' && v.fromSheikh && Number(v.count || 0) > 0) {
          errors.push({ key: k, sn: Number(v.surahNum) || 0, name: v.surahName || '', verse: Number(v.verse) || 1, count: Number(v.count) || 1, date: v.lastErrorDate || '' });
        }
      });
      errors.sort((a, b) => (b.count - a.count) || (a.sn - b.sn) || (a.verse - b.verse));
    } catch(e){}

    let approvals = [];
    try {
      const arr = JSON.parse(localStorage.getItem('quran_entries') || '[]');
      if (Array.isArray(arr)) {
        arr.forEach((e, idx) => {
          if (e && (e.approvedBySheikh || e.returnedBySheikh)) approvals.push({ e, idx });
        }
        );
      }
    
      /* SE_APPROVALS_INCLUDE_SUBS_V66 */
          try {
            const _mySid = (linked && linked.studentId) ? String(linked.studentId) : '';
            const _myCode = (linked && linked.inviteCode) ? String(linked.inviteCode).trim().toUpperCase() : '';
            const _normAp = (s) => String(s || '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/^سورة\s+/, '').replace(/\s+/g, '').trim();
            const _subsAp = JSON.parse(localStorage.getItem('mutqinan_mahdhara_submissions_v1') || '[]');
            /* SE_APPROVALS_ONE_TO_ONE_V66 */
            if (Array.isArray(_subsAp)) {
              const _usedApIdx = new Set();
              _subsAp.forEach(sb => {
                if (!sb || (sb.status !== 'approved' && sb.status !== 'needs_review') || !sb.surah) return;
                const _mine = (_mySid && sb.studentId === _mySid) || (_myCode && String(sb.inviteCode || '').trim().toUpperCase() === _myCode);
                if (!_mine) return;
                const _fA = Math.max(1, Number(sb.from) || 1);
                const _tA = Math.max(_fA, Number(sb.to) || _fA);
                const _sbKey = String(sb.entryKey || '').trim();
                const _sbDate = String(sb.date || '').slice(0, 10);
                let _matchIdx = -1;
                if (_sbKey) {
                  _matchIdx = approvals.findIndex((a, ai) => !_usedApIdx.has(ai) && a && a.e && String(a.e.entryKey || '').trim() === _sbKey);
                }
                if (_matchIdx < 0) {
                  _matchIdx = approvals.findIndex((a, ai) => {
                    if (_usedApIdx.has(ai) || !a || !a.e) return false;
                    if (_normAp(a.e.surah) !== _normAp(sb.surah)) return false;
                    if (String(a.e.type || '').trim() !== String(sb.type || '').trim()) return false;
                    if (Number(a.e.from) !== _fA || Number(a.e.to) !== _tA) return false;
                    const _aDate = String(a.e.date || '').slice(0, 10);
                    return (!_sbDate || !_aDate || _aDate === _sbDate);
                  });
                }
                if (_matchIdx >= 0) {
                  _usedApIdx.add(_matchIdx);
                  return;
                }
                approvals.push({
                  e: {
                    date: sb.date || '',
                    type: String(sb.type || 'مراجعة').trim(),
                    surah: String(sb.surah || '').trim(),
                    from: _fA,
                    to: _tA,
                    count: Math.max(1, _tA - _fA + 1),
                    approvedBySheikh: sb.status === 'approved',
                    returnedBySheikh: sb.status === 'needs_review'
                  },
                  idx: -1
                });
              });
            }
          } catch (_) {}
    } catch(e){}

    // حضور الطالب الشخصي
    const attStats = { present: 0, late: 0, excused: 0, absent: 0, total: 0, rate: 0, log: [] };
    try {
      const sid = linked && linked.studentId ? String(linked.studentId) : '';
      const att = JSON.parse(localStorage.getItem('mutqinan_mahdhara_attendance_v1') || '{}') || {};
      if (sid && att && typeof att === 'object') {
        const dates = Object.keys(att).sort().reverse();
        dates.forEach(d => {
          const day = att[d];
          if (!day || typeof day !== 'object') return;
          Object.keys(day).forEach(per => {
            const st = day[per] && day[per][sid];
            if (!st) return;
            if (attStats[st] !== undefined) attStats[st]++;
            attStats.total++;
            attStats.log.push({ date: d, period: per, status: st });
          });
        });
        if (attStats.total > 0) {
          attStats.rate = Math.round(((attStats.present + attStats.late * 0.75 + attStats.excused * 0.5) / attStats.total) * 100);
        }
      }
    } catch(e){}

    const approvedCount = approvals.filter(a => a.e.approvedBySheikh).length;
    const returnedCount = approvals.filter(a => a.e.returnedBySheikh).length;
    const totalErrHits = errors.reduce((acc, er) => acc + er.count, 0);

    let rating = { label: 'بداية موفقة', color: '#93c5fd', note: 'سيظهر التقييم الدقيق مع زيادة الحضور والتسميع.' };
    if (attStats.total > 0 || approvals.length > 0) {
      const score = (attStats.total > 0 ? attStats.rate * 0.65 : 65) + Math.min(25, approvedCount * 6) - Math.min(20, returnedCount * 4 + totalErrHits * 1.5);
      if (score >= 85) rating = { label: 'ممتاز 🌟', color: '#34d399', note: 'التزام عالٍ وإنجاز متميز — بارك الله فيك!' };
      else if (score >= 70) rating = { label: 'جيد جداً 👍', color: '#60a5fa', note: 'أداء طيب، واصل المراجعة لتثبيت الحفظ.' };
      else if (score >= 55) rating = { label: 'جيد', color: '#fbbf24', note: 'حافظ على الحضور وتقليل الأخطاء المتكررة.' };
      else rating = { label: 'يحتاج متابعة 💪', color: '#fb7185', note: 'ركّز على الحضور ومراجعة تنبيهات حلقة التسميع.' };
    }

    return { tasks, errors, approvals, approvedCount, returnedCount, totalErrHits, attStats, rating };
  }

  function _closeHub(){
    const bd = document.getElementById('mhdStudentHubBdV66');
    if (bd) bd.remove();
  }

  /* SE_AUTO_OPEN_HUB_AFTER_LINK_V66 */ window.__openMahdharaStudentHubV66 = _openHub; function _openHub(initialTab){
    const linked = _getLinked();
    if (!linked) return;
    if (initialTab) _activeTab = initialTab;
    _closeHub();

    const code = String(linked.inviteCode || '').trim().toUpperCase();
    const bd = document.createElement('div');
    bd.id = 'mhdStudentHubBdV66';
    bd.dir = 'rtl';
    bd.style.cssText = 'position:fixed;inset:0;z-index:2147483645;background:rgba(2,6,23,.84);display:flex;align-items:center;justify-content:center;padding:12px;backdrop-filter:blur(4px);';
    bd.onclick = (ev) => { if (ev.target === bd) _closeHub(); };

    const panel = document.createElement('div');
    panel.style.cssText = 'width:min(740px,100%);max-height:92vh;background:#0f172a;border:1px solid rgba(16,185,129,.45);border-radius:18px;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 24px 60px rgba(0,0,0,.6);';
    bd.appendChild(panel);
    document.body.appendChild(bd);

    function _renderHub(){
      const d = _getData(linked);
      const tabBtn = (id, label, count, color) => {
        const active = _activeTab === id;
        return '<button type="button" data-hub-tab="' + id + '" style="flex:1;min-width:110px;padding:8px 8px;border-radius:10px;border:1px solid ' + (active ? color : 'rgba(148,163,184,.2)') + ';background:' + (active ? 'rgba(16,185,129,.18)' : 'rgba(30,41,59,.7)') + ';color:' + (active ? '#fff' : '#cbd5e1') + ';font-size:.75rem;font-weight:800;cursor:pointer;white-space:nowrap;">' + label + (count !== null ? (' (' + count + ')') : '') + '</button>';
      };

      let bodyHtml = '';
      if (_activeTab === 'tasks') {
        const _SURAH_AYAH_COUNTS = [
          7,286,200,176,120,165,206,75,129,109,123,111,43,52,99,128,111,110,98,135,
          112,78,118,64,77,227,93,88,69,60,34,30,73,54,45,83,182,88,75,85,
          54,53,89,59,37,35,38,29,18,45,60,49,62,55,78,96,29,22,24,13,
          14,11,11,18,12,12,30,52,52,44,28,28,20,56,40,31,50,40,46,42,
          29,19,36,25,22,17,19,26,30,20,15,21,11,8,8,19,5,8,8,11,
          11,8,3,9,5,4,7,3,6,3,5,4,5,6
        ];

        const _formatSent = (ts) => {
          if (!ts) return 'اليوم';
          try {
            const dt = new Date(Number(ts));
            if (isNaN(dt.getTime())) return 'اليوم';
            return dt.toLocaleDateString('ar-SA', { year: 'numeric', month: '2-digit', day: '2-digit' });
          } catch(e){ return 'اليوم'; }
        };

        bodyHtml = d.tasks.length
          ? '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(285px,1fr));gap:12px;">' + d.tasks.map(t => {
              const isLive = t.type === 'live_session' || !!t.roomUrl;
              const typeLabel = isLive ? '🎥 جلسة مباشرة' : _esc(t.type || 'مهمة');
              const sn = t.surah ? _surahNumByName(t.surah) : 0;
              const totalAy = (sn >= 1 && sn <= 114) ? _SURAH_AYAH_COUNTS[sn - 1] : 0;
              const fAy = Number(t.from || 1) || 1;
              const tAy = Number(t.to || (totalAy || fAy)) || fAy;
              const spanCnt = Math.max(1, tAy - fAy + 1);
              const estPages = (spanCnt / 6).toFixed(1);
              const surahErrs = sn > 0 ? d.errors.filter(er => er.sn === sn) : [];
              const sentDate = _formatSent(t.createdAt || t.sentAt || t.ts);
              const isSeen = t.status === 'done' || !!t.doneAt;

              const errBoxHtml = surahErrs.length
                ? '<div style="padding:10px 11px;border-radius:11px;background:rgba(69,10,10,.38);border:1px solid rgba(244,63,94,.45);display:flex;flex-direction:column;gap:7px;">' +
                    '<div style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;">' +
                      '<span style="color:#fecdd3;font-size:.76rem;font-weight:800;">⚠️ تنبيهات حلقة التسميع (' + surahErrs.length + '): ' +
                        surahErrs.slice(0, 3).map(er => 'آية ' + er.verse + ' (×' + er.count + ')').join('، ') +
                      '</span>' +
                      '<span style="font-size:.66rem;color:#fda4af;">🔒 بيد الشيخ</span>' +
                    '</div>' +
                    '<div style="display:flex;gap:6px;flex-wrap:wrap;">' +
                      surahErrs.slice(0, 3).map(er =>
                        '<button type="button" data-mhd-open-s="' + er.sn + '" data-mhd-open-a="' + er.verse + '" style="padding:4px 10px;border-radius:8px;border:1px solid rgba(56,189,248,.5);background:rgba(2,132,199,.25);color:#bae6fd;font-size:.72rem;font-weight:800;cursor:pointer;">↗ للخطأ (' + er.verse + ')</button>'
                      ).join('') +
                    '</div>' +
                  '</div>'
                : '<div style="padding:8px 11px;border-radius:10px;background:rgba(6,78,59,.2);border:1px dashed rgba(16,185,129,.35);color:#6ee7b7;font-size:.73rem;text-align:center;">✅ لا توجد أخطاء مسجّلة من الشيخ في هذه السورة</div>';

              const noteBoxHtml =
                '<div style="padding:8px 10px;border-radius:10px;background:#070d19;border:1px solid rgba(148,163,184,.18);color:' + (t.note ? '#e2e8f0' : '#64748b') + ';font-size:.73rem;min-height:34px;">' +
                  (t.note ? ('📝 توجيه الشيخ: ' + _esc(t.note)) : 'ملاحظات أو توجيهات إضافية من الشيخ...') +
                '</div>';

              /* SE_TASK_CARD_PENDING_V66 */
              let _taskSubState = '';
              try {
                const _sAll = JSON.parse(localStorage.getItem('mutqinan_mahdhara_submissions_v1') || '[]');
                const _nST = (s) => String(s || '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/^سورة\s+/, '').replace(/\s+/g, '').trim();
                const _sid = (typeof linked !== 'undefined' && linked && linked.studentId) ? String(linked.studentId) : '';
                const _code = (typeof linked !== 'undefined' && linked && linked.inviteCode) ? String(linked.inviteCode).trim().toUpperCase() : '';
                const _tSN = _nST(t.surah);
                const _tTyp = String(t.type || 'حفظ').trim();
                if (Array.isArray(_sAll) && _tSN) {
                  const _hits = _sAll.filter(x => {
                    if (!x || !x.surah) return false;
                    if (!((_sid && x.studentId === _sid) || (_code && String(x.inviteCode || '').trim().toUpperCase() === _code))) return false;
                    if (_nST(x.surah) !== _tSN) return false;
                    if (String(x.type || 'حفظ').trim() !== _tTyp) return false;
                    const _xF = Math.max(1, Number(x.from) || 1);
                    const _xT = Math.max(_xF, Number(x.to) || _xF);
                    return _xF <= fAy && _xT >= tAy;
                  });
                  if (_hits.some(x => x.status === 'pending')) _taskSubState = 'pending';
                  else if (_hits.some(x => x.status === 'needs_review')) _taskSubState = 'needs_review';
                }
              } catch (_) {}
              const _subBtnHtml = (_taskSubState === 'pending')
                ? '<button type="button" disabled style="flex:1;padding:8px 10px;border-radius:9px;border:1px solid rgba(56,189,248,.45);background:rgba(12,74,110,.38);color:#bae6fd;font-size:.77rem;font-weight:800;cursor:default;white-space:nowrap;">⏳ تحت الإجراء</button>'
                : '<button type="button" data-mhd-sub-task="' + _esc(t.id || '') + '" data-mhd-sub-type="' + _esc(t.type || 'حفظ') + '" data-mhd-sub-s="' + _esc(t.surah) + '" data-mhd-sub-f="' + fAy + '" data-mhd-sub-t="' + tAy + '" style="flex:1;padding:8px 10px;border-radius:9px;border:1px solid ' + (_taskSubState === 'needs_review' ? 'rgba(251,113,133,.7)' : 'rgba(245,158,11,.6)') + ';background:' + (_taskSubState === 'needs_review' ? 'linear-gradient(135deg,rgba(136,19,55,.7),rgba(159,18,57,.55))' : 'linear-gradient(135deg,rgba(180,83,9,.55),rgba(146,64,14,.55))') + ';color:' + (_taskSubState === 'needs_review' ? '#fecdd3' : '#fef3c7') + ';font-size:.77rem;font-weight:800;cursor:pointer;white-space:nowrap;">' + (_taskSubState === 'needs_review' ? '↩ إعادة الرفع للتعميد' : '📤 رفع للتعميد') + '</button>';

              const actsHtml = (isLive && t.roomUrl)
                ? '<button type="button" data-mhd-join="' + _esc(t.id || '') + '" data-mhd-url="' + _esc(t.roomUrl) + '" style="width:100%;padding:9px 12px;border-radius:10px;border:1px solid #10b981;background:linear-gradient(135deg,#059669,#047857);color:#fff;font-size:.82rem;font-weight:900;cursor:pointer;">🚀 انضم للجلسة الآن</button>'
                : (sn > 0
                    ? '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
                        '<button type="button" data-mhd-open-s="' + sn + '" data-mhd-open-a="' + fAy + '" data-mhd-open-to="' + tAy + '" data-mhd-open-type="' + _esc(t.type || 'مراجعة') + '" style="flex:1;padding:8px 10px;border-radius:9px;border:1px solid rgba(16,185,129,.55);background:rgba(6,78,59,.45);color:#6ee7b7;font-size:.77rem;font-weight:800;cursor:pointer;white-space:nowrap;">↗ انتقال للمصحف</button>' +
                        _subBtnHtml +
                      '</div>'
                    : '');

              return '<div style="position:relative;padding:14px;border-radius:16px;background:linear-gradient(180deg,#0f172a,#0b1220);border:1px solid ' + (isLive ? 'rgba(244,63,94,.55)' : 'rgba(56,189,248,.28)') + ';box-shadow:0 10px 26px rgba(0,0,0,.38);display:flex;flex-direction:column;gap:10px;">' +

                '<div style="display:flex;align-items:flex-start;justify-content:space-between;gap:8px;">' +
                  '<div>' +
                    '<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">' +
                      '<span style="color:#f8fafc;font-size:1.08rem;font-weight:900;">' + (sn > 0 ? (sn + '. ') : '') + _esc(t.surah || t.title || 'توجيه من الشيخ') + '</span>' +
                      (totalAy > 0 ? ('<span style="color:#94a3b8;font-size:.75rem;">(' + totalAy + ' آية)</span>') : '') +
                    '</div>' +
                    '<div style="display:flex;align-items:center;gap:5px;flex-wrap:wrap;margin-top:6px;">' +
                      '<span style="padding:2px 8px;border-radius:6px;background:rgba(16,185,129,.18);border:1px solid rgba(16,185,129,.45);color:#6ee7b7;font-size:.69rem;font-weight:800;">🕌 من الشيخ</span>' +
                      '<span style="padding:2px 8px;border-radius:6px;background:rgba(30,41,59,.9);border:1px solid rgba(148,163,184,.3);color:#e2e8f0;font-size:.69rem;font-weight:800;">' + typeLabel + '</span>' +
                      (t.surah ? ('<span style="padding:2px 8px;border-radius:6px;background:rgba(56,189,248,.14);border:1px solid rgba(56,189,248,.35);color:#bae6fd;font-size:.69rem;font-weight:700;">' + spanCnt + ' آية · ' + estPages + ' صفحة</span>') : '') +
                    '</div>' +
                  '</div>' +
                  '<span title="مهمة من الشيخ" style="width:28px;height:28px;border-radius:8px;background:rgba(180,83,9,.22);border:1px solid rgba(245,158,11,.4);display:inline-flex;align-items:center;justify-content:center;font-size:.82rem;flex-shrink:0;">📌</span>' +
                '</div>' +

                (t.surah
                  ? '<div style="padding:9px 12px;border-radius:10px;background:rgba(120,53,15,.22);border:1px solid rgba(245,158,11,.4);display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">' +
                      '<span style="color:#fde68a;font-size:.8rem;font-weight:800;">📖 المقطع المطلوب: آية ' + fAy + ' ← ' + tAy + '</span>' +
                      '<span style="color:' + (isSeen ? '#a7f3d0' : '#fca5a5') + ';font-size:.7rem;font-weight:800;">' + (isSeen ? '👁 تم الاطلاع' : '⏳ جديد') + '</span>' +
                    '</div>'
                  : '') +

                actsHtml +

                '<div style="display:flex;align-items:center;justify-content:space-between;font-size:.7rem;color:#94a3b8;padding:0 2px;">' +
                  '<span>تاريخ الإرسال: <strong style="color:#e2e8f0;">' + _esc(sentDate) + '</strong></span>' +
                  '<span style="color:' + (isSeen ? '#6ee7b7' : '#fbbf24') + ';font-weight:700;">' + (isSeen ? 'جاهز للتسميع' : 'بانتظار القراءة') + '</span>' +
                '</div>' +

                errBoxHtml +
                noteBoxHtml +
              '</div>';
            }).join('') + '</div>'
          : '<div style="padding:28px;text-align:center;color:#94a3b8;font-size:.84rem;">لا توجد مهام معلّقة حالياً — أحسنت! 🌟</div>';
      } else if (_activeTab === 'errors') {
        bodyHtml = d.errors.length
          ? '<div style="padding:7px 10px;border-radius:10px;background:rgba(180,83,9,.2);border:1px solid rgba(245,158,11,.4);color:#fde68a;font-size:.74rem;text-align:center;margin-bottom:4px;">🕌 هذه الأخطاء مسجّلة من الشيخ — اعتماد إتقانها بيد الشيخ فقط.</div>' +
            d.errors.map(er =>
              '<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 12px;border-radius:12px;background:rgba(180,83,9,.12);border:1px solid rgba(245,158,11,.35);flex-wrap:wrap;">' +
                '<div>' +
                  '<div style="color:#fef3c7;font-size:.88rem;font-weight:800;">' + _esc(er.name) + ' — آية ' + er.verse + '</div>' +
                  '<div style="color:#cbd5e1;font-size:.72rem;">عدد الأخطاء: <strong style="color:#fda4af;">' + er.count + '</strong>' + (er.date ? (' · ' + _esc(er.date)) : '') + '</div>' +
                '</div>' +
                '<button type="button" data-mhd-open-s="' + er.sn + '" data-mhd-open-a="' + er.verse + '" style="padding:6px 11px;border-radius:9px;border:1px solid #38bdf8;background:rgba(2,132,199,.25);color:#bae6fd;font-size:.74rem;font-weight:800;cursor:pointer;">↗️ انتقال</button>' +
              '</div>'
            ).join('')
          : '<div style="padding:28px;text-align:center;color:#6ee7b7;font-size:.84rem;">لا توجد أخطاء مسجّلة من الشيخ حالياً — ممتاز! ✅</div>';
      } else if (_activeTab === 'perf') {
        const a = d.attStats;
        const maxBar = Math.max(1, a.present, a.late, a.excused, a.absent, d.approvedCount, d.returnedCount);
        const barRow = (lbl, val, color) => {
          const pct = Math.round((val / maxBar) * 100);
          return '<div style="display:flex;align-items:center;gap:8px;font-size:.76rem;">' +
            '<span style="width:76px;color:#cbd5e1;font-weight:700;text-align:right;">' + lbl + '</span>' +
            '<div style="flex:1;height:14px;background:#0f172a;border-radius:999px;overflow:hidden;border:1px solid rgba(148,163,184,.15);">' +
              '<div style="height:100%;width:' + pct + '%;background:' + color + ';border-radius:999px;transition:.3s;"></div>' +
            '</div>' +
            '<span style="width:26px;text-align:left;color:#f8fafc;font-weight:800;">' + val + '</span>' +
          '</div>';
        };

        const logHtml = a.log.length
          ? a.log.slice(0, 12).map(row => {
              const m = _statusMeta(row.status);
              return '<div style="display:flex;align-items:center;justify-content:space-between;padding:7px 10px;border-radius:9px;background:#0f172a;border:1px solid rgba(148,163,184,.12);font-size:.76rem;">' +
                '<span dir="ltr" style="color:#cbd5e1;">' + _esc(row.date) + '</span>' +
                '<span style="color:#94a3b8;">' + _esc(_periodAr(row.period)) + '</span>' +
                '<span style="padding:2px 9px;border-radius:999px;background:' + m.bg + ';border:1px solid ' + m.br + ';color:' + m.color + ';font-weight:800;">' + m.label + '</span>' +
              '</div>';
            }).join('')
          : '<div style="padding:14px;text-align:center;color:#64748b;font-size:.76rem;">لا توجد سجلات حضور مسجّلة لك بعد.</div>';

        bodyHtml =
          '<div style="padding:12px 14px;border-radius:14px;background:linear-gradient(135deg,rgba(15,23,42,.95),rgba(30,41,59,.9));border:1px solid rgba(56,189,248,.35);display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">' +
            '<div>' +
              '<div style="color:#94a3b8;font-size:.72rem;">التقييم التقديري العام</div>' +
              '<div style="color:' + d.rating.color + ';font-size:1.15rem;font-weight:900;">' + d.rating.label + '</div>' +
              '<div style="color:#cbd5e1;font-size:.73rem;margin-top:2px;">' + d.rating.note + '</div>' +
            '</div>' +
            '<div style="text-align:center;padding:8px 14px;border-radius:12px;background:#0f172a;border:1px solid rgba(16,185,129,.4);">' +
              '<div style="color:#6ee7b7;font-size:1.25rem;font-weight:900;">' + a.rate + '%</div>' +
              '<div style="color:#94a3b8;font-size:.68rem;">نسبة الالتزام</div>' +
            '</div>' +
          '</div>' +

          '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(95px,1fr));gap:7px;">' +
            '<div style="padding:9px;border-radius:11px;background:rgba(16,185,129,.12);border:1px solid rgba(16,185,129,.35);text-align:center;"><div style="color:#34d399;font-size:1.1rem;font-weight:900;">' + a.present + '</div><div style="color:#cbd5e1;font-size:.7rem;">حاضر</div></div>' +
            '<div style="padding:9px;border-radius:11px;background:rgba(245,158,11,.12);border:1px solid rgba(245,158,11,.35);text-align:center;"><div style="color:#fbbf24;font-size:1.1rem;font-weight:900;">' + a.late + '</div><div style="color:#cbd5e1;font-size:.7rem;">متأخر</div></div>' +
            '<div style="padding:9px;border-radius:11px;background:rgba(2,132,199,.14);border:1px solid rgba(56,189,248,.35);text-align:center;"><div style="color:#38bdf8;font-size:1.1rem;font-weight:900;">' + a.excused + '</div><div style="color:#cbd5e1;font-size:.7rem;">مستأذن</div></div>' +
            '<div style="padding:9px;border-radius:11px;background:rgba(225,29,72,.14);border:1px solid rgba(244,63,94,.35);text-align:center;"><div style="color:#fb7185;font-size:1.1rem;font-weight:900;">' + a.absent + '</div><div style="color:#cbd5e1;font-size:.7rem;">غائب</div></div>' +
          '</div>' +

          '<div style="padding:12px 14px;border-radius:14px;background:#1e293b;border:1px solid rgba(148,163,184,.18);display:flex;flex-direction:column;gap:8px;">' +
            '<div style="color:#f8fafc;font-size:.82rem;font-weight:800;margin-bottom:2px;">📊 الرسم البياني للحضور والإنجاز</div>' +
            barRow('حاضر', a.present, '#10b981') +
            barRow('متأخر', a.late, '#f59e0b') +
            barRow('مستأذن', a.excused, '#38bdf8') +
            barRow('غائب', a.absent, '#f43f5e') +
            barRow('معتمد ✅', d.approvedCount, '#34d399') +
            barRow('معاد 🔄', d.returnedCount, '#fbbf24') +
          '</div>' +

          '<div style="padding:12px 14px;border-radius:14px;background:#1e293b;border:1px solid rgba(148,163,184,.18);display:flex;flex-direction:column;gap:6px;">' +
            '<div style="color:#f8fafc;font-size:.82rem;font-weight:800;margin-bottom:2px;">🕒 آخر سجلات الحضور</div>' +
            logHtml +
          '</div>';
      } else {
        bodyHtml = d.approvals.length
          ? d.approvals.map(({ e, idx }) => {
              const isApp = !!e.approvedBySheikh;
              return '<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 12px;border-radius:12px;background:#1e293b;border:1px solid ' + (isApp ? 'rgba(16,185,129,.4)' : 'rgba(245,158,11,.4)') + ';flex-wrap:wrap;">' +
                '<div>' +
                  '<div style="color:#f8fafc;font-size:.86rem;font-weight:700;">' + _esc(e.type || 'حفظ') + ' — ' + _esc(e.surah) + ' (' + _esc(e.from) + '–' + _esc(e.to) + ')</div>' +
                  '<div style="color:#94a3b8;font-size:.72rem;">' + _esc(e.date || '') + ' · ' + _esc(e.count || '') + ' آية</div>' +
                '</div>' +
                (isApp
                  ? '<span style="padding:3px 10px;border-radius:999px;background:rgba(16,185,129,.2);border:1px solid rgba(16,185,129,.55);color:#6ee7b7;font-size:.72rem;font-weight:800;">✅ معتمد من الشيخ</span>'
                  : '<div style="display:flex;align-items:center;gap:6px;"><span style="padding:3px 9px;border-radius:999px;background:rgba(245,158,11,.2);border:1px solid rgba(245,158,11,.55);color:#fde68a;font-size:.72rem;font-weight:800;">🔄 معاد للمراجعة</span><button type="button" data-mhd-resub="' + idx + '" style="padding:4px 9px;border-radius:8px;border:1px solid #f59e0b;background:rgba(180,83,9,.3);color:#fde68a;font-size:.72rem;font-weight:800;cursor:pointer;">للتعميد</button></div>') +
              '</div>';
            }).join('')
          : '<div style="padding:28px;text-align:center;color:#94a3b8;font-size:.84rem;">لا توجد سجلات معتمدة أو معادة من الشيخ بعد.</div>';
      }

      panel.innerHTML =
        '<div style="flex-shrink:0;padding:12px 14px;background:#1e293b;border-bottom:1px solid rgba(148,163,184,.2);display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">' +
          '<div style="display:flex;align-items:center;gap:8px;">' +
            '<span style="font-size:1.15rem;">🕌</span>' +
            '<span id="mhdHubTitleSpanV66" style="color:#fcd34d;font-size:.98rem;font-weight:800;">' + _esc((function(){ try { return String(localStorage.getItem('mahdhara_title_v1') || '').trim() || 'المحضرة'; } catch(_) { return 'المحضرة'; } })()) + '</span>' +
            '<span dir="ltr" style="padding:2px 8px;border-radius:999px;background:rgba(16,185,129,.18);border:1px solid rgba(16,185,129,.45);color:#6ee7b7;font-size:.68rem;font-weight:700;">' + _esc(code) + '</span>' +
          '</div>' +
          '<div style="display:flex;align-items:center;gap:6px;">' +
            '<button type="button" id="mhdHubRefreshBtnV66" style="padding:5px 10px;border-radius:8px;border:1px solid rgba(56,189,248,.45);background:rgba(12,74,110,.38);color:#bae6fd;font-size:.72rem;font-weight:800;cursor:pointer;white-space:nowrap;">🔄 تحديث</button>' + '<button type="button" id="mhdHubUnlinkBtn" style="padding:5px 10px;border-radius:8px;border:1px solid rgba(244,63,94,.5);background:rgba(190,18,60,.25);color:#fecdd3;font-size:.72rem;font-weight:800;cursor:pointer;">🚪 تسجيل خروج</button>' +
            '<button type="button" id="mhdHubCloseBtn" style="width:32px;height:32px;border-radius:8px;border:1px solid rgba(148,163,184,.3);background:#0f172a;color:#e2e8f0;font-size:1.1rem;cursor:pointer;">✕</button>' +
          '</div>' +
        '</div>' +
        '<div style="flex-shrink:0;padding:9px 12px;background:#0b1220;border-bottom:1px solid rgba(148,163,184,.15);display:flex;gap:6px;flex-wrap:wrap;">' +
          tabBtn('tasks', '📌 مهامي', d.tasks.length, '#10b981') +
          /* SE_RENAME_TO_HALQA_V66 */ tabBtn('errors', '🎙️ حلقة التسميع', d.errors.length, '#f59e0b') +
          tabBtn('perf', '🕒 حضوري وأدائي', null, '#38bdf8') +
          tabBtn('approvals', '📋 اعتمادي', d.approvals.length, '#a78bfa') +
        '</div>' +
        '<div style="flex:1;min-height:0;overflow-y:auto;padding:12px 14px;display:flex;flex-direction:column;gap:8px;">' + bodyHtml + '</div>';

      panel.querySelector('#mhdHubCloseBtn').onclick = _closeHub;
      /* SE_HUB_REFRESH_BTN_V66 */
      const _refBtn = panel.querySelector('#mhdHubRefreshBtnV66');
      if (_refBtn) {
        _refBtn.onclick = async () => {
          _refBtn.disabled = true;
          _refBtn.textContent = '⏳...';
          try {
            const _l = _getLinked();
            const _c = (_l && _l.inviteCode) ? String(_l.inviteCode).trim().toUpperCase() : '';
            const _rt = window.__seRtdb;
            if (_rt && _rt.db && _rt.ref && _rt.get && _c) {
              const _snap = await _rt.get(_rt.ref(_rt.db, 'mahdhara_students_cloud/' + _c));
              const _val = _snap && _snap.exists() ? _snap.val() : null;
              if (_val && typeof _val === 'object') {
                if (Array.isArray(_val.tasks)) localStorage.setItem('mutqinan_sheikh_tasks_v1', JSON.stringify(_val.tasks));
                if (Array.isArray(_val.submissions)) localStorage.setItem('mutqinan_mahdhara_submissions_v1', JSON.stringify(_val.submissions));
                if (_val.attendance && typeof _val.attendance === 'object') localStorage.setItem('mutqinan_mahdhara_attendance_v1', JSON.stringify(_val.attendance));
                if (Array.isArray(_val.entries) && _val.entries.length) {
                  localStorage.setItem('quran_entries', JSON.stringify(_val.entries));
                  if (typeof window.entries !== 'undefined') window.entries = _val.entries;
                  if (typeof window.__seRenderTable === 'function') window.__seRenderTable();
                }
              }
              const _dir = (location.pathname.split('/').filter(Boolean)[0] || 'root').replace(/[^a-zA-Z0-9_-]/g, '_');
              const _tSnap = await _rt.get(_rt.ref(_rt.db, 'mahdhara_live_history_cloud/' + _dir + '_title'));
              const _tVal = _tSnap && _tSnap.exists() ? _tSnap.val() : null;
              const _tStr = (_tVal && typeof _tVal === 'object') ? String(_tVal.title || '').trim() : String(_tVal || '').trim();
              if (_tStr) localStorage.setItem('mahdhara_title_v1', _tStr);
            }
            if (typeof window.showToast === 'function') window.showToast('✅ تم تحديث بيانات المحضرة');
          } catch (_) {}
          _renderHub();
        };
      }
      panel.querySelector('#mhdHubUnlinkBtn').onclick = () => {
        if (!confirm('هل تريد تسجيل الخروج من هذا الجهاز؟ بياناتك وارتباطك بالشيخ يبقيان محفوظين في السحابة.')) return;
        const _isTmpDev = localStorage.getItem('se_student_device_mode_v66') === 'temp'; const _clearKeys = _isTmpDev ? ['quran_username','mahdhara_title_v1','mutqinan_student_linked_v1','mahdhara_linked_student_v1','mahdhara_linked_student','quran_entries','mutqinan_sheikh_tasks_v1','mutqinan_verse_errors_v1','mutqinan_returned_submission_v1','mutqinan_endorsed_entries_v1','se_applied_approved_entries_v66','se_err_snap_owner_code_v66','se_student_device_mode_v66'] : ['quran_username','mahdhara_title_v1','mutqinan_student_linked_v1','mahdhara_linked_student_v1','mahdhara_linked_student','se_student_device_mode_v66']; _clearKeys.forEach(k => localStorage.removeItem(k)); if (_isTmpDev) { try { if (typeof resetDataDrawer === 'function') resetDataDrawer(true); else if (typeof window.resetDataDrawer === 'function') window.resetDataDrawer(true); } catch (_) {} }
        _closeHub();
        if (typeof window.showToast === 'function') window.showToast('تم تسجيل الخروج من هذا الجهاز.');
      };
      panel.querySelectorAll('[data-hub-tab]').forEach(btn => {
        btn.onclick = () => { _activeTab = btn.getAttribute('data-hub-tab'); _renderHub(); };
      });
      panel.querySelectorAll('[data-mhd-open-s]').forEach(btn => {
        btn.onclick = () => {
          const sn = Number(btn.getAttribute('data-mhd-open-s'));
          const ay = Math.max(1, Number(btn.getAttribute('data-mhd-open-a') || 1));
          const cardEl = btn.closest('div[style*="border"], div[class*="rounded"], article, li') || btn.parentElement.parentElement || btn.parentElement;
          const rawTxt = ((cardEl && cardEl.textContent) || '').replace(/\s+/g, ' ').trim();
          const normTxt = rawTxt.replace(/[٠-٩]/g, d => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)));
          const attrTo = Number(btn.getAttribute('data-mhd-open-to') || 0);
          const rangeMatch = normTxt.match(/(\d+)\s*(?:←|->|–|-|إلى)\s*(\d+)/);
          const safeFrom = rangeMatch ? Math.max(1, Number(rangeMatch[1])) : ay;
          const safeTo = attrTo >= safeFrom ? attrTo : (rangeMatch ? Math.max(safeFrom, Number(rangeMatch[2])) : safeFrom);
          const attrType = (btn.getAttribute('data-mhd-open-type') || '').trim();
          let taskType = attrType;
          if (!taskType) {
            if (rawTxt.indexOf('حفظ') >= 0) taskType = 'حفظ';
            else if (rawTxt.indexOf('قراءة') >= 0) taskType = 'قراءة';
            else taskType = 'مراجعة';
          }
          const applyTiwalStyleFill = () => {
            try {
              if (typeof selectEntryTypePill === 'function') {
                selectEntryTypePill(taskType);
              } else {
                const tEl = document.getElementById('entryType');
                if (tEl) tEl.value = taskType;
              }
              const sSel = document.getElementById('entrySurah');
              if (sSel && sn > 0) {
                let mVal = null;
                for (let i = 0; i < sSel.options.length; i++) {
                  const opt = sSel.options[i];
                  const txt = (opt.textContent || '').trim();
                  if (String(opt.value) === String(sn) || txt.indexOf(String(sn) + '.') === 0) {
                    mVal = opt.value;
                    break;
                  }
                }
                if (mVal !== null) {
                  sSel.value = mVal;
                  sSel.dispatchEvent(new Event('change', { bubbles: true }));
                }
              }
              const fEl = document.getElementById('entryFrom');
              const toEl = document.getElementById('entryTo');
              if (fEl) {
                fEl.value = String(safeFrom);
                fEl.dispatchEvent(new Event('input', { bubbles: true }));
                fEl.dispatchEvent(new Event('change', { bubbles: true }));
              }
              if (toEl) {
                toEl.value = String(safeTo);
                toEl.dispatchEvent(new Event('input', { bubbles: true }));
                toEl.dispatchEvent(new Event('change', { bubbles: true }));
              }
              const qTypeBtn = document.querySelector('#quickEntryTypePills [data-type="' + taskType + '"]');
              if (qTypeBtn) {
                qTypeBtn.click();
              } else {
                const qTypeEl = document.getElementById('quickEntryType');
                if (qTypeEl) qTypeEl.value = taskType;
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
          const centerTargetAyah = () => {
            const targetIdx = Math.max(0, safeFrom - 1);
            let tries = 0;
            let lastKey = '';
            let settled = 0;
            const timer = setInterval(() => {
              tries += 1;
              const el = document.getElementById('ayah-text-' + targetIdx)
                || document.querySelector('[data-ayah-num="' + safeFrom + '"], [data-ayah="' + safeFrom + '"], [data-verse="' + safeFrom + '"]')
                || document.querySelector('[onclick*="playAyahByIndex(' + targetIdx + ')"]');
              const qc = document.getElementById('quranReaderContainer');
              if (el && qc) {
                const curKey = qc.scrollHeight + ':' + qc.clientHeight;
                if (curKey === lastKey) settled += 1;
                else { lastKey = curKey; settled = 0; }
                const elRect = el.getBoundingClientRect();
                const sRect = qc.getBoundingClientRect();
                const targetTop = qc.scrollTop + (elRect.top - sRect.top) - (qc.clientHeight * 0.35);
                qc.scrollTo({ top: Math.max(0, targetTop), behavior: 'auto' });
                if (settled >= 3 || tries >= 40) clearInterval(timer);
                return;
              }
              if (tries >= 40) clearInterval(timer);
            }, 120);
          };
          _closeHub();
          if (typeof window.toggleQuranModal === 'function') { window.toggleQuranModal(); }
          applyTiwalStyleFill();
          setTimeout(() => {
            if (typeof window.fetchSurah === 'function' && sn > 0) window.fetchSurah(sn, false, safeFrom);
            centerTargetAyah();
            setTimeout(applyTiwalStyleFill, 250);
            setTimeout(applyTiwalStyleFill, 700);
          }, 150);
        };
      });
      panel.querySelectorAll('[data-mhd-sub-task]').forEach(btn => {
        btn.onclick = () => {
          const tType = (btn.getAttribute('data-mhd-sub-type') || 'مراجعة').trim();
          const tSurah = (btn.getAttribute('data-mhd-sub-s') || '').trim();
          const fAy = Math.max(1, Number(btn.getAttribute('data-mhd-sub-f') || 1));
          const tAy = Math.max(fAy, Number(btn.getAttribute('data-mhd-sub-t') || fAy));
          if (!tSurah) return;

          const now = new Date();
          const today = now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0') + '-' + String(now.getDate()).padStart(2, '0');

          let entries = [];
          try {
            const raw = localStorage.getItem('quran_entries');
            entries = raw ? JSON.parse(raw) : [];
            if (!Array.isArray(entries)) entries = [];
          } catch (_) { entries = []; }

          let idx = entries.findIndex(e =>
            e && !e.approvedBySheikh &&
            String(e.surah || '').trim() === tSurah &&
            String(e.type || '').trim() === tType &&
            Number(e.from) === fAy &&
            Number(e.to) === tAy
          );

          if (idx < 0) {
            entries.unshift({
              date: today,
              type: tType,
              surah: tSurah,
              from: fAy,
              to: tAy,
              verses: Math.max(1, tAy - fAy + 1),
              notes: 'مهمة من الشيخ'
            });
            try { localStorage.setItem('quran_entries', JSON.stringify(entries)); if (Array.isArray(window.entries)) window.entries = entries; } catch (_) {}
            if (typeof window.__seRenderTable === 'function') {
              try { window.__seRenderTable(); } catch (_) {}
            }
            idx = 0;
          }

          btn.disabled = true; btn.textContent = '⏳ تم الرفع للتعميد'; btn.style.opacity = '0.7';
          setTimeout(() => {
            if (typeof window.submitEntryForEndorsement === 'function') {
              window.submitEntryForEndorsement(idx);
            } else if (typeof submitEntryForEndorsement === 'function') {
              submitEntryForEndorsement(idx);
            }
          }, 80);
        };
      });
      panel.querySelectorAll('[data-mhd-join]').forEach(btn => {
        btn.onclick = () => {
          const tid = btn.getAttribute('data-mhd-join') || '';
          const url = btn.getAttribute('data-mhd-url') || '';
          _closeHub();
          if (typeof window.__joinLiveFromTask === 'function') window.__joinLiveFromTask(tid, url);
          else if (url) window.open(url, '_blank', 'noopener,noreferrer');
        };
      });
      panel.querySelectorAll('[data-mhd-resub]').forEach(btn => {
        btn.onclick = () => {
          const idx = Number(btn.getAttribute('data-mhd-resub'));
          _closeHub();
          if (typeof window.submitEntryForEndorsement === 'function') window.submitEntryForEndorsement(idx);
        };
      });
    }

    _renderHub();
  }

  document.addEventListener('click', function(ev){
    const btn = ev.target && ev.target.closest ? ev.target.closest('button, a') : null;
    if (!btn) return;
    if (btn.id === 'mhdHubCloseBtn' || btn.closest('#mhdStudentHubBdV66')) return;
    const txt = String(btn.textContent || '').trim();
    if (!txt.includes('التحاق الطالب')) return;
    if (!_getLinked()) return;
    ev.preventDefault();
    ev.stopPropagation();
    _openHub('tasks');
  }, true);

  const _oldExtra = document.getElementById('mhdStudentHubBtnV66');
  if (_oldExtra) _oldExtra.remove();
  const _oldHome = document.getElementById('mhdHomeSectionV66');
  if (_oldHome) _oldHome.remove();
})();
