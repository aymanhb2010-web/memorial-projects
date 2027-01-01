
(()=>{
  if(window.__mahdharaLiveV66) return;
  window.__mahdharaLiveV66 = true;

  const ACTIVE_KEY = 'mahdhara_live_active_v66';
  const CUSTOM_URL_KEY = 'mahdhara_live_custom_url_v66';
  const TASK_TYPE = 'live_session';

  let mode = 'group'; // 'group' | 'solo'
  let tab = 'setup';  // 'setup' | 'attendance'
  let selectedCodes = new Set();
  let lastInviteTask = null;
  let lastBannerSig = '';

  function getRt(){
    const r = window.__seRtdb;
    return (r && r.db && r.ref && r.get && r.set) ? r : null;
  }

  function loadStudents(){
    const candidates = [
      'mutqinan_mahdhara_students_v1',
      'mahdhara_students_v1',
      'se_mahdhara_students_v1',
      'mahdhara_students'
    ];
    for(let i = 0; i < candidates.length; i++){
      try {
        const raw = localStorage.getItem(candidates[i]);
        if(!raw) continue;
        const arr = JSON.parse(raw);
        if(Array.isArray(arr) && arr.length > 0){
          return arr.filter(s => s && (s.inviteCode || s.code)).map(s => ({
            name: String(s.name || s.studentName || 'طالب').trim(),
            code: String(s.inviteCode || s.code).trim()
          }));
        }
      } catch(e){}
    }
    return [];
  }

  function getActiveSession(){
    try { return JSON.parse(localStorage.getItem(ACTIVE_KEY) || 'null'); } catch(e){ return null; }
  }

  function setActiveSession(obj){
    try {
      if(obj) localStorage.setItem(ACTIVE_KEY, JSON.stringify(obj));
      else localStorage.removeItem(ACTIVE_KEY);
    } catch(e){}
  }

  function getStudentSelfCode(){
    try {
      const raw = localStorage.getItem('mutqinan_mahdhara_linked_student_v1') || localStorage.getItem('mahdhara_linked_student');
      if(raw){
        const o = JSON.parse(raw);
        if(o && o.inviteCode) return String(o.inviteCode).trim();
      }
    } catch(e){}
    if(window.__mahdharaActiveStudentId && typeof window.__mahdharaActiveStudentId === 'string'){
      return window.__mahdharaActiveStudentId.trim();
    }
    return '';
  }

  function buildRoomUrl(customUrl, sessionId){
    const cu = (customUrl || '').trim();
    if(cu && /^https?:\/\//i.test(cu)) return cu;
    const _sheikhDir = (location.pathname.split('/').filter(Boolean)[0] || 'live').replace(/[^a-zA-Z0-9-]/g,'').slice(0,24); const slug = '114surah-' + _sheikhDir + '-' + String(sessionId).replace(/[^a-zA-Z0-9]/g,'').slice(-6);
    return 'https://meet.ffmuc.net/' + slug + '#config.prejoinPageEnabled=false&config.startWithVideoMuted=true';
  }

  function fmtTime(ts){
    try {
      return new Date(ts).toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' });
    } catch(e){ return ''; }
  }

  /* Supervisor modal */
  function ensureModal(){
    let bd = document.getElementById('seLiveBd');
    if(bd) return bd;
    bd = document.createElement('div');
    bd.id = 'seLiveBd';
    bd.innerHTML =
      '<div id="seLiveCard" role="dialog" aria-modal="true" aria-label="جلسة التسميع المباشرة">' +
        '<div class="se-lv-hd">' +
          '<div>' +
            '<div class="se-lv-title">🎥 جلسة مباشرة (صوت وفيديو)</div>' +
            '<div class="se-lv-sub">حلقة تلقين جماعية أو تسميع فردي بالدور مع تسجيل حضور تلقائي</div>' +
          '</div>' +
          '<button type="button" class="se-lv-close" id="seLiveClose" title="إغلاق">×</button>' +
        '</div>' +
        '<div class="se-lv-tabs">' +
          '<button type="button" class="se-lv-tab is-active" data-t="setup">⚙️ بدء / إدارة الجلسة</button>' +
          '<button type="button" class="se-lv-tab" data-t="attendance">📋 الحضور</button>' +
        '</div>' +
        '<div class="se-lv-body" id="seLiveBody"></div>' +
        '<div class="se-lv-ft" id="seLiveFt"></div>' +
      '</div>';
    document.body.appendChild(bd);
    bd.addEventListener('click', e => { if(e.target === bd) bd.classList.remove('is-open'); });
    bd.querySelector('#seLiveClose').addEventListener('click', () => bd.classList.remove('is-open'));
    bd.querySelectorAll('.se-lv-tab').forEach(b => {
      b.addEventListener('click', () => {
        tab = b.dataset.t;
        bd.querySelectorAll('.se-lv-tab').forEach(x => x.classList.toggle('is-active', x.dataset.t === tab));
        renderModal();
      });
    });
    return bd;
  }

  function openRoomModal(url, title){
    let bd = document.getElementById('seLiveRoomBd');
    if(!bd){
      bd = document.createElement('div');
      bd.setAttribute('id', 'seLiveRoomBd');
      bd.innerHTML =
        '<div id="seLiveRoomCard" style="height:auto;max-width:480px" role="dialog" aria-modal="true" aria-label="غرفة البث المباشر">' +
          '<div class="se-lv-hd">' +
            '<div class="se-lv-title" id="seLiveRoomTitle">🎥 غرفة التسميع المباشرة</div>' +
            '<button type="button" class="se-lv-close" id="seLiveRoomClose" title="إغلاق">×</button>' +
          '</div>' +
          '<div style="padding:20px 18px;display:flex;flex-direction:column;gap:12px;text-align:center">' +
            '<div style="font-size:.86rem;color:#cbd5e1;line-height:1.6">لأفضل جودة صوت وكاميرا على الجوال والكمبيوتر، تُفتح الغرفة في نافذة مستقلة مع تسجيل حضور الطلاب تلقائياً عند دخولهم.</div>' +
            '<a id="seLiveRoomExt" href="#" target="_blank" rel="noopener noreferrer" class="se-lv-btn is-primary" style="justify-content:center;padding:12px 16px;font-size:.95rem">🚀 فتح غرفة البث الآن</a>' +
            '<button type="button" class="se-lv-btn" id="seLiveRoomCopy" style="justify-content:center">📋 نسخ رابط الغرفة</button>' +
          '</div>' +
        '</div>';
      document.body.appendChild(bd);
      bd.querySelector('#seLiveRoomClose').addEventListener('click', () => bd.classList.remove('is-open'));
      bd.addEventListener('click', evt => { if(evt.target === bd) bd.classList.remove('is-open'); });
      bd.querySelector('#seLiveRoomCopy').addEventListener('click', () => {
        const href = bd.querySelector('#seLiveRoomExt').href;
        if(navigator.clipboard) navigator.clipboard.writeText(href).catch(()=>{});
        const btn = bd.querySelector('#seLiveRoomCopy');
        btn.textContent = '✅ تم نسخ الرابط';
        setTimeout(() => { btn.textContent = '📋 نسخ رابط الغرفة'; }, 1800);
      });
    }
    bd.querySelector('#seLiveRoomTitle').textContent = title || '🎥 غرفة التسميع المباشرة';
    bd.querySelector('#seLiveRoomExt').href = url;
    bd.classList.add('is-open');
  }

  async function pushInviteToStudent(code, invite){
    const rt = getRt();
    if(!rt) return false;
    try {
      const pathRef = rt.ref(rt.db, 'mahdhara_students_cloud/' + code + '/tasks');
      const snap = await rt.get(pathRef);
      const list = Array.isArray(snap.val()) ? snap.val().filter(x => !(x && x.type === TASK_TYPE)) : [];
      list.unshift(invite);
      await rt.set(pathRef, list);
      return true;
    } catch(e){ return false; }
  }

  async function clearInviteFromStudent(code){
    const rt = getRt();
    if(!rt) return;
    try {
      const pathRef = rt.ref(rt.db, 'mahdhara_students_cloud/' + code + '/tasks');
      const snap = await rt.get(pathRef);
      const list = Array.isArray(snap.val()) ? snap.val().filter(x => !(x && x.type === TASK_TYPE)) : [];
      await rt.set(pathRef, list);
    } catch(e){}
  }

  async function startSession(manualCodes){
    const codes = Array.from(new Set([].concat(Array.from(selectedCodes), manualCodes || []).filter(Boolean)));
    if(codes.length === 0){
      alert('اختر طالباً واحداً على الأقل أو اكتب كود الدعوة.');
      return;
    }
    const customUrl = (document.getElementById('seLvCustomUrl') || {}).value || '';
    try { localStorage.setItem(CUSTOM_URL_KEY, customUrl.trim()); } catch(e){}

    const sessionId = 'lv_' + Date.now();
    const roomUrl = buildRoomUrl(customUrl, sessionId);
    const _rawSheikh = ((localStorage.getItem('mahdhara_supervisor_name_v1') || localStorage.getItem('quran_username')) || '').trim().replace(/^الشيخ\s+/, ''); const _mahdharaTag = _rawSheikh ? ('محضرة الشيخ ' + _rawSheikh + ' • 114 سورة') : '114 سورة'; const label = (mode === 'group' ? 'حلقة تلقين جماعية' : 'تسميع فردي بالدور') + ' • ' + _mahdharaTag;
    const invite = {
      id: sessionId,
      type: TASK_TYPE,
      mode: mode,
      title: '🎥 دعوة لايف: ' + label,
      note: 'اضغط للانضمام المباشر بالصوت أو الكاميرا',
      roomUrl: roomUrl,
      status: 'active',
      createdAt: Date.now(),
      joinedAt: null
    };

    const students = loadStudents();
    const invitedList = codes.map(c => {
      const found = students.find(s => s.code === c);
      return { code: c, name: found ? found.name : c };
    });

    await Promise.all(codes.map(c => pushInviteToStudent(c, invite)));
    setActiveSession({ id: sessionId, mode, label, roomUrl, startedAt: Date.now(), invited: invitedList });

    document.getElementById('seLiveBd').classList.remove('is-open');
    openRoomModal(roomUrl, '🎥 ' + label);
  }

  async function endSession(){
    const act = getActiveSession();
    if(act && Array.isArray(act.invited)){
      await Promise.all(act.invited.map(s => clearInviteFromStudent(s.code)));
    }
    setActiveSession(null);
    const rb = document.getElementById('seLiveRoomBd');
    if(rb){ rb.querySelector('#seLiveFrame').src = 'about:blank'; rb.classList.remove('is-open'); }
    renderModal();
  }

  async function pingLiveStudent(code, act){
    const rt = getRt();
    if(!rt || !code || !act) return false;
    const now = Date.now();
    try {
      const pathRef = rt.ref(rt.db, 'mahdhara_students_cloud/' + code + '/tasks');
      const snap = await rt.get(pathRef);
      const list = Array.isArray(snap.val()) ? snap.val() : [];
      const found = list.find(x => x && x.type === TASK_TYPE && x.id === act.id);
      if(found){
        found.status = 'active';
        found.pingAt = now;
      } else {
        list.unshift({
          id: act.id,
          type: TASK_TYPE,
          title: act.label || '🎥 جلسة مباشرة',
          note: 'اضغط للانضمام المباشر بالصوت أو الكاميرا',
          roomUrl: act.roomUrl || act.url || '',
          status: 'active',
          createdAt: now,
          pingAt: now,
          joinedAt: null
        });
      }
      await rt.set(pathRef, list);
      return true;
    } catch(e){
      return false;
    }
  }

  async function renderAttendance(body, ft){
    const act = getActiveSession();
    if(!act){
      body.innerHTML = '<div style="text-align:center;color:#94a3b8;padding:28px 10px;font-size:.86rem">لا توجد جلسة مباشرة نشطة حالياً.</div>';
      ft.innerHTML = '';
      return;
    }
    body.innerHTML = '<div style="color:#94a3b8;font-size:.82rem;text-align:center;padding:18px">جاري تحديث كشف الحضور...</div>';
    ft.innerHTML =
      '<button type="button" class="se-lv-btn" id="seLvPingAllBtn">🔔 نبه المنتظرين</button>' +
      '<button type="button" class="se-lv-btn" id="seLvAttRefresh">🔄 تحديث</button>' +
      '<button type="button" class="se-lv-btn is-danger" id="seLvEndBtn">⏹ إنهاء الجلسة للجميع</button>';
    ft.querySelector('#seLvAttRefresh').onclick = () => renderModal();
    ft.querySelector('#seLvEndBtn').onclick = endSession;

    const rt = getRt();
    const rows = [];
    if(rt && Array.isArray(act.invited)){
      for(const st of act.invited){
        let joinedAt = null;
        try {
          const snap = await rt.get(rt.ref(rt.db, 'mahdhara_students_cloud/' + st.code + '/tasks'));
          const list = Array.isArray(snap.val()) ? snap.val() : [];
          const found = list.find(x => x && x.type === TASK_TYPE && x.id === act.id);
          if(found && found.joinedAt) joinedAt = found.joinedAt;
        } catch(e){}
        rows.push({ name: st.name, code: st.code, joinedAt });
      }
    }

    const joinedCount = rows.filter(r => r.joinedAt).length;
    const waitingRows = rows.filter(r => !r.joinedAt);
    const pingAllBtn = ft.querySelector('#seLvPingAllBtn');
    if(pingAllBtn){
      pingAllBtn.disabled = waitingRows.length === 0;
      pingAllBtn.style.opacity = waitingRows.length === 0 ? '.5' : '1';
      pingAllBtn.onclick = async () => {
        if(!waitingRows.length) return;
        pingAllBtn.disabled = true;
        pingAllBtn.textContent = 'جاري التنبيه...';
        await Promise.all(waitingRows.map(r => pingLiveStudent(r.code, act)));
        pingAllBtn.textContent = '✅ تم تنبيه (' + waitingRows.length + ')';
        setTimeout(() => {
          pingAllBtn.textContent = '🔔 نبه المنتظرين';
          pingAllBtn.disabled = false;
        }, 1800);
      };
    }

    body.innerHTML =
      '<div style="font-size:.82rem;color:#a7f3d0;font-weight:800">الجلسة: ' + act.label + ' • الحضور: ' + joinedCount + ' / ' + rows.length + '</div>' +
      rows.map(r =>
        '<div class="se-lv-att-row" style="gap:8px">' +
          '<div style="min-width:0;flex:1"><strong>' + r.name + '</strong> <span class="se-lv-code">(' + r.code + ')</span></div>' +
          '<div style="display:flex;align-items:center;gap:6px;flex-shrink:0">' +
            (r.joinedAt
              ? ('<span style="font-size:.76rem;font-weight:700;color:#6ee7b7">✅ حضر ' + fmtTime(r.joinedAt) + '</span>')
              : ('<span style="font-size:.74rem;font-weight:700;color:#94a3b8">⏳ بانتظار الدخول</span>' +
                 '<button type="button" class="se-lv-btn se-lv-ping-one" data-code="' + r.code + '" style="padding:4px 9px;font-size:.74rem">🔔 نبه</button>')
            ) +
          '</div>' +
        '</div>'
      ).join('');

    body.querySelectorAll('.se-lv-ping-one').forEach(btn => {
      btn.addEventListener('click', async () => {
        const code = btn.getAttribute('data-code');
        btn.disabled = true;
        btn.textContent = '...';
        const ok = await pingLiveStudent(code, act);
        btn.textContent = ok ? '✅ أُرسل' : '⚠️ فشل';
        setTimeout(() => {
          btn.textContent = '🔔 نبه';
          btn.disabled = false;
        }, 1800);
      });
    });
  }

  function renderModal(){
    const bd = ensureModal();
    const body = bd.querySelector('#seLiveBody');
    const ft = bd.querySelector('#seLiveFt');
    if(tab === 'attendance'){
      renderAttendance(body, ft);
      return;
    }

    const act = getActiveSession();
    const students = loadStudents();
    const savedCustom = localStorage.getItem(CUSTOM_URL_KEY) || '';

    body.innerHTML =
      (act ? '<div style="padding:9px 12px;border-radius:12px;background:rgba(16,185,129,.16);border:1px solid rgba(52,211,153,.4);font-size:.8rem;display:flex;justify-content:space-between;align-items:center;gap:8px">' +
        '<span>🟢 جلسة نشطة الآن: <strong>' + act.label + '</strong></span>' +
        '<button type="button" class="se-lv-mini-btn" id="seLvRejoin">↗ دخول الغرفة</button></div>' : '') +
      '<div>' +
        '<span class="se-lv-lbl">نوع الجلسة:</span>' +
        '<div class="se-lv-modes">' +
          '<button type="button" class="se-lv-mode' + (mode === 'group' ? ' is-active' : '') + '" data-m="group"><strong>📖 حلقة تلقين جماعية</strong><span>يقرأ الشيخ ويسمع معه عدة طلاب معاً</span></button>' +
          '<button type="button" class="se-lv-mode' + (mode === 'solo' ? ' is-active' : '') + '" data-m="solo"><strong>🎙️ تسميع فردي بالدور</strong><span>دعوة مباشرة لطالب واحد للتسميع</span></button>' +
        '</div>' +
      '</div>' +
      '<div>' +
        '<div class="se-lv-st-head"><span class="se-lv-lbl">اختر الطلاب (' + students.length + '):</span>' +
        (mode === 'group' ? '<div style="display:flex;gap:5px"><button type="button" class="se-lv-mini-btn" id="seLvSelAll">تحديد الكل</button><button type="button" class="se-lv-mini-btn" id="seLvSelNone">إلغاء</button></div>' : '') +
        '</div>' +
        '<div class="se-lv-st-list" id="seLvStList">' +
          (students.length === 0
            ? '<div style="padding:10px;color:#94a3b8;font-size:.78rem">اكتب كود الدعوة بالأسفل لإرسال الدعوة مباشرة.</div>'
            : students.map(s =>
                '<label class="se-lv-st-row">' +
                  '<span style="display:flex;align-items:center;gap:8px"><input type="' + (mode === 'solo' ? 'radio' : 'checkbox') + '" name="seLvSt" value="' + s.code + '" ' + (selectedCodes.has(s.code) ? 'checked' : '') + '/> ' + s.name + '</span>' +
                  '<span class="se-lv-code">' + s.code + '</span>' +
                '</label>'
              ).join('')
          ) +
        '</div>' +
      '</div>' +
      '<div>' +
        '<label class="se-lv-lbl" for="seLvManual">كود دعوة إضافي (اختياري، افصل بفاصلة لعدة طلاب):</label>' +
        '<input id="seLvManual" class="se-lv-in" placeholder="مثال: ABC123, DEF456" />' +
      '</div>' +
      '<div>' +
        '<label class="se-lv-lbl" for="seLvCustomUrl">رابط غرفة مخصّص (اختياري — اتركه فارغاً لـ Jitsi التلقائي):</label>' +
        '<input id="seLvCustomUrl" class="se-lv-in" value="' + savedCustom.replace(/"/g,'&quot;') + '" placeholder="Daily.co / Google Meet / Zoom" />' +
      '</div>';

    const rejoin = body.querySelector('#seLvRejoin');
    if(rejoin && act) rejoin.onclick = () => { bd.classList.remove('is-open'); openRoomModal(act.roomUrl, '🎥 ' + act.label); };

    body.querySelectorAll('.se-lv-mode').forEach(b => {
      b.onclick = () => {
        mode = b.dataset.m;
        if(mode === 'solo' && selectedCodes.size > 1){
          const first = selectedCodes.values().next().value;
          selectedCodes = new Set([first]);
        }
        renderModal();
      };
    });

    const selAll = body.querySelector('#seLvSelAll');
    if(selAll) selAll.onclick = () => { students.forEach(s => selectedCodes.add(s.code)); renderModal(); };
    const selNone = body.querySelector('#seLvSelNone');
    if(selNone) selNone.onclick = () => { selectedCodes.clear(); renderModal(); };

    body.querySelectorAll('input[name="seLvSt"]').forEach(inp => {
      inp.onchange = () => {
        if(mode === 'solo'){
          selectedCodes = new Set(inp.checked ? [inp.value] : []);
        } else {
          if(inp.checked) selectedCodes.add(inp.value);
          else selectedCodes.delete(inp.value);
        }
      };
    });

    ft.innerHTML =
      (act ? '<button type="button" class="se-lv-btn is-danger" id="seLvEndBtn">⏹ إنهاء الجلسة</button>' : '') +
      '<button type="button" class="se-lv-btn is-primary" id="seLvStartBtn">🚀 بدء الجلسة وإرسال الدعوة</button>';

    const endB = ft.querySelector('#seLvEndBtn');
    if(endB) endB.onclick = endSession;
    ft.querySelector('#seLvStartBtn').onclick = () => {
      const mRaw = (document.getElementById('seLvManual') || {}).value || '';
      const manual = mRaw.split(/[،,\s]+/).map(x => x.trim()).filter(Boolean);
      startSession(manual);
    };
  }

  function openLiveHub(){
    const bd = ensureModal();
    tab = 'setup';
    bd.querySelectorAll('.se-lv-tab').forEach(x => x.classList.toggle('is-active', x.dataset.t === tab));
    renderModal();
    bd.classList.add('is-open');
  }
  window.openMahdharaLiveHub = openLiveHub;
  /* LIVE-BTN-CAPTURE-V66 */
  document.addEventListener('click', function(e){ const b = e.target && e.target.closest ? e.target.closest('#seSupervisorLiveBtn') : null; if(b){ e.preventDefault(); e.stopImmediatePropagation(); openLiveHub(); } }, true);

  /* Place supervisor button next to مهام الطلاب */
  function ensureSupBtn(){
    const anchor = document.getElementById('seSupervisorTasksHubBtn') ||
      Array.from(document.querySelectorAll('button')).find(b => b.textContent && b.textContent.indexOf('مهام الطلاب') >= 0);
    if(!anchor || document.getElementById('seSupervisorLiveBtn')) return;
    const btn = document.createElement('button');
    btn.id = 'seSupervisorLiveBtn';
    btn.type = 'button';
    btn.textContent = '🎥 جلسة مباشرة';
    btn.title = 'بدء حلقة تلقين جماعية أو تسميع فردي بالدور';
    btn.className = 'px-3 py-1 rounded-lg bg-emerald-900 hover:bg-emerald-800 text-emerald-100 border border-emerald-400/50 text-xs font-extrabold whitespace-nowrap cursor-pointer';
    /* SE_STABLE_SUP_TABBAR_V66 */ btn.style.cssText = 'margin-inline-start:6px;min-width:0;text-align:center;flex-shrink:0;display:inline-flex;align-items:center;justify-content:center;';
    btn.addEventListener('click', openLiveHub);
    anchor.insertAdjacentElement('afterend', btn);
  }

  /* Student live invite banner */
  function ensureBanner(){
    let b = document.getElementById('seLiveBanner');
    if(b) return b;
    b = document.createElement('div');
    b.id = 'seLiveBanner';
    b.innerHTML =
      '<div style="flex:1;min-width:0"><div class="se-lvb-txt" id="seLvbTxt">🎥 الشيخ يدعوك لجلسة لايف</div><div class="se-lvb-sub">اضغط للانضمام المباشر وتسجيل حضورك</div></div>' +
      '<button type="button" class="se-lvb-btn" id="seLvbJoin">انضم الآن</button>' +
      '<button type="button" id="seLvbClose" title="إخفاء مؤقت" style="background:transparent;border:none;color:#cbd5e1;font-size:1.15rem;line-height:1;padding:2px 6px;cursor:pointer">×</button>';
    document.body.appendChild(b);
    b.querySelector('#seLvbClose').addEventListener('click', () => {
      if(lastInviteTask && lastInviteTask.id){
        try {
          localStorage.setItem('se_lv_dismissed_' + lastInviteTask.id + '_' + (lastInviteTask.pingAt || 0), '1');
        } catch(e){}
      }
      b.classList.remove('is-show');
    });
    b.querySelector('#seLvbJoin').addEventListener('click', async () => {
      if(!lastInviteTask || !lastInviteTask.roomUrl) return;
      const code = getStudentSelfCode();
      const rt = getRt();
      if(code && rt && !lastInviteTask.joinedAt){
        try {
          const pathRef = rt.ref(rt.db, 'mahdhara_students_cloud/' + code + '/tasks');
          const snap = await rt.get(pathRef);
          const list = Array.isArray(snap.val()) ? snap.val() : [];
          list.forEach(x => {
            if(x && x.type === TASK_TYPE && x.id === lastInviteTask.id && !x.joinedAt){
              x.joinedAt = Date.now();
            }
          });
          await rt.set(pathRef, list);
          lastInviteTask.joinedAt = Date.now();
        } catch(e){}
      }
      openRoomModal(lastInviteTask.roomUrl, lastInviteTask.title || '🎥 غرفة التسميع المباشرة');
    });
    return b;
  }

  async function pollStudentInvite(){
    const code = getStudentSelfCode();
    const rt = getRt();
    if(!code || !rt || window.__mahdharaSupervisorMode){
      if(lastBannerSig !== 'none'){
        const b = document.getElementById('seLiveBanner');
        if(b) b.classList.remove('is-show');
        lastBannerSig = 'none';
      }
      return;
    }
    try {
      const snap = await rt.get(rt.ref(rt.db, 'mahdhara_students_cloud/' + code + '/tasks'));
      const list = Array.isArray(snap.val()) ? snap.val() : [];
      const inv = list.find(x => x && x.type === TASK_TYPE && x.status === 'active' && x.roomUrl);
      if(!inv){
        lastInviteTask = null;
        if(lastBannerSig !== 'none'){
          const b = document.getElementById('seLiveBanner');
          if(b) b.classList.remove('is-show');
          lastBannerSig = 'none';
        }
        return;
      }
      lastInviteTask = inv;
      const dismissKey = 'se_lv_dismissed_' + inv.id + '_' + (inv.pingAt || 0);
      let isDismissed = false;
      try { isDismissed = localStorage.getItem(dismissKey) === '1'; } catch(e){}
      if(isDismissed){
        const bHide = document.getElementById('seLiveBanner');
        if(bHide) bHide.classList.remove('is-show');
        lastBannerSig = 'dismissed:' + dismissKey;
        return;
      }
      const sig = inv.id + '|' + (inv.pingAt || 0) + '|' + (inv.title || '');
      if(sig !== lastBannerSig){
        const b = ensureBanner();
        const txt = b.querySelector('#seLvbTxt');
        if(txt) txt.textContent = (inv.pingAt ? '🔔 ' : '🎥 ') + (inv.title || 'الشيخ يدعوك لجلسة لايف');
        b.classList.add('is-show');
        lastBannerSig = sig;
      }
    } catch(e){}
  }

  setInterval(ensureSupBtn, 1500);
  setInterval(pollStudentInvite, 6000);
  setTimeout(() => { ensureSupBtn(); pollStudentInvite(); }, 1800);
})();

/* MAHDHARA-LIVE-HISTORY-BRIDGE-V66 */
(function(){
  const HIST_KEY = 'mahdhara_live_history_v66';
  const ACT_KEY  = 'mahdhara_live_active_v66';
  const T_TYPE   = 'live_session';
  const _sheikhKey = (location.pathname.split('/').filter(Boolean)[0] || 'main').replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 40) || 'main';
  const CLOUD_PATH = 'mahdhara_live_history_cloud/' + _sheikhKey;
  let _cloudSyncing = false;

  function _rt(){ return (window.__seRtdb && window.__seRtdb.db) ? window.__seRtdb : null; }
  function _todayKey(){
    try { if (typeof getMahdharaTodayKey === 'function') return getMahdharaTodayKey(); } catch(e){}
    const d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth()+1).padStart(2,'0') + '-' + String(d.getDate()).padStart(2,'0');
  }
  function _fmt(ts){
    if(!ts) return '';
    try { return new Date(ts).toLocaleTimeString('ar-SA-u-ca-gregory-nu-latn', { hour:'2-digit', minute:'2-digit' }); }
    catch(e){ return ''; }
  }
  function _fmtDate(ts){
    if(!ts) return '';
    try { return new Date(ts).toLocaleDateString('ar-SA-u-ca-gregory-nu-latn', { year:'numeric', month:'2-digit', day:'2-digit' }); }
    catch(e){ return ''; }
  }
  function _mergeHist(a, b){
    const map = new Map();
    [...(Array.isArray(a) ? a : []), ...(Array.isArray(b) ? b : [])].forEach(item => {
      if (!item || !item.id) return;
      const prev = map.get(item.id);
      if (!prev || (item.endedAt || 0) >= (prev.endedAt || 0)) {
        map.set(item.id, item);
      }
    });
    return Array.from(map.values())
      .sort((x, y) => (y.startedAt || 0) - (x.startedAt || 0))
      .slice(0, 50);
  }
  function _readHist(){
    try { const a = JSON.parse(localStorage.getItem(HIST_KEY) || '[]'); return Array.isArray(a) ? a : []; }
    catch(e){ return []; }
  }
  function _writeLocalHist(list){
    const trimmed = (Array.isArray(list) ? list : []).slice(0, 50);
    try { localStorage.setItem(HIST_KEY, JSON.stringify(trimmed)); } catch(e){}
    return trimmed;
  }
  async function _pushCloudHist(list){
    const rt = _rt();
    if (!rt) return false;
    try {
      await rt.set(rt.ref(rt.db, CLOUD_PATH), list);
      return true;
    } catch(e){
      return false;
    }
  }
  function _writeHist(list){
    const trimmed = _writeLocalHist(list);
    _pushCloudHist(trimmed);
    return trimmed;
  }
  async function _pullAndMergeCloudHist(){
    if (_cloudSyncing) return false;
    const rt = _rt();
    if (!rt) return false;
    _cloudSyncing = true;
    try {
      const snap = await rt.get(rt.ref(rt.db, CLOUD_PATH));
      const remote = Array.isArray(snap.val()) ? snap.val() : [];
      const local = _readHist();
      const merged = _mergeHist(local, remote);
      const changed = JSON.stringify(merged) !== JSON.stringify(local);
      if (changed) _writeLocalHist(merged);
      if (remote.length < merged.length) _pushCloudHist(merged);
      return changed;
    } catch(e){
      return false;
    } finally {
      _cloudSyncing = false;
    }
  }

  function _getActive(){
    try { return JSON.parse(localStorage.getItem(ACT_KEY) || 'null'); } catch(e){ return null; }
  }
  function _loadAllStudents(){
    try {
      if (typeof window.loadStudents === 'function') return window.loadStudents() || [];
      return JSON.parse(localStorage.getItem('mutqinan_mahdhara_students_v1') || '[]') || [];
    } catch(e){ return []; }
  }
  function _loadAtt(){
    try {
      if (typeof loadAttendanceSafe === 'function') return loadAttendanceSafe() || {};
      return JSON.parse(localStorage.getItem('mutqinan_mahdhara_attendance_v1') || '{}') || {};
    } catch(e){ return {}; }
  }
  function _saveAtt(att){
    try {
      if (typeof saveAttendance === 'function') { saveAttendance(att); return true; }
      localStorage.setItem('mutqinan_mahdhara_attendance_v1', JSON.stringify(att || {}));
      return true;
    } catch(e){ return false; }
  }

  async function _collectSessionSnapshot(act){
    const rt = _rt();
    const students = _loadAllStudents();
    const invited = Array.isArray(act.invited) ? act.invited : [];
    const snapRows = [];
    for (const st of invited) {
      let joinedAt = null, doneAt = null;
      if (rt && st.code) {
        try {
          const snap = await rt.get(rt.ref(rt.db, 'mahdhara_students_cloud/' + st.code + '/tasks'));
          const list = Array.isArray(snap.val()) ? snap.val() : [];
          const found = list.find(x => x && x.type === T_TYPE && x.id === act.id);
          if (found) {
            if (found.joinedAt) joinedAt = found.joinedAt;
            if (found.doneAt)   doneAt   = found.doneAt;
          }
        } catch(e){}
      }
      const match = students.find(s => s && ((s.inviteCode && String(s.inviteCode).trim() === String(st.code || '').trim()) || s.name === st.name));
      snapRows.push({
        id: (match && match.id) ? match.id : (st.id || ''),
        name: st.name || 'طالب',
        code: st.code || '',
        period: (match && (match.period || match.attendancePeriod)) ? (match.period || match.attendancePeriod) : 'morning',
        joinedAt: joinedAt,
        doneAt: doneAt,
        state: joinedAt ? 'joined' : (doneAt ? 'seen' : 'none')
      });
    }
    return snapRows;
  }

  function _syncJoinedToMainAttendance(rows){
    const joined = (rows || []).filter(r => r.joinedAt && r.id);
    if (!joined.length) return 0;
    const dateKey = _todayKey();
    const att = _loadAtt();
    att[dateKey] = att[dateKey] || {};
    let count = 0;
    joined.forEach(r => {
      const per = r.period || 'morning';
      att[dateKey][per] = att[dateKey][per] || {};
      att[dateKey][per][r.id] = 'present';
      count++;
    });
    _saveAtt(att);
    try {
      if (typeof window.renderAttendanceTab === 'function') {
        window.renderAttendanceTab(_loadAllStudents());
      }
    } catch(e){}
    return count;
  }

  function _ensureHistoryTab(){
    const bd = document.getElementById('seLiveBd');
    if (!bd) return;
    const tabsBar = bd.querySelector('.se-lv-tabs');
    if (tabsBar && !tabsBar.querySelector('#seLvHistTabBtn')) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.id = 'seLvHistTabBtn';
      btn.className = 'se-lv-tab';
      btn.textContent = '🗂 السجل';
      btn.addEventListener('click', () => {
        tabsBar.querySelectorAll('.se-lv-tab').forEach(x => x.classList.remove('is-active'));
        btn.classList.add('is-active');
        _renderHistoryView(true);
      });
      tabsBar.appendChild(btn);
    }

    const ft = bd.querySelector('#seLiveFt');
    const act = _getActive();
    if (ft && act && !ft.querySelector('#seLvSyncAttBtn') && ft.querySelector('#seLvEndBtn')) {
      const syncBtn = document.createElement('button');
      syncBtn.type = 'button';
      syncBtn.id = 'seLvSyncAttBtn';
      syncBtn.className = 'se-lv-btn is-primary';
      syncBtn.textContent = '📥 اعتماد في التحضير اليومي';
      syncBtn.addEventListener('click', async () => {
        syncBtn.disabled = true;
        syncBtn.textContent = 'جاري الترحيل...';
        const rows = await _collectSessionSnapshot(act);
        const cnt = _syncJoinedToMainAttendance(rows);
        syncBtn.textContent = cnt > 0 ? ('✅ رُحّل (' + cnt + ') للتحضير') : 'لا يوجد حاضرون بعد';
        setTimeout(() => {
          syncBtn.textContent = '📥 اعتماد في التحضير اليومي';
          syncBtn.disabled = false;
        }, 2200);
      });
      ft.insertBefore(syncBtn, ft.firstChild);

      const endBtn = ft.querySelector('#seLvEndBtn');
      if (endBtn && !endBtn.dataset.histHooked) {
        endBtn.dataset.histHooked = '1';
        endBtn.addEventListener('click', async () => {
          const cur = _getActive();
          if (!cur) return;
          const rows = await _collectSessionSnapshot(cur);
          const hist = _readHist();
          hist.unshift({
            id: cur.id,
            label: cur.label || 'جلسة لايف',
            mode: cur.mode || 'group',
            startedAt: cur.startedAt || Date.now(),
            endedAt: Date.now(),
            dateKey: _todayKey(),
            students: rows
          });
          _writeHist(hist);
        }, true);
      }
    }
  }

  function _renderHistoryView(syncFromCloud){
    const bd = document.getElementById('seLiveBd');
    if (!bd) return;
    const body = bd.querySelector('#seLiveBody');
    const ft   = bd.querySelector('#seLiveFt');
    if (!body || !ft) return;

    const hist = _readHist();
    if (!hist.length) {
      body.innerHTML = '<div style="text-align:center;color:#94a3b8;padding:28px 10px;font-size:.86rem">لا توجد جلسات لايف مؤرشفة بعد.<br>يُحفظ سجل كل جلسة تلقائياً محلياً وسحابياً عند الضغط على «إنهاء الجلسة للجميع».</div>';
    } else {
      body.innerHTML = hist.map(h => {
        const list = Array.isArray(h.students) ? h.students : [];
        const joined = list.filter(r => r.state === 'joined').length;
        const seen   = list.filter(r => r.state === 'seen').length;
        return (
          '<div style="background:rgba(2,6,23,.65);border:1px solid #1e293b;border-radius:12px;padding:10px;margin-bottom:8px">' +
            '<div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:6px">' +
              '<div style="font-weight:800;color:#e2e8f0;font-size:.84rem">' + (h.label || 'جلسة لايف') + '</div>' +
              '<div style="font-size:.73rem;color:#94a3b8">' + _fmtDate(h.startedAt) + ' • ' + _fmt(h.startedAt) + '</div>' +
            '</div>' +
            '<div style="font-size:.74rem;color:#a7f3d0;margin-bottom:6px">الحضور: ' + joined + ' / ' + list.length + (seen ? (' • اطّلع ولم يدخل: ' + seen) : '') + '</div>' +
            list.map(r => {
              const txt = r.state === 'joined'
                ? ('✅ حضر ' + _fmt(r.joinedAt))
                : (r.state === 'seen' ? ('👁 اطّلع ولم يدخل') : '⏳ لم يتفاعل');
              const clr = r.state === 'joined' ? '#6ee7b7' : (r.state === 'seen' ? '#fbbf24' : '#94a3b8');
              return '<div style="display:flex;justify-content:space-between;font-size:.75rem;padding:3px 0;border-top:1px dashed rgba(51,65,85,.5)">' +
                '<span style="color:#e2e8f0">' + r.name + '</span>' +
                '<span style="color:' + clr + ';font-weight:700">' + txt + '</span>' +
              '</div>';
            }).join('') +
          '</div>'
        );
      }).join('');
    }

    ft.innerHTML =
      '<button type="button" class="se-lv-btn" id="seLvSyncHistBtn">☁️ مزامنة السجل</button>' +
      '<button type="button" class="se-lv-btn is-danger" id="seLvClearHistBtn">🗑️ مسح السجل</button>';
    ft.querySelector('#seLvSyncHistBtn').onclick = async () => {
      const btn = ft.querySelector('#seLvSyncHistBtn');
      btn.disabled = true;
      btn.textContent = 'جاري المزامنة...';
      await _pullAndMergeCloudHist();
      _renderHistoryView(false);
    };
    ft.querySelector('#seLvClearHistBtn').onclick = () => {
      _writeHist([]);
      _renderHistoryView(false);
    };

    if (syncFromCloud) {
      _pullAndMergeCloudHist().then(changed => {
        if (changed) _renderHistoryView(false);
      });
    }
  }

  setInterval(_ensureHistoryTab, 900);
})();
