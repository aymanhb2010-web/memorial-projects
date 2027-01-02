(function () {
    const SUPERVISOR_PIN_DEFAULT = '2026'; // يُستخدم فقط كترحيل لمرة واحدة إذا وُجدت جلسة قديمة بدون هاش
    const KEY_LOCK = 'mutqinan_supervisor_session_lock_v1';
    const KEY_LOCAL = 'mutqinan_supervisor_local_session_v1';

    const KEY_MAHDHARA_STUDENTS = 'mutqinan_mahdhara_students_v1';
    const KEY_MAHDHARA_ATTENDANCE = 'mutqinan_mahdhara_attendance_v1';
    const KEY_MAHDHARA_SUBMISSIONS = 'mutqinan_mahdhara_submissions_v1';
    const KEY_STUDENT_LINK = 'mutqinan_student_linked_v1';

    const PASS_HASH_KEY = 'mahdhara_supervisor_pass_hash';
    const PASS_UPDATED_KEY = 'mahdhara_supervisor_pass_updated_at';
    const SUPERVISOR_NAME_KEY = 'mahdhara_supervisor_name_v1';

    // إعدادات المزامنة السحابية مع Supabase (نفس مشروع الآراء)
    const SB_STATE_TABLE = 'mahdhara_state';
    const SB_STATE_ID = 'default';
    let _cloudPullInFlight = false;
    let _cloudPushTimer = null;

    const SB_REST_URL = 'https://vwostqcwpffpfmummagy.supabase.co/rest/v1/mahdhara_state';
    const SB_ANON_KEY = 'sb_publishable_q1gPuUk-Y0dwJ6URpFuseg_WVe2561l';

    async function ensureMahdharaClientReady() {
        if (window.__opinionsSb) return window.__opinionsSb;
        try {
            if (typeof window.__ensureSupabaseLoaded === 'function') {
                await window.__ensureSupabaseLoaded();
            }
        } catch (_) {}
        try {
            if (!window.__opinionsSb && typeof window.initOpinionsSb === 'function') {
                window.initOpinionsSb();
            }
        } catch (_) {}
        return window.__opinionsSb || null;
    }

    function getMahdharaSb() {
        return window.__opinionsSb || null;
    }

    function hasActiveAddStudentDraft() {
        const form = document.getElementById('mahdharaAddStudentForm');
        if (!form || form.classList.contains('hidden')) return false;
        const active = document.activeElement;
        if (active && form.contains(active)) return true;
        return Array.from(form.querySelectorAll('input[type="text"], input[type="tel"], input[type="email"]'))
            .some((el) => el.id !== 'mahdharaStudentAge' && (el.value || '').trim().length > 0);
    }

    function ensureDraftFlushOnBlur() {
        if (window.__mahdharaDraftFlushBound) return;
        window.__mahdharaDraftFlushBound = true;
        document.addEventListener('focusout', () => {
            setTimeout(() => {
                if (!window.__mahdharaPendingRender) return;
                if (hasActiveAddStudentDraft()) return;
                window.__mahdharaPendingRender = false;
                if (typeof isSessionValid === 'function' && isSessionValid()) {
                    const dashboard = document.getElementById('supervisorDashboardSection');
                    if (dashboard && !dashboard.classList.contains('hidden')) {
                        renderMahdharaDashboard();
                    }
                }
            }, 150);
        }, true);
    }

    async function pullMahdharaFromCloud(silent = true) {
        if (_cloudPullInFlight) return false;
        _cloudPullInFlight = true;
        try {
            const sb = await ensureMahdharaClientReady();
            let data = null;

            if (sb) {
                const res = await sb
                    .from(SB_STATE_TABLE)
                    .select('students, attendance, submissions, session_lock, updated_at')
                    .eq('id', SB_STATE_ID)
                    .maybeSingle();
                if (res.error) throw res.error;
                data = res.data;
            } else {
                const r = await fetch(
                    `${SB_REST_URL}?id=eq.${encodeURIComponent(SB_STATE_ID)}&select=students,attendance,submissions,session_lock,updated_at`,
                    {
                        headers: {
                            apikey: SB_ANON_KEY,
                            Authorization: `Bearer ${SB_ANON_KEY}`
                        }
                    }
                );
                if (!r.ok) throw new Error(`HTTP ${r.status}`);
                const rows = await r.json();
                data = Array.isArray(rows) ? rows[0] : null;
            }

            if (!data) return false;

            if (Array.isArray(data.students)) {
                writeJSON(KEY_MAHDHARA_STUDENTS, data.students);
            }
            if (data.attendance && typeof data.attendance === 'object') {
                writeJSON(KEY_MAHDHARA_ATTENDANCE, data.attendance);
            }
            if (Array.isArray(data.submissions)) {
                if (!window.__mahdharaRevertHoldUntil || Date.now() > window.__mahdharaRevertHoldUntil) {
                    writeJSON(KEY_MAHDHARA_SUBMISSIONS, data.submissions);
                }
            }
            writeJSON(KEY_LOCK, data.session_lock || null);

            syncSupervisorUI();
            renderStudentPortal();
            if (isSessionValid()) {
                const dashboard = document.getElementById('supervisorDashboardSection');
                if (dashboard && !dashboard.classList.contains('hidden')) {
                    if (hasActiveAddStudentDraft()) {
                        window.__mahdharaPendingRender = true;
                        ensureDraftFlushOnBlur();
                    } else {
                        renderMahdharaDashboard();
                    }
                }
            }
            return true;
        } catch (err) {
            if (!silent) console.warn('Mahdhara cloud pull failed:', err);
            return false;
        } finally {
            _cloudPullInFlight = false;
        }
    }

    async function pushMahdharaToCloud(partialPatch) {
        try {
            const payload = Object.assign({
                id: SB_STATE_ID,
                students: loadStudents(),
                attendance: loadAttendance(),
                submissions: loadSubmissions(),
                session_lock: readJSON(KEY_LOCK),
                updated_at: new Date().toISOString()
            }, partialPatch || {});

            const sb = await ensureMahdharaClientReady();
            if (sb) {
                const { error } = await sb
                    .from(SB_STATE_TABLE)
                    .upsert(payload, { onConflict: 'id' });

                if (error) {
                    console.warn('Mahdhara cloud push error:', error.message);
                    return false;
                }
                return true;
            }

            const r = await fetch(`${SB_REST_URL}?on_conflict=id`, {
                method: 'POST',
                headers: {
                    apikey: SB_ANON_KEY,
                    Authorization: `Bearer ${SB_ANON_KEY}`,
                    'Content-Type': 'application/json',
                    Prefer: 'resolution=merge-duplicates,return=minimal'
                },
                body: JSON.stringify(payload)
            });

            if (!r.ok) {
                console.warn('Mahdhara REST push failed:', r.status, await r.text());
                return false;
            }
            return true;
        } catch (err) {
            console.warn('Mahdhara cloud push failed:', err);
            return false;
        }
    }

    function scheduleCloudPush(partialPatch) {
        clearTimeout(_cloudPushTimer);
        _cloudPushTimer = setTimeout(() => {
            pushMahdharaToCloud(partialPatch);
        }, 180);
    }

    let activeMahdharaTab = 'students';
    let activeMahdharaPeriod = 'morning';

    function generateSessionId() {
        return 'sess_' + Date.now() + '_' + Math.random().toString(36).slice(2, 10);
    }

    function getDeviceLabel() {
        const ua = navigator.userAgent || '';
        const os = /Windows/i.test(ua) ? 'Windows' : /Android/i.test(ua) ? 'Android' : /iPhone|iPad/i.test(ua) ? 'iOS' : /Mac/i.test(ua) ? 'macOS' : 'Device';
        const br = /Edg/i.test(ua) ? 'Edge' : /Chrome/i.test(ua) ? 'Chrome' : /Firefox/i.test(ua) ? 'Firefox' : /Safari/i.test(ua) ? 'Safari' : 'Browser';
        return `${br} - ${os}`;
    }

    function readJSON(key) {
        try { return JSON.parse(localStorage.getItem(key) || 'null'); } catch (_) { return null; }
    }

    function writeJSON(key, val) {
        if (val === null) localStorage.removeItem(key);
        else localStorage.setItem(key, JSON.stringify(val));
    }

    function isSessionValid() {
        const localSess = readJSON(KEY_LOCAL);
        const lockSess = readJSON(KEY_LOCK);
        return Boolean(localSess && lockSess && localSess.activeSessionId && localSess.activeSessionId === lockSess.activeSessionId);
    }

    function todayKey() {
        const now = new Date();
        const y = now.getFullYear();
        const m = String(now.getMonth() + 1).padStart(2, '0');
        const d = String(now.getDate()).padStart(2, '0');
        return `${y}-${m}-${d}`;
    }

    function normalizePhone(raw) {
        let digits = String(raw || '')
            .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 1632))
            .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 1776))
            .replace(/\D+/g, '');
        if (digits.startsWith('00966')) digits = digits.slice(5);
        else if (digits.startsWith('966')) digits = digits.slice(3);
        if (digits.startsWith('5') && digits.length === 9) digits = '0' + digits;
        return digits;
    }

    function normalizeMahdharaPhone(raw) {
        return normalizePhone(raw);
    }

    function isValidSaudiPhone(phone) {
        return /^05\d{8}$/.test(phone);
    }

    function findStudentByIdentifier(identifier, studentsList) {
        const raw = String(identifier || '').trim();
        if (!raw) return null;
        const phone = normalizePhone(raw);
        const upper = raw.toUpperCase();
        const list = Array.isArray(studentsList) ? studentsList : loadStudents();
        return list.find((s) =>
            (phone && normalizePhone(s.phone) === phone) ||
            String(s.inviteCode || '').toUpperCase() === upper
        ) || null;
    }

    function generateStudentCode() {
        const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
        let part = '';
        for (let i = 0; i < 6; i++) {
            part += chars[Math.floor(Math.random() * chars.length)];
        }
        return `MHD-${part}`;
    }

    function loadStudents() {
        const data = readJSON(KEY_MAHDHARA_STUDENTS);
        return Array.isArray(data) ? data : [];
    }

    function saveStudents(list) {
        writeJSON(KEY_MAHDHARA_STUDENTS, list);
        scheduleCloudPush({ students: list });
    }

    function appendStudentStatusLog(student, action, note = '', actor = '') {
        if (!student || typeof student !== 'object') return student;
        const history = Array.isArray(student.statusHistory) ? student.statusHistory.slice() : [];
        history.unshift({
            id: 'hst_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
            action, // 'registered' | 'linked' | 'revoked' | 'activated' | 'regenerated'
            note,
            actor,
            at: new Date().toISOString()
        });
        student.statusHistory = history.slice(0, 30);
        return student;
    }

    function formatStudentLogLabel(action) {
        if (action === 'registered') return 'تسجيل الطالب وأول نشاط';
        if (action === 'linked') return 'تم القبول والربط بالمحضرة';
        if (action === 'revoked') return 'تم إيقاف الحساب من المشرف';
        if (action === 'activated') return 'تم فتح الإيقاف وتفعيل الحساب';
        if (action === 'regenerated') return 'تم تجديد الكود وتفعيله';
        return 'تحديث حالة';
    }

    function formatStudentLogTime(iso) {
        if (!iso) return '—';
        const d = new Date(iso);
        if (Number.isNaN(d.getTime())) return '—';
        return `${d.toISOString().slice(0, 10)} · ${d.toLocaleTimeString('ar-SA-u-ca-gregory-nu-latn', { hour: '2-digit', minute: '2-digit' })}`;
    }

    function getStudentStatusHistory(student) {
        const raw = Array.isArray(student?.statusHistory) ? student.statusHistory.slice() : [];
        const hasRegistered = raw.some((h) => h && h.action === 'registered');
        if (!hasRegistered && student?.createdAt) {
            raw.push({
                id: 'reg_' + (student.id || ''),
                action: 'registered',
                note: student.inviteCode ? `الكود: ${student.inviteCode}` : '',
                actor: 'المشرف',
                at: student.createdAt
            });
        }
        return raw;
    }

    function loadAttendance() {
        const data = readJSON(KEY_MAHDHARA_ATTENDANCE);
        return (data && typeof data === 'object') ? data : {};
    }

    /* SE_AUTO_ATTENDANCE_V66 */
window.__saveMahdharaAttendance = saveAttendance;
window.__syncAutoAttendanceFromSubsV66 = function (targetDate) {
    try {
        const toLocalIso = (ts) => {
            if (!ts) return '';
            const d = new Date(ts);
            if (isNaN(d.getTime())) return '';
            return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
        };
        const nowD = new Date();
        const dateStr = targetDate || (nowD.getFullYear() + '-' + String(nowD.getMonth() + 1).padStart(2, '0') + '-' + String(nowD.getDate()).padStart(2, '0'));
        const stus = typeof loadStudents === 'function' ? loadStudents() : JSON.parse(localStorage.getItem('mutqinan_mahdhara_students_v1') || '[]');
        const subs = typeof loadSubmissions === 'function' ? loadSubmissions() : JSON.parse(localStorage.getItem('mutqinan_mahdhara_submissions_v1') || '[]');
        if (!Array.isArray(stus) || !Array.isArray(subs) || !subs.length) return false;
        const att = typeof loadAttendance === 'function' ? loadAttendance() : (JSON.parse(localStorage.getItem('mutqinan_mahdhara_attendance_v1') || '{}') || {});
        let changed = false;
        subs.forEach(sb => {
            if (!sb || !sb.studentId) return;
            const dSub = toLocalIso(sb.submittedAt);
            const dRev = toLocalIso(sb.reviewedAt);
            const dEntry = String(sb.date || '').trim();
            if (dSub !== dateStr && dRev !== dateStr && dEntry !== dateStr) return;
            const st = stus.find(s => s && s.id === sb.studentId);
            if (!st) return;
            const period = st.period || st.attendancePeriod || 'morning';
            if (!att[dateStr] || typeof att[dateStr] !== 'object') att[dateStr] = {};
            if (!att[dateStr][period] || typeof att[dateStr][period] !== 'object') att[dateStr][period] = {};
            if (!att[dateStr][period][st.id]) {
                att[dateStr][period][st.id] = 'present';
                changed = true;
            }
        });
        if (changed) {
            if (typeof saveAttendance === 'function') saveAttendance(att);
            else localStorage.setItem('mutqinan_mahdhara_attendance_v1', JSON.stringify(att));
        }
        return changed;
    } catch (_) { return false; }
};
function saveAttendance(obj) {
        writeJSON(KEY_MAHDHARA_ATTENDANCE, obj);
        scheduleCloudPush({ attendance: obj });
    }

    function loadSubmissions() {
        const data = readJSON(KEY_MAHDHARA_SUBMISSIONS);
        return Array.isArray(data) ? data : [];
    }

    window.__saveMahdharaSubmissions = saveSubmissions;
