
  (function () {
    if (window.__islamicOccasionsV41) return;
    window.__islamicOccasionsV41 = true;

    const OCCASIONS = {
      arafah: {
        id: 'arafah',
        badge: 'فضل صيام يوم عرفة',
        text: 'قال رسول الله ﷺ: «صيامُ يومِ عرفةَ أحتسبُ على اللهِ أن يكفِّرَ السنةَ التي قبلَهُ والسنةَ التي بعدَهُ»',
        narrator: 'عن أبي قتادةَ الأنصاريِّ رضي الله عنه',
        sanad: 'رواه مسلم (1162)',
        btnLabel: 'المصحف',
        surah: null,
        shareUrl: 'https://114surah.com'
      },
      tashreeq: {
        id: 'tashreeq',
        badge: 'أيام التشريق وذكر الله',
        text: 'قال رسول الله ﷺ: «أيامُ التشريقِ أيامُ أكلٍ وشربٍ وذكرٍ للهِ»',
        narrator: 'عن نُبَيْشَةَ الهُذَليِّ رضي الله عنه',
        sanad: 'رواه مسلم (1141)',
        btnLabel: 'سورة البقرة',
        surah: 2,
        shareUrl: 'https://114surah.com'
      },
      eid_fitr: {
        id: 'eid_fitr',
        badge: 'فضل التكبير والشكر',
        text: 'قال الله تعالى: ﴿وَلِتُكَبِّرُوا اللَّهَ عَلَىٰ مَا هَدَاكُمْ وَلَعَلَّكُمْ تَشْكُرُونَ﴾',
        narrator: 'سورة البقرة',
        sanad: 'الآية: 185',
        btnLabel: 'سورة البقرة',
        surah: 2,
        shareUrl: 'https://114surah.com'
      },
      ramadan_last10: {
        id: 'ramadan_last10',
        badge: 'العشر الأواخر من رمضان',
        text: 'قال رسول الله ﷺ: «تحرَّوا ليلةَ القدرِ في الوترِ من العشرِ الأواخرِ من رمضانَ»',
        narrator: 'عن عائشةَ أمِّ المؤمنين رضي الله عنها',
        sanad: 'متفق عليه: البخاري (2017) ومسلم (1169)',
        btnLabel: 'سورة القدر',
        surah: 97,
        shareUrl: 'https://114surah.com'
      },
      dhul_hijjah_10: {
        id: 'dhul_hijjah_10',
        badge: 'فضل عشر ذي الحجة',
        text: 'قال رسول الله ﷺ: «ما من أيامٍ العملُ الصالحُ فيهنَّ أحبُّ إلى اللهِ من هذه الأيامِ العشرِ»',
        narrator: 'عن عبد الله بن عباس رضي الله عنهما',
        sanad: 'رواه البخاري (969)',
        btnLabel: 'سورة الفجر',
        surah: 89,
        shareUrl: 'https://114surah.com'
      },
      ashura: {
        id: 'ashura',
        badge: 'فضل صيام يوم عاشوراء',
        text: 'قال رسول الله ﷺ: «وصيامُ يومِ عاشوراءَ أحتسبُ على اللهِ أن يكفِّرَ السنةَ التي قبلَهُ»',
        narrator: 'عن أبي قتادةَ الأنصاريِّ رضي الله عنه',
        sanad: 'رواه مسلم (1162)',
        btnLabel: 'المصحف',
        surah: null,
        shareUrl: 'https://114surah.com'
      },
      white_days: {
        id: 'white_days',
        badge: 'فضل صيام الأيام البيض',
        text: 'قال أبو هريرة رضي الله عنه: «أوصاني خليلي ﷺ بثلاثٍ: صيامِ ثلاثةِ أيامٍ من كلِّ شهرٍ، وركعتي الضحى، وأن أوترَ قبل أن أنامَ»',
        narrator: 'عن أبي هريرةَ رضي الله عنه',
        sanad: 'متفق عليه: البخاري (1981) ومسلم (721)',
        btnLabel: 'المصحف',
        surah: null,
        shareUrl: 'https://114surah.com'
      },
      friday: {
        id: 'friday',
        badge: 'فضل سورة الكهف يوم الجمعة',
        text: 'قال رسول الله ﷺ: «مَن قرأ سورةَ الكهفِ في يومِ الجمعةِ، أضاءَ له مِن النُّورِ ما بين الجُمُعَتَيْنِ»',
        narrator: 'عن أبي سعيدٍ الخدريِّ رضي الله عنه',
        sanad: 'رواه الحاكم والبيهقي، وصححه الألباني (صحيح الجامع: 6470)',
        btnLabel: 'سورة الكهف',
        surah: 18,
        shareUrl: 'https://114surah.com/?kahf=1'
      },
      mon_thu: {
        id: 'mon_thu',
        badge: 'فضل صيام الاثنين والخميس',
        text: 'قال رسول الله ﷺ: «تُعرَضُ الأعمالُ يومَ الاثنينِ والخميسِ، فأحبُّ أن يُعرَضَ عملي وأنا صائمٌ»',
        narrator: 'عن أبي هريرةَ رضي الله عنه',
        sanad: 'رواه الترمذي (747) وصححه الألباني',
        btnLabel: 'المصحف',
        surah: null,
        shareUrl: 'https://114surah.com'
      },
      hajj_months: {
        id: 'hajj_months',
        badge: 'أشهر الحج المعلومات',
        text: 'قال الله تعالى: ﴿الْحَجُّ أَشْهُرٌ مَّعْلُومَاتٌ ۚ فَمَن فَرَضَ فِيهِنَّ الْحَجَّ فَلَا رَفَثَ وَلَا فُسُوقَ وَلَا جِدَالَ فِي الْحَجِّ﴾',
        narrator: 'سورة البقرة',
        sanad: 'الآية: 197',
        btnLabel: 'سورة البقرة',
        surah: 2,
        shareUrl: 'https://114surah.com'
      },
      surah_mulk: {
        id: 'surah_mulk',
        badge: 'فضل سورة الملك',
        text: 'قال رسول الله ﷺ: «إنَّ سورةً من القرآنِ ثلاثون آيةً شفعت لرجلٍ حتى غُفر له، وهي سورةُ: تبارك الذي بيده الملك»',
        narrator: 'عن أبي هريرةَ رضي الله عنه',
        sanad: 'رواه الترمذي وأبو داود، وحسّنه الألباني',
        btnLabel: 'سورة الملك',
        surah: 67,
        shareUrl: 'https://114surah.com'
      },
      surah_zahrawain: {
        id: 'surah_zahrawain',
        badge: 'فضل البقرة وآل عمران',
        text: 'قال رسول الله ﷺ: «اقرءوا الزَّهْراوَيْنِ: البقرةَ وسورةَ آلِ عمرانَ؛ فإنَّهما تأتيانِ يومَ القيامةِ كأنَّهما غمامتانِ… تُحاجَّانِ عن أصحابِهما»',
        narrator: 'عن أبي أمامةَ الباهليِّ رضي الله عنه',
        sanad: 'رواه مسلم (804)',
        btnLabel: 'سورة البقرة',
        surah: 2,
        shareUrl: 'https://114surah.com'
      },
      surah_ikhlas: {
        id: 'surah_ikhlas',
        badge: 'فضل سورة الإخلاص',
        text: 'قال رسول الله ﷺ: «أيعجِزُ أحدُكم أن يقرأَ في ليلةٍ ثُلُثَ القرآنِ؟ قُلْ هُوَ اللَّهُ أَحَدٌ تَعدِلُ ثُلُثَ القرآنِ»',
        narrator: 'عن أبي الدرداءِ رضي الله عنه',
        sanad: 'رواه مسلم (811)',
        btnLabel: 'سورة الإخلاص',
        surah: 112,
        shareUrl: 'https://114surah.com'
      },
      surah_fatihah: {
        id: 'surah_fatihah',
        badge: 'فضل سورة الفاتحة',
        text: 'قال رسول الله ﷺ: «أمُّ القرآنِ هي السبعُ المثاني والقرآنُ العظيمُ»',
        narrator: 'عن أبي هريرةَ رضي الله عنه',
        sanad: 'رواه البخاري (4704)',
        btnLabel: 'سورة الفاتحة',
        surah: 1,
        shareUrl: 'https://114surah.com'
      },
      muawwidhatain: {
        id: 'muawwidhatain',
        badge: 'فضل المعوذتين (الفلق والناس)',
        text: 'قال رسول الله ﷺ: «ألم تَرَ آياتٍ أُنزلتِ الليلةَ لم يُرَ مثلهنَّ قطُّ: ﴿قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ﴾ و﴿قُلْ أَعُوذُ بِرَبِّ النَّاسِ﴾»',
        narrator: 'عن عقبةَ بن عامرٍ رضي الله عنه',
        sanad: 'رواه مسلم (814)',
        btnLabel: 'سورة الفلق',
        surah: 113,
        shareUrl: 'https://114surah.com'
      },
      ayat_kursi: {
        id: 'ayat_kursi',
        badge: 'فضل آية الكرسي',
        text: 'سأل النبي ﷺ أُبيَّ بن كعب: «أيُّ آيةٍ في كتاب الله أعظم؟» قال: ﴿اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ﴾، فقال: «واللهِ لِيَهْنِكَ العلمُ أبا المنذر»',
        narrator: 'عن أُبيِّ بن كعبٍ رضي الله عنه',
        sanad: 'رواه مسلم',
        btnLabel: 'سورة البقرة',
        surah: 2,
        shareUrl: 'https://114surah.com'
      },
      baqarah_last2: {
        id: 'baqarah_last2',
        badge: 'فضل آخر آيتين من البقرة',
        text: 'قال رسول الله ﷺ: «الآيتانِ من آخرِ سورةِ البقرةِ، مَن قرأهما في ليلةٍ كفتاهُ»',
        narrator: 'عن أبي مسعودٍ الأنصاريِّ رضي الله عنه',
        sanad: 'متفق عليه: البخاري (5009) ومسلم (807)',
        btnLabel: 'سورة البقرة',
        surah: 2,
        shareUrl: 'https://114surah.com'
      },
      surah_kafirun: {
        id: 'surah_kafirun',
        badge: 'فضل سورة الكافرون',
        text: 'قال رسول الله ﷺ: «اقرأ ﴿قُلْ يَا أَيُّهَا الْكَافِرُونَ﴾ ثم نم على خاتمتها؛ فإنها براءةٌ من الشركِ»',
        narrator: 'عن نوفلٍ الأشجعيِّ رضي الله عنه',
        sanad: 'رواه أبو داود (5055) وصححه الألباني',
        btnLabel: 'سورة الكافرون',
        surah: 109,
        shareUrl: 'https://114surah.com'
      }
    };

    function getHijriUmmAlQura() {
      try {
        const parts = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', {
          day: 'numeric',
          month: 'numeric',
          year: 'numeric'
        }).formatToParts(new Date());
        const m = parseInt(parts.find(p => p.type === 'month')?.value || '0', 10);
        const d = parseInt(parts.find(p => p.type === 'day')?.value || '0', 10);
        return { month: m, day: d };
      } catch (_) {
        return { month: 0, day: 0 };
      }
    }

    function detectTodayOccasion() {
      const dow = new Date().getDay(); // 0=الأحد .. 5=الجمعة
      const h = getHijriUmmAlQura();

      // 1) المواسم السنوية ذات الأولوية
      if (h.month === 12 && h.day === 9) return OCCASIONS.arafah;
      if (h.month === 12 && h.day >= 10 && h.day <= 13) return OCCASIONS.tashreeq;
      if (h.month === 10 && h.day === 1) return OCCASIONS.eid_fitr;
      if (h.month === 9 && h.day >= 20) return OCCASIONS.ramadan_last10;
      if (h.month === 12 && h.day >= 1 && h.day <= 8) return OCCASIONS.dhul_hijjah_10;
      if (h.month === 1 && h.day === 10) return OCCASIONS.ashura;

      // 2) الأيام البيض (13-15 هجري، مع استثناء 13 ذو الحجة)
      if (h.day >= 13 && h.day <= 15 && !(h.month === 12 && h.day === 13)) return OCCASIONS.white_days;

      // 3) الأيام الأسبوعية
      if (dow === 5) return OCCASIONS.friday;
      if (dow === 1 || dow === 4) return OCCASIONS.mon_thu;

      // 4) أشهر الحج (شوال وذو القعدة)
      if (h.month === 10 || h.month === 11) return OCCASIONS.hajj_months;

      return null;
    }

    let tickerRaf = null;
    function stopTicker() {
      if (tickerRaf) cancelAnimationFrame(tickerRaf);
      tickerRaf = null;
    }

    function startTicker(wrap, track) {
      stopTicker();
      const firstItem = track.querySelector('.se-fb-item');
      if (!firstItem) return;

      const cycleW = Math.max(200, Math.round(firstItem.getBoundingClientRect().width || 600));
      const speedPxPerSec = 42;
      const durationSec = Math.max(8, +(cycleW / speedPxPerSec).toFixed(2));

      let styleEl = document.getElementById('seBannerGpuMarqueeStyle');
      if (!styleEl) {
        styleEl = document.createElement('style');
        styleEl.id = 'seBannerGpuMarqueeStyle';
        document.head.appendChild(styleEl);
      }
      styleEl.textContent = `
        #seFridayHomeBanner .se-fb-track-wrap,
        #seFridayHomeBanner .se-fb-marquee {
          transition: none !important;
        }
        @keyframes seBannerGpuMarquee {
          from { transform: translate3d(-${cycleW}px, -50%, 0); }
          to   { transform: translate3d(0px, -50%, 0); }
        }
        .se-banner-gpu-run {
          transition: none !important;
          contain: layout style;
          will-change: transform;
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
          animation: seBannerGpuMarquee ${durationSec}s linear infinite !important;
        }
        .se-banner-gpu-paused {
          animation-play-state: paused !important;
        }
      `;

      track.style.transform = `translate3d(-${cycleW}px, -50%, 0)`;
      track.classList.add('se-banner-gpu-run');
      track.classList.remove('se-banner-gpu-paused');

      wrap.addEventListener('mouseenter', () => track.classList.add('se-banner-gpu-paused'));
      wrap.addEventListener('mouseleave', () => track.classList.remove('se-banner-gpu-paused'));
      wrap.addEventListener('touchstart', () => track.classList.add('se-banner-gpu-paused'), { passive: true });
      wrap.addEventListener('touchend', () => track.classList.remove('se-banner-gpu-paused'), { passive: true });
    }
    function drawRoundedRect(ctx, x, y, w, h, r) {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.lineTo(x + w - r, y);
      ctx.quadraticCurveTo(x + w, y, x + w, y + r);
      ctx.lineTo(x + w, y + h - r);
      ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
      ctx.lineTo(x + r, y + h);
      ctx.quadraticCurveTo(x, y + h, x, y + h - r);
      ctx.lineTo(x, y + r);
      ctx.quadraticCurveTo(x, y, x + r, y);
      ctx.closePath();
    }

    function wrapArabicText(ctx, text, maxW) {
      const words = text.split(' ');
      const lines = [];
      let line = '';
      for (let i = 0; i < words.length; i++) {
        const test = line ? `${line} ${words[i]}` : words[i];
        if (ctx.measureText(test).width > maxW && line) {
          lines.push(line);
          line = words[i];
        } else {
          line = test;
        }
      }
      if (line) lines.push(line);
      return lines;
    }

    async function generateOccasionCardBlob(occ) {
      if (document.fonts && document.fonts.ready) {
        try { await document.fonts.ready; } catch (_) {}
      }
      const c = document.createElement('canvas');
      c.width = 1080;
      c.height = 1080;
      const ctx = c.getContext('2d');

      const bg = ctx.createRadialGradient(540, 420, 80, 540, 540, 760);
      bg.addColorStop(0, '#0f3d2e');
      bg.addColorStop(0.55, '#0b192c');
      bg.addColorStop(1, '#050b14');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, 1080, 1080);
      if (window.drawSacredMosqueBg) { const _oid = (typeof occ !== 'undefined' && occ && occ.id) ? String(occ.id) : ''; const _isFri = new Date().getDay() === 5; const mVariant = /arafah|dhul_hijjah|hajj|tashreeq/i.test(_oid) ? 'haram' : (/isra|miraj|aqsa|quds/i.test(_oid) ? 'aqsa' : ((_isFri || /friday|jumah|salawat|nabi|mawlid/i.test(_oid)) ? 'nabawi' : ['haram', 'nabawi', 'aqsa'][Math.floor(Math.random() * 3)])); window.drawSacredMosqueBg(ctx, 1080, 1080, mVariant, '#fbbf24', 0.075); }

      ctx.strokeStyle = 'rgba(251, 191, 36, 0.72)';
      ctx.lineWidth = 4;
      drawRoundedRect(ctx, 42, 42, 996, 996, 36);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(110, 231, 183, 0.35)';
      ctx.lineWidth = 2;
      drawRoundedRect(ctx, 64, 64, 952, 952, 26);
      ctx.stroke();

      ctx.fillStyle = 'rgba(251, 191, 36, 0.14)';
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.6)';
      ctx.lineWidth = 2;
      drawRoundedRect(ctx, 270, 128, 540, 68, 34);
      ctx.fill();
      ctx.stroke();

      ctx.direction = 'rtl';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#fde68a';
      ctx.font = 'bold 34px "Cairo", "Tajawal", "Amiri", sans-serif';
      ctx.fillText(occ.badge, 540, 163);

      ctx.strokeStyle = 'rgba(251, 191, 36, 0.45)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(300, 246);
      ctx.lineTo(780, 246);
      ctx.stroke();

      // المتن (أبيض ذهبي ساطع)
      ctx.fillStyle = '#fef3c7';
      ctx.font = 'bold 44px "Amiri", "Cairo", "Tajawal", serif';
      const lines = wrapArabicText(ctx, occ.text, 830);
      let y = lines.length >= 4 ? 350 : 395;
      const lineH = 74;
      for (const ln of lines) {
        ctx.fillText(ln, 540, y);
        y += lineH;
      }

      ctx.strokeStyle = 'rgba(56, 189, 248, 0.45)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(410, y + 14);
      ctx.lineTo(670, y + 14);
      ctx.stroke();

      // الراوي (سماوي)
      ctx.fillStyle = '#38bdf8';
      ctx.font = 'bold 32px "Cairo", "Tajawal", sans-serif';
      ctx.fillText(occ.narrator, 540, y + 66);

      // السند (زمردي)
      ctx.fillStyle = '#6ee7b7';
      ctx.font = '600 25px "Cairo", "Tajawal", sans-serif';
      ctx.fillText(occ.sanad, 540, y + 118);

      // التذييل مع رابط التطبيق الموحّد
      ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.45)';
      ctx.lineWidth = 2;
      drawRoundedRect(ctx, 180, 868, 720, 108, 24);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#fcd34d';
      ctx.font = 'bold 28px "Cairo", "Tajawal", sans-serif';
      ctx.fillText('تطبيق مُتَنَافِسُونَ — القرآن الكريم', 540, 906);

      ctx.fillStyle = '#e2e8f0';
      ctx.font = '600 23px sans-serif';
      ctx.direction = 'ltr';
      ctx.fillText('114surah.com', 540, 948);

      return new Promise((resolve) => c.toBlob(resolve, 'image/png', 0.95));
    }

    async function shareOccasionOnWhatsApp(occ) {
      const shareUrl = occ.shareUrl || 'https://114surah.com';
      const shareText = `${occ.text}\n${occ.narrator}\n${occ.sanad}\n\n${shareUrl}`;

      try {
        const blob = await generateOccasionCardBlob(occ);
        const file = blob ? new File([blob], `mutanafisun-${occ.id}.png`, { type: 'image/png' }) : null;

        if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
          await navigator.share({
            files: [file],
            title: occ.badge,
            text: shareText
          });
          return;
        }

        if (blob) {
          const a = document.createElement('a');
          a.href = URL.createObjectURL(blob);
          a.download = `mutanafisun-${occ.id}.png`;
          document.body.appendChild(a);
          a.click();
          setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
        }
        window.open(`https://wa.me/?text=${encodeURIComponent(shareText)}`, '_blank', 'noopener');
      } catch (e) {
        if (e && e.name === 'AbortError') return;
        window.open(`https://wa.me/?text=${encodeURIComponent(shareText)}`, '_blank', 'noopener');
      }
    }

    function isQuranOpen() {
      const m = document.getElementById('quranModal');
      if (!m || m.classList.contains('hidden')) return false;
      const st = getComputedStyle(m);
      return st.display !== 'none' && st.visibility !== 'hidden';
    }

    function openSurahSafely(surahNum) {
      const modal = document.getElementById('quranModal');
      if (modal && modal.classList.contains('hidden')) {
        const opener = [...document.querySelectorAll('button')].find(b =>
          /تصفح المصحف|فتح المصحف|القرآن الكريم/.test(b.innerText || '')
        );
        if (opener) opener.click();
        else if (typeof window.openQuranReader === 'function') window.openQuranReader();
        else if (typeof window.openQuranModal === 'function') window.openQuranModal();
        else modal.classList.remove('hidden');
      }

      if (!surahNum) return;

      let tries = 0;
      const timer = setInterval(() => {
        tries++;
        const sel = document.getElementById('quranReaderSurahSelect');
        const hasOpt = sel && sel.options && Array.from(sel.options).some(o => String(o.value) === String(surahNum));
        const tc = document.getElementById('quranTextContainer');
        const stillLoading = tc && (tc.innerText || '').includes('جاري تحميل الآيات');
        if (hasOpt && (!stillLoading || tries >= 12)) {
          clearInterval(timer);
          if (String(sel.value) !== String(surahNum)) {
            sel.value = String(surahNum);
            sel.dispatchEvent(new Event('change', { bubbles: true }));
          }
          const sc = document.getElementById('quranReaderContainer');
          if (sc) sc.scrollTop = 0;
        } else if (tries > 40) {
          clearInterval(timer);
        }
      }, 250);
    }

    function removeBanner() {
      stopTicker();
      document.documentElement.classList.remove('has-friday-banner');
      document.getElementById('seFridayHomeBanner')?.remove();
    }

    function renderOccasionBanner(occ, forcePreview) { /* BANNER-RESTORE-FIX-V64 */ if (occ) window.__lastOccasionBanner = occ;
      document.getElementById('seFridayBanner')?.remove();
      removeBanner();

      if (!occ) return;
      const todayKey = new Date().toISOString().slice(0, 10);
      const dismissKey = `occasion_dismissed_${occ.id}_${todayKey}`;

      if (!forcePreview) {
        /* always show again on refresh */
        if (isQuranOpen()) return;
      }

      const itemHtml =
        `<span class="se-h-text">${occ.text}</span>` +
        `<span class="se-h-sep">•</span>` +
        `<span class="se-h-narrator">${occ.narrator}</span>` +
        `<span class="se-h-sep">•</span>` +
        `<span class="se-h-sanad">${occ.sanad}</span>`;

      const el = document.createElement('div');
      el.id = 'seFridayHomeBanner';
      el.innerHTML = `
        <button type="button" class="se-fb-open">${occ.btnLabel}</button>
        <button type="button" class="se-fb-wa" title="مشاركة البطاقة عبر واتساب">واتساب</button>
        <div class="se-fb-track-wrap">
          <div class="se-fb-marquee">
            <span class="se-fb-item">${itemHtml}</span>
            <span class="se-fb-item" aria-hidden="true">${itemHtml}</span>
          </div>
        </div>
        <button type="button" class="se-fb-close" title="إخفاء مؤقت (يظهر عند التحديث)">×</button>
      `;

      el.querySelector('.se-fb-open').addEventListener('click', () => {
        removeBanner();
        openSurahSafely(occ.surah);
      });

      el.querySelector('.se-fb-wa').addEventListener('click', () => {
        shareOccasionOnWhatsApp(occ);
      });

      el.querySelector('.se-fb-close').addEventListener('click', () => {
        /* session-only close */ window.__userDismissedFridayBanner = true;
        removeBanner();
      });

      document.documentElement.classList.add('has-friday-banner');
      document.body.insertBefore(el, document.body.firstChild);

      const wrap = el.querySelector('.se-fb-track-wrap');
      const track = el.querySelector('.se-fb-marquee');
      const launchTicker = () => setTimeout(() => {
        if (document.body.contains(track)) startTicker(wrap, track);
      }, 1600);
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(launchTicker).catch(launchTicker);
      } else {
        launchTicker();
      }
    }

    function watchQuranModal() {
      const m = document.getElementById('quranModal');
      if (!m) return;
      new MutationObserver(() => {
        if (isQuranOpen()) { if (document.getElementById('seFridayHomeBanner')) removeBanner(); } else if (!window.__userDismissedFridayBanner && !document.getElementById('seFridayHomeBanner') && window.__lastOccasionBanner) { renderOccasionBanner(window.__lastOccasionBanner, false); } if (false) {
          removeBanner();
        }
      }).observe(m, { attributes: true, attributeFilter: ['class', 'style'] });
    }

    // دوال معاينة سريعة لأي مناسبة من Console
    window.previewOccasion = (id) => renderOccasionBanner(OCCASIONS[id] || OCCASIONS.friday, true);
    window.previewFridayBanner = () => renderOccasionBanner(OCCASIONS.friday, true);

    function init() {
      watchQuranModal();
      const params = new URLSearchParams(location.search);
      if (params.get('kahf') === '1' && new Date().getDay() === 5) {
        setTimeout(() => openSurahSafely(18), 350);
        return;
      }
      const DAILY_BANNER_FALLBACK = [
{id:"daily_1",btnLabel:"المصحف",surah:1,text:"قال رسول الله ﷺ: «خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ»",narrator:"عن عثمان بن عفان رضي الله عنه",sanad:"رواه البخاري (5027)"},
{id:"daily_2",btnLabel:"سورة البقرة",surah:2,text:"قال رسول الله ﷺ: «اقْرَؤُوا الْقُرْآنَ فَإِنَّهُ يَأْتِي يَوْمَ الْقِيَامَةِ شَفِيعًا لِأَصْحَابِهِ»",narrator:"عن أبي أمامة الباهلي رضي الله عنه",sanad:"رواه مسلم (804)"},
{id:"daily_3",btnLabel:"سورة يس",surah:36,text:"قال رسول الله ﷺ: «الْمَاهِرُ بِالْقُرْآنِ مَعَ السَّفَرَةِ الْكِرَامِ الْبَرَرَةِ»",narrator:"عن عائشة رضي الله عنها",sanad:"متفق عليه: البخاري (4937) ومسلم (798)"},
{id:"daily_4",btnLabel:"سورة الملك",surah:67,text:"قال رسول الله ﷺ: «تَعَاهَدُوا هَذَا الْقُرْآنَ فَوَالَّذِي نَفْسُ مُحَمَّدٍ بِيَدِهِ لَهُوَ أَشَدُّ تَفَلُّتًا مِنَ الْإِبِلِ فِي عُقُلِهَا»",narrator:"عن أبي موسى الأشعري رضي الله عنه",sanad:"متفق عليه: البخاري (5033) ومسلم (791)"},
{id:"daily_5",btnLabel:"المصحف",surah:1,text:"قال رسول الله ﷺ: «أَحَبُّ الْأَعْمَالِ إِلَى اللَّهِ أَدْوَمُهَا وَإِنْ قَلَّ»",narrator:"عن عائشة رضي الله عنها",sanad:"متفق عليه: البخاري (6464) ومسلم (783)"},
{id:"daily_6",btnLabel:"سورة الرعد",surah:13,text:"﴿أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ﴾",narrator:"سورة الرعد (الآية 28)",sanad:"القرآن الكريم"},
{id:"daily_7",btnLabel:"سورة المزمل",surah:73,text:"﴿وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا﴾",narrator:"سورة المزمل (الآية 4)",sanad:"القرآن الكريم"},
{id:"daily_8",btnLabel:"سورة الإسراء",surah:17,text:"﴿إِنَّ هَٰذَا الْقُرْآنَ يَهْدِي لِلَّتِي هِيَ أَقْوَمُ﴾",narrator:"سورة الإسراء (الآية 9)",sanad:"القرآن الكريم"},
{id:"daily_9",btnLabel:"سورة الشرح",surah:94,text:"﴿فَإِنَّ مَعَ الْعُسْرِ يُسْرًا ۝ إِنَّ مَعَ الْعُسْرِ يُسْرًا﴾",narrator:"سورة الشرح (الآية 5-6)",sanad:"القرآن الكريم"},
{id:"daily_10",btnLabel:"المصحف",surah:1,text:"قال رسول الله ﷺ: «مَنْ قَرَأَ حَرْفًا مِنْ كِتَابِ اللَّهِ فَلَهُ بِهِ حَسَنَةٌ، وَالْحَسَنَةُ بِعَشْرِ أَمْثَالِهَا»",narrator:"عن عبد الله بن مسعود رضي الله عنه",sanad:"رواه الترمذي (2910) وصححه الألباني"},
{id:"daily_11",btnLabel:"سورة العصر",surah:103,text:"قال رسول الله ﷺ: «مَنْ دَلَّ عَلَى خَيْرٍ فَلَهُ مِثْلُ أَجْرِ فَاعِلِهِ»",narrator:"عن أبي مسعود الأنصاري رضي الله عنه",sanad:"رواه مسلم (1893)"},
{id:"daily_12",btnLabel:"سورة الإخلاص",surah:112,text:"قال رسول الله ﷺ: «كَلِمَتَانِ خَفِيفَتَانِ عَلَى اللِّسَانِ، ثَقِيلَتَانِ فِي الْمِيزَانِ: سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيمِ»",narrator:"عن أبي هريرة رضي الله عنه",sanad:"متفق عليه: البخاري (6406) ومسلم (2694)"}, {id:"daily_13",btnLabel:"سورة الطلاق",surah:65,text:"﴿وَمَن يَتَّقِ اللَّهَ يَجْعَل لَّهُ مَخْرَجًا ۝ وَيَرْزُقْهُ مِنْ حَيْثُ لَا يَحْتَسِبُ﴾",narrator:"سورة الطلاق (الآية 2-3)",sanad:"القرآن الكريم"}, {id:"daily_14",btnLabel:"سورة غافر",surah:40,text:"﴿وَقَالَ رَبُّكُمُ ادْعُونِي أَسْتَجِبْ لَكُمْ﴾",narrator:"سورة غافر (الآية 60)",sanad:"القرآن الكريم"}, {id:"daily_15",btnLabel:"سورة البقرة",surah:2,text:"﴿لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا﴾",narrator:"سورة البقرة (الآية 286)",sanad:"القرآن الكريم"}, {id:"daily_16",btnLabel:"سورة طه",surah:20,text:"﴿وَقُل رَّبِّ زِدْنِي عِلْمًا﴾",narrator:"سورة طه (الآية 114)",sanad:"القرآن الكريم"}, {id:"daily_17",btnLabel:"سورة البقرة",surah:2,text:"﴿فَاذْكُرُونِي أَذْكُرْكُمْ وَاشْكُرُوا لِي وَلَا تَكْفُرُونِ﴾",narrator:"سورة البقرة (الآية 152)",sanad:"القرآن الكريم"}, {id:"daily_18",btnLabel:"سورة الأحزاب",surah:33,text:"﴿إِنَّ اللَّهَ وَمَلَائِكَتَهُ يُصَلُّونَ عَلَى النَّبِيِّ يَا أَيُّهَا الَّذِينَ آمَنُوا صَلُّوا عَلَيْهِ وَسَلِّمُوا تَسْلِيمًا﴾",narrator:"سورة الأحزاب (الآية 56)",sanad:"القرآن الكريم"}, {id:"daily_19",btnLabel:"سورة هود",surah:11,text:"﴿وَاصْبِرْ فَإِنَّ اللَّهَ لَا يُضِيعُ أَجْرَ الْمُحْسِنِينَ﴾",narrator:"سورة هود (الآية 115)",sanad:"القرآن الكريم"}, {id:"daily_20",btnLabel:"سورة الحديد",surah:57,text:"﴿وَهُوَ مَعَكُمْ أَيْنَ مَا كُنتُمْ﴾",narrator:"سورة الحديد (الآية 4)",sanad:"القرآن الكريم"}, {id:"daily_21",btnLabel:"سورة الضحى",surah:93,text:"﴿وَلَسَوْفَ يُعْطِيكَ رَبُّكَ فَتَرْضَىٰ﴾",narrator:"سورة الضحى (الآية 5)",sanad:"القرآن الكريم"}, {id:"daily_22",btnLabel:"سورة البقرة",surah:2,text:"﴿إِنَّ اللَّهَ مَعَ الصَّابِرِينَ﴾",narrator:"سورة البقرة (الآية 153)",sanad:"القرآن الكريم"}, {id:"daily_23",btnLabel:"سورة هود",surah:11,text:"﴿وَمَا تَوْفِيقِي إِلَّا بِاللَّهِ عَلَيْهِ تَوَكَّلْتُ وَإِلَيْهِ أُنِيبُ﴾",narrator:"سورة هود (الآية 88)",sanad:"القرآن الكريم"}, {id:"daily_24",btnLabel:"سورة البقرة",surah:2,text:"﴿رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ﴾",narrator:"سورة البقرة (الآية 201)",sanad:"القرآن الكريم"}, {id:"daily_25",btnLabel:"سورة طه",surah:20,text:"قال رسول الله ﷺ: «مَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا سَهَّلَ اللَّهُ لَهُ بِهِ طَرِيقًا إِلَى الْجَنَّةِ»",narrator:"عن أبي هريرة رضي الله عنه",sanad:"رواه مسلم (2699)"}, {id:"daily_26",btnLabel:"المصحف",surah:1,text:"قال رسول الله ﷺ: «إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى»",narrator:"عن عمر بن الخطاب رضي الله عنه",sanad:"متفق عليه: البخاري (1) ومسلم (1907)"}, {id:"daily_27",btnLabel:"سورة الأحزاب",surah:33,text:"قال رسول الله ﷺ: «مَنْ صَلَّى عَلَيَّ صَلَاةً صَلَّى اللَّهُ عَلَيْهِ بِهَا عَشْرًا»",narrator:"عن أبي هريرة رضي الله عنه",sanad:"رواه مسلم (408)"}, {id:"daily_28",btnLabel:"المصحف",surah:1,text:"قال رسول الله ﷺ: «إِنَّ اللَّهَ يَرْفَعُ بِهَذَا الْكِتَابِ أَقْوَامًا، وَيَضَعُ بِهِ آخَرِينَ»",narrator:"عن عمر بن الخطاب رضي الله عنه",sanad:"رواه مسلم (817)"}, {id:"daily_29",btnLabel:"سورة الكهف",surah:18,text:"قال رسول الله ﷺ: «مَا اجْتَمَعَ قَوْمٌ فِي بَيْتٍ مِنْ بُيُوتِ اللَّهِ، يَتْلُونَ كِتَابَ اللَّهِ، وَيَتَدَارَسُونَهُ بَيْنَهُمْ، إِلَّا نَزَلَتْ عَلَيْهِمُ السَّكِينَةُ، وَغَشِيَتْهُمُ الرَّحْمَةُ»",narrator:"عن أبي هريرة رضي الله عنه",sanad:"رواه مسلم (2699)"}, {id:"daily_30",btnLabel:"سورة الحجرات",surah:49,text:"قال رسول الله ﷺ: «لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لِأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ»",narrator:"عن أنس بن مالك رضي الله عنه",sanad:"متفق عليه: البخاري (13) ومسلم (45)"}
];
function pickDailyBanner(){const now=new Date();const start=new Date(now.getFullYear(),0,0);const doy=Math.floor((now-start)/86400000);return DAILY_BANNER_FALLBACK[doy%DAILY_BANNER_FALLBACK.length];}
setTimeout(() => renderOccasionBanner(detectTodayOccasion() || pickDailyBanner(), false), 600);
    }

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', init);
    } else {
      init();
    }
  })();
