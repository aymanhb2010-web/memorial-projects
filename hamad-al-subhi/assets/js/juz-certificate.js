
  (function () {
    const MODAL_ID = "juzCertificateModalOverlay";
    const STORAGE_SUBS = "mutqinan_mahdhara_submissions_v1";
    const STORAGE_STUDS = "mutqinan_mahdhara_students_v1";

    const JUZ_RANGES = {
      1:  [1, 1, 2, 141],    2:  [2, 142, 2, 252],  3:  [2, 253, 3, 92],
      4:  [3, 93, 4, 23],    5:  [4, 24, 4, 147],   6:  [4, 148, 5, 81],
      7:  [5, 82, 6, 110],   8:  [6, 111, 7, 87],   9:  [7, 88, 8, 40],
      10: [8, 41, 9, 92],    11: [9, 93, 11, 5],    12: [11, 6, 12, 52],
      13: [12, 53, 14, 52],  14: [15, 1, 16, 128],  15: [17, 1, 18, 74],
      16: [18, 75, 20, 135], 17: [21, 1, 22, 78],   18: [23, 1, 25, 20],
      19: [25, 21, 27, 55],  20: [27, 56, 29, 45],  21: [29, 46, 33, 30],
      22: [33, 31, 36, 27],  23: [36, 28, 39, 31],  24: [39, 32, 41, 46],
      25: [41, 47, 45, 37],  26: [46, 1, 51, 30],   27: [51, 31, 57, 29],
      28: [58, 1, 66, 12],   29: [67, 1, 77, 50],   30: [78, 1, 114, 6]
    };

    const SURAH_LAST_AYAH = {
      1: 7, 2: 286, 3: 200, 4: 176, 5: 120, 6: 165, 7: 206, 8: 75, 9: 129, 10: 109,
      11: 123, 12: 111, 13: 43, 14: 52, 15: 99, 16: 128, 17: 111, 18: 110, 19: 98, 20: 135,
      21: 112, 22: 78, 23: 118, 24: 64, 25: 77, 26: 227, 27: 93, 28: 88, 29: 69, 30: 60,
      31: 34, 32: 30, 33: 73, 34: 54, 35: 45, 36: 83, 37: 182, 38: 88, 39: 75, 40: 85,
      41: 54, 42: 53, 43: 89, 44: 59, 45: 37, 46: 35, 47: 38, 48: 29, 49: 18, 50: 45,
      51: 60, 52: 49, 53: 62, 54: 55, 55: 78, 56: 96, 57: 29, 58: 22, 59: 24, 60: 13,
      61: 14, 62: 11, 63: 11, 64: 18, 65: 12, 66: 12, 67: 30, 68: 52, 69: 52, 70: 44,
      71: 28, 72: 28, 73: 20, 74: 56, 75: 40, 76: 31, 77: 50, 78: 40, 79: 46, 80: 42,
      81: 29, 82: 19, 83: 36, 84: 25, 85: 22, 86: 17, 87: 19, 88: 26, 89: 30, 90: 20,
      91: 15, 92: 21, 93: 11, 94: 8, 95: 8, 96: 19, 97: 5, 98: 8, 99: 8, 100: 11,
      101: 11, 102: 8, 103: 3, 104: 9, 105: 5, 106: 4, 107: 7, 108: 3, 109: 6, 110: 3,
      111: 5, 112: 4, 113: 5, 114: 6
    };

    const SURAH_NAMES = [
      [1, "فاتحة"], [2, "بقرة"], [3, "عمران"], [4, "نساء"], [5, "مائدة"],
      [6, "أنعام"], [7, "أعراف"], [8, "أنفال"], [9, "توبة"], [10, "يونس"],
      [11, "هود"], [12, "يوسف"], [13, "رعد"], [14, "إبراهيم"], [15, "حجر"],
      [16, "نحل"], [17, "إسراء"], [18, "كهف"], [19, "مريم"], [20, "طه"],
      [21, "أنبياء"], [22, "حج"], [23, "مؤمنون"], [24, "نور"], [25, "فرقان"],
      [26, "شعراء"], [27, "نمل"], [28, "قصص"], [29, "عنكبوت"], [30, "روم"],
      [31, "لقمان"], [32, "سجدة"], [33, "أحزاب"], [34, "سبأ"], [35, "فاطر"],
      [36, "يس"], [37, "صافات"], [38, "ص"], [39, "زمر"], [40, "غافر"],
      [41, "فصلت"], [42, "شورى"], [43, "زخرف"], [44, "دخان"], [45, "جاثية"],
      [46, "أحقاف"], [47, "محمد"], [48, "فتح"], [49, "حجرات"], [50, "ق"],
      [51, "ذاريات"], [52, "طور"], [53, "نجم"], [54, "قمر"], [55, "رحمن"],
      [56, "واقعة"], [57, "حديد"], [58, "مجادلة"], [59, "حشر"], [60, "ممتحنة"],
      [61, "صف"], [62, "جمعة"], [63, "منافقون"], [64, "تغابن"], [65, "طلاق"],
      [66, "تحريم"], [67, "ملك"], [68, "قلم"], [69, "حاقة"], [70, "معارج"],
      [71, "نوح"], [72, "جن"], [73, "مزمل"], [74, "مدثر"], [75, "قيامة"],
      [76, "إنسان"], [77, "مرسلات"], [78, "نبأ"], [79, "نازعات"], [80, "عبس"],
      [81, "تكوير"], [82, "انفطار"], [83, "مطففين"], [84, "انشقاق"], [85, "بروج"],
      [86, "طارق"], [87, "أعلى"], [88, "غاشية"], [89, "فجر"], [90, "بلد"],
      [91, "شمس"], [92, "ليل"], [93, "ضحى"], [94, "شرح"], [95, "تين"],
      [96, "علق"], [97, "قدر"], [98, "بينة"], [99, "زلزلة"], [100, "عاديات"],
      [101, "قارعة"], [102, "تكاثر"], [103, "عصر"], [104, "همزة"], [105, "فيل"],
      [106, "قريش"], [107, "ماعون"], [108, "كوثر"], [109, "كافرون"], [110, "نصر"],
      [111, "مسد"], [112, "إخلاص"], [113, "فلق"], [114, "ناس"]
    ];

    function readJson(key, fallback) {
      try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
      } catch (_) {
        return fallback;
      }
    }

    function escapeHtml(str) {
      return String(str ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
    }

    function normalizeSheikhName(raw) {
      const val = String(raw || "").replace(/^(الشيخ|المشرف)\s*[:：]?\s*/i, "").trim();
      if (!val) return "";
      if (/^(الشيخ المشرف|المشرف|المحضرة|تسجيل الخروج|تغيير الرمز)$/i.test(val)) return "";
      return val;
    }

    function getActiveSheikhName(sub) {
      const localSess = readJson("mutqinan_supervisor_local_session_v1", null);
      const lockSess = readJson("mutqinan_supervisor_session_lock_v1", null);
      const candidates = [
        sub?.reviewedBy,
        sub?.sheikhName,
        sub?.supervisorName,
        window.currentSupervisorName,
        localStorage.getItem("mahdhara_supervisor_name_v1"),
        localStorage.getItem("mutanafisun_supervisor_name_v1"),
        localSess?.name,
        lockSess?.name
      ];
      for (const c of candidates) {
        const cleaned = normalizeSheikhName(c);
        if (cleaned) return cleaned;
      }
      return "الشيخ المشرف";
    }

    function getActiveMahdaraName(sub) {
      const candidates = [
        sub?.mahdaraName,
        window.currentMahdaraName,
        localStorage.getItem("mutanafisun_mahdara_name_v1")
      ];
      for (const c of candidates) {
        const v = String(c || "").trim();
        if (v) return v;
      }
      return "المحضرة";
    }

    function normalizeArabic(s) {
      return String(s || "")
        .replace(/[إأآا]/g, "ا")
        .replace(/ى/g, "ي")
        .replace(/ة/g, "ه")
        .replace(/[\u064B-\u065F]/g, "")
        .trim();
    }

    function resolveSurahNumber(raw) {
      if (typeof raw === "number" && raw >= 1 && raw <= 114) return raw;
      const clean = normalizeArabic(raw);
      for (const [num, name] of SURAH_NAMES) {
        if (clean.includes(normalizeArabic(name))) return num;
      }
      return 0;
    }

    function toLinearAyah(surah, ayah) {
      const s = Number(surah) || 0;
      const a = Number(ayah) || 0;
      if (s < 1 || s > 114 || a < 1) return -1;
      let sum = 0;
      for (let i = 1; i < s; i++) sum += (SURAH_LAST_AYAH[i] || 0);
      return sum + Math.min(a, SURAH_LAST_AYAH[s] || a);
    }

    function mergeIntervals(intervals) {
      const valid = intervals
        .filter(([a, b]) => a >= 0 && b >= a)
        .sort((x, y) => x[0] - y[0] || x[1] - y[1]);
      if (!valid.length) return [];
      const merged = [valid[0].slice()];
      for (let i = 1; i < valid.length; i++) {
        const last = merged[merged.length - 1];
        const [s, e] = valid[i];
        if (s <= last[1] + 1) last[1] = Math.max(last[1], e);
        else merged.push([s, e]);
      }
      return merged;
    }

    function isReviewSubmission(entry) {
      if (!entry || typeof entry !== "object") return false;
      const tag = String(
        entry.type || entry.kind || entry.category || entry.mode || entry.track || entry.summary || entry.title || ""
      ).toLowerCase();
      return /review|revision|مراجع|تعاهد|تثبيت/.test(tag);
    }

    function collectApprovedVerseIntervals(student, sub) {
      const subs = readJson(STORAGE_SUBS, []);
      const studentId = student?.id || sub?.studentId;
      const phone = student?.phone || sub?.phone;

      const approvedSubs = (Array.isArray(subs) ? subs : []).filter((s) => {
        if (!s || s.status !== "approved") return false;
        return studentId ? (s.studentId === studentId) : Boolean(phone && s.phone === phone);
      });

      const reviewSubs = approvedSubs.filter(isReviewSubmission);
      const sourceSubs = reviewSubs.length ? reviewSubs : approvedSubs;

      const intervals = [];
      const addEntry = (e) => {
        if (!e || typeof e !== "object") return;
        const sNum = resolveSurahNumber(e.surah || e.surahName || e.summary || e.title || "");
        const text = String(e.summary || e.title || "");
        const m = text.match(/(\d{1,3})\s*[-–—]\s*(\d{1,3})/);
        const from = Number(e.from ?? e.fromAyah ?? (m ? m[1] : 0) ?? 0);
        const to = Number(e.to ?? e.toAyah ?? (m ? m[2] : 0) ?? 0);
        if (sNum && from > 0 && to >= from) {
          intervals.push([toLinearAyah(sNum, from), toLinearAyah(sNum, to)]);
        }
        if (Array.isArray(e.entriesSnapshot)) e.entriesSnapshot.forEach(addEntry);
      };

      for (const s of sourceSubs) addEntry(s);
      if (sub && sub.status === "approved") addEntry(sub);
      if (Array.isArray(student?.entriesSnapshot)) student.entriesSnapshot.forEach(addEntry);
      return mergeIntervals(intervals);
    }

    function isJuzCompletedFromMerged(merged, juzNumber) {
      const j = Number(juzNumber) || 0;
      const range = JUZ_RANGES[j];
      if (!range || !Array.isArray(merged) || !merged.length) return false;
      const [s1, a1, s2, a2] = range;
      const start = toLinearAyah(s1, a1);
      const end = toLinearAyah(s2, a2);
      return merged.some(([ms, me]) => ms <= start && me >= end);
    }

    function hasPreviousJuzSatisfied(merged, targetJuz) {
      if (targetJuz <= 1) return true;
      const fatihaStart = toLinearAyah(1, 1);
      const fatihaEnd = toLinearAyah(1, 7);
      const hasFatihaApproved = merged.some(([ms, me]) => ms <= fatihaStart && me >= fatihaEnd);
      if (!hasFatihaApproved && targetJuz === 1) return false;

      // JUZ-CERT-ANY-ORDER-V64
      const strictPrev = window.MUTANAFISUN_STRICT_PREVIOUS_JUZ === true;
      if (!strictPrev) return true;

      for (let prev = 1; prev < targetJuz; prev++) {
        if (!isJuzCompletedFromMerged(merged, prev)) return false;
      }
      return true;
    }

    window.MUTANAFISUN_STRICT_PREVIOUS_JUZ = false;
    function getAppCompletedJuzData(student, sub) {
      const merged = collectApprovedVerseIntervals(student, sub);
      const completedJuzList = [];
      for (let j = 1; j <= 30; j++) {
        if (isJuzCompletedFromMerged(merged, j) && hasPreviousJuzSatisfied(merged, j)) {
          completedJuzList.push(j);
        }
      }
      return { merged, completedJuzList, completedJuzCount: completedJuzList.length };
    }

    function extractJuzNumberFromSubmission(sub) {
      if (!sub || typeof sub !== "object") return 0;
      const direct = Number(sub.juz ?? sub.juzNumber ?? sub.part ?? sub.juz_num ?? 0);
      if (Number.isFinite(direct) && direct >= 1 && direct <= 30) return direct;

      const text = String(sub.summary || sub.title || "");
      const mAr = text.match(/(?:الجزء|جزء)\s*(?:رقم\s*)?([1-9]|[12][0-9]|30)/);
      if (mAr) return Number(mAr[1]);

      const mEn = text.match(/\bjuz\s*[:#-]?\s*([1-9]|[12][0-9]|30)\b/i);
      if (mEn) return Number(mEn[1]);

      const sNum = resolveSurahNumber(text);
      if (sNum) {
        for (let j = 1; j <= 30; j++) {
          const [s1, , s2] = JUZ_RANGES[j];
          if (sNum >= s1 && sNum <= s2) return j;
        }
      }
      return 0;
    }

    // JUZ-DUAL-CERT-V64
    function collectApprovedTypedIntervals(student, sub, mode) {
      const subs = readJson(STORAGE_SUBS, []);
      const studentId = student?.id || sub?.studentId;
      const phone = student?.phone || sub?.phone;
      const approvedSubs = (Array.isArray(subs) ? subs : []).filter((s) => {
        if (!s || s.status !== "approved") return false;
        const ownerOk = studentId ? (s.studentId === studentId) : Boolean(phone && s.phone === phone);
        if (!ownerOk) return false;
        const isRev = typeof isReviewSubmission === "function" ? isReviewSubmission(s) : /مراجع/i.test(String(s.summary || s.type || ""));
        return mode === "review" ? isRev : !isRev;
      });
      const intervals = [];
      const addEntry = (e) => {
        if (!e || typeof e !== "object") return;
        const sNum = resolveSurahNumber(e.surah || e.surahName || e.summary || e.title || "");
        const text = String(e.summary || e.title || "");
        const m = text.match(/(\d{1,3})\s*[-–—]\s*(\d{1,3})/);
        const from = Number(e.from ?? e.fromAyah ?? (m ? m[1] : 0) ?? 0);
        const to = Number(e.to ?? e.toAyah ?? (m ? m[2] : 0) ?? 0);
        if (sNum && from > 0 && to >= from) {
          intervals.push([toLinearAyah(sNum, from), toLinearAyah(sNum, to)]);
        }
      };
      for (const s of approvedSubs) addEntry(s);
      return mergeIntervals(intervals);
    }
    window.canIssueTypedJuzCertificate = function(student, sub, mode) {
      if (!sub || sub.status !== "approved") return { ok: false, juz: 0, mode };
      const isRev = typeof isReviewSubmission === "function" ? isReviewSubmission(sub) : /مراجع/i.test(String(sub.summary || sub.type || ""));
      if ((mode === "review") !== isRev) return { ok: false, juz: 0, mode };
      const merged = collectApprovedTypedIntervals(student, sub, mode);
      const completed = [];
      for (let j = 1; j <= 30; j++) {
        if (isJuzCompletedFromMerged(merged, j)) completed.push(j);
      }
      if (!completed.length) return { ok: false, juz: 0, mode };
      const reqJ = extractJuzNumberFromSubmission(sub) || 0;
      const targetJ = (reqJ && completed.includes(reqJ)) ? reqJ : completed[completed.length - 1];
      return { ok: true, juz: targetJ, mode, completedJuzList: completed };
    };

    function canIssueJuzCertificate(student, sub, requestedJuz) {
      if (!sub || sub.status !== "approved") return { ok: false, juz: 0, reason: "not_approved" };
      const { merged, completedJuzList } = getAppCompletedJuzData(student, sub);
      if (!completedJuzList.length) return { ok: false, juz: 0, reason: "no_completed_juz" };

      const juz = Number(requestedJuz) || extractJuzNumberFromSubmission(sub) || 0;
      const targetJuz =
        juz && completedJuzList.includes(juz)
          ? juz
          : completedJuzList[completedJuzList.length - 1];

      if (!targetJuz || !isJuzCompletedFromMerged(merged, targetJuz)) {
        return { ok: false, juz: 0, reason: "juz_incomplete" };
      }
      if (!hasPreviousJuzSatisfied(merged, targetJuz)) {
        return { ok: false, juz: targetJuz, reason: "previous_not_satisfied" };
      }
      return { ok: true, juz: targetJuz, merged, completedJuzList };
    }

    function getSubMaxLinearAyah(sub) {
      if (!sub || typeof sub !== "object") return -1;
      const points = [];
      const addEntry = (e) => {
        if (!e || typeof e !== "object") return;
        const sNum = resolveSurahNumber(e.surah || e.surahName || e.summary || e.title || "");
        const text = String(e.summary || e.title || "");
        const m = text.match(/(\d{1,3})\s*[-–—]\s*(\d{1,3})/);
        const to = Number(e.to ?? e.toAyah ?? (m ? m[2] : 0) ?? 0);
        if (sNum && to > 0) points.push(toLinearAyah(sNum, to));
        if (Array.isArray(e.entriesSnapshot)) e.entriesSnapshot.forEach(addEntry);
      };
      addEntry(sub);
      return points.length ? Math.max(...points) : -1;
    }

    function drawRoundedRect(ctx, x, y, w, h, r) {
      const radius = Math.min(r, w / 2, h / 2);
      ctx.beginPath();
      ctx.moveTo(x + radius, y);
      ctx.arcTo(x + w, y, x + w, y + h, radius);
      ctx.arcTo(x + w, y + h, x, y + h, radius);
      ctx.arcTo(x, y + h, x, y, radius);
      ctx.arcTo(x, y, x + w, y, radius);
      ctx.closePath();
    }

    function drawIslamicLattice(ctx, x, y, w, h) {
      ctx.save();
      drawRoundedRect(ctx, x, y, w, h, 24);
      ctx.clip();

      ctx.strokeStyle = "rgba(232, 194, 102, 0.055)";
      ctx.lineWidth = 1;
      const step = 64;

      for (let gx = x - h; gx < x + w + h; gx += step) {
        ctx.beginPath();
        ctx.moveTo(gx, y);
        ctx.lineTo(gx + h, y + h);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(gx + h, y);
        ctx.lineTo(gx, y + h);
        ctx.stroke();
      }
      ctx.restore();
    }

    function recordSentJuzCertificate(studentId, juzNumber) {
      const key = "mutanafisun_sent_juz_certificates_v1";
      const current = readJson(key, {});
      const map = current && typeof current === "object" ? current : {};
      const sKey = String(studentId || "student");
      const list = Array.isArray(map[sKey]) ? map[sKey] : [];
      const j = Number(juzNumber) || 1;
      if (!list.includes(j)) list.push(j);
      map[sKey] = list;
      try {
        localStorage.setItem(key, JSON.stringify(map));
      } catch (_) {}
    }

    if (typeof window.wasJuzCertificateSent !== "function") {
      window.wasJuzCertificateSent = function wasJuzCertificateSent(studentId, juzNumber) {
        const map = readJson("mutanafisun_sent_juz_certificates_v1", {});
        const list = map?.[String(studentId || "student")];
        return Array.isArray(list) && list.includes(Number(juzNumber) || 1);
      };
    }

    function liftOverlay(overlay) {
      if (!overlay) return;
      if (overlay.parentElement !== document.body) document.body.appendChild(overlay);
      overlay.classList.remove("hidden");
      overlay.style.setProperty("position", "fixed", "important");
      overlay.style.setProperty("inset", "0", "important");
      overlay.style.setProperty("display", "flex", "important");
      overlay.style.setProperty("visibility", "visible", "important");
      overlay.style.setProperty("opacity", "1", "important");
      overlay.style.setProperty("z-index", "2147483647", "important");
    }

    window.extractJuzNumberFromSubmission = extractJuzNumberFromSubmission;
    window.getActiveSheikhName = getActiveSheikhName;
    window.canIssueJuzCertificate = canIssueJuzCertificate;

    window.generateJuzCertificatePng = async function generateJuzCertificatePng(opts) {
      const {
        sheikhName = "الشيخ المشرف",
        mahdaraName = "المحضرة",
        studentName = "الطالب",
        juzNumber = 1,
        completedJuzCount = 0,
        completedJuzList = [],
        isKhatma = false,
        note = "",
        cardCode = ""
      } = opts || {};

      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      if (!ctx) return null;

      const W = 1408;
      const H = 792;
      canvas.width = W;
      canvas.height = H;

      const juzNum = Math.max(1, Math.min(30, Number(juzNumber) || 1));

      const uniqueCompletedList = Array.from(
        new Set(
          (Array.isArray(completedJuzList) ? completedJuzList : [])
            .map((n) => Number(n))
            .filter((n) => Number.isInteger(n) && n >= 1 && n <= 30)
        )
      ).sort((a, b) => a - b);

      const count = uniqueCompletedList.length
        ? uniqueCompletedList.length
        : Math.max(0, Math.min(30, Number(completedJuzCount) || 0));

      const khatmaMode = Boolean(isKhatma || count >= 30);
      const recordNum = khatmaMode ? 30 : (count > 0 ? count : juzNum);

      const ORDINAL_JUZ = {
        1: "الجزء الأول", 2: "الجزء الثاني", 3: "الجزء الثالث", 4: "الجزء الرابع", 5: "الجزء الخامس",
        6: "الجزء السادس", 7: "الجزء السابع", 8: "الجزء الثامن", 9: "الجزء التاسع", 10: "الجزء العاشر",
        11: "الجزء الحادي عشر", 12: "الجزء الثاني عشر", 13: "الجزء الثالث عشر", 14: "الجزء الرابع عشر", 15: "الجزء الخامس عشر",
        16: "الجزء السادس عشر", 17: "الجزء السابع عشر", 18: "الجزء الثامن عشر", 19: "الجزء التاسع عشر", 20: "الجزء العشرون",
        21: "الجزء الحادي والعشرون", 22: "الجزء الثاني والعشرون", 23: "الجزء الثالث والعشرون", 24: "الجزء الرابع والعشرون", 25: "الجزء الخامس والعشرون",
        26: "الجزء السادس والعشرون", 27: "الجزء السابع والعشرون", 28: "الجزء الثامن والعشرون", 29: "الجزء التاسع والعشرون", 30: "الجزء الثلاثون"
      };

      const formatOrdinalJuz = (n) => {
        const num = Math.max(1, Math.min(30, Number(n) || 1));
        return ORDINAL_JUZ[num] || `الجزء (${num})`;
      };

      const formatJuzCount = (n) => {
        const num = Math.max(0, Math.min(30, Number(n) || 0));
        if (num === 1) return "جزء واحد";
        if (num === 2) return "جزئين";
        if (num >= 3 && num <= 10) return `${num} أجزاء`;
        return `${num} جزءاً`;
      };

      const recordOrdinal = formatOrdinalJuz(recordNum);
      const recordLabel = formatJuzCount(recordNum);

      const resolveSheikh = typeof normalizeSheikhName === "function" ? normalizeSheikhName(sheikhName) : sheikhName;
      const fallbackSheikh = typeof getActiveSheikhName === "function" ? getActiveSheikhName(null) : "الشيخ المشرف";
      const resolvedSheikh = resolveSheikh || fallbackSheikh;

      const cleanMahdara = String(mahdaraName || "").trim();
      const orgLabel = cleanMahdara && cleanMahdara !== "المحضرة"
        ? `مُتَنَافِسُونَ • ${cleanMahdara}`
        : "مُتَنَافِسُونَ";

      const cleanNote = String(note || "").trim().slice(0, 110);
      const code = String(cardCode || "").trim()
        || `J${String(recordNum).padStart(2, "0")}-${new Date().getFullYear()}`;
      const eCardLabel = khatmaMode ? "إصدار إلكتروني • ختمة" : `إصدار إلكتروني • ${code}`;
      const juzLabel = khatmaMode ? "ختمة مباركة" : recordOrdinal;

      const PALETTES = {
        navy: {
          top: "#0e2f63", mid: "#071a38", bot: "#020a17",
          panel: "rgba(11, 39, 82, 0.80)", soft: "rgba(4, 15, 34, 0.56)",
          gold: "#f3d586", bright: "#fff0b8", rim: "#9a7122",
          textMain: "#fffaf0", textSub: "#eef4f8", accentText: "#f3d586", noteColor: "#ffe89e", gradBorder: true
        },
        emerald: {
          top: "#0c3d2c", mid: "#062319", bot: "#02100b",
          panel: "rgba(9, 48, 34, 0.80)", soft: "rgba(3, 19, 13, 0.56)",
          gold: "#e5be5a", bright: "#fae39c", rim: "#947022",
          textMain: "#fffaf0", textSub: "#eef4f8", accentText: "#e5be5a", noteColor: "#ffe89e", gradBorder: true
        },
        obsidian: {
          top: "#16181c", mid: "#101215", bot: "#090a0c",
          panel: "rgba(24, 27, 32, 0.88)", soft: "rgba(11, 13, 16, 0.70)",
          gold: "#e8cf8a", bright: "#e8cf8a", rim: "#e8cf8a",
          textMain: "#dce4ec", textSub: "#dce4ec", accentText: "#e8cf8a", noteColor: "#e8cf8a", gradBorder: false
        }
      };

      const tierKey = khatmaMode || recordNum >= 21 ? "obsidian" : (recordNum >= 11 ? "emerald" : "navy");
      const p = PALETTES[tierKey];
      const palette = {
        bgTop: p.top, bgMid: p.mid, bgBot: p.bot, panel: p.panel, panelSoft: p.soft,
        gold: p.gold, goldBright: p.bright, goldRim: p.rim,
        goldSoft: tierKey === "obsidian" ? "rgba(220, 228, 236, 0.32)" : "rgba(243, 213, 134, 0.36)",
        textMain: p.textMain, textSub: p.textSub, accentText: p.accentText, noteColor: p.noteColor
      };

      const borderStroke = p.gradBorder
        ? (() => {
            const g = ctx.createLinearGradient(0, 0, W, H);
            g.addColorStop(0, palette.goldBright);
            g.addColorStop(0.5, palette.gold);
            g.addColorStop(1, palette.goldRim);
            return g;
          })()
        : palette.gold;

      const roundRectPath = (x, y, w, h, r) => {
        drawRoundedRect(ctx, x, y, w, h, r);
      };

      const bgGrad = ctx.createRadialGradient(W * 0.5, H * 0.22, 50, W * 0.5, H * 0.55, W * 0.85);
      bgGrad.addColorStop(0, palette.bgTop);
      bgGrad.addColorStop(0.58, palette.bgMid);
      bgGrad.addColorStop(1, palette.bgBot);
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, W, H);

      if (tierKey !== "obsidian") {
        const glow = ctx.createRadialGradient(W * 0.5, 275, 20, W * 0.5, 275, 420);
        glow.addColorStop(0, "rgba(255, 232, 163, 0.12)");
        glow.addColorStop(1, "rgba(255, 232, 163, 0)");
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, W, H);
      }

      const drawOctagram = (cx, cy, rOuter, rInner, stroke, fill) => {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.beginPath();
        for (let i = 0; i < 16; i++) {
          const a = (i * Math.PI) / 8;
          const r = i % 2 === 0 ? rOuter : rInner;
          const x = Math.cos(a) * r;
          const y = Math.sin(a) * r;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        if (fill) { ctx.fillStyle = fill; ctx.fill(); }
        if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 1.4; ctx.stroke(); }
        ctx.restore();
      };

      const drawIslamicPatternLayer = () => {
        const step = 96;
        const rOuter = 26;
        const rInner = 13;

        ctx.save();
        ctx.beginPath();
        roundRectPath(ctx, 48, 48, W - 96, H - 96, 22);
        ctx.clip();

        ctx.globalAlpha = tierKey === "obsidian" ? 0.055 : 0.09;
        ctx.strokeStyle = palette.gold;
        ctx.lineWidth = 1;
        for (let x = -H; x <= W + H; x += step) {
          ctx.beginPath();
          ctx.moveTo(x, 0);
          ctx.lineTo(x + H * 0.55, H);
          ctx.stroke();

          ctx.beginPath();
          ctx.moveTo(x, 0);
          ctx.lineTo(x - H * 0.55, H);
          ctx.stroke();
        }

        for (let y = 64; y < H - 40; y += step) {
          const rowOffset = (Math.floor(y / step) % 2) * (step / 2);
          for (let x = 64 + rowOffset; x < W - 40; x += step) {
            const inCenter = x > 220 && x < W - 220 && y > 210 && y < 630;
            ctx.globalAlpha = inCenter
              ? (tierKey === "obsidian" ? 0.035 : 0.055)
              : (tierKey === "obsidian" ? 0.095 : 0.15);
            drawOctagram(x, y, rOuter, rInner, palette.gold, null);
          }
        }

        const radialPattern = ctx.createRadialGradient(W * 0.5, H * 0.48, 120, W * 0.5, H * 0.48, 620);
        radialPattern.addColorStop(0, "rgba(255, 255, 255, 0)");
        radialPattern.addColorStop(1, tierKey === "obsidian" ? "rgba(232, 207, 138, 0.06)" : "rgba(243, 213, 134, 0.10)");
        ctx.globalAlpha = 1;
        ctx.fillStyle = radialPattern;
        ctx.fillRect(0, 0, W, H);
      if (window.drawSacredMosqueBg) window.drawSacredMosqueBg(ctx, W, H, window.__selectedMosqueBg || 'auto', '#fbbf24', 0.075);

        ctx.globalAlpha = tierKey === "obsidian" ? 0.08 : 0.14;
        drawIslamicLattice(ctx, 56, 56, W - 112, H - 112);

        ctx.restore();
      };

      drawIslamicPatternLayer();

      const drawDivider = (y, width = 620) => {
        const cx = W * 0.5;
        ctx.save();
        if (tierKey === "obsidian") {
          ctx.strokeStyle = palette.goldSoft;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(cx - width / 2, y);
          ctx.lineTo(cx + width / 2, y);
          ctx.stroke();
          drawOctagram(cx, y, 9, 4.5, palette.gold, palette.panel);
        } else {
          const g = ctx.createLinearGradient(cx - width / 2, y, cx + width / 2, y);
          g.addColorStop(0, "rgba(243, 213, 134, 0)");
          g.addColorStop(0.5, palette.gold);
          g.addColorStop(1, "rgba(243, 213, 134, 0)");
          ctx.strokeStyle = g;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(cx - width / 2, y);
          ctx.lineTo(cx + width / 2, y);
          ctx.stroke();
          drawOctagram(cx, y, 9, 4.5, palette.gold, palette.panel);
        }
        ctx.restore();
      };

      const drawArabesqueCorner = (x, y, sx, sy) => {
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(sx, sy);
        ctx.strokeStyle = borderStroke;
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(0, 68);
        ctx.bezierCurveTo(0, 22, 22, 0, 68, 0);
        ctx.stroke();

        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(14, 52);
        ctx.quadraticCurveTo(18, 18, 52, 14);
        ctx.stroke();

        drawOctagram(18, 18, 7, 3.4, palette.gold, tierKey === "obsidian" ? palette.panel : "rgba(255, 240, 184, 0.25)");
        ctx.restore();
      };

      const outerPad = 32;
      ctx.save();
      ctx.strokeStyle = borderStroke;
      ctx.lineWidth = 4;
      roundRectPath(ctx, outerPad, outerPad, W - outerPad * 2, H - outerPad * 2, 26);
      ctx.stroke();

      ctx.strokeStyle = palette.goldSoft;
      ctx.lineWidth = 1.5;
      roundRectPath(ctx, outerPad + 14, outerPad + 14, W - (outerPad + 14) * 2, H - (outerPad + 14) * 2, 20);
      ctx.stroke();

      drawArabesqueCorner(outerPad + 16, outerPad + 16, 1, 1);
      drawArabesqueCorner(W - outerPad - 16, outerPad + 16, -1, 1);
      drawArabesqueCorner(outerPad + 16, H - outerPad - 16, 1, -1);
      drawArabesqueCorner(W - outerPad - 16, H - outerPad - 16, -1, -1);
      ctx.restore();

      const box = (x, y, w, h, fill, stroke, radius = 16) => {
        ctx.save();
        if (fill) {
          ctx.fillStyle = fill;
          roundRectPath(ctx, x, y, w, h, radius);
          ctx.fill();
        }
        if (stroke) {
          ctx.strokeStyle = stroke;
          ctx.lineWidth = 1.6;
          roundRectPath(ctx, x, y, w, h, radius);
          ctx.stroke();
        }
        ctx.restore();
      };

      const wrapLines = (text, maxW, fontPx, maxLines = 2) => {
        const str = String(text || "").trim();
        if (!str) return [];
        ctx.save();
        ctx.font = `bold ${Math.round(fontPx)}px Tahoma, Arial, sans-serif`;
        if (ctx.measureText(str).width <= maxW || maxLines === 1) {
          ctx.restore();
          return [str];
        }
        const words = str.split(/\s+/);
        const lines = [];
        let cur = "";
        for (const word of words) {
          const next = cur ? `${cur} ${word}` : word;
          if (ctx.measureText(next).width <= maxW || !cur) {
            cur = next;
          } else {
            lines.push(cur);
            cur = word;
          }
        }
        if (cur) lines.push(cur);
        ctx.restore();
        return lines.slice(0, maxLines);
      };

      const drawTextBlock = (lines, cx, cy, maxW, basePx, minPx, color, weight = "bold", ratio = 1.28) => {
        const list = (lines || []).map((t) => String(t || "").trim()).filter(Boolean);
        if (!list.length) return;
        ctx.save();
        ctx.direction = "rtl";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillStyle = color;
        ctx.shadowColor = "rgba(0, 0, 0, 0.85)";
        ctx.shadowBlur = 9;

        let size = Math.round(basePx);
        const minSize = Math.round(minPx);
        const fits = (s) => {
          ctx.font = `${weight} ${s}px Tahoma, Arial, sans-serif`;
          return list.every((l) => ctx.measureText(l).width <= maxW);
        };
        while (size > minSize && !fits(size)) size -= 1;

        ctx.font = `${weight} ${size}px Tahoma, Arial, sans-serif`;
        const step = size * ratio;
        const startY = cy - ((list.length - 1) * step) / 2;
        list.forEach((line, i) => {
          ctx.fillText(line, cx, startY + i * step, maxW);
        });
        ctx.restore();
      };

      const contentX = 88;
      const contentW = W - contentX * 2;
      const cx = W * 0.5;

      const orgW = Math.min(contentW * 0.58, 640);
      box(cx - orgW / 2, 64, orgW, 54, palette.panel, borderStroke, 999);
      drawTextBlock([orgLabel], cx, 91, orgW - 40, 30, 22, palette.accentText, "bold", 1.1);

      const titleText = khatmaMode ? "ختم القرآن الكريم كاملاً" : `إتمام ومراجعة ${recordOrdinal}`;
      drawTextBlock([titleText], cx, 164, contentW, 62, 40, palette.textMain, "bold", 1.15);
      drawDivider(204, 620);

      box(contentX, 220, contentW, 102, palette.panel, borderStroke, 18);
      drawTextBlock([`هنيئاً للطالب: ${studentName}`], cx, 272, contentW - 56, 52, 34, palette.textMain, "bold", 1.15);

      const bodyY = 340;
      const bodyH = 284;
      box(contentX, bodyY, contentW, bodyH, palette.panelSoft, palette.goldSoft, 18);

      const sheikhText = khatmaMode
        ? `تم اعتماد ختم القرآن الكريم بإشراف: الشيخ ${resolvedSheikh}`
        : `تم اعتماد إتمام الحفظ والمراجعة (${recordOrdinal}) بإشراف: الشيخ ${resolvedSheikh}`;
      const metaText = khatmaMode
        ? "إتمام المصحف كاملاً (30 / 30 جزءاً)"
        : `المحفوظ المعتمد: ${recordLabel} • ${count} من 30 جزءاً`;
      const duaText = khatmaMode
        ? "بارك الله فيك وجعله حجة لك لا عليك، وزادك من فضله علماً وعملاً"
        : "ثبّتك الله وزادك علماً وعملاً، وعقبال إتمام القرآن الكريم كاملاً";

      const items = [
        { lines: wrapLines(sheikhText, contentW - 76, 33, 2), base: 33, min: 24, color: palette.textSub, weight: "bold" },
        { lines: wrapLines(metaText, contentW - 76, 29, 2), base: 29, min: 22, color: palette.accentText, weight: "bold" },
        ...(cleanNote ? [{ lines: wrapLines(`«${cleanNote}»`, contentW - 96, 28, 2), base: 28, min: 21, color: palette.noteColor, weight: "normal" }] : []),
        { lines: wrapLines(duaText, contentW - 76, 29, 2), base: 29, min: 22, color: palette.textSub, weight: "normal" }
      ];

      const rowH = (bodyH - 22) / items.length;
      items.forEach((item, idx) => {
        const iy = bodyY + rowH * (idx + 0.5);
        drawTextBlock(item.lines, cx, iy, contentW - 60, item.base, item.min, item.color, item.weight, 1.24);
      });

      const barW = contentW - 140;
      const barX = cx - barW / 2;
      const barY = bodyY + bodyH - 16;
      const ratio = khatmaMode ? 1 : count / 30;
      box(barX, barY, barW, 6, "rgba(255, 255, 255, 0.12)", null, 999);
      box(barX, barY, barW * ratio, 6, borderStroke, null, 999);

      const footY = 642;
      const footH = 92;
      const gap = 20;
      const colW = (contentW - gap * 2) / 3;

      box(contentX, footY, colW, footH, palette.panel, palette.goldSoft, 16);
      drawTextBlock([juzLabel], contentX + colW / 2, footY + footH / 2, colW - 24, 33, 24, palette.accentText, "bold", 1.1);

      const midX = contentX + colW + gap;
      box(midX, footY, colW, footH, "rgba(243, 213, 134, 0.14)", borderStroke, 16);

      const badgeR = 17;
      const badgeX = midX + colW - 34;
      const badgeY = footY + footH / 2;
      drawOctagram(badgeX, badgeY, badgeR, badgeR * 0.66, palette.accentText, "rgba(243, 213, 134, 0.22)");

      const midTextW = colW - 86;
      const midTextX = midX + midTextW / 2 + 16;
      drawTextBlock([`اعتماد: الشيخ ${resolvedSheikh}`], midTextX, badgeY, midTextW, 28, 20, palette.textMain, "bold", 1.1);

      const rightX = midX + colW + gap;
      box(rightX, footY, colW, footH, palette.panel, palette.goldSoft, 16);
      drawTextBlock([eCardLabel], rightX + colW / 2, footY + footH / 2, colW - 24, 26, 18, palette.accentText, "bold", 1.1);

      return canvas.toDataURL("image/png");
    };

    window.renderJuzCertificateModal = function renderJuzCertificateModal(config) {
      const {
        student = {},
        submission = null,
        juzNumber = 1,
        sheikhName: rawSheikh,
        mahdaraName: rawMahdara,
        defaultNote = "",
        onApproveReview,
        onSendEmailApi
      } = config || {};

      document.getElementById(MODAL_ID)?.remove();

      const check = canIssueJuzCertificate(student, submission, juzNumber);
      if (!check.ok) return;

      const targetJuz = check.juz;
      const { completedJuzList, completedJuzCount } = getAppCompletedJuzData(student, submission);
      const resolvedSheikh = normalizeSheikhName(rawSheikh) || getActiveSheikhName(submission);
      const resolvedMahdara = String(rawMahdara || "").trim() || getActiveMahdaraName(submission);
      const isKhatma = completedJuzCount >= 30;

      const modalTitle = isKhatma
        ? "👑 بطاقة ختم القرآن الكريم كاملاً (الجزء الثلاثون)"
        : `🏅 اعتماد وبطاقة تهنئة — الجزء ${targetJuz}`;

      const completedSummary = completedJuzList.length
        ? `الأجزاء المكتملة: (${completedJuzList.join("، ")})`
        : `الجزء المعتمد (${targetJuz})`;

      const overlay = document.createElement("div");
      overlay.id = MODAL_ID;
      overlay.dir = "rtl";
      overlay.className = "fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4";

      const studentId = student.id || student.code || student.name || "student";
      const safeFileId = String(studentId).replace(/[^a-zA-Z0-9_-]/g, "_");
      const alreadySent =
        typeof window.wasJuzCertificateSent === "function" &&
        window.wasJuzCertificateSent(studentId, targetJuz);

      const buildCertificateDataUrl = async (noteValue) =>
        await window.generateJuzCertificatePng({
          sheikhName: resolvedSheikh,
          mahdaraName: resolvedMahdara,
          studentName: student.name || "الطالب",
          juzNumber: targetJuz,
          completedJuzCount,
          completedJuzList,
          isKhatma,
          note: noteValue
        });

      overlay.innerHTML = `
        <div class="bg-gradient-to-b from-emerald-950 via-slate-900 to-slate-950 border border-amber-400/55 rounded-2xl max-w-2xl w-full max-h-[88vh] flex flex-col overflow-hidden text-slate-100 shadow-2xl">
          <div class="flex items-center justify-between border-b border-amber-500/20 px-5 py-3 shrink-0">
            <div class="min-w-0">
              <h3 class="font-black text-amber-300 text-base truncate">${escapeHtml(modalTitle)}</h3>
              <p class="text-xs text-slate-300 truncate">
                الطالب: ${escapeHtml(student.name || "طالب")} • بإشراف: <span class="text-amber-200 font-bold">${escapeHtml(resolvedSheikh)}</span> • ${alreadySent ? "تم إرسال البطاقة" : "جاهزة للاعتماد"}
              </p>
            </div>
            <button type="button" data-close-cert class="px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-bold cursor-pointer shrink-0 mr-2">✕</button>
          </div>

          <div class="p-5 space-y-3.5 overflow-y-auto">
            <div class="rounded-xl border border-amber-400/35 bg-emerald-950/60 px-3.5 py-2 text-xs text-amber-100 flex flex-wrap items-center justify-between gap-2">
              <span>${escapeHtml(completedSummary)}</span>
              <span class="font-bold text-emerald-300">${isKhatma ? "30 / 30 جزءاً" : `${completedJuzCount} / 30 جزءاً`}</span>
            </div>

            <div class="rounded-xl border border-amber-400/30 bg-slate-950/90 p-2 flex items-center justify-center min-h-[160px] overflow-hidden">
              <img data-cert-preview alt="معاينة البطاقة" class="max-h-56 w-full rounded-lg object-contain hidden" />
              <span data-cert-preview-status class="text-xs text-slate-400">جاري تجهيز المعاينة...</span>
            </div>

            <label class="block text-xs font-bold text-emerald-300 space-y-1">
              <span>ملاحظة الشيخ (اختياري)</span>
              <input data-cert-note type="text" value="${escapeHtml(defaultNote || "")}" placeholder="مثال: إتقان طيب، واصل التعاهد" class="w-full rounded-xl bg-slate-950 border border-slate-700 px-3 py-2 text-sm text-slate-100" />
            </label>

            <div class="flex flex-wrap gap-4 text-xs font-bold">
              <label class="inline-flex items-center gap-2 cursor-pointer">
                <input type="checkbox" data-send-wa ${student.phone || student.whatsapp ? "checked" : ""} class="rounded" />
                <span>إرسال واتساب</span>
              </label>
              <label class="inline-flex items-center gap-2 cursor-pointer">
                <input type="checkbox" data-send-email ${student.email || student.mail ? "checked" : ""} class="rounded" />
                <span>إرسال بريد إلكتروني</span>
              </label>
              <label class="inline-flex items-center gap-2 cursor-pointer">
                <input type="checkbox" data-force-resend ${alreadySent ? "" : "checked"} class="rounded" />
                <span>${alreadySent ? "إعادة إرسال رغم الإرسال السابق" : "تأكيد الإرسال"}</span>
              </label>
            </div>

            <div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-800">
              <button type="button" data-download-png class="px-3.5 py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/40 text-amber-200 text-xs font-bold cursor-pointer">
                تحميل البطاقة PNG
              </button>
              <button type="button" data-confirm-dispatch class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-black cursor-pointer">
                اعتماد المراجعة وإرسال البطاقة
              </button>
            </div>
          </div>
        </div>
      `;

      const previewImg = overlay.querySelector("[data-cert-preview]");
      const previewStatus = overlay.querySelector("[data-cert-preview-status]");
      const noteInput = overlay.querySelector("[data-cert-note]");

      let previewTimer = null;
      let previewToken = 0;

      const refreshPreview = async () => {
        const token = ++previewToken;
        if (previewStatus && (!previewImg || previewImg.classList.contains("hidden"))) {
          previewStatus.textContent = "جاري تجهيز المعاينة...";
          previewStatus.classList.remove("hidden");
        }
        const url = await buildCertificateDataUrl(noteInput?.value || "");
        if (token !== previewToken || !overlay.isConnected) return;
        if (!url || !previewImg) {
          if (previewStatus) {
            previewStatus.textContent = "تعذر توليد المعاينة";
            previewStatus.classList.remove("hidden");
          }
          return;
        }
        previewImg.src = url;
        previewImg.classList.remove("hidden");
        previewStatus?.classList.add("hidden");
      };

      const closeModal = () => {
        clearTimeout(previewTimer);
        overlay.remove();
      };

      overlay.addEventListener("click", (e) => {
        if (e.target === overlay || e.target.closest("[data-close-cert]")) closeModal();
      });

      noteInput?.addEventListener("input", () => {
        clearTimeout(previewTimer);
        previewTimer = setTimeout(refreshPreview, 250);
      });

      overlay.querySelector("[data-download-png]")?.addEventListener("click", async () => {
        const note = overlay.querySelector("[data-cert-note]")?.value || "";
        const dataUrl = await buildCertificateDataUrl(note);
        if (!dataUrl) return;
        const a = document.createElement("a");
        a.href = dataUrl;
        a.download = isKhatma ? `khatma-quran-30-${safeFileId}.png` : `juz-${targetJuz}-${safeFileId}.png`;
        a.click();
      });

      overlay.querySelector("[data-confirm-dispatch]")?.addEventListener("click", async () => {
        const note = overlay.querySelector("[data-cert-note]")?.value || "";
        const sendWhatsapp = Boolean(overlay.querySelector("[data-send-wa]")?.checked);
        const sendEmail = Boolean(overlay.querySelector("[data-send-email]")?.checked);
        const forceResend = Boolean(overlay.querySelector("[data-force-resend]")?.checked);
        const certificateDataUrl = await buildCertificateDataUrl(note);

        if (typeof window.approveReviewAndDispatchCard === "function") {
          await window.approveReviewAndDispatchCard({
            student, submission, juzNumber: targetJuz, completedJuzCount, completedJuzList, isKhatma,
            sheikhName: resolvedSheikh, mahdaraName: resolvedMahdara, note, certificateDataUrl,
            sendWhatsapp, sendEmail, forceResend, onApproveReview, onSendEmailApi
          });
        } else if (typeof onApproveReview === "function") {
          await onApproveReview({ note, certificateDataUrl, sendWhatsapp, sendEmail, forceResend });
        }

        if (!alreadySent || forceResend) {
          recordSentJuzCertificate(studentId, targetJuz);
        }

        window.syncJuzCertificateButtons?.();
        closeModal();
      });

      liftOverlay(overlay);
      refreshPreview();
    };

    window.maybeOpenJuzCertificateAfterApproval = function maybeOpenJuzCertificateAfterApproval(sub, student, note) {
      if (!sub || typeof window.renderJuzCertificateModal !== "function") return false;
      const students = readJson(STORAGE_STUDS, []);
      const resolvedStudent =
        student ||
        (Array.isArray(students) ? students.find((st) => st && st.id === sub.studentId) : null) ||
        { id: sub.studentId, name: sub.studentId, phone: sub.phone, email: sub.email };

      const check = canIssueJuzCertificate(resolvedStudent, sub, extractJuzNumberFromSubmission(sub));
      if (!check.ok) return false;

      window.renderJuzCertificateModal({
        student: resolvedStudent,
        submission: sub,
        juzNumber: check.juz,
        sheikhName: getActiveSheikhName(sub),
        mahdaraName: getActiveMahdaraName(sub),
        defaultNote: note || sub.supervisorNote || "",
        onApproveReview: async ({ note: certNote }) => {
          if (typeof certNote === "string" && certNote.trim()) {
            sub.supervisorNote = certNote.trim();
          }
        }
      });
      return true;
    };

    let isSyncingCertButtons = false;

    function ensureSentBadge(card, anchorEl, alreadySent) {
      if (!card || !anchorEl) return;
      let badge = card.querySelector("[data-cert-sent-badge]");
      if (alreadySent) {
        if (!badge) {
          badge = document.createElement("span");
          badge.setAttribute("data-cert-sent-badge", "1");
          badge.className = "inline-flex items-center px-2 py-0.5 rounded-lg text-[11px] font-bold bg-emerald-900/80 text-emerald-200 border border-emerald-400/40 mr-2";
          anchorEl.insertAdjacentElement("afterend", badge);
        }
        if (badge.textContent !== "تم إرسال البطاقة") badge.textContent = "تم إرسال البطاقة";
      } else {
        badge?.remove();
      }
    }

    function normalizeMatchText(str) {
      return String(str || "").replace(/[–—−]/g, "-").replace(/\s+/g, " ").trim();
    }

    function extractRangeFromCardText(text) {
      const clean = normalizeMatchText(text);
      const sNum = resolveSurahNumber(clean);
      const m = clean.match(/(\d{1,3})\s*-\s*(\d{1,3})/);
      const from = m ? Number(m[1]) : 0;
      const to = m ? Number(m[2]) : 0;
      const maxLinear = sNum && to > 0 ? toLinearAyah(sNum, to) : -1;
      return { sNum, from, to, maxLinear };
    }

    function findSubmissionForCard(btn, card, subs) {
      const subId = card?.getAttribute("data-submission-id") || btn.getAttribute("data-submission-id");
      if (subId) {
        const byId = subs.find((s) => s && String(s.id) === String(subId));
        if (byId) return byId;
      }

      const containers = [
        btn.closest("[data-submission-id]"),
        btn.parentElement?.parentElement,
        btn.parentElement?.parentElement?.parentElement,
        card
      ].filter(Boolean);

      for (const box of containers) {
        const boxText = normalizeMatchText(box.innerText || box.textContent || "");
        const matches = subs.filter((s) => {
          if (!s) return false;
          const sum = normalizeMatchText(s.summary || "");
          const alt = normalizeMatchText(`${s.type || ""} ${s.surah || ""} ${s.from ?? ""}-${s.to ?? ""}`);
          return (sum && boxText.includes(sum)) || (alt && boxText.includes(alt));
        });
        if (matches.length === 1) return matches[0];
        if (matches.length > 1) {
          const exact = matches.find((s) =>
            boxText.includes(normalizeMatchText(`${s.surah || ""} ${s.from ?? ""}-${s.to ?? ""}`))
          );
          if (exact) return exact;
        }
      }

      const range = extractRangeFromCardText(card?.innerText || card?.textContent || "");
      if (range.sNum) {
        return (
          subs.find(
            (s) =>
              s &&
              resolveSurahNumber(s.surah || s.summary || "") === range.sNum &&
              Number(s.to) === range.to
          ) || null
        );
      }

      return null;
    }

    function syncJuzCertificateButtons() {
      if (isSyncingCertButtons) return;
      isSyncingCertButtons = true;

      try {
        const subs = readJson(STORAGE_SUBS, []);
        const students = readJson(STORAGE_STUDS, []);
        const buttons = [...document.querySelectorAll("button, a")].filter(
          (btn) => !btn.closest(`#${MODAL_ID}`) && /بطاقة\s*الجزء/.test((btn.textContent || "").trim())
        );

        const items = buttons.map((btn, idx) => {
          const card =
            btn.closest("[data-submission-id], .submission-card") ||
            btn.parentElement?.parentElement?.parentElement ||
            btn.closest("div");

          const cardText = normalizeMatchText(card?.innerText || card?.textContent || "");
          const cardRange = extractRangeFromCardText(cardText);
          const sub = Array.isArray(subs) ? findSubmissionForCard(btn, card, subs) : null;
          const student = sub && Array.isArray(students) ? students.find((st) => st && st.id === sub.studentId) : null;
          const check = sub ? canIssueJuzCertificate(student, sub, extractJuzNumberFromSubmission(sub)) : { ok: false, juz: 0 };
          const maxLinear = Math.max(sub ? getSubMaxLinearAyah(sub) : -1, cardRange.maxLinear);
          const studentKey = student?.id || sub?.studentId || "default_student";

          return { btn, card, sub, student, check, maxLinear, studentKey, idx };
        });

        const winnerByStudent = new Map();
        for (const item of items) {
          const isQualified = item.sub ? Boolean(item.check?.ok) : /معتمد/.test(item.card?.innerText || "");
          if (!isQualified) continue;
          const prev = winnerByStudent.get(item.studentKey);
          const isBetter = !prev || item.maxLinear > prev.maxLinear || (item.maxLinear === prev.maxLinear && item.idx > prev.idx);
          if (isBetter) winnerByStudent.set(item.studentKey, item);
        }

        const winners = new Set([...winnerByStudent.values()].map((x) => x.btn));

        for (const item of items) {
          const { btn, card, sub, student, check } = item;
          const shouldShow = winners.has(btn);

          btn.disabled = !shouldShow;
          btn.style.display = shouldShow ? "" : "none";

          if (!shouldShow) {
            card?.querySelector("[data-cert-sent-badge]")?.remove();
            continue;
          }

          const juzNum = check?.juz || 1;
          const studentId = student?.id || sub?.studentId || student?.name || "student";
          const alreadySent = typeof window.wasJuzCertificateSent === "function" && window.wasJuzCertificateSent(studentId, juzNum);

          ensureSentBadge(card, btn, alreadySent);
          btn.title = alreadySent ? `تم إرسال بطاقة الجزء ${juzNum} سابقاً` : `فتح بطاقة الجزء ${juzNum}`;
        }
      } finally {
        isSyncingCertButtons = false;
      }
    }

    window.syncJuzCertificateButtons = syncJuzCertificateButtons;

    const observer = new MutationObserver((mutations) => {
      const onlyBadgeChanges = mutations.every((m) => {
        const target = m.target instanceof Element ? m.target : m.target?.parentElement;
        return Boolean(target?.closest?.("[data-cert-sent-badge]"));
      });
      if (!onlyBadgeChanges) syncJuzCertificateButtons();
    });

    if (document.body) {
      observer.observe(document.body, { childList: true, subtree: true });
      syncJuzCertificateButtons();
    } else {
      document.addEventListener("DOMContentLoaded", () => {
        observer.observe(document.body, { childList: true, subtree: true });
        syncJuzCertificateButtons();
      });
    }
  })();