function saveSubmissions(list) {
        window.__saveMahdharaSubmissions = saveSubmissions;
        writeJSON(KEY_MAHDHARA_SUBMISSIONS, list);
        scheduleCloudPush({ submissions: list });
    }

    /* === REVERT-IIFE-BRIDGE-V66 === */
    window.__mahdharaRevertSubmission = function (subId) {
        const list = loadSubmissions();
        const target = list.find(x => x && x.id === subId);
        if (!target) return { ok: false };
        target.status = 'pending';
        delete target.reviewedAt;
        target.revertedAt = Date.now();
        window.__mahdharaRevertHoldUntil = Date.now() + 6000;
        saveSubmissions(list);
        try { if (window.__seShownCertKeys && typeof window.__seShownCertKeys.clear === 'function') window.__seShownCertKeys.clear(); } catch (_) {}
        try {
            const stObj = (typeof loadStudents === 'function' ? loadStudents() : []).find(s => s && s.id === target.studentId) || null;
            const code = (stObj && stObj.inviteCode) || target.inviteCode || '';
            if (window.__seRtdb && code) {
                const stuSubs = list.filter(x => x && x.studentId === target.studentId);
                window.__seRtdb.set(window.__seRtdb.ref(window.__seRtdb.db, 'mahdhara_students_cloud/' + code + '/submissions'), stuSubs).catch(() => {});
                window.__seRtdb.set(window.__seRtdb.ref(window.__seRtdb.db, 'mahdhara_students_cloud/' + code + '/updatedAt'), Date.now()).catch(() => {});
            }
        } catch (_) {}
        return { ok: true, subId: subId, status: target.status };
    };

    function escHtml(s) {
        return String(s || '').replace(/[&<>"']/g, (c) => ({
            '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
        }[c]));
    }

    // ===== إدارة رمز المشرف (SHA-256) =====
    window.hashSupervisorSecret = async function (value) {
        const clean = String(value || '').trim();
        const enc = new TextEncoder().encode(clean);
        const buf = await crypto.subtle.digest('SHA-256', enc);
        return Array.from(new Uint8Array(buf))
            .map((b) => b.toString(16).padStart(2, '0'))
            .join('');
    };

    window.setSupervisorPasscode = async function (currentPass, newPass, confirmPass) {
        const nextClean = String(newPass || '').trim();
        if (nextClean.length < 6) {
            return { ok: false, message: 'الرمز الجديد يجب أن يكون 6 خانات على الأقل.' };
        }
        if (nextClean !== String(confirmPass || '').trim()) {
            return { ok: false, message: 'تأكيد الرمز غير متطابق.' };
        }
        const existingHash = localStorage.getItem(PASS_HASH_KEY);
        if (existingHash) {
            const currentHash = await window.hashSupervisorSecret(currentPass);
            if (currentHash !== existingHash) {
                return { ok: false, message: 'الرمز الحالي غير صحيح.' };
            }
        }
        const nextHash = await window.hashSupervisorSecret(nextClean);
        localStorage.setItem(PASS_HASH_KEY, nextHash); try { if (window.__seRtdb && window.__seRtdb.db) { const _d = (location.pathname.split('/').filter(Boolean)[0] || 'main').replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 40) || 'main'; window.__seRtdb.set(window.__seRtdb.ref(window.__seRtdb.db, 'mahdhara_live_history_cloud/' + _d + '_pin'), nextHash).catch(()=>{}); } } catch(_e){}
        localStorage.setItem(PASS_UPDATED_KEY, new Date().toISOString());
        return { ok: true, message: 'تم حفظ رمز المشرف بنجاح.' };
    };

    window.verifySupervisorPasscode = async function (inputPass) {
        const existingHash = localStorage.getItem(PASS_HASH_KEY);
        if (!existingHash) return false;
        const inputHash = await window.hashSupervisorSecret(inputPass);
        return inputHash === existingHash;
    };

    window.promptChangeSupervisorPasscode = async function () {
        if (!isSessionValid()) return;
        const hasHash = Boolean(localStorage.getItem(PASS_HASH_KEY));
        let currentPin = '';
        if (hasHash) {
            const entered = prompt('أدخل الرمز الحالي للمشرف:');
            if (entered === null) return;
            currentPin = entered;
        }
        const newPin = prompt('أدخل الرمز الجديد (6 خانات على الأقل):');
        if (newPin === null) return;
        const confirmPin = prompt('أعد إدخال الرمز الجديد للتأكيد:');
        if (confirmPin === null) return;

        const res = await window.setSupervisorPasscode(currentPin, newPin, confirmPin);
        if (typeof showToast === 'function') {
            showToast(res.message, res.ok ? 'success' : 'warning');
        } else {
            alert(res.message);
        }
    };

    window.syncSupervisorLoginModalMode = async function () {
        const modal = document.getElementById('supervisorLoginModal');
        if (!modal) return;
        const hasHash = Boolean(localStorage.getItem(PASS_HASH_KEY));
        const label = document.getElementById('supervisorPinLabel');
        const pinInput = document.getElementById('supervisorPinInput');
        const confirmInput = document.getElementById('supervisorPinConfirmInput');
        const confirmWrap = document.getElementById('supervisorPinConfirmWrap');
        const submitBtn =
            document.getElementById('supervisorLoginSubmitBtn') ||
            [...modal.querySelectorAll('button')].find((b) => /دخول|إنشاء/.test(b.textContent));

        if (pinInput) {
            pinInput.value = '';
            pinInput.setAttribute('autocomplete', hasHash ? 'current-password' : 'new-password');
            pinInput.placeholder = hasHash ? 'أدخل رمز الدخول الخاص بك' : 'أنشئ رمزاً جديداً (6 خانات فأكثر)';
        }
        if (confirmInput) confirmInput.value = '';
        if (label) label.textContent = hasHash ? 'رمز الدخول (PIN)' : 'إنشاء رمز دخول جديد (PIN)';
        if (confirmWrap) confirmWrap.classList.toggle('hidden', hasHash);
        if (submitBtn) submitBtn.textContent = hasHash ? 'دخول' : 'إنشاء الرمز والدخول';
    };

    window.updateMahdharaStudentAge = function () {
        const type = document.getElementById('mahdharaStudentBirthType')?.value || 'gregorian';
        const birthInput = document.getElementById('mahdharaStudentBirthDate');
        const out = document.getElementById('mahdharaStudentAge');
        if (!birthInput || !out) return;

        const raw = birthInput.value.trim();
        birthInput.setCustomValidity('');
        if (!raw) { out.value = ''; return; }

        const m = raw.match(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})$/);
        if (!m) {
            out.value = '';
            birthInput.setCustomValidity('أدخل تاريخ الميلاد بصيغة YYYY-MM-DD');
            return;
        }

        const y = Number(m[1]), mo = Number(m[2]), d = Number(m[3]);
        if (mo < 1 || mo > 12 || d < 1 || d > 31) {
            out.value = '';
            birthInput.setCustomValidity('تحقق من الشهر واليوم في تاريخ الميلاد');
            return;
        }

        const now = new Date();
        if (type === 'gregorian') {
            let age = now.getFullYear() - y;
            const mDiff = (now.getMonth() + 1) - mo;
            if (mDiff < 0 || (mDiff === 0 && now.getDate() < d)) age--;
            if (age < 0 || age > 125) {
                out.value = '';
                birthInput.setCustomValidity('تاريخ الميلاد الميلادي خارج النطاق المنطقي');
                return;
            }
            out.value = `${age} سنة`;
        } else {
            const parts = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', {
                year: 'numeric', month: 'numeric', day: 'numeric'
            }).formatToParts(now);
            const hYear = Number(parts.find((p) => p.type === 'year')?.value);
            const hMonth = Number(parts.find((p) => p.type === 'month')?.value);
            const hDay = Number(parts.find((p) => p.type === 'day')?.value);
            let age = hYear - y;
            if (hMonth < mo || (hMonth === mo && hDay < d)) age--;
            if (age < 0 || age > 125) {
                out.value = '';
                birthInput.setCustomValidity('تاريخ الميلاد الهجري خارج النطاق المنطقي');
                return;
            }
            out.value = `${age} سنة (هجري)`;
        }
    };

    window.validateMahdharaStudentForm = function (form) {
        const nameEl = form.querySelector('#mahdharaStudentName');
        const phoneEl = form.querySelector('#mahdharaStudentPhone');
        const birthEl = form.querySelector('#mahdharaStudentBirthDate');

        [nameEl, phoneEl, birthEl].forEach((el) => el && el.setCustomValidity(''));

        if (!nameEl?.value.trim()) {
            nameEl?.setCustomValidity('اسم الطالب إجباري');
            nameEl?.reportValidity();
            return false;
        }

        const phone = normalizeMahdharaPhone(phoneEl?.value || '');
        if (!isValidSaudiPhone(phone)) {
            phoneEl?.setCustomValidity('رقم الجوال إجباري ويجب أن يكون بصيغة 05XXXXXXXX');
            phoneEl?.reportValidity();
            return false;
        }

        window.updateMahdharaStudentAge();
        if (!birthEl?.value.trim()) {
            birthEl?.setCustomValidity('تاريخ الميلاد إجباري لحساب العمر');
            birthEl?.reportValidity();
            return false;
        }

        return form.reportValidity();
    };

    let editingMahdharaStudentId = '';

    window.cancelMahdharaStudentEdit = function () {
        editingMahdharaStudentId = '';
        const form = document.getElementById('mahdharaAddStudentForm');
        if (!form) return;
        form.reset();
        const ageEl = document.getElementById('mahdharaStudentAge');
        if (ageEl) ageEl.value = '';
        const submitBtn = form.querySelector('button[type="submit"]');
        if (submitBtn) submitBtn.textContent = '+ إضافة وتوليد كود';
        document.getElementById('mahdharaCancelEditBtn')?.remove();
    };

    window.editMahdharaStudent = function (studentId) {
        if (!isSessionValid()) return;
        const student = loadStudents().find((s) => s.id === studentId);
        if (!student) return;

        editingMahdharaStudentId = student.id;

        const form = document.getElementById('mahdharaAddStudentForm');
        if (form && form.classList.contains('hidden')) {
            form.classList.remove('hidden');
            const toggleBtn = form.previousElementSibling?.querySelector('button');
            if (toggleBtn) toggleBtn.textContent = '➖';
        }

        document.getElementById('mahdharaStudentName').value = student.name || '';
        document.getElementById('mahdharaStudentGroup').value = student.group || '';
        document.getElementById('mahdharaStudentPhone').value = student.phone || '';
        document.getElementById('mahdharaStudentEmail').value = student.email || '';
        document.getElementById('mahdharaStudentBirthType').value = student.birthType || 'gregorian';
        document.getElementById('mahdharaStudentBirthDate').value = student.birthDate || '';
        document.getElementById('mahdharaStudentCity').value = student.city || '';
        document.getElementById('mahdharaStudentDistrict').value = student.district || '';
        document.getElementById('mahdharaStudentTrack').value = student.track || 'حفظ جديد';
        document.getElementById('mahdharaStudentTarget').value = student.target || '';
        window.updateMahdharaStudentAge();

        const submitBtn = form?.querySelector('button[type="submit"]');
        if (submitBtn) {
            submitBtn.textContent = '💾 حفظ تعديلات الطالب';
            if (!document.getElementById('mahdharaCancelEditBtn')) {
                const cancelBtn = document.createElement('button');
                cancelBtn.type = 'button';
                cancelBtn.id = 'mahdharaCancelEditBtn';
                cancelBtn.textContent = 'إلغاء التعديل';
                cancelBtn.onclick = window.cancelMahdharaStudentEdit;
                cancelBtn.className = 'sm:col-span-2 lg:col-span-4 w-full bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold rounded-lg px-3 py-2 whitespace-nowrap cursor-pointer';
                submitBtn.insertAdjacentElement('afterend', cancelBtn);
            }
        }

        form?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    };

    window.addMahdharaStudent = function (event) {
        event.preventDefault();
        if (!isSessionValid()) return;

        const form = event.currentTarget;
        if (typeof window.validateMahdharaStudentForm === 'function' && !window.validateMahdharaStudentForm(form)) {
            return;
        }

        const name = (document.getElementById('mahdharaStudentName')?.value || '').trim();
        const group = (document.getElementById('mahdharaStudentGroup')?.value || '').trim();
        const phone = normalizeMahdharaPhone(document.getElementById('mahdharaStudentPhone')?.value || '');
        const email = (document.getElementById('mahdharaStudentEmail')?.value || '').trim();
        const birthType = document.getElementById('mahdharaStudentBirthType')?.value || 'gregorian';
        const birthDate = (document.getElementById('mahdharaStudentBirthDate')?.value || '').trim();
        const age = (document.getElementById('mahdharaStudentAge')?.value || '').trim();
        const city = (document.getElementById('mahdharaStudentCity')?.value || '').trim();
        const district = (document.getElementById('mahdharaStudentDistrict')?.value || '').trim();
        const studentStatus = (document.getElementById('mahdharaStudentStatus')?.value || 'مستجد').trim();
        const track = (document.getElementById('mahdharaStudentTrack')?.value || 'حفظ جديد').trim();
        const target = (document.getElementById('mahdharaStudentTarget')?.value || '').trim();

        const students = loadStudents();
        const editingId = String(editingMahdharaStudentId || '');
        const isDuplicate = students.some((s) =>
            normalizeMahdharaPhone(s.phone) === phone && String(s.id || '') !== editingId
        );
        if (isDuplicate) {
            const phoneEl = document.getElementById('mahdharaStudentPhone');
            phoneEl?.setCustomValidity('رقم الجوال مسجل مسبقاً لطالب آخر');
            phoneEl?.reportValidity();
            return;
        }

        if (editingId) {
            const idx = students.findIndex((s) => String(s.id || '') === editingId);
            if (idx !== -1) {
                students[idx] = Object.assign({}, students[idx], {
                    name, group, phone, email, birthType, birthDate, age, city, district, studentStatus, track, target
                });
            }
            editingMahdharaStudentId = '';
        } else {
            const actor = readJSON(KEY_LOCAL)?.name || localStorage.getItem(SUPERVISOR_NAME_KEY) || 'مشرف';
            const newStudent = appendStudentStatusLog({
                id: 'stu_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
                name, group, phone, email, birthType, birthDate, age, city, district, studentStatus, track, target,
                inviteCode: generateStudentCode(),
                codeStatus: 'active',
                createdAt: new Date().toISOString()
            }, 'registered', 'أول نشاط', actor);
            students.unshift(newStudent);
        }

        saveStudents(students);
        if (typeof window.cancelMahdharaStudentEdit === 'function') {
            window.cancelMahdharaStudentEdit();
        } else {
            form.reset();
        }
        window.__mahdharaPendingRender = false;
        renderMahdharaDashboard();
    };

    let selectedPerformanceStudentId = '';
    window._mahdharaActiveChartStudentId = '';

    window.selectPerformanceStudent = function (studentId) {
        selectedPerformanceStudentId = String(studentId || '');
        renderMahdharaDashboard();
    };

    window.openStudentChartsSnapshot = function () {
        const selectedId = selectedPerformanceStudentId || '';
        window._mahdharaActiveChartStudentId = selectedId;

        const dashboard = document.getElementById('supervisorDashboardSection');
        if (dashboard && !dashboard.classList.contains('hidden')) {
            dashboard.classList.add('hidden');
            document.body.classList.remove('overflow-hidden', 'mahdhara-modal-open');
        }

        const charts = document.getElementById('chartsSection');
        if (!charts) return;

        document.body.classList.add('mahdhara-student-preview', 'pt-16');
        document.body.style.paddingTop = '68px';

        const student = loadStudents().find((s) => s.id === selectedId);
        let bar = document.getElementById('mahdharaChartStudentBar');
        if (!bar) {
            bar = document.createElement('div');
            bar.id = 'mahdharaChartStudentBar';
            document.body.appendChild(bar);
        } else if (bar.parentElement !== document.body) {
            document.body.appendChild(bar);
        }

        bar.setAttribute('dir', 'rtl');
        bar.className = 'fixed top-3 inset-x-4 sm:inset-x-6 z-[9990] max-w-5xl mx-auto px-4 py-2.5 rounded-xl bg-slate-950/95 border border-amber-500/50 shadow-2xl backdrop-blur-md flex flex-wrap items-center justify-between gap-2 text-xs';
        bar.style.cssText = [
            'position:fixed', 'top:12px', 'left:50%', 'transform:translateX(-50%)',
            'width:min(1024px,calc(100vw - 24px))', 'z-index:2147483000',
            'display:flex', 'flex-wrap:wrap', 'align-items:center', 'justify-content:space-between',
            'gap:8px', 'padding:10px 16px', 'border-radius:12px',
            'background:rgba(2,6,23,0.96)', 'border:1px solid rgba(245,158,11,0.55)',
            'box-shadow:0 20px 45px rgba(0,0,0,0.65)', 'backdrop-filter:blur(10px)', 'font-size:12px'
        ].join(';');

        bar.innerHTML = `
            <div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px;color:#fde68a;font-weight:700;">
                <span>معاينة أداء الطالب:</span>
                <span style="color:#ffffff;">${escHtml(student ? student.name : 'غير محدد')}</span>
                ${student ? `<span style="font-family:monospace;color:#fcd34d;">(${escHtml(student.inviteCode)})</span>` : ''}
                <span style="font-size:11px;font-weight:400;color:#94a3b8;">· وضع معاينة السجلات</span>
            </div>
            <button type="button" onclick="returnToMahdharaPerformance()" style="padding:6px 12px;border-radius:8px;background:#f59e0b;color:#020617;font-weight:700;border:0;cursor:pointer;white-space:nowrap;">
                ↩ رجوع للوحة المحضرة
            </button>
        `;

        charts.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    window.returnToMahdharaPerformance = function () {
        document.getElementById('mahdharaChartStudentBar')?.remove();
        document.body.classList.remove('mahdhara-student-preview', 'pt-16');
        document.body.style.paddingTop = '';

        if (window._mahdharaActiveChartStudentId) {
            selectedPerformanceStudentId = window._mahdharaActiveChartStudentId;
        }
        activeMahdharaTab = 'performance';
        const dashboard = document.getElementById('supervisorDashboardSection');
        if (dashboard && isSessionValid()) {
            if (dashboard.parentElement !== document.body) {
                document.body.appendChild(dashboard);
            }
            dashboard.classList.remove('hidden');
            document.body.classList.add('overflow-hidden', 'mahdhara-modal-open');
            renderMahdharaDashboard();
            window.scrollTo(0, 0);
            dashboard.scrollTop = 0;
            const dashBody = document.getElementById('supervisorDashboardBody');
            if (dashBody) dashBody.scrollTop = 0;
        }
    };

    window.lookupPerformanceStudent = function (rawQuery) {
        const q = String(rawQuery || '').trim().toLowerCase();
        if (!q) return;
        const normPhone = q.replace(/\D+/g, '');
        const list = window.__mahdharaPerfStudents || [];
        const match = list.find((s) =>
            String(s.inviteCode || '').toLowerCase() === q ||
            (normPhone && normPhone.length >= 6 && String(s.phone || '').replace(/\D+/g, '').endsWith(normPhone))
        );
        if (match && typeof selectPerformanceStudent === 'function') {
            selectPerformanceStudent(match.id);
        } else if (typeof showToast === 'function') {
            showToast('لم يتم العثور على طالب بهذا الكود أو رقم الجوال', 'warning');
        }
    };

    function readMahdharaJsonSafe(key, fallback) {
        try {
            const raw = localStorage.getItem(key);
            return raw ? JSON.parse(raw) : fallback;
        } catch (_) {
            return fallback;
        }
    }

    function loadSubmissionsSafe() {
        if (typeof loadSubmissions === 'function') {
            try {
                const res = loadSubmissions();
                if (Array.isArray(res)) return res;
            } catch (_) {}
        }
        const parsed = readMahdharaJsonSafe('mutqinan_mahdhara_submissions_v1', []);
        return Array.isArray(parsed) ? parsed : [];
    }

    function loadAttendanceSafe() {
        if (typeof loadAttendance === 'function') {
            try {
                const res = loadAttendance();
                if (res && typeof res === 'object') return res;
            } catch (_) {}
        }
        const parsed = readMahdharaJsonSafe('mutqinan_mahdhara_attendance_v1', {});
        return parsed && typeof parsed === 'object' ? parsed : {};
    }

    function getMahdharaTodayKey() {
        if (typeof todayKey === 'function') return todayKey();
        return new Date().toISOString().slice(0, 10);
    }

    function renderPerformanceTab(students) {
        const box = document.getElementById('mahdharaTabContent');
        if (!box) return;

        window.__mahdharaPerfStudents = students;
        window.mahdharaRenderPerformanceTab = renderPerformanceTab;

        if (!students.length) {
            box.innerHTML = '<div class="py-8 text-center text-slate-400 bg-slate-950/60 border border-slate-800 rounded-xl">أضف طالباً أولاً لعرض الأداء والسجلات.</div>';
            return;
        }

        const allSubsGlobal = loadSubmissionsSafe();
        const getSubmissionErrors = (sub) => {
            if (sub && sub.supervisorErrors !== undefined && sub.supervisorErrors !== null && sub.supervisorErrors !== '') {
                const supErr = Number(sub.supervisorErrors);
                if (!Number.isNaN(supErr)) return Math.max(0, supErr);
            }
            const selfErr = Number(sub?.selfErrors || 0);
            return Number.isNaN(selfErr) ? 0 : Math.max(0, selfErr);
        };

        const leaderboardRows = students.map((st, idx) => {
            const mine = allSubsGlobal.filter((sub) =>
                sub.studentId === st.id ||
                (st.inviteCode && sub.inviteCode === st.inviteCode)
            );
            const approved = mine.filter((x) => x.status === 'approved').length;
            const avgErrNum = mine.length
                ? (mine.reduce((acc, x) => acc + getSubmissionErrors(x), 0) / mine.length)
                : 0;
            const score = Math.round(approved * 100 - avgErrNum * 10);
            return { id: st.id, name: st.name || '—', totalSubs: mine.length, approved, avgErr: avgErrNum.toFixed(1), score, fallbackIdx: idx };
        }).sort((a, b) => (b.score - a.score) || (b.approved - a.approved) || (a.fallbackIdx - b.fallbackIdx));

        const leaderboardHtml = `
            <div data-mahdhara-leaderboard="1" class="rounded-2xl bg-slate-950/85 border border-amber-500/35 p-3.5 space-y-2.5">
                <div class="flex items-center justify-between gap-2">
                    <div class="font-bold text-amber-300 text-sm">🏆 مقارنة التنافس بين الطلاب</div>
                    <span class="text-[11px] text-slate-400">الترتيب حسب المعتمد ومتوسط الأخطاء (تقدير الشيخ)</span>
                </div>
                <div class="overflow-x-auto">
                    <table class="w-full text-xs text-slate-200 border-collapse">
                        <thead>
                            <tr class="border-b border-slate-800 text-slate-400">
                                <th class="p-2 text-center w-12">#</th>
                                <th class="p-2 text-right">الطالب</th>
                                <th class="p-2 text-center">الإقرارات</th>
                                <th class="p-2 text-center">المعتمد</th>
                                <th class="p-2 text-center">متوسط الأخطاء</th>
                                <th class="p-2 text-center">النقاط</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${leaderboardRows.map((r, i) => `
                                <tr onclick="selectPerformanceStudent('${escHtml(r.id)}')" class="border-b border-slate-800/70 hover:bg-slate-900/80 cursor-pointer transition ${selectedPerformanceStudentId === r.id ? 'bg-amber-500/10' : ''}">
                                    <td class="p-2 text-center font-bold text-amber-300">${i + 1}</td>
                                    <td class="p-2 font-bold text-white">${escHtml(r.name)}</td>
                                    <td class="p-2 text-center font-mono">${r.totalSubs}</td>
                                    <td class="p-2 text-center font-mono text-emerald-400">${r.approved}</td>
                                    <td class="p-2 text-center font-mono text-amber-300">${r.avgErr}</td>
                                    <td class="p-2 text-center font-mono text-cyan-300 font-bold">${r.score}</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        `;

        const selected = students.find((s) => s.id === selectedPerformanceStudentId) || null;
        const rankedRows = [...leaderboardRows].sort((a, b) =>
            (b.approved - a.approved) || (b.score - a.score) || (Number(a.avgErr || 0) - Number(b.avgErr || 0)) || (a.fallbackIdx - b.fallbackIdx)
        );
        const chartMode = window.mahdharaChartStyle || 'multi';
        const isLargeCohort = rankedRows.length > 25;
        const viewMode = window.mahdharaChartMode || (isLargeCohort ? 'cohort' : 'compare');

        const cohortBuckets = [
            { label: '0 ن', min: -Infinity, max: 0, count: 0 },
            { label: '1–199', min: 1, max: 199, count: 0 },
            { label: '200–399', min: 200, max: 399, count: 0 },
            { label: '400+', min: 400, max: Infinity, count: 0 }
        ];
        rankedRows.forEach((r) => {
            const sc = Number(r.score || 0);
            const b = cohortBuckets.find((x) => sc >= x.min && sc <= x.max);
            if (b) b.count += 1;
        });

        const maxScore = Math.max(100, ...rankedRows.map((r) => Math.max(0, r.score)));
        const medalBadge = (idx) => idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : `#${idx + 1}`;

        const renderRankedBars = () => `
            <div class="space-y-2.5">
                ${rankedRows.map((r, idx) => {
                    const total = Number(r.totalSubs || 0);
                    const approved = Number(r.approved || 0);
                    const pct = total ? Math.round((approved / total) * 100) : 0;
                    const scoreW = Math.max(4, Math.min(100, Math.round((Math.max(0, r.score) / maxScore) * 100)));
                    const barGrad = idx === 0 ? 'from-amber-400 via-emerald-400 to-cyan-400' : idx === 1 ? 'from-cyan-500 to-sky-400' : 'from-indigo-500/80 to-slate-500/80';
                    return `
                        <div onclick="selectPerformanceStudent('${escHtml(r.id)}')" class="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-amber-400/50 cursor-pointer transition space-y-1.5">
                            <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
                                <div class="flex items-center gap-2 min-w-0">
                                    <span class="font-bold">${medalBadge(idx)}</span>
                                    <span class="font-bold text-white truncate">${escHtml(r.name)}</span>
                                    <span class="text-[10px] px-1.5 py-0.5 rounded bg-emerald-950/80 text-emerald-300 border border-emerald-500/30" dir="ltr">${approved}/${total} (${pct}%)</span>
                                </div>
                                <div class="flex items-center gap-3 font-mono text-[11px]">
                                    <span class="text-amber-300">أخطاء: ${r.avgErr}</span>
                                    <span class="text-cyan-300 font-bold">${r.score} ن</span>
                                </div>
                            </div>
                            <div class="h-2.5 rounded-full bg-slate-800 overflow-hidden">
                                <div class="h-full rounded-full bg-gradient-to-l ${barGrad} transition-all duration-300" style="width:${scoreW}%"></div>
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>
        `;

        const renderMultiStyle = () => viewMode === 'cohort' ? `
            <div class="grid grid-cols-1 lg:grid-cols-3 gap-3.5">
                <div class="bg-slate-950/85 border border-slate-800 rounded-2xl p-3.5 space-y-2.5 min-w-0">
                    <div class="flex items-center justify-between gap-2 text-xs font-bold text-cyan-300"><span class="truncate">توزيع الفئات</span><span class="text-[10px] text-slate-400 whitespace-nowrap">100+ طالب</span></div>
                    <div class="h-64 md:h-72"><canvas id="perfCohortBucketsCanvas"></canvas></div>
                </div>
                <div class="bg-slate-950/85 border border-slate-800 rounded-2xl p-3.5 space-y-2.5 min-w-0">
                    <div class="flex items-center justify-between gap-2 text-xs font-bold text-emerald-300"><span class="truncate">الأعلى 10 تفوقاً</span><span class="text-[10px] text-slate-400 whitespace-nowrap">النقاط</span></div>
                    <div class="h-64 md:h-72"><canvas id="perfTop10Canvas"></canvas></div>
                </div>
                <div class="bg-slate-950/85 border border-slate-800 rounded-2xl p-3.5 space-y-2.5 min-w-0">
                    <div class="flex items-center justify-between gap-2 text-xs font-bold text-amber-300"><span class="truncate">الأكثر مراجعة</span><span class="text-[10px] text-slate-400 whitespace-nowrap">الأخطاء</span></div>
                    <div class="h-64 md:h-72"><canvas id="perfNeedsReviewCanvas"></canvas></div>
                </div>
            </div>
        ` : `
            <div class="grid grid-cols-1 lg:grid-cols-3 gap-3.5">
                <div class="bg-slate-950/85 border border-slate-800 rounded-2xl p-3.5 space-y-2.5 min-w-0">
                    <div class="flex items-center justify-between gap-2 text-xs font-bold text-cyan-300"><span class="truncate">1. مقارنة النقاط</span><span class="text-[10px] text-slate-400 whitespace-nowrap">الأعلى أفضل</span></div>
                    <div class="h-64 md:h-72"><canvas id="perfScoreCanvas"></canvas></div>
                </div>
                <div class="bg-slate-950/85 border border-slate-800 rounded-2xl p-3.5 space-y-2.5 min-w-0">
                    <div class="flex items-center justify-between gap-2 text-xs font-bold text-emerald-300"><span class="truncate">2. المعتمد / الإقرارات</span><span class="text-[10px] text-slate-400 whitespace-nowrap">مقابل الإجمالي</span></div>
                    <div class="h-64 md:h-72"><canvas id="perfSubsCanvas"></canvas></div>
                </div>
                <div class="bg-slate-950/85 border border-slate-800 rounded-2xl p-3.5 space-y-2.5 min-w-0">
                    <div class="flex items-center justify-between gap-2 text-xs font-bold text-amber-300"><span class="truncate">3. متوسط الأخطاء</span><span class="text-[10px] text-slate-400 whitespace-nowrap">الأقل أفضل</span></div>
                    <div class="h-64 md:h-72"><canvas id="perfErrCanvas"></canvas></div>
                </div>
            </div>
        `;

        const renderRadarShowcase = () => {
            const top3 = rankedRows.slice(0, 3);
            const palette = ['#34d399', '#22d3ee', '#fbbf24'];
            const cx = 110, cy = 105, maxR = 72;
            const axes = [{ label: 'النقاط', angle: -90 }, { label: 'الاعتماد', angle: 30 }, { label: 'الدقة', angle: 150 }];
            const pt = (deg, ratio) => {
                const rad = (deg * Math.PI) / 180;
                return [cx + Math.cos(rad) * maxR * ratio, cy + Math.sin(rad) * maxR * ratio];
            };
            const rings = [0.35, 0.7, 1].map((lv) => axes.map((a) => pt(a.angle, lv).join(',')).join(' '));
            const polys = top3.map((r, i) => {
                const scoreRatio = Math.max(0.08, Math.min(1, Number(r.score || 0) / maxScore));
                const appRatio = r.totalSubs ? Math.max(0.08, Math.min(1, r.approved / r.totalSubs)) : 0.08;
                const accRatio = Math.max(0.1, Math.min(1, 1 - Math.min(1, Number(r.avgErr || 0) / 5)));
                const pts = [pt(axes[0].angle, scoreRatio), pt(axes[1].angle, appRatio), pt(axes[2].angle, accRatio)].map((p) => p.join(',')).join(' ');
                return `<polygon points="${pts}" fill="${palette[i]}26" stroke="${palette[i]}" stroke-width="2" />`;
            }).join('');

            return `
                <div class="grid grid-cols-1 md:grid-cols-2 gap-3 items-center bg-slate-900/70 border border-slate-800 rounded-xl p-3">
                    <div class="flex justify-center">
                        <svg viewBox="0 0 220 215" class="w-56 h-52 overflow-visible">
                            ${rings.map((pts) => `<polygon points="${pts}" fill="none" stroke="#334155" stroke-width="1" />`).join('')}
                            ${axes.map((a) => {
                                const [x2, y2] = pt(a.angle, 1);
                                const [lx, ly] = pt(a.angle, 1.24);
                                return `<line x1="${cx}" y1="${cy}" x2="${x2}" y2="${y2}" stroke="#475569" stroke-dasharray="3 3" /><text x="${lx}" y="${ly}" fill="#cbd5e1" font-size="11" text-anchor="middle" dominant-baseline="middle">${a.label}</text>`;
                            }).join('')}
                            ${polys}
                        </svg>
                    </div>
                    <div class="space-y-2 text-xs">
                        <div class="font-bold text-amber-200">مقارنة ثلاثية لأبرز الطلاب</div>
                        ${top3.map((r, i) => `
                            <div onclick="selectPerformanceStudent('${escHtml(r.id)}')" class="flex items-center justify-between p-2 rounded-lg bg-slate-950/80 border border-slate-800 cursor-pointer">
                                <span class="flex items-center gap-2 text-slate-200"><span class="w-2.5 h-2.5 rounded-full" style="background:${palette[i]}"></span>${escHtml(r.name)}</span>
                                <span class="font-mono text-[11px] text-slate-300" dir="ltr">${r.score} ن · ${r.approved}/${r.totalSubs}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
        };

        const quickLookupHtml = `
            <div class="bg-slate-950/80 border border-slate-800 rounded-xl p-3 flex flex-wrap items-center gap-2">
                <input type="text" id="mahdharaQuickLookup" placeholder="ابحث بالكود الفردي (مثل MHD-3PTWXE) أو رقم الجوال..." onkeydown="if(event.key==='Enter'){ window.lookupPerformanceStudent && window.lookupPerformanceStudent(this.value); }" class="flex-1 min-w-[220px] bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-slate-100 outline-none focus:border-amber-400" />
                <button type="button" onclick="window.lookupPerformanceStudent && window.lookupPerformanceStudent(document.getElementById('mahdharaQuickLookup').value)" class="px-3 py-1.5 rounded-lg bg-amber-500/20 text-amber-200 border border-amber-400/40 text-xs font-bold hover:bg-amber-500/30 cursor-pointer">عرض الطالب</button>
            </div>
        `;

        const comparisonChartsHtml = `
            <div class="bg-slate-950/80 border border-slate-800 rounded-xl p-3.5 space-y-3">
                <div class="flex flex-wrap items-center justify-between gap-2">
                    <div class="min-w-0">
                        <div class="text-xs font-bold text-amber-200">لوحة مقارنة التفوق والأنماط</div>
                        <div class="text-[10px] text-slate-400">مرتبة من الأكثر تفوقاً إلى الأقل — اضغط على أي طالب أو عمود لعرض ملفه</div>
                    </div>
                    <div class="grid sm:flex sm:flex-nowrap items-center gap-1.5 w-full sm:w-auto text-[10px] sm:text-[11px]" style="grid-template-columns: repeat(2, minmax(0, 1fr));">
                        <button type="button" onclick="window.mahdharaChartStyle='multi'; window.mahdharaChartMode='compare'; window.mahdharaRenderPerformanceTab(window.__mahdharaPerfStudents || []);" class="px-2 sm:px-2.5 py-1 rounded-lg border cursor-pointer text-center whitespace-nowrap ${chartMode === 'multi' && viewMode === 'compare' ? 'bg-cyan-500/20 text-cyan-200 border-cyan-400/50' : 'bg-slate-900 text-slate-300 border-slate-700'}">مقارنة الأعمدة</button>
                        <button type="button" onclick="window.mahdharaChartStyle='multi'; window.mahdharaChartMode='cohort'; window.mahdharaRenderPerformanceTab(window.__mahdharaPerfStudents || []);" class="px-2 sm:px-2.5 py-1 rounded-lg border cursor-pointer text-center whitespace-nowrap ${chartMode === 'multi' && viewMode === 'cohort' ? 'bg-amber-500/20 text-amber-200 border-amber-400/50' : 'bg-slate-900 text-slate-300 border-slate-700'}">شرائح 100+ طالب</button>
                        <button type="button" onclick="window.mahdharaChartStyle='ranked'; window.mahdharaRenderPerformanceTab(window.__mahdharaPerfStudents || []);" class="px-2 sm:px-2.5 py-1 rounded-lg border cursor-pointer text-center whitespace-nowrap ${chartMode === 'ranked' ? 'bg-amber-500/20 text-amber-200 border-amber-400/50' : 'bg-slate-900 text-slate-300 border-slate-700'}">ترتيب التفوق</button>
                        <button type="button" onclick="window.mahdharaChartStyle='radar'; window.mahdharaRenderPerformanceTab(window.__mahdharaPerfStudents || []);" class="px-2 sm:px-2.5 py-1 rounded-lg border cursor-pointer text-center whitespace-nowrap ${chartMode === 'radar' ? 'bg-emerald-500/20 text-emerald-200 border-emerald-400/50' : 'bg-slate-900 text-slate-300 border-slate-700'}">رادار المهارات</button>
                    </div>
                </div>
                ${chartMode === 'ranked' ? renderRankedBars() : chartMode === 'radar' ? renderRadarShowcase() : renderMultiStyle()}
                ${quickLookupHtml}
            </div>
        `;

        const mountChartsAfterRender = () => {
            if (chartMode !== 'multi') return;
            requestAnimationFrame(() => {
                window.mountPerformanceChartJs && window.mountPerformanceChartJs(rankedRows, viewMode, cohortBuckets);
            });
        };

        const selectorHtml = `
            <div class="bg-slate-950/80 border border-slate-800 rounded-xl p-3 space-y-2">
                <div class="flex flex-wrap items-center justify-between gap-2">
                    <label for="mahdharaPerformanceStudentSelect" class="font-bold text-amber-200">اختر الطالب لعرض الرسوم البيانية وسجلاته</label>
                    ${selected ? `
                        <div class="flex items-center gap-1.5">
                            <button type="button" onclick="openStudentChartsSnapshot()" class="px-2.5 py-1 rounded-lg bg-cyan-500/15 text-cyan-200 border border-cyan-400/40 hover:bg-cyan-500/25 cursor-pointer whitespace-nowrap">📈 فتح الرسوم البيانية</button>
                            <button type="button" onclick="selectPerformanceStudent('')" class="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 hover:bg-slate-700 cursor-pointer whitespace-nowrap">إلغاء الاختيار</button>
                        </div>
                    ` : ''}
                </div>
                <select id="mahdharaPerformanceStudentSelect" onchange="selectPerformanceStudent(this.value)" class="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 outline-none focus:border-amber-400">
                    <option value="">— اختر طالباً —</option>
                    ${students.map((s) => `<option value="${escHtml(s.id)}" ${selected && selected.id === s.id ? 'selected' : ''}>${escHtml(s.name)} (${escHtml(s.phone || '—')} · ${escHtml(s.inviteCode)})</option>`).join('')}
                </select>
            </div>
        `;

        if (!selected) {
            box.innerHTML = `<div class="space-y-3">${leaderboardHtml}${comparisonChartsHtml}${selectorHtml}<div class="py-8 text-center text-slate-400 bg-slate-950/60 border border-slate-800 rounded-xl">لم يتم اختيار طالب بعد. اختر طالباً من القائمة أو اضغط على اسمه في جدول التنافس لعرض رسومه البيانية وسجلات الإقرار والحضور.</div></div>`;
            mountChartsAfterRender();
            return;
        }

        const allSubs = allSubsGlobal.filter((sub) => sub.studentId === selected.id || (selected.inviteCode && sub.inviteCode === selected.inviteCode));
        const approvedCount = allSubs.filter((x) => x.status === 'approved').length;
        const reviewCount = allSubs.filter((x) => x.status === 'needs_review').length;
        const pendingCount = allSubs.filter((x) => x.status === 'pending').length;
        const totalSubs = allSubs.length || 1;
        const avgErrors = allSubs.length ? (allSubs.reduce((acc, x) => acc + getSubmissionErrors(x), 0) / allSubs.length).toFixed(1) : '0.0';

        const attRaw = loadAttendanceSafe();
        const attRows = [];
        Object.keys(attRaw || {}).sort().reverse().forEach((dateKey) => {
            const periods = attRaw[dateKey] || {};
            Object.keys(periods).forEach((periodKey) => {
                const st = periods[periodKey]?.[selected.id];
                if (st) attRows.push({ dateKey, periodKey, status: st });
            });
        });

        const presentCount = attRows.filter((r) => r.status === 'present').length;
        const lateCount = attRows.filter((r) => r.status === 'late').length;
        const absentCount = attRows.filter((r) => r.status === 'absent').length;
        const excusedCount = attRows.filter((r) => r.status === 'excused').length;
        const totalAtt = attRows.length || 1;
        const attendanceRate = attRows.length ? Math.round((presentCount / attRows.length) * 100) : 0;

        const statusBadge = (st) => st === 'approved'
            ? '<span class="px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-500/40">معتمد (حافظ)</span>'
            : st === 'needs_review'
                ? '<span class="px-2 py-0.5 rounded bg-rose-950 text-rose-300 border border-rose-500/40">يحتاج مراجعة</span>'
                : '<span class="px-2 py-0.5 rounded bg-amber-950 text-amber-300 border border-amber-500/40">بانتظار الاعتماد</span>';

        const attLabel = (st) => st === 'present' ? 'حاضر' : st === 'late' ? 'متأخر' : st === 'excused' ? 'مستأذن' : 'غائب';

        const isActive = selected.codeStatus === 'active';
        const statusCardTone = isActive
            ? 'border-emerald-500/50 bg-emerald-950/15'
            : 'border-rose-500/50 bg-rose-950/15';
        const statusBadgeTone = isActive
            ? 'bg-emerald-950 text-emerald-300 border-emerald-500/40'
            : 'bg-rose-950 text-rose-300 border-rose-500/40';
        const statusLogs = getStudentStatusHistory(selected);
        const firstActiveIso = selected.createdAt || (statusLogs[statusLogs.length - 1]?.at) || '';

        const statusHistoryHtml = `
            <div class="rounded-xl border ${statusCardTone} p-3 space-y-2">
                <div class="flex flex-wrap items-center justify-between gap-2">
                    <div class="flex items-center gap-2">
                        <span class="font-bold text-white text-xs">سجل حالات الحساب</span>
                        <span class="px-2 py-0.5 rounded border text-[11px] font-bold ${statusBadgeTone}">${isActive ? 'نشط' : 'موقوف'}</span>
                    </div>
                    <div class="text-[11px] text-slate-300">
                        أول نشاط (التسجيل): <span class="font-mono text-emerald-300" dir="ltr">${escHtml(formatStudentLogTime(firstActiveIso))}</span>
                    </div>
                </div>
                ${statusLogs.length ? `
                    <div class="space-y-1.5">
                        ${statusLogs.slice(0, 10).map((h) => {
                            const isStop = h.action === 'revoked';
                            const rowTone = isStop
                                ? 'border-rose-500/35 bg-rose-950/20 text-rose-200'
                                : 'border-emerald-500/35 bg-emerald-950/20 text-emerald-200';
                            return `
                                <div class="flex items-center justify-between gap-2 text-[11px] rounded-lg border px-2.5 py-1.5 ${rowTone}">
                                    <span>${escHtml(formatStudentLogLabel(h.action))}${h.actor ? ` · <span class="text-slate-300">${escHtml(h.actor)}</span>` : ''}</span>
                                    <span class="font-mono text-slate-300 whitespace-nowrap" dir="ltr">${escHtml(formatStudentLogTime(h.at))}</span>
                                </div>
                            `;
                        }).join('')}
                    </div>
                ` : '<div class="text-[11px] text-slate-400">لا توجد أحداث مسجلة بعد.</div>'}
            </div>
        `;

        box.innerHTML = `
            <div class="space-y-4 min-w-0">
                ${leaderboardHtml}
                ${comparisonChartsHtml}
                ${selectorHtml}
                <div class="bg-slate-950/80 border border-slate-800 rounded-xl p-3 flex flex-wrap items-center justify-between gap-2">
                    <div>
                        <div class="font-black text-white text-sm">${escHtml(selected.name)}</div>
                        <div class="text-[11px] text-slate-400">الجوال: <span class="font-mono text-emerald-300" dir="ltr">${escHtml(selected.phone || '—')}</span> · الكود: <span class="font-mono text-amber-300">${escHtml(selected.inviteCode)}</span> · المسار: <span class="text-slate-200">${escHtml(selected.track)}</span></div>
                    </div>
                    <div class="text-left"><div class="text-[11px] text-slate-400">متوسط الأخطاء (تقدير الشيخ)</div><div class="font-mono font-bold text-cyan-300 text-sm">${avgErrors}</div></div>
                </div>
                ${statusHistoryHtml}
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div class="bg-slate-950/70 border border-slate-800 rounded-xl p-3 space-y-2.5">
                        <div class="flex items-center justify-between font-bold text-slate-200"><span>توزيع الإقرارات (${allSubs.length})</span><span class="text-emerald-300">${Math.round((approvedCount / totalSubs) * 100)}% اعتماد</span></div>
                        <div class="space-y-1.5 text-[11px]">
                            <div class="flex justify-between"><span>معتمد (حافظ)</span><span class="font-mono text-emerald-300">${approvedCount}</span></div>
                            <div class="h-2 rounded-full bg-slate-800 overflow-hidden"><div class="h-full bg-emerald-500" style="width:${(approvedCount / totalSubs) * 100}%"></div></div>
                            <div class="flex justify-between"><span>يحتاج مراجعة</span><span class="font-mono text-rose-300">${reviewCount}</span></div>
                            <div class="h-2 rounded-full bg-slate-800 overflow-hidden"><div class="h-full bg-rose-500" style="width:${(reviewCount / totalSubs) * 100}%"></div></div>
                            <div class="flex justify-between"><span>بانتظار الاعتماد</span><span class="font-mono text-amber-300">${pendingCount}</span></div>
                            <div class="h-2 rounded-full bg-slate-800 overflow-hidden"><div class="h-full bg-amber-500" style="width:${(pendingCount / totalSubs) * 100}%"></div></div>
                        </div>
                    </div>
                    <div class="bg-slate-950/70 border border-slate-800 rounded-xl p-3 space-y-2.5">
                        <div class="flex items-center justify-between font-bold text-slate-200"><span>انضباط الحضور (${attRows.length})</span><span class="text-cyan-300">${attendanceRate}% حضور</span></div>
                        <div class="space-y-1.5 text-[11px]">
                            <div class="flex justify-between"><span>حاضر</span><span class="font-mono text-emerald-300">${presentCount}</span></div>
                            <div class="h-2 rounded-full bg-slate-800 overflow-hidden"><div class="h-full bg-emerald-500" style="width:${(presentCount / totalAtt) * 100}%"></div></div>
                            <div class="flex justify-between"><span>متأخر / مستأذن</span><span class="font-mono text-amber-300">${lateCount + excusedCount}</span></div>
                            <div class="h-2 rounded-full bg-slate-800 overflow-hidden"><div class="h-full bg-amber-400" style="width:${((lateCount + excusedCount) / totalAtt) * 100}%"></div></div>
                            <div class="flex justify-between"><span>غائب</span><span class="font-mono text-rose-300">${absentCount}</span></div>
                            <div class="h-2 rounded-full bg-slate-800 overflow-hidden"><div class="h-full bg-rose-500" style="width:${(absentCount / totalAtt) * 100}%"></div></div>
                        </div>
                    </div>
                </div>
                <div class="bg-slate-950/70 border border-slate-800 rounded-xl p-3 space-y-2">
                    <div class="font-bold text-amber-200">سجل الإقرارات</div>
                    ${allSubs.length ? allSubs.map((sub) => `<div class="border border-slate-800/80 rounded-lg p-2.5 bg-slate-900/70 flex flex-wrap items-center justify-between gap-2"><div class="space-y-0.5"><div class="font-bold text-white">${escHtml(sub.summary || '—')}</div>${typeof sub.supervisorErrors === 'number' ? `<div class="text-[11px] text-cyan-300">تقدير الشيخ: <span class="font-mono">${sub.supervisorErrors}</span></div>` : ''}</div>${statusBadge(sub.status)}</div>`).join('') : '<div class="text-slate-400 text-center py-3">لا توجد إقرارات مسجلة لهذا الطالب.</div>'}
                </div>
                <div class="bg-slate-950/70 border border-slate-800 rounded-xl p-3 space-y-2">
                    <div class="font-bold text-amber-200">سجل التحضير والغياب</div>
                    ${attRows.length ? `<div class="flex flex-wrap gap-1.5">${attRows.slice(0, 20).map((r) => `<span class="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-[11px] text-slate-200">${escHtml(r.dateKey)} · ${escHtml(r.periodKey)} : <strong class="text-amber-300">${attLabel(r.status)}</strong></span>`).join('')}</div>` : '<div class="text-slate-400 text-center py-3">لا توجد سجلات تحضير لهذا الطالب.</div>'}
                </div>
            </div>
        `;
        mountChartsAfterRender();
    }

    window.__mahdharaPerfCharts = window.__mahdharaPerfCharts || {};

    window.mountPerformanceChartJs = function (rows, mode, buckets) {
        if (typeof Chart === 'undefined') return;
        const destroyChart = (key) => {
            if (window.__mahdharaPerfCharts[key]) {
                window.__mahdharaPerfCharts[key].destroy();
                delete window.__mahdharaPerfCharts[key];
            }
        };
        const baseOpts = {
            responsive: true,
            maintainAspectRatio: false,
            layout: { padding: { top: 4, right: 6, left: 2, bottom: 0 } },
            plugins: { legend: { labels: { color: '#cbd5e1', font: { size: 11 }, boxWidth: 12, padding: 12 } } },
            scales: {
                x: { ticks: { color: '#cbd5e1', font: { size: 11 }, maxRotation: 0, autoSkip: true }, grid: { color: 'rgba(148,163,184,0.12)' } },
                y: { beginAtZero: true, ticks: { color: '#cbd5e1', font: { size: 11 } }, grid: { color: 'rgba(148,163,184,0.12)' } }
            }
        };
        const onBarClick = (sourceRows) => (_evt, elements) => {
            if (!elements || !elements.length) return;
            const row = sourceRows[elements[0].index];
            if (row && typeof selectPerformanceStudent === 'function') selectPerformanceStudent(row.id);
        };
        ['score', 'subs', 'err', 'buckets', 'top10', 'review'].forEach(destroyChart);

        if (mode === 'cohort') {
            const bEl = document.getElementById('perfCohortBucketsCanvas');
            const tEl = document.getElementById('perfTop10Canvas');
            const rEl = document.getElementById('perfNeedsReviewCanvas');
            const top10 = rows.slice(0, 10);
            const highErr = [...rows].sort((a, b) => Number(b.avgErr || 0) - Number(a.avgErr || 0)).slice(0, 10);
            if (bEl) window.__mahdharaPerfCharts.buckets = new Chart(bEl, { type: 'bar', data: { labels: buckets.map((b) => b.label), datasets: [{ label: 'عدد الطلاب', data: buckets.map((b) => b.count), backgroundColor: '#38bdf8', borderRadius: 6 }] }, options: baseOpts });
            if (tEl) window.__mahdharaPerfCharts.top10 = new Chart(tEl, { type: 'bar', data: { labels: top10.map((r) => r.name), datasets: [{ label: 'النقاط', data: top10.map((r) => r.score), backgroundColor: '#10b981', borderRadius: 6 }] }, options: { ...baseOpts, onClick: onBarClick(top10) } });
            if (rEl) window.__mahdharaPerfCharts.review = new Chart(rEl, { type: 'bar', data: { labels: highErr.map((r) => r.name), datasets: [{ label: 'متوسط الأخطاء', data: highErr.map((r) => Number(r.avgErr || 0)), backgroundColor: '#f59e0b', borderRadius: 6 }] }, options: { ...baseOpts, onClick: onBarClick(highErr) } });
            return;
        }

        const sample = rows.slice(0, 25);
        const labels = sample.map((r) => r.name);
        const sEl = document.getElementById('perfScoreCanvas');
        const subEl = document.getElementById('perfSubsCanvas');
        const eEl = document.getElementById('perfErrCanvas');
        if (sEl) window.__mahdharaPerfCharts.score = new Chart(sEl, { type: 'bar', data: { labels, datasets: [{ label: 'النقاط', data: sample.map((r) => r.score), backgroundColor: '#06b6d4', borderRadius: 6 }] }, options: { ...baseOpts, onClick: onBarClick(sample) } });
        if (subEl) window.__mahdharaPerfCharts.subs = new Chart(subEl, { type: 'bar', data: { labels, datasets: [{ label: 'المعتمد', data: sample.map((r) => r.approved), backgroundColor: '#10b981', borderRadius: 6 }, { label: 'الإجمالي', data: sample.map((r) => r.totalSubs), backgroundColor: '#475569', borderRadius: 6 }] }, options: { ...baseOpts, onClick: onBarClick(sample) } });
        if (eEl) window.__mahdharaPerfCharts.err = new Chart(eEl, { type: 'bar', data: { labels, datasets: [{ label: 'متوسط الأخطاء', data: sample.map((r) => Number(r.avgErr || 0)), backgroundColor: '#f59e0b', borderRadius: 6 }] }, options: { ...baseOpts, onClick: onBarClick(sample) } });
    };

    window.syncMahdharaDashboardNow = async function syncMahdharaDashboardNow(forceRender = false) {
        if (window.__mahdharaSyncInFlight) return;
        const body = document.getElementById('supervisorDashboardBody');
        if (!body || document.hidden) return;
        window.__mahdharaSyncInFlight = true;
        try {
            const beforeRaw = localStorage.getItem('mutqinan_mahdhara_submissions_v1') || '';
            if (typeof window.syncMahdharaFromCloud === 'function') {
                await window.syncMahdharaFromCloud();
            }
            const afterRaw = localStorage.getItem('mutqinan_mahdhara_submissions_v1') || '';
            if (forceRender || beforeRaw !== afterRaw) {
                if (hasActiveAddStudentDraft()) {
                    window.__mahdharaPendingRender = true;
                    ensureDraftFlushOnBlur();
                } else if (typeof window.renderMahdharaDashboard === 'function') {
                    window.renderMahdharaDashboard();
                }
            }
        } catch (_) {
        } finally {
            window.__mahdharaSyncInFlight = false;
        }
    };

    function ensureMahdharaCloudAutoSync() {
        if (window.__mahdharaAutoSyncBound) return;
        window.__mahdharaAutoSyncBound = true;
        document.addEventListener('visibilitychange', () => {
            if (!document.hidden && typeof isSessionValid === 'function' && isSessionValid()) {
                window.syncMahdharaDashboardNow(false);
            }
        });
        window.__mahdharaSyncTimer = window.setInterval(() => {
            if (!document.hidden && typeof isSessionValid === 'function' && isSessionValid()) {
                window.syncMahdharaDashboardNow(false);
            }
        }, 15000);
    }

    window.manualRefreshMahdhara = async function manualRefreshMahdhara(btn) {
        if (window.__mahdharaManualRefreshBusy) return;
        window.__mahdharaManualRefreshBusy = true;
        const prevText = btn ? btn.textContent : '';
        if (btn) {
            btn.disabled = true;
            btn.textContent = '⏳ جاري التحديث...';
        }
        try {
            if (typeof window.syncMahdharaFromCloud === 'function') {
                await window.syncMahdharaFromCloud();
            }
            const body = document.getElementById('supervisorDashboardBody');
            if (body) body.classList.remove('hidden');

            const students = typeof loadStudents === 'function' ? loadStudents() : [];
            const tab = window.activeMahdharaTab || 'approvals';
            if (tab === 'students' && typeof renderStudentsTab === 'function') {
                if (hasActiveAddStudentDraft()) {
                    window.__mahdharaPendingRender = true;
                    ensureDraftFlushOnBlur();
                } else {
                    renderStudentsTab(students);
                }
            } else if (tab === 'attendance' && typeof renderAttendanceTab === 'function') {
                renderAttendanceTab(students);
            } else if (tab === 'performance' && typeof renderPerformanceTab === 'function') {
                renderPerformanceTab(students);
            } else if (typeof renderApprovalsTab === 'function') {
                renderApprovalsTab(students);
            } else if (typeof window.renderMahdharaDashboard === 'function') {
                window.renderMahdharaDashboard();
            }
        } catch (_) {
        } finally {
            window.__mahdharaManualRefreshBusy = false;
            if (btn) {
                btn.disabled = false;
                btn.textContent = prevText || '🔄 تحديث';
            }
        }
    };

    window.manualRefreshStudentEntries = async function manualRefreshStudentEntries(btn) {
        const prev = btn ? btn.textContent : '';
        if (btn) { btn.disabled = true; btn.textContent = '⏳...'; }
        try {
            if (typeof window.syncMahdharaFromCloud === 'function') {
                await window.syncMahdharaFromCloud();
            }
            if (typeof window.renderTable === 'function') {
                window.renderTable();
            }
        } finally {
            if (btn) { btn.disabled = false; btn.textContent = prev || '🔄 تحديث'; }
        }
    };

    (() => {
        if (window.__studentAutoSyncOnReturnBound) return;
        window.__studentAutoSyncOnReturnBound = true;
        let lastSyncAt = 0;

        const triggerReturnSync = async () => {
            if (document.hidden) return;
            const now = Date.now();
            if (now - lastSyncAt < 3000) return;
            lastSyncAt = now;
            try {
                if (typeof window.syncMahdharaFromCloud === 'function') {
                    await window.syncMahdharaFromCloud();
                }
                if (typeof window.renderTable === 'function') {
                    window.renderTable();
                }
                if (typeof renderStudentPortal === 'function') {
                    renderStudentPortal();
                }
            } catch (_) {}
        };

        document.addEventListener('visibilitychange', triggerReturnSync);
        window.addEventListener('focus', triggerReturnSync);
    })();

    function renderMahdharaDashboard() {
        const body = document.getElementById('supervisorDashboardBody');
        if (!body || (typeof isSessionValid === 'function' && !isSessionValid())) return;

        ensureMahdharaCloudAutoSync();

        if (activeMahdharaTab === 'students' && hasActiveAddStudentDraft()) {
            window.__mahdharaPendingRender = true;
            ensureDraftFlushOnBlur();
            return;
        }
        window.__mahdharaPendingRender = false;

        const students = typeof loadStudents === 'function' ? loadStudents() : [];
        const activeStudentIds = new Set(
            students.filter((s) => s && s.codeStatus === 'active').map((s) => s.id)
        );
        const subs = loadSubmissionsSafe();
        const pendingCount = subs.filter((x) => {
            if (!activeStudentIds.has(x?.studentId)) return false;
            const st = String(x?.status || '').trim().toLowerCase();
            return st === 'pending' || st === 'needs_review' || st === 'waiting_review';
        }).length;

        body.dir = 'rtl';
        body.className = 'w-full max-w-full overflow-x-hidden space-y-4 text-xs';
        body.innerHTML = `
            <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-slate-800 pb-3 min-w-0">
                <div class="flex flex-wrap items-center gap-1.5 min-w-0">
                    <button type="button" onclick="setMahdharaTab('students')" class="px-2.5 py-1.5 rounded-lg font-bold border whitespace-nowrap cursor-pointer ${activeMahdharaTab === 'students' ? 'bg-amber-500/20 border-amber-400 text-amber-200' : 'bg-slate-950 border-slate-800 text-slate-400'}">👥 الطلاب والأكواد (${students.length})</button>
                    <button type="button" onclick="setMahdharaTab('attendance')" class="px-2.5 py-1.5 rounded-lg font-bold border whitespace-nowrap cursor-pointer ${activeMahdharaTab === 'attendance' ? 'bg-amber-500/20 border-amber-400 text-amber-200' : 'bg-slate-950 border-slate-800 text-slate-400'}">🕒 التحضير والغياب</button>
                    <button type="button" onclick="setMahdharaTab('approvals'); window.syncMahdharaDashboardNow && window.syncMahdharaDashboardNow(true);" class="px-2.5 py-1.5 rounded-lg font-bold border whitespace-nowrap cursor-pointer ${activeMahdharaTab === 'approvals' ? 'bg-amber-500/20 border-amber-400 text-amber-200' : 'bg-slate-950 border-slate-800 text-slate-400'}">⏳ بانتظار الاعتماد (${pendingCount})</button>
                    <button type="button" onclick="setMahdharaTab('performance')" class="px-2.5 py-1.5 rounded-lg font-bold border whitespace-nowrap cursor-pointer ${activeMahdharaTab === 'performance' ? 'bg-amber-500/20 border-amber-400 text-amber-200' : 'bg-slate-950 border-slate-800 text-slate-400'}">📊 الأداء</button>
                    <button type="button" onclick="window.openSheikhTasksHub()" class="px-2.5 py-1.5 rounded-lg font-bold border whitespace-nowrap cursor-pointer bg-emerald-950/70 border-emerald-500/50 text-emerald-200 hover:bg-emerald-900">📌 مهام الطلاب</button> <!-- SUPERVISOR-TAB-TASKS-BTN-V66 -->
                    <button type="button" id="seSupervisorLiveBtn" onclick="window.openMahdharaLiveHub && window.openMahdharaLiveHub()" class="px-2 py-1 rounded-lg font-bold border whitespace-nowrap cursor-pointer bg-emerald-900 hover:bg-emerald-800 text-emerald-100 border-emerald-400/50 shrink-0 text-[11.5px]" title="بدء حلقة تلقين جماعية أو تسميع فردي بالدور">🎥 جلسة مباشرة</button> <!-- SE_NATIVE_LIVE_AND_ARCHIVE_TABS_V66 -->
                </div>
                <div class="flex items-center gap-1.5 shrink-0">
                    <button type="button" id="btnRefreshMahdharaDashboard" onclick="window.manualRefreshMahdhara && window.manualRefreshMahdhara(this)" class="px-2.5 py-1.5 rounded-lg font-bold border border-cyan-500/40 bg-cyan-950/70 hover:bg-cyan-900/80 text-cyan-200 whitespace-nowrap cursor-pointer transition" title="مزامنة الإقرارات مع السحابة">🔄 تحديث</button>
                    <button type="button" id="seMahdharaArchiveBtn" onclick="window.openMahdharaArchiveModal && window.openMahdharaArchiveModal()" style="padding:6px 12px;border-radius:10px;font-size:12px;font-weight:700;cursor:pointer;border:1px solid rgba(251,191,36,.5);background:rgba(120,53,15,.45);color:#fde68a;white-space:nowrap;min-width:0;text-align:center;flex-shrink:0;display:inline-flex;align-items:center;justify-content:center;">📦 الأرشيف (${(() => { try { const _a = JSON.parse(localStorage.getItem('mahdhara_students_archive_v1') || '[]'); return Array.isArray(_a) ? _a.length : 0; } catch(_) { return 0; } })()})</button>
                </div>
            </div>
            <div id="mahdharaTabContent" class="w-full max-w-full min-w-0 overflow-x-auto touch-pan-x"></div>
        `;

        if (activeMahdharaTab === 'students') renderStudentsTab(students);
        else if (activeMahdharaTab === 'attendance') renderAttendanceTab(students);
        else if (activeMahdharaTab === 'performance') renderPerformanceTab(students);
        else if (typeof renderApprovalsTab === 'function') renderApprovalsTab(students);
    }

    window.renderMahdharaDashboard = renderMahdharaDashboard;
    window.renderAttendanceTab = renderAttendanceTab;
    if (typeof loadStudents === 'function') window.loadStudents = loadStudents;

    window.__refreshMahdharaApprovals = function () {
        if (typeof window.renderMahdharaDashboard === 'function') {
            window.renderMahdharaDashboard();
        } else if (typeof renderMahdharaDashboard === 'function') {
            renderMahdharaDashboard();
        } else if (typeof window.renderApprovalsTab === 'function') {
            window.renderApprovalsTab(typeof loadStudents === 'function' ? loadStudents() : []);
        }
    };

    function formatMahdharaJoinDate(createdAt) {
        if (!createdAt) return '—';
        const d = new Date(createdAt);
        if (Number.isNaN(d.getTime())) return '—';
        return d.toISOString().slice(0, 10);
    }

    function isResetUnlockedForStudent(studentId) {
    if (!studentId) return false;
    try {
        const raw = localStorage.getItem('mutqinan_supervisor_reset_unlock_v1');
        if (!raw) return false;
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
            if (Array.isArray(parsed.studentIds)) return parsed.studentIds.includes(studentId);
            if (parsed.unlocked === true && (!parsed.studentId || parsed.studentId === studentId)) return true;
        }
    } catch (_) {}
    return false;
}



function renderStudentsTab(students) {
    const box = document.getElementById('mahdharaTabContent');
    if (!box) return;
    box.innerHTML = `
        <div class="bg-slate-950/80 border border-slate-800 rounded-xl p-3 mb-3 min-w-0">
            <div class="flex items-center gap-3">
                <button type="button" onclick="toggleSectionCollapse('mahdharaAddStudentForm', this)" class="w-8 h-8 rounded-lg bg-slate-800/90 hover:bg-slate-700 text-emerald-400 font-bold flex items-center justify-center text-lg shadow transition shrink-0 cursor-pointer" title="طي / إظهار نموذج التسجيل">➕</button>
                <div class="min-w-0">
                    <h3 class="text-sm font-bold text-emerald-300">تسجيل طالب جديد وتوليد كود</h3>
                    <p class="text-[11px] text-slate-400">اضغط لفتح أو طي نموذج الإضافة دون التأثير على جدول الطلاب</p>
                </div>
            </div>
            <form id="mahdharaAddStudentForm" onsubmit="if (!validateMahdharaStudentForm(this)) { event.preventDefault(); return false; } return addMahdharaStudent(event);" class="hidden grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 mt-3 pt-3 border-t border-slate-800/80 min-w-0 transition-[opacity,transform] duration-200">
                <input id="mahdharaStudentName" type="text" required oninput="this.setCustomValidity('')" placeholder="اسم الطالب (الثنائي أو الثلاثي)" class="min-w-0 w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 outline-none focus:border-amber-400">
                <input id="mahdharaStudentGroup" type="text" placeholder="المجموعة / الحلقة (اختياري)" class="min-w-0 w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 outline-none focus:border-amber-400">
                <input id="mahdharaStudentPhone" type="tel" required inputmode="tel" dir="ltr" oninput="this.setCustomValidity('')" placeholder="05XXXXXXXX (إجباري)" class="min-w-0 w-full bg-slate-900 border border-amber-500/60 rounded-lg px-3 py-2 text-slate-100 outline-none focus:border-amber-400 text-left font-mono">
                <input id="mahdharaStudentEmail" type="email" dir="ltr" placeholder="البريد الإلكتروني (اختياري)" class="min-w-0 w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 outline-none focus:border-amber-400 text-left">
                <select id="mahdharaStudentBirthType" onchange="updateMahdharaStudentAge()" class="min-w-0 w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 outline-none focus:border-amber-400">
                    <option value="gregorian">تاريخ الميلاد: ميلادي</option>
                    <option value="hijri">تاريخ الميلاد: هجري</option>
                </select>
                <input id="mahdharaStudentBirthDate" type="text" required maxlength="10" dir="ltr" oninput="updateMahdharaStudentAge()" placeholder="YYYY-MM-DD (إجباري)" class="min-w-0 w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 outline-none focus:border-amber-400 text-left font-mono">
                <input id="mahdharaStudentAge" type="text" readonly placeholder="العمر (يُحسب تلقائياً)" class="min-w-0 w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-amber-300 font-bold outline-none cursor-default">
                <div class="grid grid-cols-2 gap-2 min-w-0">
                    <input id="mahdharaStudentCity" type="text" placeholder="المدينة" class="min-w-0 w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-2 text-slate-100 outline-none focus:border-amber-400">
                    <input id="mahdharaStudentDistrict" type="text" placeholder="الحي" class="min-w-0 w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-2 text-slate-100 outline-none focus:border-amber-400">
                </div>
                <select id="mahdharaStudentStatus" class="sm:col-span-2 lg:col-span-4 min-w-0 w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 outline-none focus:border-amber-400">
                    <option value="مستجد">حالة الطالب: مستجد</option>
                    <option value="منتظم">حالة الطالب: منتظم</option>
                    <option value="متوقف">حالة الطالب: متوقف</option>
                    <option value="منقطع">حالة الطالب: منقطع</option>
                </select>
                <input id="mahdharaStudentTrack" type="hidden" value="حفظ جديد">
                <input id="mahdharaStudentTarget" type="hidden" value="">
                <button type="submit" class="sm:col-span-2 lg:col-span-4 w-full bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold rounded-lg px-3 py-2 whitespace-nowrap cursor-pointer">+ إضافة وتوليد كود</button>
            </form>
        </div>
        <div class="hidden sm:block w-full overflow-x-auto bg-slate-950/60 border border-slate-800 rounded-xl">
            <table class="w-full min-w-[980px] text-right">
                <thead class="border-b border-slate-800 text-slate-400">
                    <tr>
                        <th class="py-2 px-3 whitespace-nowrap">الطالب</th>
                        <th class="py-2 px-3 whitespace-nowrap">المجموعة</th>
                        <th class="py-2 px-3 whitespace-nowrap">رقم الجوال</th>
                        <th class="py-2 px-3 whitespace-nowrap">العمر</th>
                        <th class="py-2 px-3 whitespace-nowrap">حالة الطالب</th>
                        <th class="py-2 px-3 whitespace-nowrap">تاريخ التسجيل</th>
                        <th class="py-2 px-3 whitespace-nowrap">المدينة / الحي</th>
                        <th class="py-2 px-3 whitespace-nowrap">الكود الفردي</th>
                        <th class="py-2 px-3 whitespace-nowrap">الكود</th>
                        <th class="py-2 px-3 whitespace-nowrap">إجراء</th>
                    </tr>
                </thead>
                <tbody>
                    ${students.length ? students.map((s) => {
                        const resetUnlocked = isResetUnlockedForStudent(s.id);
                        return `
                        <tr class="border-b border-slate-800/70">
                            <td class="py-2 px-3 font-bold text-white whitespace-nowrap">${escHtml(s.name)}</td>
                            <td class="py-2 px-3 text-slate-300 whitespace-nowrap">${escHtml(s.group || '—')}</td>
                            <td class="py-2 px-3 font-mono text-emerald-300 whitespace-nowrap" dir="ltr">${escHtml(s.phone || '—')}</td>
                            <td class="py-2 px-3 text-cyan-300 whitespace-nowrap">${escHtml(s.age || '—')}</td>
                            <td class="py-2 px-3 text-amber-200 whitespace-nowrap">${escHtml(s.studentStatus || 'مستجد')}</td>
                            <td class="py-2 px-3 font-mono text-slate-300 whitespace-nowrap" dir="ltr">${escHtml(formatMahdharaJoinDate(s.createdAt))}</td>
                            <td class="py-2 px-3 text-slate-300 whitespace-nowrap">${escHtml([s.city, s.district].filter(Boolean).join(' - ') || '—')}</td>
                            <td class="py-2 px-3 font-mono text-amber-300 whitespace-nowrap">${escHtml(s.inviteCode)}</td>
                            <td class="py-2 px-3 whitespace-nowrap">${s.codeStatus === 'active' ? '<span class="text-emerald-400">نشط</span>' : '<span class="text-rose-400">موقوف</span>'}</td>
                            <td class="py-2 px-3 whitespace-nowrap">
                                <div class="inline-flex items-center gap-1.5 flex-nowrap">
                                    <button type="button" onclick="editMahdharaStudent('${escHtml(s.id)}')" class="px-2 py-0.5 rounded bg-emerald-950 text-emerald-200 border border-emerald-500/40 whitespace-nowrap cursor-pointer">تعديل</button>
                                    <button type="button" onclick="copyStudentCode('${escHtml(s.inviteCode)}')" class="px-2 py-0.5 rounded bg-amber-500/15 text-amber-200 border border-amber-400/40 whitespace-nowrap cursor-pointer">نسخ الكود</button>
                                    <button type="button" onclick="toggleStudentCode('${escHtml(s.id)}')" class="px-2 py-0.5 rounded bg-amber-950 text-amber-200 border border-amber-500/40 whitespace-nowrap cursor-pointer">${s.codeStatus === 'active' ? 'تعطيل' : 'تفعيل'}</button>
                                    <button type="button" onclick="regenerateStudentCode('${escHtml(s.id)}')" class="px-2 py-0.5 rounded bg-sky-950 text-sky-200 border border-sky-500/40 whitespace-nowrap cursor-pointer">تجديد</button>
                                    <button type="button" onclick="window.supervisorResetStudentData('${escHtml(s.id)}')" class="px-2 py-0.5 rounded bg-amber-950 text-amber-200 border border-amber-500/50 hover:bg-amber-900 whitespace-nowrap cursor-pointer">إعادة ضبط</button>
                                    <button type="button" onclick="window.deleteMahdharaStudent('${escHtml(s.id)}')" class="px-2 py-0.5 rounded bg-rose-950 text-rose-200 border border-rose-500/50 hover:bg-rose-900 whitespace-nowrap cursor-pointer">حذف</button>
                                </div>
                            </td>
                        </tr>`;
                    }).join('') : '<tr><td colspan="10" class="py-5 text-center text-slate-400">لم يُضف طلاب بعد.</td></tr>'}
                </tbody>
            </table>
        </div>
    `;
    const isAddStudentCollapsed = window.getSavedCollapsedSections
        ? window.getSavedCollapsedSections().includes('mahdharaAddStudentForm')
        : true;
    if (window.applySectionCollapseState) {
        window.applySectionCollapseState('mahdharaAddStudentForm', null, isAddStudentCollapsed);
    }
}
window.deleteMahdharaStudent = function (studentId) {
    if (!studentId || typeof loadStudents !== 'function' || typeof saveStudents !== 'function') return;
    const list = loadStudents();
    const st = list.find(x => x && x.id === studentId);
    if (!st) return;
    if (!confirm('تأكيد حذف الطالب "' + (st.name || studentId) + '" من جدول المحضرة؟')) return;
    const next = list.filter(x => x && x.id !== studentId);
    saveStudents(next);
    /* SE_CASCADE_DELETE_SUBS_V66 */
    try {
        const _delCode = String((st && st.inviteCode) || '').trim().toUpperCase();
        const _allSubs = JSON.parse(localStorage.getItem('mutqinan_mahdhara_submissions_v1') || '[]');
        if (Array.isArray(_allSubs)) {
            const _keptSubs = _allSubs.filter(sb => {
                if (!sb) return false;
                if (sb.studentId && sb.studentId === studentId) return false;
                if (_delCode && String(sb.inviteCode || '').trim().toUpperCase() === _delCode) return false;
                return true;
            });
            if (_keptSubs.length !== _allSubs.length) {
                if (typeof window.__saveMahdharaSubmissions === 'function') window.__saveMahdharaSubmissions(_keptSubs);
                else if (typeof saveSubmissions === 'function') saveSubmissions(_keptSubs);
                else localStorage.setItem('mutqinan_mahdhara_submissions_v1', JSON.stringify(_keptSubs));
            }
        }
    } catch (_) {}
    if (window.__mahdharaActiveMirrorStudentId === studentId && typeof window.restoreSupervisorLiveOnPage === 'function') {
        window.restoreSupervisorLiveOnPage();
    }
    if (typeof renderStudentsTab === 'function') renderStudentsTab(next);
};

window.isResetUnlockedForStudent = function (studentId) {
    if (!studentId) return false;
    try {
        const raw = localStorage.getItem('mutqinan_supervisor_reset_unlock_v1');
        if (!raw) return false;
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
            if (Array.isArray(parsed.studentIds)) return parsed.studentIds.includes(studentId);
            if (parsed.unlocked === true && (!parsed.studentId || parsed.studentId === studentId)) return true;
        }
    } catch (_) {}
    return false;
};

window.toggleStudentResetLock = function (studentId) {
    const targetId = String(studentId || '').trim();
    if (!targetId) return;

    const key = 'mutqinan_supervisor_reset_unlock_v1';
    let ids = [];
    try {
        const parsed = JSON.parse(localStorage.getItem(key) || 'null');
        if (parsed && Array.isArray(parsed.studentIds)) {
            ids = parsed.studentIds.map((id) => String(id || '').trim()).filter(Boolean);
        } else if (parsed && parsed.unlocked === true && parsed.studentId) {
            ids = [String(parsed.studentId).trim()].filter(Boolean);
        }
    } catch (_) {}

    const nextUnlocked = !ids.includes(targetId);
    const nextIds = nextUnlocked
        ? [...ids, targetId]
        : ids.filter((id) => id !== targetId);

    localStorage.setItem(key, JSON.stringify({
        studentIds: nextIds,
        unlocked: nextIds.length > 0,
        studentId: nextUnlocked ? targetId : (nextIds[0] || null),
        updatedAt: Date.now()
    }));

    const studentsList = typeof loadStudents === 'function'
        ? loadStudents()
        : (Array.isArray(window.mahdharaStudents)
            ? window.mahdharaStudents
            : (() => {
                try { return JSON.parse(localStorage.getItem('mutqinan_mahdhara_students_v1') || '[]'); }
                catch (_) { return []; }
            })());

    if (typeof renderStudentsTab === 'function') {
        renderStudentsTab(studentsList);
    }
    if (typeof window.syncResetButtonState === 'function') {
        window.syncResetButtonState();
    }
};
    window.setStudentAttendancePeriod = function (studentId, period) {
        if (typeof loadStudents !== 'function' || typeof saveStudents !== 'function') return;
        const students = loadStudents();
        const target = students.find((s) => s.id === studentId);
        if (!target) return;
        target.period = period;
        target.attendancePeriod = period;
        saveStudents(students);
        if (typeof window.pushMahdharaToCloud === 'function') window.pushMahdharaToCloud();
        if (typeof window.renderMahdharaDashboard === 'function') window.renderMahdharaDashboard();
        else renderAttendanceTab(students);
    };

    window.markRemainingAttendance = function (period) {
        if (typeof markStudentAttendance !== 'function') return;
        const students = typeof loadStudents === 'function' ? loadStudents() : [];
        const date = window.__mahdharaAttDate || getMahdharaTodayKey();
        const att = loadAttendanceSafe();
        const dayMap = (att[date] && att[date][period]) || {};
        const scoped = students.filter((s) => (s.period || s.attendancePeriod || 'morning') === period);
        scoped.forEach((s) => {
            if (!dayMap[s.id]) markStudentAttendance(s.id, 'present');
        });
        if (typeof window.renderMahdharaDashboard === 'function') window.renderMahdharaDashboard();
        else renderAttendanceTab(students);
    };

    function renderAttendanceTab(students) {
        const box = document.getElementById('mahdharaTabContent');
        if (!box) return;
        const date = window.__mahdharaAttDate || getMahdharaTodayKey();
        const att = loadAttendanceSafe();
        const dayMap = (att[date] && att[date][activeMahdharaPeriod]) || {};
        const nowClock = new Date().toLocaleTimeString('ar-SA-u-ca-gregory-nu-latn', { hour: '2-digit', minute: '2-digit' });

        const periods = [
            ['morning', 'صباحي'],
            
            ['evening', 'مسائي']
        ];

        const getPeriod = (s) => s.period || s.attendancePeriod || 'morning';
        const showAll = Boolean(window.__mahdharaShowAllAttendanceStudents);

        try {
        if (typeof window.__syncAutoAttendanceFromSubsV66 === 'function') {
            if (window.__syncAutoAttendanceFromSubsV66(date)) {
                const _freshAtt = typeof loadAttendance === 'function' ? loadAttendance() : {};
                if (_freshAtt && _freshAtt[date] && _freshAtt[date][activeMahdharaPeriod]) {
                    Object.assign(dayMap, _freshAtt[date][activeMahdharaPeriod]);
                }
            }
        }
    } catch (_) {}
    const periodStudents = students.filter((s) => getPeriod(s) === activeMahdharaPeriod);
        const visibleStudents = showAll ? students : periodStudents;

        const totalInPeriod = periodStudents.length;
        const recordedInPeriod = periodStudents.filter((s) => Boolean(dayMap[s.id])).length;
        const missingInPeriod = Math.max(0, totalInPeriod - recordedInPeriod);
        const periodLabel = (periods.find(([k]) => k === activeMahdharaPeriod) || periods[0])[1];

        const alertBanner = totalInPeriod > 0 && missingInPeriod > 0
            ? `
                <div class="flex flex-wrap items-center justify-between gap-2 bg-amber-950/50 border border-amber-500/50 text-amber-200 rounded-xl px-3 py-2.5 mb-3" dir="rtl">
                    <div class="flex items-center gap-2 font-bold">
                        <span>⚠️</span>
                        <span>تنبيه: لم يتم تحضير ${missingInPeriod} من ${totalInPeriod} طلاب في فترة «${escHtml(periodLabel)}» بتاريخ ${escHtml(date)}.</span>
                    </div>
                    <button type="button" onclick="markRemainingAttendance('${activeMahdharaPeriod}')" class="px-2.5 py-1 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold whitespace-nowrap cursor-pointer">تحضير الباقين «حاضر»</button>
                </div>
            `
            : totalInPeriod > 0
                ? `
                    <div class="flex items-center gap-2 bg-emerald-950/40 border border-emerald-500/40 text-emerald-200 rounded-xl px-3 py-2 mb-3" dir="rtl">
                        <span>✅</span>
                        <span class="font-bold">تم إكمال تحضير جميع طلاب فترة «${escHtml(periodLabel)}» (${totalInPeriod}/${totalInPeriod}).</span>
                    </div>
                `
                : `
                    <div class="flex items-center gap-2 bg-slate-900/70 border border-slate-700 text-slate-300 rounded-xl px-3 py-2 mb-3" dir="rtl">
                        <span>ℹ️</span>
                        <span>لا يوجد طلاب مخصصون لفترة «${escHtml(periodLabel)}» حالياً. اضغط «إظهار الكل للتصنيف» لتخصيصهم.</span>
                    </div>
                `;

        box.innerHTML = `
            <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div class="flex flex-wrap items-center gap-1.5">
                    ${periods.map(([k, lbl]) => {
                        const pStudents = students.filter((s) => getPeriod(s) === k);
                        const pMap = (att[date] && att[date][k]) || {};
                        const pMissing = Math.max(0, pStudents.length - pStudents.filter((s) => Boolean(pMap[s.id])).length);
                        const badgeText = pMissing > 0 ? ` <span class="mr-1 px-1.5 py-0.5 rounded bg-rose-950 text-rose-300 border border-rose-500/40 text-[10px]">${pMissing}</span>` : '';
                        return `<button type="button" onclick="setMahdharaPeriod('${k}')" class="px-3 py-1 rounded-lg border cursor-pointer ${activeMahdharaPeriod === k ? 'bg-emerald-950 border-emerald-400 text-emerald-200 font-bold' : 'bg-slate-950 border-slate-800 text-slate-400'}">${lbl} (${pStudents.length})${badgeText}</button>`;
                    }).join('')}
                    <button type="button" onclick="window.__mahdharaShowAllAttendanceStudents = !window.__mahdharaShowAllAttendanceStudents; (window.renderAttendanceTab || renderAttendanceTab)(typeof loadStudents === 'function' ? loadStudents() : []);" class="px-2.5 py-1 rounded-lg border cursor-pointer ${showAll ? 'bg-amber-500/20 border-amber-400 text-amber-200 font-bold' : 'bg-slate-900 border-slate-700 text-slate-300'}">${showAll ? 'عرض طلاب الفترة فقط' : 'إظهار الكل للتصنيف'}</button>
                </div>
                <div class="flex flex-wrap items-center gap-2 text-xs">
                    <label class="flex items-center gap-1.5 text-slate-400">
                        <span>التاريخ:</span>
                        <input type="date" value="${date}" onchange="window.__mahdharaAttDate=this.value||null;renderMahdharaDashboard();" class="bg-slate-900 border border-slate-700 rounded-lg px-2 py-1 text-slate-100 text-xs cursor-pointer" dir="ltr" />
                    </label>
                    ${date !== getMahdharaTodayKey() ? '<button type="button" onclick="window.__mahdharaAttDate=null;renderMahdharaDashboard();" class="px-2 py-1 rounded-lg bg-amber-950/70 border border-amber-500/50 text-amber-200 font-bold cursor-pointer">↩ اليوم</button>' : ''}
                    <button type="button" onclick="window.__copyMahdharaAttReport(this)" class="px-2.5 py-1 rounded-lg bg-emerald-950/70 hover:bg-emerald-900 border border-emerald-500/50 text-emerald-200 font-bold cursor-pointer">📋 نسخ التقرير</button>
                    <span class="text-slate-400">المكتمل: <strong class="text-emerald-300">${recordedInPeriod}/${totalInPeriod}</strong></span>
                </div>
            </div>
            ${alertBanner}
            <div class="space-y-2">
                ${visibleStudents.length ? visibleStudents.map((s) => {
                    const sPeriod = getPeriod(s);
                    const cur = dayMap[s.id] || '—';
                    const isMissing = sPeriod === activeMahdharaPeriod && cur === '—';
                    return `<div class="flex flex-wrap items-center justify-between gap-2 ${isMissing ? 'bg-slate-950/90 border-amber-500/35' : 'bg-slate-950/80 border-slate-800'} border rounded-xl px-3 py-2">
                        <div class="flex items-center gap-2 flex-wrap">
                            <span class="font-bold text-white">${escHtml(s.name)}</span>
                            <span class="text-[11px] font-mono text-emerald-300" dir="ltr">${escHtml(s.phone || s.inviteCode)}</span>
                            <select onchange="setStudentAttendancePeriod('${s.id}', this.value)" class="bg-slate-900 border border-slate-700 rounded px-2 py-0.5 text-[11px] text-amber-200 outline-none cursor-pointer">
                                ${periods.map(([k, lbl]) => `<option value="${k}" ${sPeriod === k ? 'selected' : ''}>${lbl}</option>`).join('')}
                            </select>
                            ${isMissing ? '<span class="px-1.5 py-0.5 rounded bg-amber-950 text-amber-300 border border-amber-500/40 text-[10px]">لم يُحضّر</span>' : ''}
                        </div>
                        <div class="flex items-center gap-1.5">
                            ${[['present', 'حاضر', 'background:#059669;border-color:#34d399;color:#ffffff;font-weight:800;box-shadow:0 0 10px rgba(16,185,129,.4);'], ['late', 'متأخر', 'background:#f59e0b;border-color:#fcd34d;color:#020617;font-weight:800;box-shadow:0 0 10px rgba(245,158,11,.35);'], ['excused', 'مستأذن', 'background:#0284c7;border-color:#38bdf8;color:#ffffff;font-weight:800;box-shadow:0 0 10px rgba(14,165,233,.35);'], ['absent', 'غائب', 'background:#e11d48;border-color:#fb7185;color:#ffffff;font-weight:800;box-shadow:0 0 10px rgba(244,63,94,.4);']].map(([st, lbl, activeStyle]) => `<button type="button" onclick="markStudentAttendance('${s.id}', '${st}')" style="${cur === st ? activeStyle : ''}" class="px-2.5 py-1 rounded-lg border cursor-pointer transition ${cur === st ? '' : 'bg-slate-900 border-slate-700 text-slate-300 hover:bg-slate-800'}">${lbl}</button>`).join('')}
                        </div>
                    </div>`;
                }).join('') : '<div class="text-center text-slate-400 py-5">لا يوجد طلاب في هذه الفترة. اضغط «إظهار الكل للتصنيف» لتعيين فتراتهم.</div>'}
            </div>
        `;
    }
    window.__copyMahdharaAttReport = function (btnEl) {
        const date = window.__mahdharaAttDate || getMahdharaTodayKey();
        const att = loadAttendanceSafe();
        const dayMap = (att[date] && att[date][activeMahdharaPeriod]) || {};
        const pLabels = { morning: 'صباحي', mid: 'مسائي', evening: 'مسائي' };
        const pName = pLabels[activeMahdharaPeriod] || activeMahdharaPeriod;
        const students = (typeof loadStudents === 'function' ? loadStudents() : [])
            .filter(s => (s.period || s.attendancePeriod || 'morning') === activeMahdharaPeriod);

        const grp = { present: [], late: [], excused: [], absent: [], pending: [] };
        students.forEach(s => {
            const st = dayMap[s.id];
            if (grp[st]) grp[st].push(s.name || 'طالب');
            else grp.pending.push(s.name || 'طالب');
        });
        const total = students.length || 1;
        const rate = Math.round(((grp.present.length + grp.late.length) / total) * 100);
        const lines = [
            '📋 تقرير التحضير اليومي',
            'التاريخ: ' + date + ' | الفترة: ' + pName,
            'نسبة الحضور: ' + rate + '% (' + (grp.present.length + grp.late.length) + '/' + students.length + ')',
            ''
        ];
        if (grp.present.length) lines.push('✅ حاضر (' + grp.present.length + '): ' + grp.present.join('، '));
        if (grp.late.length)    lines.push('⏰ متأخر (' + grp.late.length + '): ' + grp.late.join('، '));
        if (grp.excused.length) lines.push('ℹ️ مستأذن (' + grp.excused.length + '): ' + grp.excused.join('، '));
        if (grp.absent.length)  lines.push('❌ غائب (' + grp.absent.length + '): ' + grp.absent.join('، '));
        if (grp.pending.length) lines.push('⏳ لم يُحضّر (' + grp.pending.length + '): ' + grp.pending.join('، '));

        const text = lines.join('\n');
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).catch(() => {});
        }
        if (btnEl) {
            const old = btnEl.textContent;
            btnEl.textContent = '✅ تم النسخ';
            setTimeout(() => { btnEl.textContent = old; }, 1800);
        }
    };
    window.renderAttendanceTab = renderAttendanceTab;

    function formatSubmissionTime(sub) {
        const raw = sub?.submittedAt || sub?.createdAt || sub?.timestamp || sub?.reviewedAt;
        if (!raw) return '';
        const d = new Date(raw);
        if (Number.isNaN(d.getTime())) return '';
        return `${d.toISOString().slice(0, 10)} · ${d.toLocaleTimeString('ar-SA-u-ca-gregory-nu-latn', { hour: '2-digit', minute: '2-digit' })}`;
    }

    function renderStudentPortal() {
        const linked = readJSON(KEY_STUDENT_LINK);
        const statusEl = document.getElementById('studentLinkedStatus');
        const formEl = document.getElementById('studentSubmissionForm');
        const infoEl = document.getElementById('studentLinkedInfo');
        const listEl = document.getElementById('studentSubmissionsList');
        const codeInput = document.getElementById('studentInviteCodeInput');
        const linkBtn = codeInput?.closest('div')?.querySelector('button');
        if (!statusEl || !formEl) return;

        const students = loadStudents();
        const student = linked
            ? students.find((s) => s.id === linked.studentId && (linked.phone ? normalizePhone(s.phone) === normalizePhone(linked.phone) : s.inviteCode === linked.inviteCode))
            : null;

        statusEl.classList.remove('text-slate-400', 'text-rose-400', 'text-emerald-400', 'font-bold');
        formEl.classList.remove('border-emerald-500/50', 'border-rose-500/50', 'border-slate-800');

        if (!linked) {
            statusEl.textContent = 'غير مرتبط';
            statusEl.classList.add('text-slate-400');
            formEl.classList.add('hidden', 'border-slate-800');
            if (codeInput) codeInput.classList.remove('hidden');
            if (linkBtn) linkBtn.classList.remove('hidden');
            if (infoEl) infoEl.textContent = '';
            if (listEl) listEl.innerHTML = '';
            return;
        }

        if (!student || student.codeStatus !== 'active') {
            statusEl.textContent = 'موقوف من قبل المشرف';
            statusEl.classList.add('text-rose-400', 'font-bold');
            formEl.classList.remove('hidden');
            formEl.classList.add('border-rose-500/50');
            if (codeInput) codeInput.classList.add('hidden');
            if (linkBtn) linkBtn.classList.add('hidden');
            if (infoEl) {
                infoEl.textContent = `تم إيقاف حسابك من قبل المشرف${linked.inviteCode ? ` · الكود: ${linked.inviteCode}` : ''}`;
            }
            if (listEl) listEl.innerHTML = '';
            return;
        }

        statusEl.textContent = 'تم قبولك في المحضرة · نشط';
        statusEl.classList.add('text-emerald-400', 'font-bold');
        formEl.classList.remove('hidden');
        formEl.classList.add('border-emerald-500/50');
        if (codeInput) codeInput.classList.add('hidden');
        if (linkBtn) linkBtn.classList.add('hidden');
        if (infoEl) {
            infoEl.textContent = `تم قبولك في المحضرة وحسابك نشط — الطالب: ${student.name} · الجوال: ${student.phone || '—'} · الكود: ${student.inviteCode}`;
        }
        if (listEl) listEl.innerHTML = '';
    }

    function syncSupervisorUI() {
        const active = isSessionValid();
        const localSess = readJSON(KEY_LOCAL);
        const loginBtn = document.getElementById('openSupervisorLoginBtn');
        const studentBtn = document.getElementById('openStudentPortalBtn');
        const studentPortal = document.getElementById('studentMahdharaPortal');
        const banner = document.getElementById('supervisorActiveBanner');
        const dashboard = document.getElementById('supervisorDashboardSection');
        const nameEl = document.getElementById('supervisorActiveName');
        const devEl = document.getElementById('supervisorDeviceInfo');

        if (loginBtn) loginBtn.classList.toggle('hidden', active);
        if (studentBtn) studentBtn.classList.toggle('hidden', active);
        if (studentPortal && active) studentPortal.classList.add('hidden');
        if (banner) {
            banner.classList.remove('fixed', 'top-0', 'inset-x-0', 'z-40', 'z-50');
            banner.classList.toggle('hidden', !active);
            const anchor = document.getElementById('openSupervisorLoginBtn')?.closest('div.flex') || document.getElementById('openStudentPortalBtn')?.closest('div.flex');
            if (active && anchor && anchor.parentElement) {
                anchor.insertAdjacentElement('afterend', banner);
                banner.classList.add('mt-2', 'w-full', 'max-w-4xl', 'mx-auto');
            }
        }
        if (dashboard) {
            if (dashboard.parentElement !== document.body) document.body.appendChild(dashboard);
            if (!active) {
                dashboard.classList.add('hidden');
                document.body.classList.remove('overflow-hidden', 'mahdhara-modal-open');
            } else if (!dashboard.classList.contains('hidden')) {
                document.body.classList.add('overflow-hidden', 'mahdhara-modal-open');
            }
        }
        document.body.classList.remove('pt-14', 'pt-16');

        if (active && localSess) {
            const reviewer = localSess.name || localStorage.getItem(SUPERVISOR_NAME_KEY) || 'مشرف';
            if (nameEl) nameEl.textContent = reviewer;
            if (devEl) devEl.textContent = `الجهاز: ${localSess.device || getDeviceLabel()} · دخول: ${localSess.loginAtLabel || ''}`;
            if (dashboard && !dashboard.classList.contains('hidden')) {
                if (hasActiveAddStudentDraft()) {
                    window.__mahdharaPendingRender = true;
                    ensureDraftFlushOnBlur();
                } else {
                    renderMahdharaDashboard();
                }
            }
        }
    }

    window.toggleStudentPortalModal = async function (forceClose) {
        const portal = document.getElementById('studentMahdharaPortal');
        if (!portal) return;
        if (forceClose === true) { portal.classList.add('hidden'); return; }
        portal.classList.toggle('hidden');
        if (!portal.classList.contains('hidden')) {
            await pullMahdharaFromCloud(true);
            renderStudentPortal();
            portal.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
    };

    window.openSupervisorModal = async function () {
        await pullMahdharaFromCloud(true);
        const modal = document.getElementById('supervisorLoginModal');
        const err = document.getElementById('supervisorLoginError');
        const conflict = document.getElementById('supervisorSessionConflictBox');
        const nameInput = document.getElementById('supervisorNameInput');
        const pinInput = document.getElementById('supervisorPinInput');
        if (err) { err.textContent = ''; err.classList.add('hidden'); }
        if (conflict) conflict.classList.add('hidden');
        if (nameInput) {
            nameInput.value = localStorage.getItem(SUPERVISOR_NAME_KEY) || '';
        }
        if (modal) {
            if (modal.parentElement !== document.body) document.body.appendChild(modal);
            modal.classList.remove('hidden');
            modal.style.display = 'flex';
        }
        await window.syncSupervisorLoginModalMode();
        if (pinInput) setTimeout(() => pinInput.focus(), 0);
    };

    window.closeSupervisorModal = function () {
        const modal = document.getElementById('supervisorLoginModal');
        if (modal) {
            modal.classList.add('hidden');
            modal.style.display = 'none';
        }
    };

    window.toggleSupervisorDashboard = async function () {
        const dashboard = document.getElementById('supervisorDashboardSection');
        if (!dashboard || !isSessionValid()) return;
        if (dashboard.parentElement !== document.body) document.body.appendChild(dashboard);
        const willOpen = dashboard.classList.contains('hidden');
        dashboard.classList.toggle('hidden', !willOpen);
        document.body.classList.toggle('overflow-hidden', willOpen);
        document.body.classList.toggle('mahdhara-modal-open', willOpen);
        if (willOpen) {
            dashboard.scrollTop = 0;
            renderMahdharaDashboard();
            await pullMahdharaFromCloud(true);
        }
    };

    window.reviewSubmission = (subId, status) => {
        if (!isSessionValid()) return;
        const reviewerName = readJSON(KEY_LOCAL)?.name || localStorage.getItem(SUPERVISOR_NAME_KEY) || 'مشرف';
        const list = loadSubmissions().map((x) => x.id === subId ? Object.assign({}, x, {
            status,
            lockedBySupervisor: status === 'approved' || status === 'needs_review',
            reviewedBy: reviewerName,
            reviewedAt: Date.now()
        }) : x);
        saveSubmissions(list);
        renderMahdharaDashboard();
        renderStudentPortal();
    };

    window.loginSupervisor = async function (forceOverride) {
        const name = (document.getElementById('supervisorNameInput')?.value || '').trim();
        const pin = (document.getElementById('supervisorPinInput')?.value || '').trim();
        const confirmPin = (document.getElementById('supervisorPinConfirmInput')?.value || '').trim();
        const err = document.getElementById('supervisorLoginError');
        const conflictBox = document.getElementById('supervisorSessionConflictBox');
        const conflictText = document.getElementById('supervisorSessionConflictText');

        if (err) { err.textContent = ''; err.classList.add('hidden'); }

        if (!name) {
            if (err) { err.textContent = 'اكتب اسم المشرف أولاً.'; err.classList.remove('hidden'); }
            return;
        }
        localStorage.setItem(SUPERVISOR_NAME_KEY, name);

        const hasHash = Boolean(localStorage.getItem(PASS_HASH_KEY));
        if (!hasHash) {
            const setRes = await window.setSupervisorPasscode('', pin, confirmPin);
            if (!setRes.ok) {
                if (err) { err.textContent = setRes.message; err.classList.remove('hidden'); }
                return;
            }
            window.showToast?.('تم إنشاء رمزك الخاص وحفظه بنجاح', 'success');
        } else {
            const valid = await window.verifySupervisorPasscode(pin);
            if (!valid) {
                if (err) { err.textContent = 'رمز الدخول غير صحيح.'; err.classList.remove('hidden'); }
                return;
            }
        }

        await pullMahdharaFromCloud(true);

        const existingLock = readJSON(KEY_LOCK);
        const localSess = readJSON(KEY_LOCAL);
        const lockedByOther = existingLock && existingLock.activeSessionId && (!localSess || localSess.activeSessionId !== existingLock.activeSessionId);

        if (lockedByOther && !forceOverride) {
            if (conflictText) {
                conflictText.textContent = `الحساب مفتوح حالياً على جهاز آخر (${existingLock.device || 'غير معروف'} — ${existingLock.loginAtLabel || ''}). سجّل الخروج منه أولاً أو أنهِ الجلسة من هنا.`;
            }
            if (conflictBox) conflictBox.classList.remove('hidden');
            return;
        }

        const sessionObj = {
            activeSessionId: generateSessionId(),
            name,
            device: getDeviceLabel(),
            loginAt: Date.now(),
            loginAtLabel: new Date().toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' })
        };

        writeJSON(KEY_LOCK, sessionObj);
        writeJSON(KEY_LOCAL, sessionObj);
        await pushMahdharaToCloud({ session_lock: sessionObj });

        if (document.getElementById('supervisorPinInput')) document.getElementById('supervisorPinInput').value = '';
        if (document.getElementById('supervisorPinConfirmInput')) document.getElementById('supervisorPinConfirmInput').value = '';
        window.closeSupervisorModal();
        syncSupervisorUI();
        window.toggleSupervisorDashboard();
    };

    window.logoutSupervisor = async function () {
        writeJSON(KEY_LOCK, null);
        writeJSON(KEY_LOCAL, null);
        await pushMahdharaToCloud({ session_lock: null });
        document.getElementById('mahdharaChartStudentBar')?.remove();
        document.body.style.paddingTop = '';
        const dashboard = document.getElementById('supervisorDashboardSection');
        if (dashboard) dashboard.classList.add('hidden');
        document.body.classList.remove('overflow-hidden', 'mahdhara-modal-open', 'mahdhara-student-preview', 'pt-16');
        syncSupervisorUI();
    };

    window.setMahdharaTab = (t) => { activeMahdharaTab = t; renderMahdharaDashboard(); };
    window.setMahdharaPeriod = (p) => { activeMahdharaPeriod = p; renderMahdharaDashboard(); };

    window.copyStudentCode = (code) => {
        const text = String(code || '').trim();
        if (!text) return;
        const label = /^MHD-/i.test(text) ? `تم نسخ الكود: ${text}` : `تم نسخ رقم الجوال: ${text}`;
        const showToast = (msg, isError = false) => {
            let toast = document.getElementById('mahdharaCopyToast');
            if (!toast) { toast = document.createElement('div'); toast.id = 'mahdharaCopyToast'; document.body.appendChild(toast); }
            toast.textContent = msg;
            toast.className = `fixed bottom-5 left-1/2 -translate-x-1/2 px-4 py-2 rounded-xl text-xs font-bold shadow-2xl border transition-opacity duration-200 pointer-events-none ${isError ? 'bg-rose-950/95 border-rose-500/50 text-rose-200' : 'bg-emerald-950/95 border-emerald-500/50 text-emerald-200'}`;
            toast.style.zIndex = '2147483647';
            toast.style.opacity = '1';
            clearTimeout(window._mahdharaToastTimer);
            window._mahdharaToastTimer = setTimeout(() => { toast.style.opacity = '0'; }, 2000);
        };
        if (navigator.clipboard && window.isSecureContext && typeof navigator.clipboard.writeText === 'function') {
            navigator.clipboard.writeText(text).then(() => showToast(label)).catch(() => showToast('تعذّر النسخ تلقائياً', true));
        }
    };

    window.toggleStudentCode = (id) => {
        const reviewerName = readJSON(KEY_LOCAL)?.name || localStorage.getItem(SUPERVISOR_NAME_KEY) || 'مشرف';
        const list = loadStudents().map((s) => {
            if (s.id !== id) return s;
            const nextStatus = s.codeStatus === 'active' ? 'revoked' : 'active';
            const updated = Object.assign({}, s, { codeStatus: nextStatus });
            return appendStudentStatusLog(
                updated,
                nextStatus === 'active' ? 'activated' : 'revoked',
                nextStatus === 'active' ? 'فتح الإيقاف' : 'تعطيل الكود',
                reviewerName
            );
        });
        saveStudents(list);
        renderMahdharaDashboard();
        renderStudentPortal();
    };

    window.regenerateStudentCode = (id) => {
        const reviewerName = readJSON(KEY_LOCAL)?.name || localStorage.getItem(SUPERVISOR_NAME_KEY) || 'مشرف';
        const list = loadStudents().map((s) => {
            if (s.id !== id) return s;
            const nextCode = generateStudentCode();
            const updated = Object.assign({}, s, { inviteCode: nextCode, codeStatus: 'active' });
            return appendStudentStatusLog(updated, 'regenerated', `الكود الجديد: ${nextCode}`, reviewerName);
        });
        saveStudents(list);
        renderMahdharaDashboard();
        renderStudentPortal();
    };

    window.markStudentAttendance = (studentId, status) => {
        if (!isSessionValid()) return;
        const date = window.__mahdharaAttDate || todayKey();
        const att = loadAttendance();
        att[date] = att[date] || {};
        att[date][activeMahdharaPeriod] = att[date][activeMahdharaPeriod] || {};
        att[date][activeMahdharaPeriod][studentId] = status;
        saveAttendance(att);
        renderMahdharaDashboard();
    };

    window.linkStudentByInviteCode = async function () {
        const code = (document.getElementById('studentInviteCodeInput')?.value || '').trim().toUpperCase();
        const statusEl = document.getElementById('studentLinkedStatus');
        const setStatus = (msg, type) => {
            if (!statusEl) return;
            statusEl.textContent = msg;
            statusEl.classList.remove('text-slate-400', 'text-rose-400', 'text-emerald-400', 'font-bold');
            if (type === 'error') statusEl.classList.add('text-rose-400', 'font-bold');
            else if (type === 'ok') statusEl.classList.add('text-emerald-400', 'font-bold');
            else statusEl.classList.add('text-slate-400');
        };
        if (!/^MHD-[A-Z0-9]{6}$/.test(code)) { setStatus('أدخل كود دعوة صحيح بصيغة MHD-XXXXXX', 'error'); return; }
        await pullMahdharaFromCloud(true);
        const student = loadStudents().find((s) => String(s.inviteCode || '').toUpperCase() === code);
        if (!student) { setStatus('كود الدعوة غير موجود', 'error'); return; }
        if (student.codeStatus !== 'active') { setStatus('موقوف من قبل المشرف', 'error'); return; }
        const allStudents = loadStudents().map((s) => {
            if (s.id !== student.id) return s;
            const copy = Object.assign({}, s);
            return appendStudentStatusLog(copy, 'linked', `الكود: ${s.inviteCode}`, 'الطالب');
        });
        /* SE_STUDENT_DEVICE_MODE_AND_CLOUD_HYDRATE_V66 */
        const _stuDevChoice = await new Promise((resolve) => {
            let bd = document.getElementById('seDeviceChoiceBd');
            if (bd) bd.remove();
            bd = document.createElement('div');
            bd.id = 'seDeviceChoiceBd';
            bd.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:rgba(2,6,23,.78);backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;padding:16px;direction:rtl;';
            bd.innerHTML =
                '<div style="width:100%;max-width:340px;background:#0f172a;border:1px solid #334155;border-radius:18px;padding:18px 16px;color:#f8fafc;box-shadow:0 20px 50px rgba(0,0,0,.6);text-align:center;font-family:inherit;position:relative">' +
                  '<div style="font-size:1rem;font-weight:900;color:#ecfdf5;margin-bottom:4px">هل هذا جهازك الشخصي؟</div>' +
                  '<div style="font-size:.78rem;color:#94a3b8;margin-bottom:14px">للحفاظ على خصوصية بياناتك وسجلاتك</div>' +
                  '<div style="display:flex;flex-direction:column;gap:9px">' +
                    '<button type="button" id="seStuDevPersonal" style="width:100%;padding:11px 12px;border-radius:12px;border:1.5px solid #10b981;background:linear-gradient(135deg,#065f46,#047857);color:#ecfdf5;font-size:.86rem;font-weight:800;cursor:pointer">' +
                      '🏠 نعم، جهازي الشخصي<div style="font-size:.7rem;font-weight:600;color:#a7f3d0;margin-top:2px">تحفظ البيانات ويعمل حتى بدون نت</div>' +
                    '</button>' +
                    '<button type="button" id="seStuDevTemp" style="width:100%;padding:11px 12px;border-radius:12px;border:1.5px solid #f59e0b;background:rgba(120,53,15,.45);color:#fef3c7;font-size:.86rem;font-weight:800;cursor:pointer">' +
                      '🌐 لا، جهاز مؤقت<div style="font-size:.7rem;font-weight:600;color:#fde68a;margin-top:2px">تُمسح بياناتك محلياً عند الخروج أو إغلاق الصفحة</div>' +
                    '</button>' +
                  '</div>' +
                '</div>';
            document.body.appendChild(bd);
            bd.querySelector('#seStuDevPersonal').onclick = () => { bd.remove(); resolve('personal'); };
            bd.querySelector('#seStuDevTemp').onclick = () => { bd.remove(); resolve('temp'); };
        });
        try { localStorage.setItem('se_student_device_mode_v66', _stuDevChoice); } catch (_) {}

        saveStudents(allStudents);
        writeJSON(KEY_STUDENT_LINK, { studentId: student.id, phone: student.phone || '', inviteCode: student.inviteCode, deviceMode: _stuDevChoice });

        /* تحديث اسم الطالب محلياً فوراً (مفيد جداً في الجهاز المؤقت) */
        try {
            if (student && student.name) {
                const _sName = String(student.name).trim();
                if (_sName) {
                    localStorage.setItem('quran_username', _sName);
                    const _nameInp = document.getElementById('userNameInput') || document.getElementById('usernameInput');
                    if (_nameInp) _nameInp.value = _sName;
                    const _nameDisp = document.getElementById('userNameDisplay') || document.getElementById('greetingUserName');
                    if (_nameDisp) _nameDisp.textContent = _sName;
                }
            }
        } catch (_) {}

        /* سحب سحابي فوري لسجلات وطلبات ومهام الطالب + اسم المحضرة المخصّص من Firebase */
        try {
            const _rt = window.__seRtdb;
            if (_rt && _rt.db && _rt.ref && _rt.get) {
                const _snap = await _rt.get(_rt.ref(_rt.db, 'mahdhara_students_cloud/' + code));
                const _val = _snap && _snap.exists() ? _snap.val() : null;
                if (_val && typeof _val === 'object') {
                    if (Array.isArray(_val.entries)) {
                        localStorage.setItem('quran_entries', JSON.stringify(_val.entries));
                        if (typeof window.entries !== 'undefined') window.entries = _val.entries;
                        if (typeof window.__seRenderTable === 'function') window.__seRenderTable();
                        if (typeof window.renderTable === 'function') window.renderTable();
                        if (typeof window.renderEntries === 'function') window.renderEntries();
                        if (typeof window.updateStats === 'function') window.updateStats();
                        try { sessionStorage.setItem('se_stu_temp_alive_v66', '1'); sessionStorage.setItem('se_stu_hub_open_v66', '1'); setTimeout(function(){ location.reload(); }, 450); } catch (_) {}
                    }
                    if (Array.isArray(_val.submissions)) {
                        localStorage.setItem('mutqinan_mahdhara_submissions_v1', JSON.stringify(_val.submissions));
                    }
                    if (_val.attendance && typeof _val.attendance === 'object') {
                        localStorage.setItem('mutqinan_mahdhara_attendance_v1', JSON.stringify(_val.attendance));
                    }
                    if (Array.isArray(_val.tasks)) {
                        localStorage.setItem('mutqinan_sheikh_tasks_v1', JSON.stringify(_val.tasks));
                    }
                }
                try {
                    const _dir = (location.pathname || '/').replace(/^\/+|\/+$/g, '').split('/')[0] || 'root';
                    const _tSnap = await _rt.get(_rt.ref(_rt.db, 'mahdhara_live_history_cloud/' + _dir + '_title'));
                    const _tVal = _tSnap && _tSnap.exists() ? _tSnap.val() : null;
                    const _tStr = (_tVal && _tVal.title) ? String(_tVal.title).trim() : '';
                    if (_tStr) {
                        localStorage.setItem('mahdhara_title_v1', _tStr);
                        const _tSpan = document.getElementById('mhdHubTitleSpanV66');
                        if (_tSpan) _tSpan.textContent = _tStr;
                    }
                } catch (_) {}
            }
        } catch (_) {}

        if (_stuDevChoice === 'temp') { try { sessionStorage.setItem('se_stu_temp_alive_v66', '1'); } catch (_) {} }
        if (false && _stuDevChoice === 'temp' && !window.__seStuTempPageHideBoundV66) {
            window.__seStuTempPageHideBoundV66 = true;
            window.addEventListener('pagehide', function () {
                try {
                    if (localStorage.getItem('se_student_device_mode_v66') !== 'temp') return;
                    ['quran_username','mahdhara_title_v1','mutqinan_student_linked_v1','mahdhara_linked_student_v1','mahdhara_linked_student','quran_entries','mutqinan_sheikh_tasks_v1','mutqinan_verse_errors_v1','mutqinan_returned_submission_v1','mutqinan_endorsed_entries_v1','se_applied_approved_entries_v66','se_err_snap_owner_code_v66','se_student_device_mode_v66'].forEach(function (k) {
                        localStorage.removeItem(k);
                    });
                } catch (_) {}
            });
        }
        renderStudentPortal();
        setTimeout(() => {
            try {
                if (typeof window.closeStudentPortal === 'function') window.closeStudentPortal();
                else if (typeof window.closeStudentModal === 'function') window.closeStudentModal();
                else {
                    const stEl = document.getElementById('studentLinkedStatus');
                    const modalWrap = stEl ? stEl.closest('.fixed, [role="dialog"]') : null;
                    if (modalWrap) {
                        const cBtn = Array.from(modalWrap.querySelectorAll('button')).find(b => (b.textContent || '').includes('إغلاق'));
                        if (cBtn) cBtn.click();
                        else modalWrap.classList.add('hidden');
                    }
                }
            } catch (_) {}
            try {
                if (typeof window.__seRenderTable === 'function') window.__seRenderTable();
                if (typeof window.__openMahdharaStudentHubV66 === 'function') window.__openMahdharaStudentHubV66('tasks');
            } catch (_) {}
        }, 650);
    };

    const pinInputEl = document.getElementById('supervisorPinInput');
    if (pinInputEl) {
        pinInputEl.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                window.loginSupervisor(false);
            }
        });
    }

    window.addEventListener('storage', (e) => {
        if (e.key === 'mutqinan_supervisor_reset_unlock_v1' && typeof window.syncResetButtonState === 'function') {
            window.syncResetButtonState();
        }
        if (e.key === KEY_LOCK || e.key === KEY_LOCAL) syncSupervisorUI();
        else if (e.key === KEY_MAHDHARA_STUDENTS || e.key === KEY_MAHDHARA_SUBMISSIONS || e.key === KEY_STUDENT_LINK) {
            renderStudentPortal();
            if (isSessionValid()) {
                if (hasActiveAddStudentDraft()) {
                    window.__mahdharaPendingRender = true;
                    ensureDraftFlushOnBlur();
                } else {
                    renderMahdharaDashboard();
                }
            }
        }
    });

    // مراقب تلقائي لمزامنة وضع المودال عند ظهوره بأي طريقة
    const loginModalEl = document.getElementById('supervisorLoginModal');
    if (loginModalEl && !window.__mahdharaAuthWired) {
        window.__mahdharaAuthWired = true;
        window.__mahdharaLoginModalObserved = true;
        let lastHidden = loginModalEl.classList.contains('hidden');
        const modalObserver = new MutationObserver(() => {
            const isHidden = loginModalEl.classList.contains('hidden');
            if (lastHidden && !isHidden && typeof window.syncSupervisorLoginModalMode === 'function') {
                window.syncSupervisorLoginModalMode();
            }
            lastHidden = isHidden;
        });
        modalObserver.observe(loginModalEl, { attributes: true, attributeFilter: ['class'] });
    }

    // حارس يمنع أي تكرار لكارت التنافس فقط
    if (!window.__mahdharaLeaderboardGuard) {
        window.__mahdharaLeaderboardGuard = true;
        const dedupeLeaderboard = () => {
            const box = document.getElementById('mahdharaTabContent');
            if (!box) return;
            document.querySelectorAll('#mahdharaCompetitionCard, #mahdharaLeaderboardBox').forEach((el) => el.remove());
            const boards = [...box.querySelectorAll('[data-mahdhara-leaderboard="1"]')];
            const topBoards = boards.filter((el) => !boards.some((other) => other !== el && other.contains(el)));
            topBoards.slice(1).forEach((el) => el.remove());
        };
        const observer = new MutationObserver(() => setTimeout(dedupeLeaderboard, 30));
        observer.observe(document.body, { childList: true, subtree: true });
        window.addEventListener('DOMContentLoaded', dedupeLeaderboard);
    }

    window.syncMahdharaFromCloud = pullMahdharaFromCloud;
    window.pushMahdharaToCloud = pushMahdharaToCloud;

    let _initTries = 0;
    const _initSync = () => {
        if (getMahdharaSb() || _initTries >= 3) pullMahdharaFromCloud(true);
        else { _initTries++; setTimeout(_initSync, 500); }
    };
    setTimeout(_initSync, 300);

    window.isSupervisorSessionValid = isSessionValid;
    syncSupervisorUI();
    renderStudentPortal();
})();