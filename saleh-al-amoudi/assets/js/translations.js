const translations = {
            ar: {
                appTitle: "مُتَنَافِسُونَ", appBadge: "القرآن الكريم", appSubtitle: "متابعة الحفظ والمراجعة باحترافية عالية", labelReader: "القارئ:", placeholderReader: "اكتب اسمك هنا...",
                btnOpenQuran: "تصفح المصحف", modalQuranTitle: "المصحف الشريف (المقروء والمسموع والتفسير)", btnQuranClose: "إغلاق ✕", btnZoomIn: "تكبير الخط", btnZoomOut: "تصغير الخط", btnBookmark: "إضافة/إزالة علامة توقف", btnGoBookmark: "🔖 علامتي", noBookmarkMsg: "لا توجد علامة توقف محفوظة حالياً.",
                btnSearchToggle: "🔍 بحث", searchPlaceholder: "اكتب كلمة أو جزء من آية للبحث (بدون تشكيل)...", btnSearch: "ابحث", searchLoading: "جاري البحث...", searchNoResults: "لا توجد نتائج مطابقة.", searchError: "حدث خطأ في البحث. حاول مرة أخرى.", searchResultCount: "تم العثور على {count} نتيجة",
                btnSave: "حفظ / استرداد", btnPrint: "تقرير PDF", btnExport: "تصدير", btnImport: "استيراد", btnReset: "إعادة ضبط", 
                trackTitle: "🎯 مسارات الختمات الثلاث (حفظ، ومراجعة، وشاملة)", trackSubtitle: "متابعة دقيقة ومفتوحة بلا حدود لكل مسار قرآني على حدة",
                streakLabel: "أيام الاستمرارية النشطة:", streakDays: "أيام",
                badgeHifzTitle: "⭐ ختمة الحفظ", badgeMurWerdTitle: "🔄 ختمة المراجعة", badgeTotalTitle: "👑 الختمة الشاملة (كلاهما)", badgeKhatmatSuffix: "ختمة", ayahSuffix: "آية",
                statTitleHifz: "آيات الحفظ", statTitleMurajaah: "آيات المراجعة",
                statTitlePages: "الصفحات المقدرة", statTitleHifzCount: "سجلات الحفظ",
                statTitleLetters: "الحروف المقروءة", statTitleRewards: "الحسنات (×10)",
                formTitle: "تسجيل إنجاز جديد", labelDate: "التاريخ", labelType: "نوع الإنجاز", labelSurah: "اسم السورة", labelFrom: "من آية", labelTo: "إلى آية",
                btnAdd: "إضافة الإنجاز", btnUpdate: "تحديث الإنجاز", optReview: "مراجعة", optHifz: "حفظ",
                chartTitleReview: "المراجعة (تكرار السور)", chartTitleHifz: "الحفظ عبر الأيام", chartKhatmPulse: "⭐ مبروك ختم السورة!",
                tableTitle: "سجل الإنجازات اليومية", thDate: "التاريخ", thType: "نوع الإنجاز", thSurah: "اسم السورة", thFrom: "من آية", thTo: "إلى آية",
                thCount: "عدد الآيات", thPages: "الصفحات المقدرة", thAction: "إجراء", btnDelete: "حذف", btnEdit: "تعديل",
                noEntries: "لا توجد سجلات مضافة حتى الآن", welcomeCard: "أهلاً بك يا قارئ القرآن! قم بتسجيل إنجازاتك للسور ليقوم النظام بحسابها وعرض بطاقاتك التفاعلية هنا!",
                themeSystem: "🌓 النظام", themeDark: "🌙 داكن", themeLight: "☀️ فاتح",
                bannerHadith: "حديث الأجر: \"من قرأ حرفاً من كتاب الله فله به حسنة، والحسنة بعشر أمثالها...\"", btnHadithModal: "التنبيه الشرعي والحسبة البشرية ℹ️",
                modalHeaderTitle: "📖 إضاءة شرعية وتنبيه الحسبة البشرية", modalHadithRef: "عن عبد الله بن مسعود رضي الله عنه — رواه الترمذي",
                modalHadithBody: "«مَنْ قَرَأَ حَرْفًا مِنْ كِتَابِ اللَّهِ فَلَهُ بِهِ حَسَنَةٌ، وَالْحَسَنَةُ بِعَشْرِ أَمْثَالِهَا، لَا أَقُولُ الم حَرْفٌ، وَلَكِنْ أَلِفٌ حَرْفٌ وَلَامٌ حَرْفٌ وَمِيمٌ حَرْفٌ»",
                modalNoticeTitle: "⚖️ تنبيه إيماني:", modalNoticeBody: "هذه الحسبة هي تقدير بشري مبني على إحصائيات الحروف بهدف تحفيز الهمة. والأجر الحقيقي عند الله أعظم وأوسع!", modalCloseBtn: "فهمت، جزاكم الله خيراً",
                cardTimes: "التكرار", cardTimesSuffix: "مرات", cardTotalVerses: "إجمالي الآيات", chartReviewLabel: "تكرار السور", chartHifzLabel: "حجم الحفظ اليومي (عدد الآيات)", statusIdle: "فارغ",
                khatmahExceeded: "👑 إنجاز عظيم! لقد أتممت ختمة كاملة وزيادة في مراجعة هذه السورة!",
                filterSearchPlaceholder: "بحث بالتاريخ أو السورة...", filterAllTypes: "كل الأنواع", filterHifz: "حفظ", filterReview: "مراجعة",
                badge1Title: "قارئ الهمة", badge1Desc: "سجل إنجاز", badge2Title: "حافظ السور", badge2Desc: "سورة مكتملة", badge3Title: "مكثر التلاوة", badge3Desc: "آية مسجلة", badge4Title: "سفير الخير", badge4Desc: "تطبيق مُتَنَافِسُونَ المعتمد",
                footerTextMain: "مُتَنَافِسُونَ • خدمة القرآن الكريم © 2026", footerTextSub: "تطبيق خالص لوجه الله تعالى لمتابعة الحفظ والمراجعة", footerContactText: "للتواصل والملاحظات 00966540220220", entriesCountFormat: "من {total} سجلات",
                quranLoading: "جاري تحميل الآيات والصوتيات والتفسير...", quranError: "تعذر تحميل المصحف. تأكد من اتصالك بالإنترنت.",
                optTafsirNone: "بدون تفسير", optTafsirMuyassar: "التفسير الميسر", optTafsirJalalayn: "تفسير الجلالين",
                lblMakki: "مكية", lblMadani: "مدنية", lblAboutSurah: "بين يدي السورة", lblSurahVirtue: "فضل السورة", lblPagesCount: "صفحة",
                quickLogTitle: "تسجيل سريع:", btnQuickSave: "حفظ الإنجاز 💾", quickSaveSuccess: "تم الحفظ ✅", errEnterAyahs: "الرجاء إدخال أرقام الآيات بشكل صحيح.",
                btnShare: "مشاركة الإنجاز", shareText: "مبارك لك هذا الإنجاز المبارك! 🌷\n\n«اقرأ وارتقِ، ورتل كما كنت ترتل في الدنيا، فإن منزلتك عند آخر آية تقرؤها»\n\nبورك جهدك، ونسأل الله أن يجعل القرآن ربيع قلوبنا.\n\n(مشاركة من لوحة #مُتَنَافِسُونَ)"
            }
        };

        const surahsData = [
            {name: "الفاتحة", total: 7, letters: 139, type: "مكية", pages: 1, desc: "أعظم سورة في القرآن، تسمى أم الكتاب والسبع المثاني، ومحورها تحقيق العبودية الخالصة لله تعالى.", hadith: "«والذي نفسي بيده لم ينزل في التوراة ولا في الإنجيل ولا في الزبور ولا في الفرقان مثلها»", hadithSource: "عن أبي هريرة رضي الله عنه — رواه الترمذي"}, 
            {name: "البقرة", total: 286, letters: 25500, type: "مدنية", pages: 48, desc: "أطول سور القرآن، ومحورها إعداد الأمة المسلمة لعمارة الأرض وإقامة منهج الله، وبيان أقسام الناس.", hadith: "«اقرءوا سورة البقرة، فإن أخذها بركة، وتركها حسرة، ولا تستطيعها البطلة (السحرة)»", hadithSource: "عن أبي أمامة الباهلي رضي الله عنه — رواه مسلم"}, 
            {name: "آل عمران", total: 200, letters: 14580, type: "مدنية", pages: 27, desc: "تثبيت المؤمنين على الحق بعد انتصارهم أو انكسارهم، وتوضيح العقيدة في مواجهة الشبهات.", hadith: "تسمى هي والبقرة بالزهراوين: «اقرءوا الزهراوين: البقرة، وسورة آل عمران، فإنهما تأتيان يوم القيامة كأنهما غمامتان...»", hadithSource: "عن أبي أمامة الباهلي رضي الله عنه — رواه مسلم"}, 
            {name: "النساء", total: 176, letters: 16030, type: "مدنية", pages: 29, desc: "محورها العدل والرحمة، خاصة مع الضعفاء كالنساء واليتامى، وتنظيم أحكام المواريث والأسرة.", hadith: ""},
            {name: "المائدة", total: 120, letters: 11933, type: "مدنية", pages: 21, desc: "محورها الوفاء بالعقود والعهود، وبيان الحلال والحرام في المطاعم والذبائح.", hadith: ""}, 
            {name: "الأنعام", total: 165, letters: 12530, type: "مكية", pages: 23, desc: "محورها التوحيد الخالص، ومحاجة المشركين في نقض عقائدهم الباطلة.", hadith: ""}, 
            {name: "الأعراف", total: 206, letters: 14050, type: "مكية", pages: 26, desc: "بيان الصراع المستمر بين الحق والباطل من خلال قصص الأنبياء مع أقوامهم.", hadith: ""}, 
            {name: "الأنفال", total: 75, letters: 5288, type: "مدنية", pages: 10, desc: "نزلت في غزوة بدر، ومحورها قوانين النصر والهزيمة، وأحكام الغنائم والجهاد.", hadith: ""},
            {name: "التوبة", total: 129, letters: 10854, type: "مدنية", pages: 21, desc: "السورة الوحيدة التي لا تبدأ بالبسملة، تفضح المنافقين وتبين أحكام المعاهدات مع المشركين.", hadith: ""}, 
            {name: "يونس", total: 109, letters: 7590, type: "مكية", pages: 13, desc: "تتحدث عن أصول العقيدة والإيمان بالقضاء والقدر، وفيها قصة نجاة قوم يونس حين آمنوا.", hadith: ""}, 
            {name: "هود", total: 123, letters: 7859, type: "مكية", pages: 13, desc: "تثبيت فؤاد النبي ﷺ بذكر قصص إهلاك المكذبين، ومحورها الاستقامة على أمر الله.", hadith: "قال أبو بكر الصديق رضي الله عنه: يا رسول الله قد شبت! قال ﷺ: «شيبتني هود وأخواتها»", hadithSource: "عن ابن عباس رضي الله عنهما — رواه الترمذي"}, 
            {name: "يوسف", total: 111, letters: 7277, type: "مكية", pages: 13, desc: "قصة النبي يوسف كاملة، ومحورها الثقة في تدبير الله ولطفه الخفي في أحلك الظروف.", hadith: ""},
            {name: "الرعد", total: 43, letters: 3450, type: "مدنية", pages: 6, desc: "إثبات وحدانية الله وكمال قدرته من خلال الظواهر الكونية كالرعد، وأن الحق منتصر وإن طال الزمن.", hadith: ""}, 
            {name: "إبراهيم", total: 52, letters: 3465, type: "مكية", pages: 7, desc: "بيان مهمة الرسل في إخراج الناس من الظلمات إلى النور، وعاقبة الشكر والكفر.", hadith: ""}, 
            {name: "الحجر", total: 99, letters: 2760, type: "مكية", pages: 5, desc: "حفظ الله للقرآن والدين، وتسلية النبي ﷺ مما يلاقيه من استهزاء المشركين.", hadith: ""}, 
            {name: "النحل", total: 128, letters: 7600, type: "مكية", pages: 15, desc: "تسمى سورة النعم، وتستعرض نعم الله الظاهرة والباطنة لتوجيه القلوب لشكره وحده.", hadith: ""},
            {name: "الإسراء", total: 111, letters: 6460, type: "مكية", pages: 12, desc: "تسمى سورة بني إسرائيل، ومحورها قيمة المسجد الأقصى، وقواعد الأخلاق في الإسلام.", hadith: ""}, 
            {name: "الكهف", total: 110, letters: 6425, type: "مكية", pages: 11, desc: "نور بين الجمعتين، ومحورها العصمة من الفتن الأربع: (الدين، المال، العلم، السلطة).", hadith: "«من حفظ عشر آيات من أول سورة الكهف عُصم من الدجال»", hadithSource: "عن أبي الدرداء رضي الله عنه — رواه مسلم"}, 
            {name: "مريم", total: 98, letters: 3840, type: "مكية", pages: 7, desc: "إثبات رحمة الله بعباده من خلال قصة زكريا ويحيى وعيسى وأمه مريم عليهم السلام.", hadith: ""}, 
            {name: "طه", total: 135, letters: 5395, type: "مكية", pages: 10, desc: "طمأنة النبي ﷺ بأن القرآن ليس للشقاء، مع تفصيل قصة موسى عليه السلام.", hadith: ""},
            {name: "الأنبياء", total: 112, letters: 4890, type: "مكية", pages: 10, desc: "استعراض سريع لقصص الأنبياء لبيان وحدة رسالتهم وأنهم بشر يبتلون ويصبرون.", hadith: ""}, 
            {name: "الحج", total: 78, letters: 5174, type: "مدنية", pages: 10, desc: "تتحدث عن أهوال يوم القيامة، وأحكام الحج، وهي السورة الوحيدة التي سُميت بركن من أركان الإسلام.", hadith: ""}, 
            {name: "المؤمنون", total: 118, letters: 4802, type: "مكية", pages: 8, desc: "بيان صفات المؤمنين المفلحين، ومراحل خلق الإنسان كدليل على البعث.", hadith: ""}, 
            {name: "النور", total: 64, letters: 5680, type: "مدنية", pages: 10, desc: "محورها حماية المجتمع من الانحلال الأخلاقي، وأحكام الاستئذان وغض البصر وحفظ الفروج.", hadith: ""},
            {name: "الفرقان", total: 77, letters: 3733, type: "مكية", pages: 6, desc: "إثبات صدق القرآن ورسالة النبي ﷺ، وتختتم بصفات (عباد الرحمن).", hadith: ""}, 
            {name: "الشعراء", total: 227, letters: 5542, type: "مكية", pages: 9, desc: "تسالي للنبي ﷺ بذكر مواقف الأنبياء مع أقوامهم المكذبين، وبيان خطر الكلمة.", hadith: ""}, 
            {name: "النمل", total: 93, letters: 4799, type: "مكية", pages: 8, desc: "تتجلى فيها عظمة الله وقدرته، وتتضمن قصة سليمان عليه السلام مع ملكة سبأ.", hadith: ""}, 
            {name: "القصص", total: 88, letters: 5802, type: "مكية", pages: 11, desc: "تفصيل قصة موسى عليه السلام من ولادته حتى رسالته، لتبين كيف يصنع الله التمكين لعباده.", hadith: ""},
            {name: "العنكبوت", total: 69, letters: 4280, type: "مكية", pages: 7, desc: "محورها الابتلاء والفتن، وأن الإيمان ليس مجرد ادعاء بل امتحان يتميز فيه الصادق من الكاذب.", hadith: ""}, 
            {name: "الروم", total: 60, letters: 3530, type: "مكية", pages: 6, desc: "تبدأ بنبوءة انتصار الروم، وتربط بين سنن الله في التاريخ وسننه في الكون.", hadith: ""}, 
            {name: "لقمان", total: 34, letters: 2110, type: "مكية", pages: 4, desc: "تركز على أصول التربية الإسلامية والحكمة من خلال وصايا لقمان لابنه.", hadith: ""}, 
            {name: "السجدة", total: 30, letters: 1533, type: "مكية", pages: 3, desc: "إثبات البعث والجزاء، وفيها سجدة تلاوة يسن قراءتها في فجر الجمعة.", hadith: "كان النبي ﷺ يقرأ في فجر الجمعة بـ (الم تنزيل السجدة) و(هل أتى على الإنسان)", hadithSource: "عن أبي هريرة رضي الله عنه — متفق عليه (البخاري ومسلم)"},
            {name: "الأحزاب", total: 73, letters: 5727, type: "مدنية", pages: 9, desc: "تنظيم شؤون المجتمع الإسلامي وحماية جناب النبي ﷺ وأهل بيته من المنافقين والشائعات.", hadith: ""}, 
            {name: "سبأ", total: 54, letters: 3515, type: "مكية", pages: 6, desc: "تستعرض مصير الشاكرين (داود وسليمان) ومصير الجاحدين (قوم سبأ).", hadith: ""}, 
            {name: "فاطر", total: 45, letters: 3130, type: "مكية", pages: 5, desc: "إثبات قدرة الله المطلقة في خلق الكون وتفرده بالخلق والرزق.", hadith: ""}, 
            {name: "يس", total: 83, letters: 3000, type: "مكية", pages: 6, desc: "تركز على البعث والنشور وإثبات الوحي، وتتضمن قصة أصحاب القرية.", hadith: "ورد في فضلها أثر: «إن لكل شيء قلباً وقلب القرآن يس» (مما اشتهر في الفضائل مع ضعف إسناده عند المحدّثين)", hadithSource: "أخرجه الترمذي والدارمي (ضعيف الإسناد)"},
            {name: "الصافات", total: 182, letters: 3825, type: "مكية", pages: 7, desc: "إثبات وحدانية الله وتنزيهه، وذكر قصص الأنبياء وتسليمهم المطلق لله كقصة ذبح إسماعيل.", hadith: ""}, 
            {name: "ص", total: 88, letters: 3037, type: "مكية", pages: 5, desc: "تتحدث عن الخصومة بين الحق والباطل، وصبر الأنبياء (داود، سليمان، أيوب) على الابتلاء.", hadith: ""}, 
            {name: "الزمر", total: 75, letters: 4768, type: "مكية", pages: 8, desc: "تسمى سورة الغرف، ومحورها إخلاص العبادة لله وحده، وسوق الناس يوم القيامة زُمراً.", hadith: ""}, 
            {name: "غافر", total: 85, letters: 4960, type: "مكية", pages: 9, desc: "أولى سور الحواميم، تركز على قضية الإيمان وكيف دافع مؤمن آل فرعون عن موسى.", hadith: ""},
            {name: "فصلت", total: 54, letters: 3350, type: "مكية", pages: 6, desc: "تفصيل آيات الله في الكون، وموقف المشركين المعاند للقرآن، وبيان ثواب المستقمين.", hadith: ""}, 
            {name: "الشورى", total: 53, letters: 3590, type: "مكية", pages: 6, desc: "بيان وحدة الوحي والرسالة، ومحورها أن الشورى صفة أصيلة في المجتمع المؤمن.", hadith: ""}, 
            {name: "الزخرف", total: 89, letters: 3820, type: "مكية", pages: 7, desc: "إبطال مقاييس المشركين المادية للقيم، وأن متاع الدنيا (الزخرف) زائل ولا قيمة له عند الله.", hadith: ""}, 
            {name: "الدخان", total: 59, letters: 1431, type: "مكية", pages: 3, desc: "إنذار المشركين بعذاب الله، وتأكيد وقوع البعث والجزاء في يوم الفصل.", hadith: ""},
            {name: "الجاثية", total: 37, letters: 1488, type: "مكية", pages: 4, desc: "تتحدث عن آيات الله في الكون، وتصور حال الأمم يوم القيامة وهي جاثية على ركبها من الخوف.", hadith: ""}, 
            {name: "الأحقاف", total: 35, letters: 2598, type: "مكية", pages: 4, desc: "آخر الحواميم، فيها إنذار للمشركين بهلاك قوم عاد في الأحقاف، وتوجيه لبر الوالدين.", hadith: ""}, 
            {name: "محمد", total: 38, letters: 1386, type: "مدنية", pages: 4, desc: "تسمى سورة القتال، وتؤسس لأحكام الجهاد ومواجهة أعداء الإسلام.", hadith: ""}, 
            {name: "الفتح", total: 29, letters: 1572, type: "مدنية", pages: 4, desc: "نزلت مبشرة بصلح الحديبية وفتح مكة، ومحورها رضوان الله على الصحابة المبايعين.", hadith: "«لقد أُنزلت علي الليلة سورة لهي أحب إلي مما طلعت عليه الشمس» ثم قرأ: ﴿إنا فتحنا لك فتحاً مبيناً﴾", hadithSource: "عن عمر بن الخطاب رضي الله عنه — رواه البخاري"},
            {name: "الحجرات", total: 18, letters: 1125, type: "مدنية", pages: 2, desc: "سورة الآداب والأخلاق؛ تنظم علاقة المجتمع مع النبي ﷺ ومع بعضهم البعض.", hadith: ""}, 
            {name: "ق", total: 45, letters: 1445, type: "مكية", pages: 3, desc: "تركز على قضية الموت والبعث وأهوال القيامة بشدة وعمق، لتوقظ القلوب الغافلة.", hadith: "كان النبي ﷺ يقرأ بـ ﴿ق والقرآن المجيد﴾ على المنبر في كل جمعة", hadithSource: "عن أم هشام بنت حارثة رضي الله عنها — رواه مسلم"}, 
            {name: "الذاريات", total: 60, letters: 1265, type: "مكية", pages: 3, desc: "تبدأ بالقسم بالرياح، ومحورها أن الرزق بيد الله، وأن الغاية من خلق الجن والإنس هي العبادة.", hadith: ""}, 
            {name: "الطور", total: 49, letters: 1125, type: "مكية", pages: 3, desc: "إثبات وقوع العذاب للمكذبين بالقسم بالطور، وبيان نعيم المتقين، وتفنيد شبهات المنكرين.", hadith: ""},
            {name: "النجم", total: 62, letters: 1400, type: "مكية", pages: 3, desc: "تتحدث عن صدق الوحي ورحلة الإسراء والمعراج، وتصحيح تصورات المشركين الخاطئة.", hadith: ""}, 
            {name: "القمر", total: 55, letters: 1262, type: "مكية", pages: 3, desc: "تبدأ بحادثة انشقاق القمر، وتستعرض مصارع المكذبين بصيغة إنذار شديدة ومتكررة.", hadith: ""}, 
            {name: "الرحمن", total: 78, letters: 1621, type: "مدنية", pages: 3, desc: "عروس القرآن، تذكّر الإنس والجن بنعم الله الكونية، ووصف بديع لنعيم الجنان.", hadith: "سورة النعم والآلاء؛ يُستحب قراءتها بتدبر لتذكير النفس بنعم الله الظاهرة والباطنة وعظيم آلائه في الدنيا والآخرة", hadithSource: "مأثور في فضائل السور — تفسير ابن كثير والقرطبي"}, 
            {name: "الواقعة", total: 96, letters: 1782, type: "مكية", pages: 3, desc: "تفصيل أحوال الناس يوم القيامة إلى ثلاثة أصناف: السابقون، وأصحاب اليمين، وأصحاب الشمال.", hadith: ""},
            {name: "الحديد", total: 29, letters: 2150, type: "مدنية", pages: 4, desc: "تحفيز المؤمنين على الإنفاق في سبيل الله والإيمان، وبيان حقيقة الدنيا وأنها متاع الغرور.", hadith: ""}, 
            {name: "المجادلة", total: 22, letters: 1792, type: "مدنية", pages: 3, desc: "نزلت في خولة بنت ثعلبة، تبين إحاطة علم الله بكل شيء، وتنهى عن التناجي بالإثم.", hadith: ""}, 
            {name: "الحشر", total: 24, letters: 1913, type: "مدنية", pages: 3, desc: "تتحدث عن إجلاء يهود بني النضير، وتختتم بأسماء الله الحسنى العظيمة.", hadith: ""}, 
            {name: "الممتحنة", total: 13, letters: 1250, type: "مدنية", pages: 3, desc: "تحدد ضوابط الولاء والبراء، وأحكام التعامل مع المشركين المهاجرات.", hadith: ""},
            {name: "الصف", total: 14, letters: 780, type: "مدنية", pages: 2, desc: "تحث على مطابقة القول للعمل، والدعوة للجهاد والتضحية نصرة لدين الله.", hadith: ""}, 
            {name: "الجمعة", total: 11, letters: 615, type: "مدنية", pages: 2, desc: "بيان فضل الله في بعثة النبي ﷺ، والتحذير من التشبه باليهود، وأحكام صلاة الجمعة.", hadith: ""}, 
            {name: "المنافقون", total: 11, letters: 775, type: "مدنية", pages: 2, desc: "تفضح صفات المنافقين وحقيقتهم، وتحذر المؤمنين من الانشغال بالأموال والأولاد عن ذكر الله.", hadith: ""}, 
            {name: "التغابن", total: 18, letters: 1070, type: "مدنية", pages: 2, desc: "بيان أن يوم القيامة هو يوم التغابن الحقيقي، والتحذير من فتنة الأزواج والأولاد.", hadith: ""}, 
            {name: "الطلاق", total: 12, letters: 1060, type: "مدنية", pages: 2, desc: "توضح أحكام الطلاق والعدة، وتبرز أهمية تقوى الله في حل المشكلات الأسرية للخروج من الضيق.", hadith: ""}, 
            {name: "التحريم", total: 12, letters: 1130, type: "مدنية", pages: 2, desc: "معالجة بعض القضايا في بيت النبوة، وضرب أمثلة للمؤمنين (امرأة فرعون ومريم) وللكافرين.", hadith: ""}, 
            {name: "الملك", total: 30, letters: 1300, type: "مكية", pages: 2, desc: "تسمى المانعة والمنجية، وتتحدث عن عظمة الله وقدرته المطلقة في الكون.", hadith: "«إن سورة من القرآن ثلاثون آية شفعت لرجل حتى غفر له، وهي سورة تبارك الذي بيده الملك»", hadithSource: "عن أبي هريرة رضي الله عنه — رواه الترمذي وأبو داود"}, 
            {name: "القلم", total: 52, letters: 1256, type: "مكية", pages: 2, desc: "تثبيت النبي ﷺ والدفاع عنه، وضرب المثل بأصحاب الجنة الذين بخلوا فاحترقت حديقتهم.", hadith: ""},
            {name: "الحاقة", total: 52, letters: 1130, type: "مكية", pages: 2, desc: "بيان يقين وقوع يوم القيامة، ووصف مشاهد أخذ الكتاب باليمين والشمال.", hadith: ""}, 
            {name: "المعارج", total: 44, letters: 955, type: "مكية", pages: 2, desc: "وصف يوم القيامة وعذابه، وبيان طبيعة الإنسان الهلوعة باستثناء المصلين المحافظين.", hadith: ""}, 
            {name: "نوح", total: 28, letters: 950, type: "مكية", pages: 2, desc: "تعرض تجربة النبي نوح عليه السلام في الدعوة المستمرة لقومه، وعاقبة الاستكبار.", hadith: ""}, 
            {name: "الجن", total: 28, letters: 1100, type: "مكية", pages: 2, desc: "بيان إيمان نفر من الجن بالقرآن، وإثبات أن رسالة الإسلام تعم الإنس والجن.", hadith: ""},
            {name: "المزمل", total: 20, letters: 853, type: "مكية", pages: 2, desc: "توجيه النبي ﷺ لقيام الليل وتلاوة القرآن للاستعانة بهما على تحمل أعباء الدعوة.", hadith: ""}, 
            {name: "المدثر", total: 56, letters: 1013, type: "مكية", pages: 2, desc: "أمر النبي ﷺ ببدء الدعوة والإنذار، وبيان وعيد الله للمكذبين المستكبرين كالوليد بن المغيرة.", hadith: ""}, 
            {name: "القيامة", total: 40, letters: 652, type: "مكية", pages: 2, desc: "تأكيد البعث ووصف لحظة الاحتضار، وبيان انقسام الوجوه يوم القيامة إلى ناضرة وباسرة.", hadith: ""}, 
            {name: "الإنسان", total: 31, letters: 1035, type: "مدنية", pages: 2, desc: "تذكر بنشأة الإنسان وتخييره، وتصف نعيم أهل الجنة جزاء صبرهم وإطعامهم الطعام.", hadith: ""},
            {name: "المرسلات", total: 50, letters: 816, type: "مكية", pages: 2, desc: "إنذار المكذبين بيوم الفصل، وتكرار آية (ويل يومئذ للمكذبين) لترسيخ الرهبة.", hadith: ""}, 
            {name: "النبأ", total: 40, letters: 776, type: "مكية", pages: 2, desc: "إثبات البعث من خلال مشاهد الكون العظيمة، ووصف مشاهد يوم الفصل بدقة.", hadith: ""}, 
            {name: "النازعات", total: 46, letters: 755, type: "مكية", pages: 2, desc: "تبدأ بقسم الملائكة، وتذكر قصة موسى مع فرعون كعبرة، وتصف أهوال الطامة الكبرى.", hadith: ""}, 
            {name: "عبس", total: 42, letters: 533, type: "مكية", pages: 1, desc: "عتاب إلهي رقيق للنبي ﷺ بسبب ابن أم مكتوم، وتأكيد على أن مقياس الكرامة هو التقوى.", hadith: ""},
            {name: "التكوير", total: 29, letters: 534, type: "مكية", pages: 1, desc: "تصوير انقلاب أحوال الكون يوم القيامة بأسلوب مؤثر، وبيان صدق الوحي وسلامة القرآن.", hadith: "«من سره أن ينظر إلى يوم القيامة كأنه رأي عين فليقرأ: إذا الشمس كورت، وإذا السماء انفطرت، وإذا السماء انشقت»", hadithSource: "عن عبد الله بن عمر رضي الله عنهما — رواه الترمذي"}, 
            {name: "الانفطار", total: 19, letters: 330, type: "مكية", pages: 1, desc: "وصف الانقلاب الكوني، وعتاب للإنسان على اغتراره بربه الكريم الذي خلقه فسواه.", hadith: ""}, 
            {name: "المطففين", total: 36, letters: 830, type: "مكية", pages: 1, desc: "التحذير من التلاعب بالمكاييل والموازين، وبيان كتاب الفجار في سجين وكتاب الأبرار في عليين.", hadith: ""}, 
            {name: "الانشقاق", total: 25, letters: 437, type: "مكية", pages: 1, desc: "تؤكد خضوع الكون لأمر الله بالانشقاق، وحتمية كدح الإنسان ورجوعه لربه، وفيها سجدة تلاوة.", hadith: ""},
            {name: "البروج", total: 22, letters: 458, type: "مكية", pages: 1, desc: "تخليد قصة أصحاب الأخدود كنموذج للثبات على العقيدة رغم التعذيب، وبيان بطش الله.", hadith: ""}, 
            {name: "الطارق", total: 17, letters: 249, type: "مكية", pages: 1, desc: "القسم بالنجوم على أن لكل إنسان حافظاً، والتذكير بأصل الخلقة لإثبات قدرة الله على البعث.", hadith: ""}, 
            {name: "الأعلى", total: 19, letters: 291, type: "مكية", pages: 1, desc: "تسبيح الله الأعلى، وبيان تيسير القرآن للنبي، والتذكير بأن الآخرة خير وأبقى.", hadith: "كان رسول الله ﷺ يقرأ في العيدين وفي الجمعة بـ ﴿سبح اسم ربك الأعلى﴾ و﴿هل أتاك حديث الغاشية﴾", hadithSource: "عن النعمان بن بشير رضي الله عنه — رواه مسلم"}, 
            {name: "الغاشية", total: 26, letters: 382, type: "مكية", pages: 1, desc: "تقسيم الناس يوم القيامة إلى وجوه خاشعة معذبة، ووجوه ناعمة منعمة، والتفكر في المخلوقات.", hadith: ""},
            {name: "الفجر", total: 30, letters: 579, type: "مكية", pages: 1, desc: "تذكر هلاك الطغاة (عاد وثمود وفرعون)، وتصور طبيعة الإنسان في الابتلاء بالخير والشر.", hadith: ""}, 
            {name: "البلد", total: 20, letters: 335, type: "مكية", pages: 1, desc: "بيان أن الإنسان خلق في كبد ومكابدة، وتوجيهه لاقتحام العقبة بالإحسان إلى الضعفاء.", hadith: ""}, 
            {name: "الشمس", total: 15, letters: 254, type: "مكية", pages: 1, desc: "أكثر سورة جمعت أقساماً متتالية في بدايتها، ومحورها فلاح من زكى نفسه وخيبة من دساها.", hadith: ""}, 
            {name: "الليل", total: 21, letters: 312, type: "مكية", pages: 1, desc: "بيان اختلاف سعي الناس بين معطٍ ومتقٍ، وبخيل مستغنٍ، والجزاء المترتب على ذلك.", hadith: ""},
            {name: "الضحى", total: 11, letters: 195, type: "مكية", pages: 1, desc: "تسلية للنبي ﷺ بعد فتور الوحي، وتذكير بنعم الله عليه لرعايتها وشكرها.", hadith: ""}, 
            {name: "الشرح", total: 8, letters: 103, type: "مكية", pages: 1, desc: "بيان فضل الله على نبيه بشرح صدره ورفع ذكره، وأن مع العسر يسراً.", hadith: ""}, 
            {name: "التين", total: 8, letters: 156, type: "مكية", pages: 1, desc: "تكريم الله للإنسان بخلقه في أحسن تقويم، وبيان انحطاطه إذا تجرد من الإيمان.", hadith: ""}, 
            {name: "العلق", total: 19, letters: 280, type: "مكية", pages: 1, desc: "أول ما نزل من القرآن، تدعو للعلم والقراءة، وتحذر من طغيان الإنسان المستغني.", hadith: ""},
            {name: "القدر", total: 5, letters: 113, type: "مكية", pages: 1, desc: "بيان عظمة الليلة التي نزل فيها القرآن، وفضلها الذي يفوق ألف شهر.", hadith: ""}, 
            {name: "البينة", total: 8, letters: 397, type: "مدنية", pages: 1, desc: "تأكيد أن رسالة النبي ﷺ هي البينة الواضحة، ومصير من يكفر ومن يؤمن بها.", hadith: ""}, 
            {name: "الزلزلة", total: 8, letters: 150, type: "مدنية", pages: 1, desc: "وصف زلزال يوم القيامة، ودقة الحساب الإلهي على مثاقيل الذر من الخير والشر.", hadith: ""}, 
            {name: "العاديات", total: 11, letters: 164, type: "مكية", pages: 1, desc: "القسم بالخيل لتصوير جحود الإنسان لربه، وشدة حبه للمال، والتذكير بالبعث.", hadith: ""},
            {name: "القارعة", total: 11, letters: 153, type: "مكية", pages: 1, desc: "قرع القلوب بأهوال يوم القيامة، وانقسام الناس حسب ثقل موازينهم أو خفتها.", hadith: ""}, 
            {name: "التكاثر", total: 8, letters: 122, type: "مكية", pages: 1, desc: "التحذير من الانشغال بجمع حطام الدنيا والتفاخر بها حتى الموت، ومساءلة الإنسان عن النعيم.", hadith: ""}, 
            {name: "العصر", total: 3, letters: 68, type: "مكية", pages: 1, desc: "تلخص أسباب النجاة من الخسران في أربعة: الإيمان، والعمل الصالح، والتواصي بالحق، والصبر.", hadith: "«لو ما أنزل الله حجة على خلقه إلا هذه السورة لكفتهم»", hadithSource: "قول الإمام الشافعي رحمه الله — تفسير ابن كثير"}, 
            {name: "الهمزة", total: 9, letters: 133, type: "مكية", pages: 1, desc: "الوعيد الشديد للمغتابين الطعانين الذين يعتقدون أن أموالهم ستخلدهم.", hadith: ""},
            {name: "الفيل", total: 5, letters: 96, type: "مكية", pages: 1, desc: "تذكير قريش بقدرة الله وحمايته لبيته الحرام بهلاك أبرهة وجيشه.", hadith: ""}, 
            {name: "قريش", total: 4, letters: 73, type: "مكية", pages: 1, desc: "تذكير قريش بنعمتي الأمن والاستقرار والرحلات التجارية، ودعوتهم لعبادة رب البيت.", hadith: ""}, 
            {name: "الماعون", total: 7, letters: 114, type: "مكية", pages: 1, desc: "ربط العبادة بالسلوك، فالذي يكذب بالدين هو الذي يقهر اليتيم ويسهو عن صلاته ويمنع الخير.", hadith: ""}, 
            {name: "الكوثر", total: 3, letters: 42, type: "مكية", pages: 1, desc: "أقصر سورة، تبشر النبي ﷺ بنهر الكوثر والخير الكثير، وتبتر ذكر أعدائه وشامتيه.", hadith: ""},
            {name: "الكافرون", total: 6, letters: 94, type: "مكية", pages: 1, desc: "سورة البراءة من الشرك والمشركين، وتأكيد على صفاء التوحيد.", hadith: "«قل يا أيها الكافرون تعدل ربع القرآن»", hadithSource: "عن أنس بن مالك رضي الله عنه — رواه الترمذي"}, 
            {name: "النصر", total: 3, letters: 79, type: "مدنية", pages: 1, desc: "بشارة للنبي ﷺ بنصر الله والفتح الأكبر، ودنو أجله، وأمره بالتسبيح والاستغفار.", hadith: ""}, 
            {name: "المسد", total: 5, letters: 80, type: "مكية", pages: 1, desc: "وعيد شديد لأبي لهب وزوجته بالعذاب المهين لموقفهم العدائي والمبكر من الدعوة الإسلامية.", hadith: ""}, 
            {name: "الإخلاص", total: 4, letters: 47, type: "مكية", pages: 1, desc: "سورة التوحيد الخالص، تنفي عن الله الشريك والولد والند، وتصف كمال صمديته.", hadith: "«أيعجز أحدكم أن يقرأ في ليلة ثلث القرآن؟ ... قل هو الله أحد تعدل ثلث القرآن»", hadithSource: "عن أبي الدرداء رضي الله عنه — رواه مسلم"}, 
            {name: "الفلق", total: 5, letters: 71, type: "مدنية", pages: 1, desc: "الاستعاذة بالله من شرور المخلوقات الظاهرة والخفية، كالغاسق والساحر والحاسد.", hadith: "«يا عقبة ألا أعلمك خير سورتين قرئتا: قل أعوذ برب الفلق وقل أعوذ برب الناس»", hadithSource: "عن عقبة بن عامر رضي الله عنه — رواه أبو داود والنسائي"}, 
            {name: "الناس", total: 6, letters: 79, type: "مدنية", pages: 1, desc: "الاستعاذة بربوبية الله وملكه وإلهيته من شر شياطين الإنس والجن ووساوسهم.", hadith: "«قل هو الله أحد والمعوذتين حين تمسي وحين تصبح ثلاث مرات تكفيك من كل شيء»", hadithSource: "عن عبد الله بن خبيب رضي الله عنه — رواه أبو داود والترمذي"}
        ];

        let entries = [];
        let username = '';
        let currentLang = 'ar';
        let quranFontSize = parseInt(localStorage.getItem('quran_font_size')) || 28;
        
        let currentAudioList = [];
        let currentPlayingIndex = -1;

        let murajaahChartInstance = null;
        let hifzChartInstance = null;

        function initApp() {
            const savedEntries = localStorage.getItem('quran_entries');
            if (savedEntries) {
                try { entries = JSON.parse(savedEntries); } catch(e) { entries = []; }
            }
            username = localStorage.getItem('quran_username') || '';
            localStorage.removeItem('quran_lang');
            
            const savedReciter = localStorage.getItem('quran_reciter');
            if(savedReciter) {
                const recSel = document.getElementById('quranReciterSelect');
                if(recSel) recSel.value = savedReciter;
            }

            const savedTafsir = localStorage.getItem('quran_tafsir') || 'none';
            const tafsirSel = document.getElementById('quranTafsirSelect');
            if(tafsirSel) tafsirSel.value = savedTafsir;

            const userInp = document.getElementById('usernameInput');
if (userInp) {
    userInp.value = username;
    const t = translations.ar || {};
    userInp.placeholder = t.placeholderReader || "اكتب اسمك هنا...";
}
            updateReaderBadgeUI(username);
            
            applyTheme();
            initSurahDropdown();
            renderAll();
            
            const audioEl = document.getElementById('quranAudioPlayer');
            if(audioEl) {
                audioEl.addEventListener('ended', playNextAyah);
            }
        }

function scrollPlayingAyahIntoContainer(el) {
    const scrollContainer = document.getElementById('quranReaderContainer');
    if (!el || !scrollContainer) return;

    const boxRect = scrollContainer.getBoundingClientRect();
    const elRect = el.getBoundingClientRect();

    const outOfView = elRect.top < boxRect.top + 70 || elRect.bottom > boxRect.bottom - 90;
    if (outOfView) {
        const targetScrollTop = scrollContainer.scrollTop + (elRect.top - boxRect.top) - (boxRect.height * 0.35);
        scrollContainer.scrollTo({
            top: Math.max(0, targetScrollTop),
            behavior: 'smooth'
        });
    }
}

function playAyahByIndex(index) {
    if (index < 0 || index >= currentAudioList.length) return;

    const audioEl = document.getElementById('quranAudioPlayer');
    if (!audioEl) return;

    if (currentPlayingIndex === index && !audioEl.paused) {
        audioEl.pause();
        audioEl.currentTime = 0;
        removeAudioHighlights();
        currentPlayingIndex = -1;
        return;
    }

    // إيقاف التمرير التلقائي الحر حتى لا يشتت تتبع الآية المقروءة صوتياً
    if (typeof window.stopQuranAutoScroll === 'function') {
        window.stopQuranAutoScroll();
    }

    audioEl.pause();
    audioEl.currentTime = 0;

    currentPlayingIndex = index;
    audioEl.src = currentAudioList[index].url;

    audioEl.play().catch(e => {
        console.log("Audio play blocked by browser:", e);
    });

    removeAudioHighlights();
    const currentEl = document.getElementById(`ayah-text-${index}`);
    if (currentEl) {
        currentEl.classList.add('ayah-playing');
        scrollPlayingAyahIntoContainer(currentEl);
    }
}

function playNextAyah() {
    if (currentPlayingIndex >= 0 && currentPlayingIndex < currentAudioList.length - 1) {
        playAyahByIndex(currentPlayingIndex + 1);
    } else {
        removeAudioHighlights();
        currentPlayingIndex = -1;
    }
}

function removeAudioHighlights() {
    document.querySelectorAll('.ayah-text').forEach(el => {
        el.classList.remove('ayah-playing', 'dark:bg-indigo-900/40', 'rounded-lg');
    });
}

function formatLargeNumber(num) {
    if (num === null || num === undefined || isNaN(num)) return '0';
    if (num >= 1000000000) {
        return (num / 1000000000).toFixed(1).replace(/\.0$/, '') + 'B';
    }
    if (num >= 1000000) {
        return (num / 1000000).toFixed(1).replace(/\.0$/, '') + 'M';
    }
    if (num >= 1000) {
        return (num / 1000).toFixed(1).replace(/\.0$/, '') + 'K';
    }
    return Number(num).toLocaleString();
}

// دالة تحديث العدادات الجماعية
async function updateAllGroupCounters() {
    const sourceEntries = (typeof entries !== 'undefined' && Array.isArray(entries))
        ? entries
        : (Array.isArray(window.entries)
            ? window.entries
            : ((typeof records !== 'undefined' && Array.isArray(records)) ? records : null));

    if (!Array.isArray(sourceEntries)) return;
    window.entries = sourceEntries;

    let totalReviewSurahCompletions = 0; // إجمالي السور المكتملة في المراجعة (شامل التكرار الكامل)
    let allTrackSurahCompletions = {};   // لتتبع اكتمال الـ 114 سورة لحساب الختمات الكاملة

    surahsData.forEach(s => {
        let reviewAyahCounts = new Array(s.total + 1).fill(0);
        let allAyahCounts = new Array(s.total + 1).fill(0);

        sourceEntries.forEach(entry => {
            const type = (entry.type || '').trim();
            if (entry.surah === s.name) {
                let f = Math.max(1, parseInt(entry.from, 10) || 1);
                let t = Math.min(s.total, parseInt(entry.to, 10) || s.total);

                // 1. تتبع آيات المراجعة فقط
                if (type.includes('مراجعة') || type === 'Review') {
                    for (let i = f; i <= t; i++) {
                        reviewAyahCounts[i]++;
                    }
                }
                // 2. تتبع آيات الحفظ والمراجعة معاً للختمة الكاملة
                if (type.includes('حفظ') || type.includes('مراجعة') || type === 'Hifz' || type === 'Review') {
                    for (let i = f; i <= t; i++) {
                        allAyahCounts[i]++;
                    }
                }
            }
        });

        // حساب كم مرة اكتملت السورة من 1 إلى آخر آية في المراجعة
        let minReviewRepeats = Infinity;
        for (let i = 1; i <= s.total; i++) {
            if (reviewAyahCounts[i] < minReviewRepeats) minReviewRepeats = reviewAyahCounts[i];
        }
        totalReviewSurahCompletions += (minReviewRepeats === Infinity ? 0 : minReviewRepeats);

        // حساب كم مرة اكتملت السورة في المسار الشامل
        let minAllRepeats = Infinity;
        for (let i = 1; i <= s.total; i++) {
            if (allAyahCounts[i] < minAllRepeats) minAllRepeats = allAyahCounts[i];
        }
        allTrackSurahCompletions[s.name] = (minAllRepeats === Infinity ? 0 : minAllRepeats);
    });

    // حساب الختمات الكاملة (اكتمال جميع الـ 114 سورة)
    let userCompletedKhatmat = Infinity;
    surahsData.forEach(s => {
        if (allTrackSurahCompletions[s.name] < userCompletedKhatmat) {
            userCompletedKhatmat = allTrackSurahCompletions[s.name];
        }
    });
    if (userCompletedKhatmat === Infinity) userCompletedKhatmat = 0;

    // 3. مزامنة سور المراجعة المكتملة مع السحاب (مرتبط مباشرة بمعرّف لوحة المتصدرين عند توفره)
    const leaderboardId = (window.latestLeaderboardState && window.latestLeaderboardState.myId)
        ? String(window.latestLeaderboardState.myId).trim()
        : '';

    const uidKey = 'mutanafisun_stable_uid';
    let reviewActorId = localStorage.getItem(uidKey) || '';

    if (leaderboardId) {
        if (reviewActorId && reviewActorId !== leaderboardId) {
            const oldKey = 'mutanafisun_last_review_' + reviewActorId;
            const newKey = 'mutanafisun_last_review_' + leaderboardId;
            const oldVal = localStorage.getItem(oldKey);
            if (oldVal !== null && localStorage.getItem(newKey) === null) {
                localStorage.setItem(newKey, oldVal);
            }
        }
        reviewActorId = leaderboardId;
        localStorage.setItem(uidKey, reviewActorId);
    } else if (!reviewActorId) {
        reviewActorId = 'u_' + Math.random().toString(36).slice(2, 11);
        localStorage.setItem(uidKey, reviewActorId);
    }

    const actorPrevKey = 'mutanafisun_last_review_' + reviewActorId;
    const fallbackPrev = localStorage.getItem('mutanafisun_synced_review');
    const rawPrev = localStorage.getItem(actorPrevKey) ?? fallbackPrev;

    // عند أول فتح في أصل/متصفح جديد بدون مرجع سابق، نعتمد القيمة الحالية كنقطة بداية دون قفزة وهمية
    const lastSyncedReview = rawPrev !== null
        ? (parseInt(rawPrev, 10) || 0)
        : totalReviewSurahCompletions;

    const diffReview = totalReviewSurahCompletions - lastSyncedReview;
    if (diffReview !== 0 && typeof window.updateCloudReview === 'function') {
        await window.updateCloudReview(diffReview, totalReviewSurahCompletions);
    }
    localStorage.setItem(actorPrevKey, String(totalReviewSurahCompletions));
    localStorage.setItem('mutanafisun_synced_review', String(totalReviewSurahCompletions));

    // 4. مزامنة الختمات الكاملة مع السحاب
    const rawKhatmatPrev = localStorage.getItem('mutanafisun_synced_khatmat');
    const lastSyncedKhatmat = rawKhatmatPrev !== null
        ? (parseInt(rawKhatmatPrev, 10) || 0)
        : userCompletedKhatmat;

    const diffKhatmat = userCompletedKhatmat - lastSyncedKhatmat;
    if (diffKhatmat !== 0 && typeof window.updateCloudKhatmat === 'function') {
        window.updateCloudKhatmat(diffKhatmat);
    }
    localStorage.setItem('mutanafisun_synced_khatmat', userCompletedKhatmat.toString());

    // 5. حساب إحصائيات المستخدم الشخصية ومزامنتها مع لوحة المتصدرين
    let myPersonalVerses = 0;
    let myPersonalSalawat = 0;
    let myReadingVerses = 0;
    sourceEntries.forEach(item => {
        const c = Math.abs(item.count || 0);
        if (item.type === 'صلاة على النبي') myPersonalSalawat += c;
        else {
            myPersonalVerses += c;
            if (item.type === 'قراءة') myReadingVerses += c;
        }
    });

    window.latestUserStats = {
        verses: myPersonalVerses,
        readingVerses: myReadingVerses,
        salawat: myPersonalSalawat,
        reviewSurahs: totalReviewSurahCompletions,
        khatmat: userCompletedKhatmat
    };

    if (typeof window.syncUserLeaderboard === 'function') {
        window.syncUserLeaderboard(window.latestUserStats);
    }
}

        function updateDates() {
    try {
        const now = new Date();

        // 0. اسم اليوم بالعربي
        const daysOfWeek = ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
        const dayName = daysOfWeek[now.getDay()];

        // 1. التاريخ الميلادي
        const gYear = now.getFullYear();
        const gMonth = String(now.getMonth() + 1).padStart(2, '0');
        const gDay = String(now.getDate()).padStart(2, '0');
        const formattedGregorian = `${gYear}/${gMonth}/${gDay}`;

        // 2. التاريخ الهجري (أم القرى)
        const hijriFormatter = new Intl.DateTimeFormat('en-US-u-ca-islamic-umalqura', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit'
        });
        
        const parts = hijriFormatter.formatToParts(now);
        let hYear = '', hMonth = '', hDay = '';
        
        for (const part of parts) {
            if (part.type === 'year') hYear = part.value;
            if (part.type === 'month') hMonth = part.value;
            if (part.type === 'day') hDay = part.value;
        }

        const formattedHijri = `${hYear}/${hMonth}/${hDay}`;

        // تحديث العناصر في الواجهة
        const dayEl = document.getElementById('day-name');
        const hijriEl = document.getElementById('hijri-date');
        const gregEl = document.getElementById('gregorian-date');
        
        if (dayEl) dayEl.textContent = dayName;
        if (hijriEl) hijriEl.textContent = formattedHijri;
        if (gregEl) gregEl.textContent = formattedGregorian;
    } catch (e) {
        console.error("Error updating dates:", e);
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', updateDates);
} else {
    updateDates();
}

        function toggleHadithModal() {
    const modal = document.getElementById('hadithModal');
    if(modal) modal.classList.toggle('hidden');
}

let quranUiFullscreenMode = false;

function applyQuranFullscreenLayout(isFull) {
    quranUiFullscreenMode = Boolean(isFull);

    const panelsToHide = [
        'quranTopHeader',
        'quranSubHeader',
        'quranAudioBar',
        'quickLogBar'
    ];

    panelsToHide.forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.classList.toggle('hidden', quranUiFullscreenMode);
    });

    const floatBar = document.getElementById('fullscreenFloatBar');
    if (floatBar) {
        floatBar.classList.toggle('hidden', !quranUiFullscreenMode);
        floatBar.classList.toggle('flex', quranUiFullscreenMode);
    }

    const btnToggle = document.getElementById('btnFullscreenToggle');
    if (btnToggle) {
        btnToggle.innerHTML = quranUiFullscreenMode
            ? '&#9974; &#1573;&#1606;&#1607;&#1575;&#1569; &#1605;&#1604;&#1569; &#1575;&#1604;&#1588;&#1575;&#1588;&#1577;'
            : '&#9974; &#1605;&#1604;&#1569; &#1575;&#1604;&#1588;&#1575;&#1588;&#1577;';
    }

    const qModal = document.getElementById('quranModal');
    if (qModal && !qModal.classList.contains('hidden')) {
        document.body.style.overflow = 'hidden';
    }
}

async function toggleFullscreenQuran() {
    const modal = document.getElementById('quranModal');
    if (!modal) return;

    const nextState = !quranUiFullscreenMode;
    applyQuranFullscreenLayout(nextState);

    try {
        if (nextState) {
            const target = document.getElementById('quranModalCard') || modal;
            if (!document.fullscreenElement && target.requestFullscreen) {
                await target.requestFullscreen();
            }
        } else {
            if (document.fullscreenElement && document.exitFullscreen) {
                await document.exitFullscreen();
            }
        }
    } catch (err) {
        console.log(`Error attempting to toggle fullscreen: ${err.message}`);
    }
}

document.addEventListener("fullscreenchange", function () {
    const isBrowserFull = Boolean(document.fullscreenElement);

    if (!isBrowserFull && quranUiFullscreenMode) {
        document.body.style.pointerEvents = "";
        document.documentElement.style.pointerEvents = "";
        applyQuranFullscreenLayout(false);
    }
});

function toggleQuranModal() {
    const modal = document.getElementById('quranModal');
    const actionBars = document.getElementById('mainActionButtonsBar');

    if(modal) {
        modal.classList.toggle('hidden');
        const isHidden = modal.classList.contains('hidden');

        if(!isHidden) {
            document.body.style.overflow = 'hidden';
            if(actionBars) actionBars.style.display = 'none'; // إخفاء الأزرار الرئيسية تماماً

            initQuranReaderDropdown();
            const bkmkSurah = localStorage.getItem('quran_bookmark_surah');
            const lastSurah = localStorage.getItem('quran_last_surah') || 1;
            const targetSurah = bkmkSurah ? bkmkSurah : lastSurah;
            const sel = document.getElementById('quranReaderSurahSelect');
            if(sel) sel.value = targetSurah;

            const qDate = document.getElementById('quickEntryDate');
            if(qDate) { const now = new Date(); qDate.value = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`; }

            fetchSurah(targetSurah);
        } else {
            quranUiFullscreenMode = false;
            applyQuranFullscreenLayout(false);
            document.body.style.overflow = 'auto';
            if(actionBars) actionBars.style.display = ''; // إرجاع الأزرار عند الإغلاق

            const audioEl = document.getElementById('quranAudioPlayer');
            if(audioEl) { audioEl.pause(); audioEl.currentTime = 0; }
            currentPlayingIndex = -1;
            removeAudioHighlights();

            const searchEl = document.getElementById('quranSearchContainer');
            if(searchEl && !searchEl.classList.contains('hidden')) {
                searchEl.classList.add('hidden');
            }
        }
    }
}

function toggleQuranSearch() {
    const searchContainer = document.getElementById('quranSearchContainer');
    if (searchContainer) {
        searchContainer.classList.toggle('hidden');
        if (!searchContainer.classList.contains('hidden')) {
            const inp = document.getElementById('quranSearchInput');
            if (inp) inp.focus();
        }
    }
}

async function searchQuran() {
    const input = document.getElementById('quranSearchInput');
    const resultsContainer = document.getElementById('quranSearchResults');
    if(!input || !resultsContainer) return;
    const query = input.value.trim();
    if(!query) return;

    const t = translations.ar || {};
    resultsContainer.innerHTML = `<div class="text-center text-sm text-indigo-400 py-4 animate-pulse">${t.searchLoading || 'جاري البحث...'}</div>`;

    try {
        const response = await fetch(`https://api.alquran.cloud/v1/search/${encodeURIComponent(query)}/all/quran-simple-clean`);
        const data = await response.json();

        if (data.code === 200 && data.data.count > 0) {
            let resultFormat = t.searchResultCount || "تم العثور على {count} نتيجة";
            let html = `<div class="text-xs text-slate-400 mb-2 font-['Cairo']">${resultFormat.replace('{count}', data.data.count)}</div>`;

            data.data.matches.forEach(match => {
                html += `
                    <div onclick="goToSearchResult(${match.surah.number}, ${match.numberInSurah})" class="bg-slate-800 p-3 rounded-xl border border-slate-700 cursor-pointer hover:border-indigo-500 transition shadow-sm text-right mb-2">
                        <p class="text-base font-['Amiri_Quran'] text-slate-100 mb-2 leading-loose">${match.text}</p>
                        <span class="text-xs text-emerald-400 font-bold bg-emerald-900/30 px-2 py-0.5 rounded-lg font-['Cairo']">سورة ${match.surah.name} - آية ${match.numberInSurah}</span>
                    </div>
                `;
            });
            resultsContainer.innerHTML = html;
        } else {
            resultsContainer.innerHTML = `<div class="text-center text-sm text-red-500 py-4 font-['Cairo']">${t.searchNoResults || 'لا توجد نتائج مطابقة.'}</div>`;
        }
    } catch(e) {
        resultsContainer.innerHTML = `<div class="text-center text-sm text-red-500 py-4 font-['Cairo']">${t.searchError || 'حدث خطأ في البحث. حاول مرة أخرى.'}</div>`;
    }
}

function goToSearchResult(surahNumber, ayahNumber) {
    toggleQuranSearch();
    const sel = document.getElementById('quranReaderSurahSelect');
    if(sel) sel.value = surahNumber;
    fetchSurah(surahNumber, false, ayahNumber);
}

function initQuranReaderDropdown() {
    const select = document.getElementById('quranReaderSurahSelect');
    if(!select || select.options.length > 0) return;
    surahsData.forEach((s, index) => {
        const opt = document.createElement('option');
        opt.value = index + 1;
        opt.textContent = `${index + 1}. سورة ${s.name}`;
        select.appendChild(opt);
    });
}

        function changeFontSize(change) {
            quranFontSize += change;
            if(quranFontSize < 16) quranFontSize = 16;
            if(quranFontSize > 72) quranFontSize = 72;
            localStorage.setItem('quran_font_size', quranFontSize);
            const container = document.getElementById('quranTextContainer');
            if(container) container.style.fontSize = quranFontSize + 'px';
        }

        
        function toggleBookmark(surah, ayah) {
            const currentSurah = localStorage.getItem('quran_bookmark_surah');
            const currentAyah = localStorage.getItem('quran_bookmark_ayah');
            if (currentSurah == surah && currentAyah == ayah) {
                localStorage.removeItem('quran_bookmark_surah');
                localStorage.removeItem('quran_bookmark_ayah');
            } else {
                localStorage.setItem('quran_bookmark_surah', surah);
                localStorage.setItem('quran_bookmark_ayah', ayah);
                localStorage.setItem('quran_last_surah', surah);
            }
            fetchSurah(surah, false);
        }

        function goToBookmark() {
            const bSurah = localStorage.getItem('quran_bookmark_surah');
            if (bSurah) {
                const sel = document.getElementById('quranReaderSurahSelect');
                if(sel) sel.value = bSurah;
                fetchSurah(bSurah);
            } else {
                const t = translations[currentLang] || translations['ar'];
                alert(t.noBookmarkMsg || 'لا توجد علامة توقف محفوظة حالياً.');
            }
        }

        function changeReciter() {
            const recSel = document.getElementById('quranReciterSelect');
            if(recSel) {
                localStorage.setItem('quran_reciter', recSel.value);
                const surahSel = document.getElementById('quranReaderSurahSelect');
                if(surahSel) { const _sVal = surahSel.value || localStorage.getItem('quran_last_surah') || '1'; fetchSurah(_sVal, false); } 
            }
        }

        function changeTafsir() {
            const tafsirSel = document.getElementById('quranTafsirSelect');
            if(tafsirSel) {
                localStorage.setItem('quran_tafsir', tafsirSel.value);
                const surahSel = document.getElementById('quranReaderSurahSelect');
                if(surahSel) { const _sVal = surahSel.value || localStorage.getItem('quran_last_surah') || '1'; fetchSurah(_sVal, false); } 
            }
        }

        function renderSurahInfoCard(surahObj, t) {
    const cardContainer = document.getElementById('surahInfoCard');
    if(!cardContainer) return;
    
    if(!surahObj || (!surahObj.type && !surahObj.desc && !surahObj.hadith && !surahObj.pages)) {
        cardContainer.innerHTML = '';
        cardContainer.classList.add('hidden');
        return;
    }

    cardContainer.classList.remove('hidden');
    
    let html = `
      <div class="bg-gradient-to-r from-emerald-900/25 to-teal-900/25 border border-emerald-800/60 p-4 sm:p-5 rounded-2xl shadow-md space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-3 border-b border-emerald-800/50 pb-3">
              <h4 class="text-base sm:text-lg font-black text-emerald-300 flex items-center gap-2">
                  <span>📖</span> سورة ${surahObj.name}
              </h4>
              <div class="flex items-center gap-2 flex-wrap">
                  ${surahObj.type ? `<span class="px-2.5 py-0.5 text-xs font-bold rounded-xl ${surahObj.type === 'مكية' ? 'bg-amber-950/60 text-amber-300 border border-amber-800/60' : 'bg-emerald-950/60 text-emerald-300 border border-emerald-800/60'}">${surahObj.type}</span>` : ''}
                  <span class="px-2.5 py-0.5 text-xs font-bold rounded-xl bg-emerald-900/60 text-emerald-300 border border-emerald-700/60">${surahObj.total || surahObj.ayahsCount || ''} آية</span>
                  ${surahObj.pages ? `<span class="px-2.5 py-0.5 text-xs font-bold rounded-xl bg-teal-900/60 text-teal-300 border border-teal-700/60">${surahObj.pages} صفحة</span>` : ''}
              </div>
          </div>
    `;

    if(surahObj.desc) {
        html += `
            <div class="space-y-1">
                <span class="text-xs font-bold text-teal-400 bg-teal-900/30 px-2 py-0.5 rounded-md inline-block">${t.lblAboutSurah || 'بين يدي السورة'}:</span>
                <p class="text-xs sm:text-sm text-slate-300 leading-relaxed">${surahObj.desc}</p>
                <p class="text-[11px] text-teal-400/90 font-semibold border-t border-teal-500/20 pt-1 mt-1">المصدر: صياغة تعريفية موجزة مستخلصة من أمهات كتب التفسير ومقاصد السور (تفسير ابن كثير، التحرير والتنوير، والتفسير الميسر).</p>
            </div>
        `;
    }
    
    if(surahObj.hadith) {
        html += `
            <div class="space-y-1 pt-1">
                <span class="text-xs font-bold text-amber-400 bg-amber-900/30 px-2 py-0.5 rounded-md inline-block">${t.lblSurahVirtue || 'فضل السورة'}:</span>
                <p class="text-xs sm:text-sm text-slate-200 leading-relaxed font-semibold">${surahObj.hadith}</p>
                ${surahObj.hadithSource ? `<p class="text-[11px] text-amber-400/90 font-semibold border-t border-amber-500/20 pt-1 mt-1">${surahObj.hadithSource}</p>` : ''}
            </div>
        `;
    }

    html += `</div>`;
    cardContainer.innerHTML = html;
}

        async function fetchSurah(surahNumber, scrollToTop = true, searchTargetAyah = null) {
    localStorage.setItem('quran_last_surah', surahNumber);
    const container = document.getElementById('quranReaderContent');
    const t = translations.ar || {};
    
    const currentSurahData = surahsData[surahNumber - 1];
    renderSurahInfoCard(currentSurahData, t);

    container.innerHTML = `<div class="animate-pulse text-emerald-500 text-center py-20 text-lg font-['Cairo']">${t.quranLoading || 'جاري تحميل الآيات والصوتيات والتفسير...'}</div>`;
    
    const audioEl = document.getElementById('quranAudioPlayer');
    if(audioEl) { audioEl.pause(); audioEl.currentTime = 0; }
    currentPlayingIndex = -1;
    
    const savedBookmarkSurah = localStorage.getItem('quran_bookmark_surah');
    const savedBookmarkAyah = localStorage.getItem('quran_bookmark_ayah');
    const reciter = localStorage.getItem('quran_reciter') || 'ar.abdurrahmaansudais';
    const tafsir = localStorage.getItem('quran_tafsir') || 'none';

    try {
        const isSpa5k = tafsir.startsWith('spa5k:');
        const isNuzul = tafsir === 'nuzul:asbab';
        let fetchPromises = [
            fetch(`https://api.alquran.cloud/v1/surah/${surahNumber}/quran-uthmani`),
            fetch(`https://api.alquran.cloud/v1/surah/${surahNumber}/${reciter}`)
        ];
        if (tafsir !== 'none') {
            const num3 = String(surahNumber).padStart(3, '0');
            const tafsirUrl = isNuzul
                ? `https://cdn.jsdelivr.net/gh/mostafaahmed97/asbab-al-nuzul-dataset@main/data/structured/json/${num3}.json`
                : isSpa5k
                    ? `https://cdn.jsdelivr.net/gh/spa5k/tafsir_api@v1.2.3/tafsir/${tafsir.slice(6)}/${surahNumber}.json`
                    : `https://api.alquran.cloud/v1/surah/${surahNumber}/${tafsir}`;
            fetchPromises.push(fetch(tafsirUrl));
        }

        let responses = await Promise.all(fetchPromises);
        const textData = await responses[0].json();
        let audioData = await responses[1].json();
        
        if (audioData.code !== 200) {
            const fallbackRes = await fetch(`https://api.alquran.cloud/v1/surah/${surahNumber}/ar.alafasy`);
            audioData = await fallbackRes.json();
        }

        let tafsirData = null;
        if (tafsir !== 'none') {
            let tafsirRes = responses[2];
            if (isSpa5k && (!tafsirRes || !tafsirRes.ok)) {
                const slug = tafsir.slice(6);
                const fallbacks = [
                    `https://rawcdn.githack.com/spa5k/tafsir_api/main/tafsir/${slug}/${surahNumber}.json`,
                    `https://raw.githubusercontent.com/spa5k/tafsir_api/main/tafsir/${slug}/${surahNumber}.json`
                ];
                for (const fbUrl of fallbacks) {
                    try {
                        const r = await fetch(fbUrl);
                        if (r.ok) { tafsirRes = r; break; }
                    } catch (_) {}
                }
            }
            if (tafsirRes?.ok) {
                const rawTafsir = await tafsirRes.json();
                if (isNuzul) {
                    const byAyah = new Map();
                    (Array.isArray(rawTafsir) ? rawTafsir : []).forEach(item => {
                        const txt = (item.occasions || []).filter(Boolean).join('<br><br>');
                        if (!txt) return;
                        (item.ayahs || []).forEach(aNum => {
                            const k = Number(aNum);
                            byAyah.set(k, byAyah.has(k) ? `${byAyah.get(k)}<br><br>${txt}` : txt);
                        });
                    });
                    const aligned = (textData.data?.ayahs || []).map(a => ({
                        numberInSurah: a.numberInSurah,
                        text: byAyah.get(Number(a.numberInSurah)) || ''
                    }));
                    tafsirData = { code: 200, data: { ayahs: aligned } };
                } else if (isSpa5k) {
                    const rawList = Array.isArray(rawTafsir) ? rawTafsir : (rawTafsir.ayahs || []);
                    const byAyah = new Map(rawList.map(x => [Number(x.ayah), x.text || '']));
                    const aligned = (textData.data?.ayahs || []).map(a => ({
                        numberInSurah: a.numberInSurah,
                        text: byAyah.get(Number(a.numberInSurah)) || ''
                    }));
                    tafsirData = { code: 200, data: { ayahs: aligned } };
                } else {
                    tafsirData = rawTafsir;
                }
            }
        }
        
        if(textData.code === 200 && audioData.code === 200) {
            const ayahs = textData.data.ayahs;

            // حفظ نصوص السورة في الذاكرة و localStorage لتكون متاحة لفهرس الأدعية والتعاويذ
            window.__mushafAyahsMap = window.__mushafAyahsMap || new Map();
            let storedAyahs = {};
            try {
                storedAyahs = JSON.parse(localStorage.getItem('mushaf_ayahs_cache_v1') || '{}');
            } catch (_) {
                storedAyahs = {};
            }

            ayahs.forEach(a => {
                let cleanText = a.text;
                if (surahNumber != 1 && surahNumber != 9 && a.numberInSurah === 1) {
                    cleanText = cleanText
                        .replace(/^\s*ب[\u064b-\u065f\u0670\u0640\u06d6-\u06ed]*س[\u064b-\u065f\u0670\u0640\u06d6-\u06ed]*م[\u064b-\u065f\u0670\u0640\u06d6-\u06ed]*\s+(?:\S+\s+){2}\S+\s*/u, '')
                        .trimStart();
                }
                const key = `${Number(surahNumber)}:${Number(a.numberInSurah)}`;
                const trimmed = cleanText.trim();
                window.__mushafAyahsMap.set(key, trimmed);
                storedAyahs[key] = trimmed;
            });

            try {
                localStorage.setItem('mushaf_ayahs_cache_v1', JSON.stringify(storedAyahs));
            } catch (_) {}

            currentAudioList = audioData.data.ayahs.map(a => ({ url: a.audio, num: a.numberInSurah }));
            
            let html = '';
            if (surahNumber != 1 && surahNumber != 9) {
                html += `<div class="text-center text-xl md:text-2xl text-emerald-400 mb-8 font-bold font-['Cairo']">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</div>`;
            }
            
            html += `<div id="quranTextContainer" class="text-justify md:text-center leading-[2.5] md:leading-[3] font-['Amiri_Quran',serif] transition-all duration-300" style="font-family: 'Amiri Quran', serif; direction: rtl; font-size: ${quranFontSize}px;">`;

            ayahs.forEach((ayah, index) => {
                let text = ayah.text;
                if (surahNumber != 1 && surahNumber != 9 && ayah.numberInSurah === 1) {
                    text = text
                        .replace(/^\s*ب[\u064b-\u065f\u0670\u0640\u06d6-\u06ed]*س[\u064b-\u065f\u0670\u0640\u06d6-\u06ed]*م[\u064b-\u065f\u0670\u0640\u06d6-\u06ed]*\s+(?:\S+\s+){2}\S+\s*/u, '')
                        .trimStart();
                }

                // فاصل بداية صفحة جديدة داخل السورة مع رقم الصفحة ومطلعها
                const prevPage = index > 0 ? ayahs[index - 1].page : ayah.page;
                if (index > 0 && ayah.page && ayah.page !== prevPage) {
                    const firstWords = text.trim().split(/\s+/).slice(0, 3).join(' ');
                    html += `
                        <div class="mushaf-page-divider my-6 flex items-center gap-3 select-none" data-page="${ayah.page}">
                            <div class="h-px flex-grow bg-gradient-to-l from-amber-500/50 to-transparent"></div>
                            <span class="px-3 py-1 rounded-full text-xs font-bold font-['Cairo'] bg-slate-800/95 text-amber-300 border border-amber-500/40 shadow-sm">
                                📄 صفحة ${ayah.page} • مطلعها: ${firstWords}...
                            </span>
                            <div class="h-px flex-grow bg-gradient-to-r from-amber-500/50 to-transparent"></div>
                        </div>
                    `;
                }

                const isBookmarked = (savedBookmarkSurah == surahNumber && savedBookmarkAyah == ayah.numberInSurah);
                const markerColor = isBookmarked
                    ? 'bg-amber-500 text-white border-amber-600'
                    : 'bg-slate-800 border-emerald-500/30 text-emerald-400';

                /* KFGQPC-HAFS-V20-APPLY */ if (typeof window.getHafs20Text === 'function') { const _h20 = window.getHafs20Text(surahNumber, ayah.numberInSurah); if (_h20) text = _h20; }
                const words = text.trim().split(/\s+/);
                let visiblePart = text;
                let hiddenPart = '';
                if (words.length > 3) {
                    const splitIdx = Math.max(2, Math.ceil(words.length * 0.45));
                    visiblePart = words.slice(0, splitIdx).join(' ');
                    hiddenPart = words.slice(splitIdx).join(' ');
                } else if (words.length > 1) {
                    visiblePart = words[0];
                    hiddenPart = words.slice(1).join(' ');
                }
                const ayahHtmlRendered = hiddenPart
                    ? `<span class="ayah-visible-part">${visiblePart}</span> <span class="ayah-hidden-part" data-revealed="false" onclick="event.stopPropagation(); handleChallengePartClick(this, ${index})">${hiddenPart}</span>`
                    : `${text}`;

                const cleanSurahExpr = `(document.getElementById('quranReaderSurahSelect')?.selectedOptions?.[0]?.textContent || '').replace(/^\\d+\\.\\s*/, '').trim() || 'سورة ' + ${surahNumber}`;
                const errorBtnHtml = `<button type="button" data-error-surah="${surahNumber}" data-error-verse="${ayah.numberInSurah}" onclick="event.stopPropagation(); recordVerseError(${surahNumber}, ${cleanSurahExpr}, ${ayah.numberInSurah}, 1)" class="text-[10px] px-1.5 py-0.5 rounded bg-slate-900 text-rose-300 border border-rose-500/40 hover:bg-rose-950 hover:text-rose-100 align-middle mx-1" title="تسجيل خطأ على هذه الآية">+ خطأ</button>`;

                html += `<span id="ayah-text-${index}" data-ayah-num="${ayah.numberInSurah}" class="ayah-text cursor-pointer" onclick="playAyahByIndex(${index})" title="اضغط للاستماع">${ayahHtmlRendered}</span>`
                    + errorBtnHtml
                    + `<span class="text-lg mx-1 px-2 border rounded-full inline-block min-w-[35px] text-center font-['Cairo'] shadow-sm cursor-pointer hover:scale-110 transition-transform ${markerColor}" onclick="toggleBookmark(${surahNumber}, ${ayah.numberInSurah})" title="${t.btnBookmark || 'إضافة/إزالة علامة توقف'}">${ayah.numberInSurah}</span> `;

                if (tafsirData && tafsirData.code === 200) {
                    const tafsirTextStr = (tafsirData.data.ayahs[index]?.text || '').trim();
                    if (tafsirTextStr) {
                        /* INLINE-TAFSIR-NASKH-V64 */ const __tfHtml = tafsirTextStr.replace(/﴿([^﴾<>]+)﴾/g, '<span class="se-inline-tafsir-ayah">﴿$1﴾</span>'); html += `<div class="se-inline-tafsir-box block text-sm md:text-base text-slate-200 mt-4 mb-8 p-4 bg-slate-800/80 rounded-2xl leading-relaxed border-r-4 border-amber-600 shadow-inner text-right w-full" style="font-size: ${Math.max(18, quranFontSize - 8)}px;">${__tfHtml}</div>`;
                    }
                }
            });
            
            html += `</div>`;
            container.innerHTML = html;
            if (typeof applyHifzChallengeState === 'function') applyHifzChallengeState();

            setTimeout(() => {
                if (searchTargetAyah) {
                    const ayahIndex = ayahs.findIndex(a => a.numberInSurah == searchTargetAyah);
                    if(ayahIndex !== -1) {
                        const ayahEl = document.getElementById(`ayah-text-${ayahIndex}`);
                        if (ayahEl) {
                            ayahEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
                            ayahEl.classList.add('dark:bg-indigo-900/40', 'rounded-lg', 'transition-colors', 'duration-1000');
                            setTimeout(() => ayahEl.classList.remove('dark:bg-indigo-900/40'), 3000);
                        }
                    }
                } else if (savedBookmarkSurah == surahNumber && savedBookmarkAyah) {
                    const ayahIndex = ayahs.findIndex(a => a.numberInSurah == savedBookmarkAyah);
                    if(ayahIndex !== -1) {
                        const ayahEl = document.getElementById(`ayah-text-${ayahIndex}`);
                        if (ayahEl) ayahEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    }
                } else if (scrollToTop) {
                    const scrollContainer = document.getElementById('quranReaderContainer');
                    if (scrollContainer) scrollContainer.scrollTop = 0;
                }
            }, 300);
        }
    } catch(e) {
        container.innerHTML = `<div class="text-red-500 text-center py-10 font-['Cairo']">${t.quranError || 'تعذر تحميل المصحف. تأكد من اتصالك بالإنترنت.'}</div>`;
    }
}

        
        /* SE_GLOBAL_HIFZ_GUARD_V66 */
window.__checkHifzOverlapGlobalV66 = function (surahName, fromAy, toAy, excludeIdx) {
  try {
    const _norm = (s) => String(s || '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/^سورة\s+/, '').replace(/\s+/g, '').trim();
    const targetS = _norm(surahName);
    if (!targetS) return null;
    const f = Math.max(1, Number(fromAy) || 1);
    const tA = Math.max(f, Number(toAy) || f);
    let list = [];
    try {
      const raw = localStorage.getItem('quran_entries');
      list = raw ? JSON.parse(raw) : [];
    } catch (_) { list = []; }
    if ((!Array.isArray(list) || !list.length) && Array.isArray(window.entries)) list = window.entries;
    for (let i = 0; i < list.length; i++) {
      if (typeof excludeIdx === 'number' && excludeIdx >= 0 && i === excludeIdx) continue;
      const e = list[i];
      if (!e || String(e.type || '').trim() !== 'حفظ') continue;
      if (_norm(e.surah) !== targetS) continue;
      const ef = Math.max(1, Number(e.from) || 1);
      const et = Math.max(ef, Number(e.to) || ef);
      if (Math.max(f, ef) <= Math.min(tA, et)) return e;
    }
  } catch (_) {}
  return null;
};
function quickAddEntry() {
            if (!ensureReaderName()) return;
            /* QUICK-ENTRY-DATE-FIX-V64 */ const _qeNow = new Date(); const _qeToday = _qeNow.getFullYear() + '-' + String(_qeNow.getMonth() + 1).padStart(2, '0') + '-' + String(_qeNow.getDate()).padStart(2, '0'); const _qeDateEl = document.getElementById('quickEntryDate'); const date = (_qeDateEl && _qeDateEl.value) ? _qeDateEl.value : _qeToday; if (_qeDateEl && !_qeDateEl.value) _qeDateEl.value = _qeToday;
            const type = document.getElementById('quickEntryType').value;
            let rawFrom = parseInt(document.getElementById('quickEntryFrom').value);
            let rawTo = parseInt(document.getElementById('quickEntryTo').value);
            const surahSelect = document.getElementById('quranReaderSurahSelect');
            const surahIndex = parseInt(surahSelect.value) - 1;
            const sObj = (surahIndex >= 0 && surahsData[surahIndex]) ? surahsData[surahIndex] : null; if (!sObj) { alert('الرجاء اختيار سورة من المصحف أولاً قبل الحفظ السريع.'); return; }
            const t = translations.ar || {};

            if(!rawFrom || !rawTo) { 
                alert(t.errEnterAyahs || 'الرجاء إدخال أرقام الآيات بشكل صحيح.'); 
                return; 
            }

            let from = Math.min(rawFrom, rawTo);
            let to = Math.max(rawFrom, rawTo);

            if (to > sObj.total) {
                alert(`خطأ: سورة ${sObj.name} تتكون من ${sObj.total} آية فقط!`);
                return;
            }

            const count = Math.abs((to - from) + 1);
            if (String(type || '').trim() === 'حفظ' && typeof window.__checkHifzOverlapGlobalV66 === 'function') {
                const _dupQ = window.__checkHifzOverlapGlobalV66(sObj.name, from, to, -1);
                if (_dupQ) {
                    alert('تم تسجيل حفظ هذا المقطع سابقاً (' + (_dupQ.surah || sObj.name) + ' ' + _dupQ.from + '–' + _dupQ.to + '). لا يمكن تكرار الحفظ — يمكنك تسجيله كمراجعة أو قراءة.');
                    return;
                }
            }
            const pages = parseFloat((count / 6).toFixed(1));
            const lettersPerVerse = sObj.letters / sObj.total;
            const letters = Math.round(count * lettersPerVerse);

            // 🌟 الرفع الفوري للسحاب عند التسجيل السريع من المصحف
            if (typeof window.updateCloudVerses === 'function') window.updateCloudVerses(count);

            entries.push({date, type, surah: sObj.name, from, to, count, pages, letters});
            saveToLocalStorage();
            renderAll(); if (typeof renderTiwalReviewGrid === 'function') { try { renderTiwalReviewGrid(); } catch (_) {} }
            
            document.getElementById('quickEntryFrom').value = '';
            document.getElementById('quickEntryTo').value = '';
            
            const btn = document.getElementById('btnQuickSave');
            const originalText = btn.innerHTML;
            btn.innerHTML = t.quickSaveSuccess || 'تم الحفظ ✅';
            btn.classList.add('bg-emerald-400');
            setTimeout(() => {
                btn.innerHTML = originalText;
                btn.classList.remove('bg-emerald-400');
            }, 2000);
        }

        function deleteEntry(index) {
    const itemToDelete = entries[index];
    if (itemToDelete && typeof window.canStudentModifyEntry === 'function') {
        const entryKey = itemToDelete.id || ('idx_' + index + '_' + (itemToDelete.date || '') + '_' + (itemToDelete.type || '') + '_' + (itemToDelete.surah || ''));
        if (!window.canStudentModifyEntry(entryKey)) {
            alert('هذا السجل معتمد أو مقفول من المشرف ولا يمكن حذفه.');
            return;
        }
    }
    if (confirm('هل أنت متأكد من حذف هذا السجل؟')) {
        if (itemToDelete) {
            const deductedCount = Math.abs(itemToDelete.count || 0);
            if (itemToDelete.type === 'صلاة على النبي') {
                if (typeof window.updateCloudSalawat === 'function') window.updateCloudSalawat(-deductedCount);
            } else {
                if (typeof window.updateCloudVerses === 'function') window.updateCloudVerses(-deductedCount);
            }
        }
        entries.splice(index, 1);
        saveToLocalStorage();
        renderAll();
    }
}

        async function shareApp() {
            const shareData = {
                title: 'تطبيق مُتَنَافِسُونَ للقرآن الكريم',
                text: 'تطبيق رائع لمتابعة حفظ ومراجعة القرآن الكريم باحترافية عالية. جربه الآن واستمتع بالأجر والمنافسة في الخيرات!',
                url: 'https://114surah.com/'
            };
            try {
                if (navigator.share) {
                    await navigator.share(shareData);
                } else {
                    await navigator.clipboard.writeText('https://114surah.com/');
                    alert('📋 تم نسخ رابط التطبيق بنجاح! يمكنك مشاركته مع أحبابك.');
                }
            } catch (err) {
                console.log('Error sharing app:', err);
            }
        }

        async function shareAchievement(surahName, versesCount, triggerEl = null) {
            try {
                let cardInner = null;
                if (typeof event !== 'undefined' && event && event.target) {
                    cardInner = event.target.closest('.khatmah-card');
                }
                if (!cardInner) {
                    cardInner = document.querySelector('.khatmah-card');
                }
                
                const repeatsText = cardInner ? (cardInner.querySelector('.share-btn')?.previousElementSibling?.textContent || 'التكرار: 1 مرات') : 'التكرار: 1 مرات';
                let repeatNum = 1;
                const matchNum = repeatsText.match(/\d+/);
                if (matchNum) repeatNum = parseInt(matchNum[0]);

                const sObj = surahsData.find(s => s.name === surahName);
                const totalQuran = 6236;
                const rawPercentage = parseFloat(((versesCount / totalQuran) * 100).toFixed(1));
                const percentage = rawPercentage >= 1000 ? formatLargeNumber(rawPercentage) : rawPercentage.toFixed(1);
                const isExceeded = versesCount >= totalQuran;
                
                const bgGradient = isExceeded ? 
                    'radial-gradient(circle at center, #0c2333 0%, #06090e 100%)' : 
                    'radial-gradient(circle at center, #11261f 0%, #0d0f12 100%)';

                const lettersPerVerse = sObj ? (sObj.letters / sObj.total) : 50;
                const singleSessionLetters = Math.round(versesCount * lettersPerVerse);
                const totalLetters = singleSessionLetters * repeatNum;
                const totalHasanaat = totalLetters * 10;

                const currentUserName = (typeof username !== 'undefined' && username && username.trim() !== '') ? username : (localStorage.getItem('quran_username') || 'قارئ القرآن');

                // التوجيه الصحيح لقالب السور
                const templateElement = document.getElementById('exportCardTemplate');
                if (!templateElement) { alert('قالب البطاقة غير موجود'); return; }

                templateElement.style.border = `2px solid ${isExceeded ? '#38bdf8' : '#f59e0b'}`;
                templateElement.style.background = bgGradient;
                
                const safeSetText = (id, text) => {
                    const el = document.getElementById(id);
                    if (el) el.innerHTML = text;
                };

                const headerBadge = document.getElementById('tplHeaderBadge');
                if (headerBadge) {
                    headerBadge.style.color = isExceeded ? '#38bdf8' : '#34d399';
                    headerBadge.innerHTML = isExceeded ? `👑 ختمة مباركة • ${surahName}` : `💪 شد الهمة يا متنافس!`;
                }

                safeSetText('tplRepeatsBadge', repeatsText.trim());
                
                const mainTitle = document.getElementById('tplMainTitle');
                if (mainTitle) {
                    mainTitle.style.color = isExceeded ? '#f59e0b' : '#10b981';
                    mainTitle.innerHTML = `سورة ${surahName}`;
                }
                
                safeSetText('tplReadVersesVal', versesCount.toLocaleString());
                safeSetText('tplReadPctVal', `${percentage}%`);
                
                const remaining = totalQuran - versesCount;
                const remTextEl = document.getElementById('tplRemainingText');
                if (remTextEl) {
                    if (isExceeded) {
                        remTextEl.innerHTML = `✨ مبارك! لقد أتممت ما يعادل ختم القرآن وزيادة بنسبة (${percentage}%) في مراجعة هذه السورة.`;
                        remTextEl.style.color = '#38bdf8';
                    } else {
                        remTextEl.innerHTML = `🎯 يتبقى لك ${Math.abs(remaining).toLocaleString()} آية (${percentage}% من القرآن) لتكمل ختمة كاملة!`;
                        remTextEl.style.color = '#34d399';
                    }
                }

                safeSetText('tplReadVersesVal', `<span style="color: #34d399; font-weight: 900;">${formatLargeNumber(versesCount)}</span>`);
                safeSetText('tplReadPctVal', `<span style="color: #34d399; font-weight: 900;">${percentage}%</span>`);
                safeSetText('tplSurahNameSpan', surahName);
                safeSetText('tplDetailTotal', `<span style="color: #34d399; font-weight: 900;">${formatLargeNumber(versesCount)} آية</span>`);
                safeSetText('tplDetailPct', `<span style="color: #34d399; font-weight: 900;">${percentage}%</span>`);
                safeSetText('tplLettersCount', `<span style="color: #34d399; font-weight: 900;">${formatLargeNumber(totalLetters)}</span>`);
                safeSetText('tplHasanaatCount', `<span style="color: #fbbf24; font-weight: 900;">${formatLargeNumber(totalHasanaat)}</span>`);
                
                const msgBox = document.getElementById('tplMessageBox');
                if (msgBox) {
                    msgBox.style.border = `1px solid ${isExceeded ? '#38bdf8' : '#10b981'}`;
                    msgBox.style.background = isExceeded ? 'rgba(56, 189, 248, 0.08)' : 'rgba(16, 185, 129, 0.08)';
                }
                
                const msgText = document.getElementById('tplEncouragementMsg');
                if (msgText) {
                    msgText.style.color = isExceeded ? '#38bdf8' : '#fef3c7';
                    msgText.innerHTML = isExceeded ? 
                        `👑 <strong>هنيئاً لك يا ${currentUserName}!</strong> فتح الله عليك، فقد أتممت ختمة كاملة وزيادة بنسبة <span style="color:#f59e0b;">(${percentage}%)</span> في مراجعة هذه السورة.. جعله الله نوراً لك وشفيعاً يوم القيامة!` :
                        `💪 <strong>زادك الله حرصاً يا ${currentUserName}!</strong> لقد أنجزت نسبة <span style="color:#34d399;">(${percentage}%)</span> من القرآن في هذه السورة.. يتبقى لك قليل لتصل للختم الكامل، شد الهمة يا متنافس!`;
                }

                if (typeof window.__ensureHtml2CanvasLoaded === "function") { try { await window.__ensureHtml2CanvasLoaded(); } catch (e) {} }
                if (typeof html2canvas === 'undefined') return;

                document.body.appendChild(templateElement);
                templateElement.style.setProperty('display', 'flex', 'important');
                templateElement.style.setProperty('flex-direction', 'column', 'important');
                templateElement.style.setProperty('position', 'fixed', 'important');
                templateElement.style.setProperty('left', '-9999px', 'important');
                templateElement.style.setProperty('top', '0', 'important');
                templateElement.style.setProperty('width', '620px', 'important');
                templateElement.style.setProperty('height', 'auto', 'important');
                templateElement.style.setProperty('opacity', '1', 'important');

                const htmlEl = document.documentElement;
                const originalTheme = htmlEl.className;
                htmlEl.classList.remove('theme-light', 'theme-sepia');
                htmlEl.classList.add('theme-dark', 'dark');

                const canvas = await html2canvas(templateElement, {
                    scale: 2,
                    backgroundColor: '#0d0f12',
                    useCORS: true,
                    allowTaint: false,
                    ignoreElements: (el) => el.tagName === 'CANVAS',
                    onclone: (clonedDoc) => {
                        clonedDoc.querySelectorAll('canvas').forEach((c) => c.remove());
                        const ct = clonedDoc.getElementById('exportCardTemplate');
                        if (ct) {
                            ct.style.position = 'static';
                            ct.style.left = '0';
                            ct.style.display = 'flex';
                            ct.style.opacity = '1';
                        }
                    }
                });
                htmlEl.className = originalTheme;
                if (window.applyMosqueOverlay) window.applyMosqueOverlay(canvas);

                const text = `إنجاز مبارك للقارئ ${currentUserName} في تطبيق مُتَنَافِسُونَ! سورة ${surahName} (${versesCount.toLocaleString()} آية - ${percentage}%) ✨`;
                const dataUrl = canvas.toDataURL('image/png');

                const res = await fetch(dataUrl);
                const blob = await res.blob();
                const file = new File([blob], `Mutanafisun_${surahName}.png`, { type: 'image/png' });

                let __seShared = false;
                if (navigator.canShare && navigator.canShare({ files: [file] })) {
                    try {
                        await navigator.share({ title: 'إنجاز قرآني', text: text, files: [file] });
                        __seShared = true;
                    } catch (shareErr) {
                        if (shareErr && shareErr.name === 'AbortError') return;
                    }
                }
                if (!__seShared) {
                    const link = document.createElement('a');
                    link.download = `Mutanafisun_${surahName}.png`;
                    link.href = dataUrl;
                    link.click();
                }


            } catch (err) {
                console.error('Error generating card:', err);
            }
        }

        function changeLanguage(lang) {
    localStorage.removeItem('quran_lang');
    if (typeof renderAll === 'function') {
        renderAll();
    }
}

        function updateReaderBadgeUI(nameVal) {
    const badge = document.getElementById('userCurrentReaderBadge');
    if (badge) {
        badge.textContent = (nameVal && nameVal.trim() !== '') ? nameVal.trim() : 'لم يُسجل اسم بعد';
    }
    if (typeof updateLeaderboardModalGreeting === 'function') {
        updateLeaderboardModalGreeting();
    }
}

function ensureReaderName() {
    const nameInput = document.getElementById('usernameInput');
    const currentName = nameInput ? nameInput.value.trim() : (localStorage.getItem('quran_username') || '').trim();

    if (!currentName) {
        alert('فضلاً اكتب اسمك أو لقبك في خانة (القارئ) بالأعلى أولاً ليظهر إنجازك في لوحة المتنافسين!');
        if (nameInput) {
            const qModal = document.getElementById('quranModal');
            if (qModal && !qModal.classList.contains('hidden')) {
                toggleQuranModal();
            }
            nameInput.focus();
            nameInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
            nameInput.parentElement?.classList.add('ring-2', 'ring-amber-400');
            setTimeout(() => nameInput.parentElement?.classList.remove('ring-2', 'ring-amber-400'), 3500);
        }
        return false;
    }
    username = currentName;
    localStorage.setItem('quran_username', currentName);
    updateReaderBadgeUI(currentName);
    return currentName;
}

function buildLeaderboardGreetingHTML(rawName, rank, points, isExportCard) {
    const safeName = String(rawName || '').trim().replace(/[&<>"']/g, m => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    })[m]);

    const lineHeightRule = isExportCard ? 'line-height: 1.75;' : 'line-height: 1.85 !important;';
    const bodyDivStyle = `style="${lineHeightRule}"`;

    const hadithStyle = isExportCard
        ? 'color:#fde68a; font-weight:700;'
        : 'color:#fde68a !important; font-weight:700;';
    const narratorStyle = isExportCard
        ? 'color:#cbd5e1; font-size:11px; line-height: 1.65;'
        : 'color:#cbd5e1 !important; font-size:11px; line-height: 1.65 !important;';
    const nameStyle = isExportCard
        ? 'color:#fbbf24; font-weight:900; margin: 0 3px;'
        : 'color:#fbbf24 !important; font-weight:900; margin: 0 3px;';
    const rankStyle = isExportCard
        ? 'color:#fef3c7; font-weight:900; margin: 0 3px;'
        : 'color:#fef3c7 !important; font-weight:900; margin: 0 3px;';

    const hadithTextOnly = `قال رسول الله ﷺ: <span style="${hadithStyle}">«إِنَّ لِلَّهِ أَهْلِينَ مِنَ النَّاسِ»</span>، قَالُوا: يَا رَسُولَ اللَّهِ، مَنْ هُمْ؟ قَالَ: <span style="${hadithStyle}">«هُمْ أَهْلُ الْقُرْآنِ، أَهْلُ اللَّهِ وَخَاصَّتُهُ»</span>`;
    const hadithSourceLine = `<div style="${narratorStyle} margin-top:8px; padding-top:6px; border-top:1px solid rgba(253, 230, 138, 0.2); font-weight:600;">عن أنس بن مالك رضي الله عنه — رواه ابن ماجه</div>`;

    const nameHighlight = `<span style="${nameStyle}">${safeName || 'متنافس'}</span>`;

    const ordinals = {
        1: 'المركز الأول', 2: 'المركز الثاني', 3: 'المركز الثالث',
        4: 'المركز الرابع', 5: 'المركز الخامس', 6: 'المركز السادس',
        7: 'المركز السابع', 8: 'المركز الثامن', 9: 'المركز التاسع', 10: 'المركز العاشر'
    };
    const rankLabel = ordinals[rank] || `المركز ${rank}`;
    const rankHighlight = `<strong style="${rankStyle}">${rankLabel}</strong>`;

    if (points > 0 && rank === 1) {
        return `<div ${bodyDivStyle}>💎 هنيئاً لك الصدارة و ${rankHighlight} يا ${nameHighlight} ! همّةٌ تعانق السماء وسبّاقٌ إلى الخيرات؛ ${hadithTextOnly} ، اثبت على القمة وضاعف وردك ليظل القرآن شفيعاً لك ونوراً في الدنيا والآخرة.</div>${hadithSourceLine}`;
    } else if (points > 0 && (rank === 2 || rank === 3)) {
        return `<div ${bodyDivStyle}>🔥 أحسنت يا ${nameHighlight} ، أنت في ${rankHighlight} وعلى بُعد خطوات يسيرة من الصدارة! شكر الله سعيك وبارك في همّتك مع كتابه؛ ${hadithTextOnly} ، شدّ العزم وزد وردك اليوم لتنتزع المركز الأول!</div>${hadithSourceLine}`;
    } else if (points > 0 && rank >= 4 && rank <= 10) {
        return `<div ${bodyDivStyle}>🌟 بوركت همّتك يا ${nameHighlight} بحلولك في ${rankHighlight} ضمن نخبة العشرة الأوائل! وجودك في لوحة الشرف دليل حرصك ومجاهدتك مع القرآن الكريم؛ ${hadithTextOnly} ، واصل المسير ونافس بقوة نحو المراكز الأولى!</div>${hadithSourceLine}`;
    } else {
        const namePart = safeName ? ` يا ${nameHighlight} ` : ' ';
        return `<div ${bodyDivStyle}>🌱 مرحباً بك في سباق الخير${namePart}! كل آية تقرؤها وسورة تراجعها ترفعك درجات وتقرّبك من لوحة الشرف؛ ${hadithTextOnly} ، ابدأ الآن وسجّل وردك لتنافس على المراكز العشرة الأولى!</div>${hadithSourceLine}`;
    }
}

window.dedupeLeaderboardPlayers = function(list) {
  if (!Array.isArray(list)) return [];
  const norm = (s) => String(s || "").trim().replace(/\s+/g, " ").toLowerCase();
  const myIdVal = (typeof state !== "undefined" && state && state.myId) ? String(state.myId) : ((typeof myMutanafisId !== "undefined" && myMutanafisId) ? String(myMutanafisId) : String(localStorage.getItem("mutanafisun_user_id") || ""));
  const map = new Map();
  for (const item of list) {
    if (!item || typeof item !== "object") continue;
    const rawName = String(item.name || "").trim();
    const key = norm(rawName);
    if (!key) continue;
    const prev = map.get(key);
    if (!prev) {
      map.set(key, Object.assign({}, item, { name: rawName }));
    } else {
      const pPts = Number(prev.points || 0);
      const cPts = Number(item.points || 0);
      const keepPrevId = (myIdVal && String(prev.id || "") === myIdVal) ? prev.id : null;
      const keepCurId  = (myIdVal && String(item.id || "") === myIdVal) ? item.id : null;
      const best = cPts >= pPts ? Object.assign({}, prev, item, { name: rawName || prev.name }) : Object.assign({}, item, prev, { name: prev.name || rawName });
      best.id = keepPrevId || keepCurId || best.id;
      best.points = Math.max(pPts, cPts);
      best.verses = Math.max(Number(prev.verses || 0), Number(item.verses || 0));
      best.readingVerses = Math.max(Number(prev.readingVerses || 0), Number(item.readingVerses || 0));
      best.salawat = Math.max(Number(prev.salawat || 0), Number(item.salawat || 0));
      best.reviewSurahs = Math.max(Number(prev.reviewSurahs || 0), Number(item.reviewSurahs || 0));
      best.khatmat = Math.max(Number(prev.khatmat || 0), Number(item.khatmat || 0));
      map.set(key, best);
    }
  }
  return Array.from(map.values()).sort((a, b) => Number(b.points || 0) - Number(a.points || 0));
};
        function updateLeaderboardModalGreeting() {
            const el = document.getElementById('modalLbGreetingText');
            if (!el) return;
            const rawName = (localStorage.getItem('quran_username') || document.getElementById('usernameInput')?.value || '').trim();
            const state = window.latestLeaderboardState || { players: [], myId: localStorage.getItem('mutanafisun_user_id') };
            const players = window.dedupeLeaderboardPlayers(state.players || []);
    const __normName = (s) => String(s || '').trim().replace(/\s+/g, ' ').toLowerCase();
    const __uiName = (localStorage.getItem('quran_username') || '').trim();
    let myIdx = players.findIndex(p => state.myId && p.id === state.myId);
    if (myIdx === -1 && __uiName) { myIdx = players.findIndex(p => __normName(p.name) === __normName(__uiName)); }
    const myPlayer = myIdx !== -1 ? players[myIdx] : null;
    const myPoints = myPlayer ? Number(myPlayer.points || 0) : 0;
    const myRank = myIdx !== -1 ? myIdx + 1 : (players.length + 1);
            el.innerHTML = buildLeaderboardGreetingHTML(rawName, myRank, myPoints, false);
        }

        function toggleLeaderboardModal() {
            const modal = document.getElementById('leaderboardModal');
            if (modal) {
                modal.classList.toggle('hidden');
                if (!modal.classList.contains('hidden')) {
                    updateLeaderboardModalGreeting();
                }
            }
        }

        function saveUsername() {
    const inputEl = document.getElementById('usernameInput');
    username = inputEl?.value || '';
    localStorage.setItem('quran_username', username);
    updateReaderBadgeUI(username);
    renderKhatmahCards();
    renderBadges();

    const norm = (s) => String(s || '').trim().replace(/\s+/g, ' ').toLowerCase();
    const currentNorm = norm(username);
    const state = window.latestLeaderboardState || { players: [], myId: '' };
    const myId = state.myId || localStorage.getItem('mutanafisun_user_id') || '';

    const ownNamesRaw = JSON.parse(localStorage.getItem('mutanafisun_own_names') || '[]');
    const ownNamesNorm = new Set(ownNamesRaw.map(norm).filter(Boolean));
    if (currentNorm) {
        ownNamesNorm.add(currentNorm);
        localStorage.setItem('mutanafisun_own_names', JSON.stringify([...ownNamesNorm]));
    }

    let hintEl = document.getElementById('usernameDuplicateHint');
    const hostContainer = inputEl?.closest('.name-shine-wrap') || inputEl?.parentElement;
    if (!hintEl && hostContainer) {
        hintEl = document.createElement('div');
        hintEl.id = 'usernameDuplicateHint';
        hintEl.className = 'block w-full basis-full text-[11px] text-amber-300 bg-amber-950/60 border border-amber-500/30 rounded-lg px-2.5 py-1 mt-1.5 hidden';
        hostContainer.insertAdjacentElement('afterend', hintEl);
    }

    if (hintEl) {
        const isTakenByOther = Boolean(currentNorm)
            && !ownNamesNorm.has(currentNorm)
            && Array.isArray(state.players)
            && state.players.some(
                (p) => p && norm(p.name) === currentNorm && (!myId || p.id !== myId)
            );
        if (isTakenByOther) {
            hintEl.textContent = 'تنبيه: هذا الاسم مستخدم حالياً في لوحة الشرف؛ يُفضّل إضافة اسم ثنائي أو لقب لتمييز حسابك.';
            hintEl.classList.remove('hidden');
        } else {
            hintEl.textContent = '';
            hintEl.classList.add('hidden');
        }
    }

    if (typeof window.syncUserLeaderboard === 'function' && window.latestUserStats) {
        window.syncUserLeaderboard(window.latestUserStats);
    }
}

        function applyTheme() {
            document.documentElement.classList.add('dark');
        }

        function initSurahDropdown() {
            const select = document.getElementById('entrySurah');
            if (!select) return;
            select.innerHTML = '';
            surahsData.forEach((s, index) => {
                const opt = document.createElement('option');
                opt.value = s.name;
                opt.textContent = `${index + 1}. سورة ${s.name} (${s.total} آية)`;
                select.appendChild(opt);
            });
            const dateInput = document.getElementById('entryDate');
            if (dateInput && !dateInput.value) {
                dateInput.value = (() => { const now = new Date(); return `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`; })();
            }
        }

        function saveToLocalStorage() {
            localStorage.setItem('quran_entries', JSON.stringify(entries));
        }

        function addEntry(e) {
            if (e) e.preventDefault();
            const prevScrollY = window.scrollY;

            if (!ensureReaderName()) return;
            const type = document.getElementById('entryType').value;

            const toInputEl = document.getElementById('entryTo');
            const surahSelectEl = document.getElementById('entrySurah');
            if (type === 'صلاة على النبي') {
                if (toInputEl) toInputEl.required = false;
                if (surahSelectEl) surahSelectEl.required = false;
            } else {
                if (toInputEl) toInputEl.required = true;
                if (surahSelectEl) surahSelectEl.required = true;
            }

            const date = document.getElementById('entryDate').value;
            const editIndex = parseInt(document.getElementById('editIndex').value);
            const t = translations.ar || {};

            localStorage.setItem('last_entry_type', type);

            if (type === 'صلاة على النبي') {
                const countInput = parseInt(document.getElementById('entryFrom').value);
                if (!countInput || countInput <= 0) {
                    alert('الرجاء إدخال عدد صحيح لمرات الصلاة على النبي.');
                    return;
                }

                const newEntry = {
                    date: date,
                    type: type,
                    surah: 'الصلاة على النبي ﷺ',
                    from: 1,
                    to: countInput,
                    count: countInput,
                    pages: 0,
                    letters: 0
                };

                if (editIndex >= 0) {
                    const oldItem = entries[editIndex];
                    if (oldItem.type === 'صلاة على النبي') {
                        const diff = countInput - oldItem.count;
                        if (diff !== 0 && typeof window.updateCloudSalawat === 'function') window.updateCloudSalawat(diff);
                    } else {
                        if (typeof window.updateCloudSalawat === 'function') window.updateCloudSalawat(countInput);
                        if (typeof window.updateCloudVerses === 'function') window.updateCloudVerses(-oldItem.count);
                    }
                    entries[editIndex] = newEntry;
                    document.getElementById('editIndex').value = '-1';
                    const btnTextEl = document.getElementById('btnaddtext') || document.getElementById('btnAddText');
                    if (btnTextEl) btnTextEl.textContent = t.btnAdd || 'إضافة الإنجاز';
                } else {
                    if (typeof window.updateCloudSalawat === 'function') window.updateCloudSalawat(countInput);
                    entries.push(newEntry);
                }
            } else {
                const surahName = document.getElementById('entrySurah').value;
                let rawFrom = parseInt(document.getElementById('entryFrom').value);
                let rawTo = parseInt(document.getElementById('entryTo').value);

                const sObj = surahsData.find(s => s.name === surahName);
                if (!sObj) return;

                let from = Math.min(rawFrom, rawTo);
                let to = Math.max(rawFrom, rawTo);

                if (to > sObj.total) {
                    alert(`خطأ: سورة ${surahName} تتكون من ${sObj.total} آية فقط! لا يمكنك إدخال آية تتجاوز هذا العدد.`);
                    return;
                }

                const count = Math.abs((to - from) + 1);
            if (String(type || '').trim() === 'حفظ' && typeof window.__checkHifzOverlapGlobalV66 === 'function') {
                const _sNameForChk = (typeof sObj !== 'undefined' && sObj && sObj.name) ? sObj.name : ((document.getElementById('entrySurah') && document.getElementById('entrySurah').value) || '');
                const _exclIdx = (Number.isFinite(editIndex) && editIndex >= 0) ? editIndex : -1;
                const _dupA = window.__checkHifzOverlapGlobalV66(_sNameForChk, from, to, _exclIdx);
                if (_dupA) {
                    alert('تم تسجيل حفظ هذا المقطع سابقاً (' + (_dupA.surah || _sNameForChk) + ' ' + _dupA.from + '–' + _dupA.to + '). لا يمكن تكرار الحفظ — يمكنك تسجيله كمراجعة أو قراءة.');
                    return;
                }
            }
                const pages = parseFloat((count / 6).toFixed(1));
                const lettersPerVerse = sObj.letters / sObj.total;
                const letters = Math.round(count * lettersPerVerse);

                const newEntry = {
                    date: date,
                    type: type,
                    surah: surahName,
                    from: from,
                    to: to,
                    count: count,
                    pages: pages,
                    letters: letters
                };

                if (editIndex >= 0) {
                    const oldItem = entries[editIndex];
                    if (oldItem.type === 'صلاة على النبي') {
                        if (typeof window.updateCloudSalawat === 'function') window.updateCloudSalawat(-oldItem.count);
                        if (typeof window.updateCloudVerses === 'function') window.updateCloudVerses(count);
                    } else {
                        const diffVerses = count - oldItem.count;
                        if (diffVerses !== 0 && typeof window.updateCloudVerses === 'function') window.updateCloudVerses(diffVerses);
                    }

                    entries[editIndex] = newEntry;
                    document.getElementById('editIndex').value = '-1';
                    const btnTextEl = document.getElementById('btnaddtext') || document.getElementById('btnAddText');
                    if (btnTextEl) btnTextEl.textContent = t.btnAdd || 'إضافة الإنجاز';
                } else {
                    // 🌟 الرفع الفوري للآيات للسحاب عند الإضافة الجديدة (أما سور المراجعة والختمات فسترفعها renderAll تلقائياً عند اكتمال السورة)
                    if (typeof window.updateCloudVerses === 'function') window.updateCloudVerses(count);
                    
                    entries.push(newEntry);
                }
            }

            saveToLocalStorage();
            renderAll();

            document.getElementById('entryFrom').value = '';
            if (toInputEl) toInputEl.value = '';
            document.getElementById('entryDate').value = (() => { const now = new Date(); return `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`; })();
            
            if (typeof selectEntryTypePill === 'function') {
                selectEntryTypePill(type);
            } else {
                const typeSelect = document.getElementById('entryType');
                if (typeSelect) {
                    typeSelect.value = type;
                    if (typeof onEntryTypeChange === 'function') onEntryTypeChange(type);
                }
            }

            requestAnimationFrame(() => {
                window.scrollTo({ top: prevScrollY, behavior: 'instant' });
            });
        }

        function selectEntryTypePill(type) {
            const hiddenInp = document.getElementById('entryType');
            if (hiddenInp) hiddenInp.value = type;
            localStorage.setItem('last_entry_type', type);

            const pillStyles = {
                'حفظ': 'border-indigo-500/80 bg-indigo-500/20 text-indigo-300 shadow-[0_0_10px_rgba(99,102,241,0.28)]',
                'مراجعة': 'border-amber-500/80 bg-amber-500/20 text-amber-300 shadow-[0_0_10px_rgba(245,158,11,0.28)]',
                'قراءة': 'border-sky-400/80 bg-sky-500/20 text-sky-300 shadow-[0_0_10px_rgba(56,189,248,0.3)]',
                'صلاة على النبي': 'border-emerald-500/80 bg-emerald-500/20 text-emerald-300 shadow-[0_0_10px_rgba(16,185,129,0.28)]'
            };

            document.querySelectorAll('#entryTypePills .entry-type-pill').forEach(btn => {
                const btnType = btn.getAttribute('data-type');
                btn.className = 'entry-type-pill flex items-center justify-center gap-1 py-1.5 px-2 rounded-lg text-xs font-extrabold transition-[opacity,transform] duration-150 border ' +
                    (btnType === type ? (pillStyles[btnType] || pillStyles['مراجعة']) : 'border-transparent text-slate-300 hover:bg-slate-800');
            });

            if (typeof onEntryTypeChange === 'function') {
                onEntryTypeChange(type);
            }
        }

        function selectQuickEntryTypePill(type) {
            const hiddenInp = document.getElementById('quickEntryType');
            if (hiddenInp) hiddenInp.value = type;

            const pillStyles = {
                'حفظ': 'border-indigo-500/80 bg-indigo-500/20 text-indigo-300 shadow-[0_0_10px_rgba(99,102,241,0.28)]',
                'مراجعة': 'border-amber-500/80 bg-amber-500/20 text-amber-300 shadow-[0_0_10px_rgba(245,158,11,0.28)]',
                'قراءة': 'border-sky-400/80 bg-sky-500/20 text-sky-300 shadow-[0_0_10px_rgba(56,189,248,0.3)]'
            };

            document.querySelectorAll('#quickEntryTypePills .quick-type-pill').forEach(btn => {
                const btnType = btn.getAttribute('data-type');
                btn.className = 'quick-type-pill flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-extrabold transition-all border ' +
                    (btnType === type ? (pillStyles[btnType] || pillStyles['مراجعة']) : 'border-transparent text-slate-300 hover:bg-slate-800');
            });
        }

        function onEntryTypeChange(type) {
    const fromLabel = document.getElementById('labelFrom');
    const fromInput = document.getElementById('entryFrom');
    const toInput = document.getElementById('entryTo');
    const surahSelect = document.getElementById('entrySurah');
    
    // الحصول على الحاويات الأب (Divs) الخاصة بالحقول لإخفائها وإظهارها
    const surahContainer = surahSelect?.closest('div');
    const fromContainer = fromInput?.closest('div');
    const toContainer = toInput?.closest('div'); // حاوية حقل "إلى آية"
    
    if (type === 'صلاة على النبي') {
        if (fromLabel) fromLabel.textContent = "عدد مرات الصلاة";
        if (fromInput) {
            fromInput.placeholder = "مثال: 100";
        }
        if (surahContainer) surahContainer.style.display = 'none';
        if (toContainer) toContainer.style.display = 'none'; // إخفاء "إلى آية" للصلوات
        
        if (toInput) {
            toInput.required = false;
            toInput.value = "1";
        }
        if (surahSelect) surahSelect.required = false;
    } else {
        if (fromLabel) fromLabel.textContent = "من آية";
        if (fromInput) {
            fromInput.placeholder = "1";
        }
        if (surahContainer) surahContainer.style.display = 'block';
        if (toContainer) toContainer.style.display = 'block'; // 🌟 إظهار "إلى آية" بوضوح للحفظ والمراجعة
        
        if (toInput) {
            toInput.required = true;
            toInput.value = "";
        }
        if (surahSelect) {
            surahSelect.required = true;
        }
    }
}

        function editEntry(index) {
    const item = entries[index];
    if (!item) return;

    if (typeof window.canStudentModifyEntry === 'function') {
        const entryKey = item.id || ('idx_' + index + '_' + (item.date || '') + '_' + (item.type || '') + '_' + (item.surah || ''));
        if (!window.canStudentModifyEntry(entryKey)) {
            alert('هذا السجل معتمد أو مقفول من المشرف ولا يمكن تعديله.');
            return;
        }
    }

    document.getElementById('entryDate').value = item.date;

    if (typeof selectEntryTypePill === 'function') {
        selectEntryTypePill(item.type);
    } else {
        const typeSelect = document.getElementById('entryType');
        if (typeSelect) {
            typeSelect.value = item.type;
            if (typeof onEntryTypeChange === 'function') {
                onEntryTypeChange(item.type);
            }
        }
    }

    if (item.type === 'صلاة على النبي') {
        const countInput = document.getElementById('entryCount') || document.getElementById('entryFrom');
        if (countInput) {
            countInput.value = item.count || Math.abs(item.to || 1);
        }
    } else {
        const fromInput = document.getElementById('entryFrom');
        const toInput = document.getElementById('entryTo');
        if (fromInput) fromInput.value = Math.min(item.from || 1, item.to || 1);
        if (toInput) toInput.value = Math.max(item.from || 1, item.to || 1);

        const surahSelect = document.getElementById('entrySurah');
        if (surahSelect) surahSelect.value = item.surah || '';
    }

    document.getElementById('editIndex').value = index;

    const t = translations.ar || {};
    const btnAddText = document.getElementById('btnaddtext') || document.getElementById('btnAddText');
    if (btnAddText) {
        btnAddText.textContent = t.btnUpdate || 'تحديث الإنجاز';
    }

    const formSection = document.getElementById('entryFormSection');
    if (formSection) {
        formSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else {
        window.scrollTo({ top: 300, behavior: 'smooth' });
    }
}
function getActiveEntriesList() {
            if (Array.isArray(window.entries)) return window.entries;
            if (typeof entries !== 'undefined' && Array.isArray(entries)) return entries;
            return [];
        }

        /* SE_RESET_SILENT_ON_TEMP_LOGOUT_V66 */
function resetDataDrawer(silent) {
    if (!silent && !confirm('هل تريد إعادة تعيين البيانات وإفراغ السجل بالكامل؟')) {
        return;
    }

    try {
        // 1. إفراغ المصفوفة العامة و window.entries معاً دون خصم من العدادات السحابية
        window.entries = [];
        try {
            if (typeof entries !== 'undefined') {
                entries = [];
            }
        } catch (_) {
            // تجاهل إذا كانت entries مقيدة في نطاق خارجي
        }

        // 2. مواءمة مرجع مزامنة سور المراجعة والختمات محلياً حتى لا يُحسب تفريغ المحلي كخصم سحابي
        const uid = localStorage.getItem('mutanafisun_stable_uid');
        if (uid) {
            localStorage.setItem('mutanafisun_last_review_' + uid, '0');
        }
        localStorage.setItem('mutanafisun_synced_review', '0');
        localStorage.setItem('mutanafisun_synced_khatmat', '0');

        if (typeof saveToLocalStorage === 'function') {
            saveToLocalStorage();
        }
        if (typeof renderAll === 'function') {
            renderAll();
        }
        /* SE_RESET_PULSE_V66 */
        try { localStorage.setItem('quran_entries', '[]'); } catch (_) {}
        try {
            if (typeof window.renderFuturEcg === 'function') window.renderFuturEcg();
            else if (typeof renderFuturEcg === 'function') renderFuturEcg();
        } catch (_) {}
    } catch (err) {
        console.error('resetDataDrawer error:', err);
        alert('تعذّر إتمام إعادة الضبط، راجع الكونسول.');
    }
}

        function printReport() {
            window.print();
        }

        function exportData() {
            const list = getActiveEntriesList();
            const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(list, null, 2));
            const dlAnchor = document.createElement('a');
            dlAnchor.setAttribute("href", dataStr);
            dlAnchor.setAttribute("download", "quran_tracker_batreno_backup.json");
            document.body.appendChild(dlAnchor);
            dlAnchor.click();
            dlAnchor.remove();
        }

        async function importData(event) {
            if (typeof window.guardMahdharaReset === 'function' && !window.guardMahdharaReset('importData')) {
                event.target.value = '';
                return;
            }
            if (!ensureReaderName()) {
                event.target.value = '';
                return;
            }
            const file = event.target.files[0];
            if (!file) return;
            const reader = new FileReader();

            if (file.name.endsWith('.json')) {
                reader.onload = function(e) {
                    try {
                        const importedData = JSON.parse(e.target.result);
                        if (!Array.isArray(importedData)) {
                            alert('ملف JSON غير صالح!');
                            event.target.value = '';
                            return;
                        }

                        const currentList = getActiveEntriesList();

                        // 1. حساب الإحصائيات القديمة قبل الاستيراد لمعرفة الفارق (للصلوات والآيات فقط)
                        let oldSalawat = 0, oldVerses = 0;
                        currentList.forEach(item => {
                            const c = Math.abs(item.count || 0);
                            if (item.type === 'صلاة على النبي') oldSalawat += c;
                            else oldVerses += c;
                        });

                        // 2. معالجة البيانات المستوردة وتصحيح نطاقاتها
                        const updatedEntries = importedData.map(item => {
                            const sObj = surahsData.find(s => s.name === item.surah);
                            let originalFrom = item.from !== undefined ? parseInt(item.from) : 1;
                            let originalTo = item.to !== undefined ? parseInt(item.to) : originalFrom;

                            if (isNaN(originalFrom)) originalFrom = 1;
                            if (isNaN(originalTo)) originalTo = originalFrom;

                            let f = Math.min(originalFrom, originalTo);
                            let t = Math.max(originalFrom, originalTo);

                            let c = item.type === 'صلاة على النبي' ? Math.abs(item.count || originalTo) : Math.abs((t - f) + 1);
                            if (item.type !== 'صلاة على النبي' && sObj && c > sObj.total) c = sObj.total;

                            return {
                                ...item,
                                from: f,
                                to: t,
                                count: c,
                                pages: item.type === 'صلاة على النبي' ? 0 : parseFloat((c / 6).toFixed(1))
                            };
                        });

                        // تحديث المصفوفة العامة و window.entries معاً
                        window.entries = updatedEntries;
                        if (typeof entries !== 'undefined') {
                            entries = updatedEntries;
                        }

                        // 3. حساب الإحصائيات الجديدة بعد الاستيراد
                        let newSalawat = 0, newVerses = 0;
                        updatedEntries.forEach(item => {
                            const c = Math.abs(item.count || 0);
                            if (item.type === 'صلاة على النبي') newSalawat += c;
                            else newVerses += c;
                        });

                        // 4. رفع الفارق تلقائياً إلى سحابة Firebase (أما سور المراجعة والختمات فسترفعها renderAll تلقائياً)
                        const diffSalawat = newSalawat - oldSalawat;
                        const diffVerses = newVerses - oldVerses;

                        if (diffSalawat !== 0 && typeof window.updateCloudSalawat === 'function') {
                            window.updateCloudSalawat(diffSalawat);
                        }
                        if (diffVerses !== 0 && typeof window.updateCloudVerses === 'function') {
                            window.updateCloudVerses(diffVerses);
                        }

                        saveToLocalStorage();
                        renderAll();
                        event.target.value = '';
                        alert('تم استيراد ملف JSON ومزامنة الأرقام مع السحابة بنجاح!');
                    } catch (err) {
                        console.error(err);
                        alert('ملف JSON غير صالح!');
                        event.target.value = '';
                    }
                };
                reader.readAsText(file);
            }
        }

        function formatKhatmahLabel(count, fallbackSuffix) {
            const n = Math.abs(Number(count) || 0);
            if (n === 1) return 'ختمة واحدة';
            if (n === 2) return 'ختمتان';
            const suffix = (n >= 3 && n <= 10) ? 'ختمات' : (fallbackSuffix || 'ختمة');
            return `${formatLargeNumber(n)} ${suffix}`;
        }

        function renderStats() {
            const list = typeof getActiveEntriesList === 'function'
                ? getActiveEntriesList()
                : (Array.isArray(window.entries) ? window.entries : []);
            const t = (typeof translations !== 'undefined' && translations && translations.ar) ? translations.ar : {};
            const surahsList = (typeof surahsData !== 'undefined' && Array.isArray(surahsData)) ? surahsData : [];
            const fmtNum = (n) => (typeof formatLargeNumber === 'function' ? formatLargeNumber(n) : String(n));

            let totalPrayers = 0;
            let hifzVerses = 0;
            let murajaahVerses = 0;
            let totalPages = 0;
            let hifzCount = 0;
            let totalLetters = 0;
            const uniqueDates = new Set();

            list.forEach((curr) => {
                if (!curr) return;
                const absCount = Math.abs(Number(curr.count) || 0);
                if (curr.date) uniqueDates.add(String(curr.date).trim());

                if (curr.type === 'صلاة على النبي') {
                    totalPrayers += absCount;
                    totalPages += Math.abs(Number(curr.pages) || 0);
                    return;
                }

                totalPages += Math.abs(Number(curr.pages) || (absCount / 6));
                if (curr.type === 'حفظ') {
                    hifzVerses += absCount;
                    hifzCount += 1;
                } else if (curr.type === 'مراجعة') {
                    murajaahVerses += absCount;
                }

                if (curr.letters) {
                    totalLetters += Number(curr.letters) || 0;
                } else {
                    const sObj = surahsList.find((s) => s.name === curr.surah);
                    const countForLetters = absCount || 5;
                    const l = (sObj && sObj.total)
                        ? Math.round(countForLetters * ((Number(sObj.letters) || 0) / Number(sObj.total)))
                        : countForLetters * 50;
                    totalLetters += l;
                }
            });

            const totalRewards = totalLetters * 10;

            const safeSetText = (id, val) => {
                const el = document.getElementById(id);
                if (el) el.textContent = val;
            };

            const safeSetHtml = (id, html) => {
                const el = document.getElementById(id);
                if (el) el.innerHTML = html;
            };

            const ayahSuffix = t.ayahSuffix || '';
            const formatCountHtml = (remVal, gradientClass) =>
                `<span class="inline-block bg-gradient-to-r ${gradientClass} bg-clip-text text-transparent font-extrabold text-xs">${fmtNum(remVal)}</span> / <span class="text-slate-300 font-semibold">6,236</span> ${ayahSuffix}`;

            const formatPctHtml = (pct, gradientClass) =>
                `<span class="inline-block bg-gradient-to-r ${gradientClass} bg-clip-text text-transparent font-extrabold text-xs">${pct.toFixed(1)}%</span>`;

            const hifzGrad = 'from-indigo-600 via-indigo-400 to-cyan-400';
            const murGrad = 'from-amber-600 via-amber-400 to-yellow-300';
            const totalGrad = 'from-teal-500 via-emerald-400 to-green-300';

            safeSetText('statHifzVerses', fmtNum(hifzVerses));
            safeSetText('statMurajaahVerses', fmtNum(murajaahVerses));
            safeSetText('statTotalPages', fmtNum(Math.round(totalPages)));
            safeSetText('statHifzCount', fmtNum(hifzCount));
            safeSetText('statTotalLetters', fmtNum(totalLetters));
            safeSetText('statTotalRewards', fmtNum(totalRewards));

            const streakDaysCount = uniqueDates.size;
            safeSetText('streakCountVal', fmtNum(streakDaysCount));
            safeSetText(
                'streakDays',
                typeof getArabicDayUnit === 'function'
                    ? getArabicDayUnit(streakDaysCount)
                    : (streakDaysCount >= 3 && streakDaysCount <= 10 ? 'أيام' : (streakDaysCount >= 11 ? 'يوماً' : 'يوم'))
            );
            safeSetText('statTotalPrayers', fmtNum(totalPrayers));

            const totalQuran = 6236;
            const applyBar = (prefix, verses, grad) => {
                const khatmat = Math.floor(verses / totalQuran);
                const rem = verses % totalQuran;
                const pct = Math.min(100, Math.max(0, (rem / totalQuran) * 100));
                safeSetText(`${prefix}KhatmatBadge`, formatKhatmahLabel(khatmat, t.badgeKhatmatSuffix));
                safeSetHtml(`${prefix}PercentText`, formatPctHtml(pct, grad));
                safeSetHtml(`${prefix}CountText`, formatCountHtml(rem, grad));
                const bar = document.getElementById(`${prefix}BarFill`);
                if (bar) bar.style.width = pct.toFixed(1) + '%';
            };

            applyBar('hifz', hifzVerses, hifzGrad);
            applyBar('murWerd', murajaahVerses, murGrad);
            applyBar('total', hifzVerses + murajaahVerses, totalGrad);
        }

        function renderBadges() {
            const container = document.getElementById('badgesContainer');
            if (!container) return;
            const t = translations.ar || {};
            
            const totalVersesAll = entries.filter(e => e.type !== 'صلاة على النبي').reduce((acc, curr) => acc + Math.abs(curr.count || 0), 0);
            const totalSalat = entries.filter(e => e.type === 'صلاة على النبي').reduce((acc, curr) => acc + Math.abs(curr.count || 0), 0);
            
            const totalQuran = 6236;
            const rawTotalPctAll = parseFloat(((totalVersesAll / totalQuran) * 100).toFixed(1));
            const totalPctAll = rawTotalPctAll >= 1000 ? formatLargeNumber(rawTotalPctAll) : rawTotalPctAll.toFixed(1);

            const completedHifzSurahs = entries.filter(e => {
                if (e.type !== 'حفظ') return false;
                const s = surahsData.find(sur => sur.name === e.surah);
                return s && s.total && e.to >= s.total;
            });
            const uniqueCompletedHifz = [...new Set(completedHifzSurahs.map(e => e.surah))].length;

            // قراءة جميع سجلات الحفظ وتحديد أقصى سورة وآية تم الوصول إليها في المصحف
            const surahOrderMap = new Map(
                (Array.isArray(surahsData) ? surahsData : []).map((s, idx) => [s.name, { num: idx + 1, total: s.total || 0 }])
            );

            // نهاية كل جزء في المصحف (رقم السورة، رقم الآية)
            const juzEndings = [
                [2, 141], [2, 252], [3, 92], [4, 23], [4, 147],
                [5, 81], [6, 110], [7, 87], [8, 40], [8, 75],
                [11, 5], [12, 52], [14, 52], [16, 128], [18, 74],
                [20, 135], [22, 78], [25, 20], [27, 55], [29, 45],
                [33, 30], [36, 27], [39, 31], [41, 46], [45, 37],
                [51, 30], [57, 29], [66, 12], [77, 50], [114, 6]
            ];

            let maxSurahNum = 0;
            let maxAyahInSurah = 0;

            entries.forEach(e => {
                if (e.type !== 'حفظ' || !e.surah) return;
                const info = surahOrderMap.get(e.surah);
                if (!info) return;

                const fromNum = Number(e.from) || 0;
                const toNum = Number(e.to) || 0;
                const countNum = Math.abs(Number(e.count) || 0);
                let reachedAyah = Math.max(fromNum, toNum);

                if (!reachedAyah && countNum > 0) {
                    reachedAyah = info.total ? Math.min(info.total, countNum) : countNum;
                }

                if (info.num > maxSurahNum) {
                    maxSurahNum = info.num;
                    maxAyahInSurah = reachedAyah;
                } else if (info.num === maxSurahNum && reachedAyah > maxAyahInSurah) {
                    maxAyahInSurah = reachedAyah;
                }
            });

            let completedJuz = 0;
            for (let j = 0; j < juzEndings.length; j++) {
                const [endSurah, endAyah] = juzEndings[j];
                if (maxSurahNum > endSurah || (maxSurahNum === endSurah && maxAyahInSurah >= endAyah)) {
                    completedJuz = j + 1;
                } else {
                    break;
                }
            }
            completedJuz = Math.min(30, completedJuz);

            let recitationLevel = "برونزي";
            if (totalVersesAll > 15000) recitationLevel = "أسطوري ⭐";
            else if (totalVersesAll > 10000) recitationLevel = "ماسي 💎";
            else if (totalVersesAll > 5000) recitationLevel = "ذهبي 🥇";
            else if (totalVersesAll > 2000) recitationLevel = "فضي 🥈";

            const activeDays = entries.length > 0 ? new Set(entries.map(e => e.date)).size : 0;
/* FUTUR_BADGE_START */
            var futurLastDate = null;
            if (Array.isArray(entries)) {
                for (var fi = 0; fi < entries.length; fi++) {
                    var rawD = entries[fi] && entries[fi].date ? String(entries[fi].date).trim() : '';
                    var dm = rawD.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
                    var dObj = dm
                        ? new Date(Number(dm[1]), Number(dm[2]) - 1, Number(dm[3]))
                        : (rawD ? new Date(rawD) : null);
                    if (dObj && !isNaN(dObj.getTime())) {
                        var dayOnly = new Date(dObj.getFullYear(), dObj.getMonth(), dObj.getDate());
                        if (!futurLastDate || dayOnly > futurLastDate) futurLastDate = dayOnly;
                    }
                }
            }
            var fNow = new Date();
            var fToday = new Date(fNow.getFullYear(), fNow.getMonth(), fNow.getDate());
            var futurGapDays = futurLastDate ? Math.max(0, Math.floor((fToday - futurLastDate) / 86400000)) : 0;
            var futurGapText = futurLastDate
                ? (futurGapDays === 0 ? 'نشط اليوم (0 يوم فتور)' : (futurGapDays + ' يوم فتور منذ ' + futurLastDate.getFullYear() + '-' + String(futurLastDate.getMonth() + 1).padStart(2, '0') + '-' + String(futurLastDate.getDate()).padStart(2, '0')))
                : 'لا توجد سجلات بعد';
            var futurValEl = document.getElementById('futurDaysVal');
            var futurPillEl = document.getElementById('futurStreakBadge');
            if (futurValEl) futurValEl.textContent = String(futurGapDays);
            var futurUnitEl = document.getElementById('futurDaysUnit');
            if (futurUnitEl) futurUnitEl.textContent = getArabicDayUnit(futurGapDays);
            if (futurPillEl) {
                futurPillEl.className = futurGapDays > 0
                    ? 'bg-rose-950/65 border border-rose-500/80 px-3 py-1.5 rounded-xl text-xs font-bold text-rose-300 flex items-center gap-1.5 shrink-0'
                    : 'bg-emerald-950/50 border border-emerald-800/80 px-3 py-1.5 rounded-xl text-xs font-bold text-emerald-300 flex items-center gap-1.5 shrink-0';
            }

            
/* FUTUR_BADGE_END */
/* FUTUR_PANEL_JS_START */
            (function renderFuturTimelinePanel() {
                var dateSet = {};
                if (Array.isArray(entries)) {
                    for (var i = 0; i < entries.length; i++) {
                        var raw = entries[i] && entries[i].date ? String(entries[i].date).trim() : '';
                        var m = raw.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
                        var dObj = m
                            ? new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]))
                            : (raw ? new Date(raw) : null);
                        if (dObj && !isNaN(dObj.getTime())) {
                            var key = dObj.getFullYear() + '-' + String(dObj.getMonth() + 1).padStart(2, '0') + '-' + String(dObj.getDate()).padStart(2, '0');
                            dateSet[key] = true;
                        }
                    }
                }
                var nowD = new Date();
                var endD = new Date(nowD.getFullYear(), nowD.getMonth(), nowD.getDate());
                var countGap = function(startD, inclusiveEndD) {
                    var gap = 0;
                    var total = 0;
                    var cur = new Date(startD.getFullYear(), startD.getMonth(), startD.getDate());
                    while (cur <= inclusiveEndD) {
                        total++;
                        var k = cur.getFullYear() + '-' + String(cur.getMonth() + 1).padStart(2, '0') + '-' + String(cur.getDate()).padStart(2, '0');
                        if (!dateSet[k]) gap++;
                        cur.setDate(cur.getDate() + 1);
                    }
                    return { gap: gap, total: total, active: total - gap };
                };

                var wStart = new Date(endD.getFullYear(), endD.getMonth(), endD.getDate() - 6);
                var mStart = new Date(endD.getFullYear(), endD.getMonth(), endD.getDate() - 29);
                var yStart = new Date(endD.getFullYear(), 0, 1);

                var wRes = countGap(wStart, endD);
                var mRes = countGap(mStart, endD);
                var yRes = countGap(yStart, endD);

                var setText = function(id, txt, isAlert) {
                    var el = document.getElementById(id);
                    if (!el) return;
                    el.textContent = txt;
                    if (typeof isAlert === 'boolean') {
                        el.className = isAlert
                            ? 'text-xl font-extrabold text-rose-400'
                            : 'text-xl font-extrabold text-emerald-400';
                    }
                };

                setText('futurWeekDays', formatArabicDaysPhrase(wRes.gap), wRes.gap > 0);
                setText('futurMonthDays', formatArabicDaysPhrase(mRes.gap), mRes.gap > 0);
                setText('futurYearDays', formatArabicDaysPhrase(yRes.gap), yRes.gap > 0);

                var setSub = function(id, txt) {
                    var el = document.getElementById(id);
                    if (el) el.textContent = txt;
                };
                setSub('futurWeekDetail', 'نشط ' + wRes.active + ' من ' + wRes.total + ' أيام');
                setSub('futurMonthDetail', 'نشط ' + mRes.active + ' من ' + mRes.total + ' يوماً');
                setSub('futurYearDetail', 'نشط ' + yRes.active + ' من ' + yRes.total + ' يوماً');

                var stEl = document.getElementById('futurPanelStatus');
                if (stEl) {
                    stEl.textContent = (typeof futurGapDays !== 'undefined' && futurGapDays > 0)
                        ? ('فتور حالي: ' + formatArabicDaysPhrase(futurGapDays))
                        : 'نشط اليوم (0 يوم فتور حالي)';
                    stEl.className = (typeof futurGapDays !== 'undefined' && futurGapDays > 0)
                        ? 'w-full sm:w-auto text-center text-xs font-bold px-2.5 py-1 rounded-lg bg-rose-950/70 text-rose-300 border border-rose-500/50'
                        : 'w-full sm:w-auto text-center text-xs font-bold px-2.5 py-1 rounded-lg bg-emerald-950/60 text-emerald-300 border border-emerald-700/60';
                }
            })();
/* FUTUR_PANEL_JS_END */
/* FUTUR_CHART_JS_START */
            window._futurLiveEnabled = window._futurLiveEnabled || false;
            window._futurLiveShiftPx = window._futurLiveShiftPx || 0;
            window._futurLiveRafId = window._futurLiveRafId || null;
            window._futurExpandedOpen = window._futurExpandedOpen || false;
            window._futurChartView = window._futurChartView || 'ecg';

            window.syncFuturViewButtons = function syncFuturViewButtons(activeView) {
                var currentView = String(activeView || window._futurChartView || 'ecg');
                var viewBtns = document.querySelectorAll('.futur-view-btn, [data-futur-view]');
                for (var v = 0; v < viewBtns.length; v++) {
                    var btnEl = viewBtns[v];
                    var vVal = btnEl.getAttribute('data-futur-view');
                    var isSelected = String(vVal) === currentView;
                    btnEl.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
                    btnEl.className = isSelected
                        ? 'futur-view-btn px-2.5 py-1 rounded-lg text-xs font-bold bg-emerald-600 text-white border border-emerald-400/50 shadow-sm transition cursor-pointer'
                        : 'futur-view-btn px-2.5 py-1 rounded-lg text-xs font-bold text-slate-300 hover:bg-slate-800 hover:text-white border border-transparent transition cursor-pointer';
                }
            };

            window.setFuturChartView = function setFuturChartView(viewMode) {
                window._futurChartView = (['ecg','spectrum','heatmap','rings'].indexOf(viewMode) >= 0) ? viewMode : (viewMode === 'arc' ? 'rings' : 'ecg');
                window.syncFuturViewButtons(window._futurChartView);
                if (typeof window.renderFuturEcg === 'function') {
                    window.renderFuturEcg(window._futurHeatmapMode || 30, true);
                }
            };

            window.promptFuturCustomDays = function promptFuturCustomDays(isSmart) {
    try {
        var cur = Number(window._futurHeatmapMode);
        var defVal = (cur && !isNaN(cur) && cur !== 30 && cur !== 90) ? String(cur) : '7';
        var ans = window.prompt('أدخل عدد الأيام للعرض (مثلاً: 7، 14، 180، 365):', defVal);
        if (ans === null) return;
        var cleaned = String(ans).replace(/[٠-٩]/g, function(d){ return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }).trim();
        var num = Math.floor(Number(cleaned));
        if (!num || isNaN(num) || num < 1) {
            window.alert('الرجاء إدخال رقم أيام صحيح (1 أو أكثر).');
            return;
        }
        if (num > 3650) num = 3650;
        if (isSmart && typeof window.__smartSetFuturRange === 'function') {
            window.__smartSetFuturRange(num);
        } else if (typeof window.renderFuturEcg === 'function') {
            window.renderFuturEcg(num);
        }
    } catch (_) {}
};
window.syncFuturRangeButtons = function syncFuturRangeButtons(activeMode) {
                var currentMode = String(activeMode || window._futurHeatmapMode || 30);
                var allRangeButtons = document.querySelectorAll('.futur-range-btn, [data-futur-range]');
                for (var b = 0; b < allRangeButtons.length; b++) {
                    var btnEl = allRangeButtons[b];
                    var bVal = btnEl.getAttribute('data-futur-range');
                    if (bVal === null || bVal === undefined) {
                        var onclickAttr = btnEl.getAttribute('onclick') || '';
                        var matchNum = onclickAttr.match(/renderFuturEcg\s*&&\s*window\.renderFuturEcg\s*\(\s*('[^']+'|"[^"]+"|\d+)\s*\)/) ||
                                         onclickAttr.match(/renderFuturEcg\s*\(\s*('[^']+'|"[^"]+"|\d+)\s*\)/);
                        if (matchNum && matchNum[1]) {
                            bVal = matchNum[1].replace(/^['"]|['"]$/g, '');
                            btnEl.setAttribute('data-futur-range', bVal);
                        }
                    }
                    var isSelected = String(bVal) === currentMode;
                    btnEl.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
                    btnEl.className = isSelected
                        ? 'futur-range-btn px-2.5 py-1 rounded-lg text-xs font-bold bg-rose-600 text-white border border-rose-400/50 shadow-sm transition cursor-pointer'
                        : 'futur-range-btn px-2.5 py-1 rounded-lg text-xs font-bold text-slate-300 hover:bg-slate-800 hover:text-white border border-transparent transition cursor-pointer';
                }
            };

            window.updateFuturLiveUi = function updateFuturLiveUi() {
                var active = !!window._futurLiveEnabled;
                var pairs = [
                    ['futurLivePulseBtn', 'futurLivePulseIcon', 'futurLivePulseLabel'],
                    ['futurModalLiveBtn', 'futurModalLiveIcon', 'futurModalLiveLabel']
                ];
                for (var i = 0; i < pairs.length; i++) {
                    var btn = document.getElementById(pairs[i][0]);
                    var icon = document.getElementById(pairs[i][1]);
                    var label = document.getElementById(pairs[i][2]);
                    if (btn) {
                        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
                        btn.className = active
                            ? 'inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold whitespace-nowrap bg-emerald-500 text-slate-950 border border-emerald-300 transition cursor-pointer shrink-0 shadow'
                            : 'inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold whitespace-nowrap bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 transition cursor-pointer shrink-0';
                    }
                    if (icon) icon.textContent = active ? '⏸' : '▶';
                    if (label) label.textContent = active ? 'إيقاف النبض' : 'نبض لايف';
                }
            };

            window.stopFuturLivePulse = function stopFuturLivePulse(silent) {
                var wasActive = !!window._futurLiveEnabled;
                window._futurLiveEnabled = false;
                if (window._futurLiveRafId) {
                    window.cancelAnimationFrame(window._futurLiveRafId);
                    window._futurLiveRafId = null;
                }
                if (typeof window.updateFuturLiveUi === 'function') {
                    window.updateFuturLiveUi();
                }
                if (!silent && wasActive && typeof window.renderFuturEcg === 'function') {
                    window.renderFuturEcg(window._futurHeatmapMode || 30, true);
                }
            };

            window.toggleFuturLivePulse = function toggleFuturLivePulse() {
                if (window._futurLiveEnabled) {
                    window.stopFuturLivePulse(false);
                    return;
                }

                window._futurLiveEnabled = true;
                window.updateFuturLiveUi();

                if (window._futurLiveRafId) {
                    window.cancelAnimationFrame(window._futurLiveRafId);
                    window._futurLiveRafId = null;
                }

                var lastTime = null;
                var animateFrame = function(ts) {
                    if (!window._futurLiveEnabled) {
                        window._futurLiveRafId = null;
                        return;
                    }
                    if (document.hidden) {
                        window.stopFuturLivePulse(true);
                        return;
                    }
                    if (!lastTime) lastTime = ts;
                    var dt = Math.min(0.05, (ts - lastTime) / 1000);
                    lastTime = ts;

                    window._futurLiveShiftPx += dt * 95;

                    if (typeof window.renderFuturEcg === 'function') {
                        window.renderFuturEcg(window._futurHeatmapMode || 30, true, ts);
                    }
                    window._futurLiveRafId = window.requestAnimationFrame(animateFrame);
                };
                window._futurLiveRafId = window.requestAnimationFrame(animateFrame);
            };

            window.setupFuturAutoStopGuards = function setupFuturAutoStopGuards() {
                if (window._futurAutoStopBound) return;
                window._futurAutoStopBound = true;

                document.addEventListener('visibilitychange', function() {
                    if (document.hidden && window._futurLiveEnabled) {
                        window.stopFuturLivePulse(true);
                    }
                });

                window.addEventListener('blur', function() {
                    if (window._futurLiveEnabled) {
                        window.stopFuturLivePulse(true);
                    }
                });

                var checkCardInView = function() {
                    if (!window._futurLiveEnabled) return;
                    if (document.getElementById('futurExpandedModal')) return;
                    var card = document.getElementById('futurHeatmapCard');
                    if (!card) return;
                    var rect = card.getBoundingClientRect();
                    var vh = window.innerHeight || document.documentElement.clientHeight || 0;
                    var visiblePx = Math.min(rect.bottom, vh) - Math.max(rect.top, 0);
                    if (visiblePx < Math.min(60, rect.height * 0.25)) {
                        window.stopFuturLivePulse(false);
                    }
                };

                window.addEventListener('scroll', checkCardInView, { passive: true });
                window.addEventListener('resize', checkCardInView, { passive: true });

                if (typeof window.IntersectionObserver === 'function') {
                    var cardEl = document.getElementById('futurHeatmapCard');
                    if (cardEl) {
                        var obs = new IntersectionObserver(function(entriesList) {
                            if (!window._futurLiveEnabled) return;
                            if (document.getElementById('futurExpandedModal')) return;
                            var anyVisible = false;
                            for (var i = 0; i < entriesList.length; i++) {
                                if (entriesList[i].isIntersecting && entriesList[i].intersectionRatio > 0.15) {
                                    anyVisible = true;
                                }
                            }
                            if (!anyVisible) {
                                window.stopFuturLivePulse(false);
                            }
                        }, { threshold: [0, 0.15] });
                        obs.observe(cardEl);
                    }
                }
            };

            window.toggleFuturExpandedModal = function toggleFuturExpandedModal() {
    var modal = document.getElementById('futurExpandedModal');
    var label = document.getElementById('futurExpandLabel');

    if (window._futurModalResizeObserver) {
        try { window._futurModalResizeObserver.disconnect(); } catch (e) {}
        window._futurModalResizeObserver = null;
    }

    if (modal) {
        modal.remove();
        window._futurExpandedOpen = false;
        if (label) label.textContent = 'تكبير';

        window.requestAnimationFrame(function() {
            window.requestAnimationFrame(function() {
                if (typeof window.renderFuturEcg === 'function') {
                    window.renderFuturEcg(window._futurHeatmapMode || 30, true);
                }
            });
        });
        return;
    }

    modal = document.createElement('div');
    modal.id = 'futurExpandedModal';
    modal.dir = 'rtl';
    modal.className = 'fixed inset-0 z-[100050] bg-slate-950/90 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6'; modal.style.zIndex = '100050';
    modal.onclick = function(ev) {
        if (ev.target === modal) window.toggleFuturExpandedModal();
    };

    modal.innerHTML =
        '<div class="w-full max-w-6xl bg-slate-950 border border-rose-500/35 rounded-2xl p-4 sm:p-6 shadow-2xl flex flex-col gap-4 max-h-[92vh] min-w-0">' +
            '<div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">' +
                '<div class="flex items-center gap-2 min-w-0">' +
                    '<span class="text-xl shrink-0">❤️</span>' +
                    '<h3 class="font-bold text-rose-300 text-base sm:text-xl truncate">مقياس النبض الزمني للفتور والالتزام (عرض مكبّر)</h3>' +
                '</div>' +
                '<div class="flex items-center gap-2 flex-wrap">' +
                    '<div class="flex items-center gap-1 bg-slate-900 p-1 rounded-xl border border-slate-800">' +
                        '<button type="button" data-futur-view="ecg" onclick="window.setFuturChartView && window.setFuturChartView(\'ecg\')" class="futur-view-btn px-2.5 py-1 rounded-lg text-xs font-bold transition cursor-pointer">موجة ECG</button>' +
                        '<button type="button" data-futur-view="spectrum" onclick="window.setFuturChartView && window.setFuturChartView(\'spectrum\')" class="futur-view-btn px-2.5 py-1 rounded-md text-xs font-bold transition cursor-pointer">طيف الزخم</button> <button type="button" data-futur-view="heatmap" onclick="window.setFuturChartView && window.setFuturChartView(\'heatmap\')" class="futur-view-btn px-2.5 py-1 rounded-md text-xs font-bold transition cursor-pointer">مصفوفة الحرارة</button> <button type="button" data-futur-view="rings" onclick="window.setFuturChartView && window.setFuturChartView(\'rings\')" class="futur-view-btn px-2.5 py-1 rounded-md text-xs font-bold transition cursor-pointer">حلقات القياس</button>' +
                    '</div>' +
                    '<div class="flex items-center gap-1 bg-slate-900 p-1 rounded-xl border border-slate-800">' +
                        '<button type="button" data-futur-range="30" onclick="window.renderFuturEcg && window.renderFuturEcg(30)" class="futur-range-btn px-2.5 py-1 rounded-lg text-xs font-bold transition cursor-pointer">30 يوم</button>' +
                        '<button type="button" data-futur-range="90" onclick="window.renderFuturEcg && window.renderFuturEcg(90)" class="futur-range-btn px-2.5 py-1 rounded-lg text-xs font-bold transition cursor-pointer">90 يوم</button>' +
                        '<button type="button" data-futur-range="year" onclick="window.renderFuturEcg && window.renderFuturEcg(\'year\')" class="futur-range-btn px-2.5 py-1 rounded-lg text-xs font-bold transition cursor-pointer">السنة</button>' +
                                                    '<button type="button" data-futur-range="all" onclick="window.renderFuturEcg && window.renderFuturEcg(\'all\')" class="futur-range-btn px-2.5 py-1 rounded-lg text-xs font-bold transition cursor-pointer">الكل</button>' +
                            '<button type="button" data-futur-range="custom" onclick="window.promptFuturCustomDays && window.promptFuturCustomDays(false)" class="futur-range-btn px-2.5 py-1 rounded-lg text-xs font-bold transition cursor-pointer">مخصص</button>' +
                    '</div>' +
                    '<button type="button" id="futurModalLiveBtn" onclick="window.toggleFuturLivePulse && window.toggleFuturLivePulse()" class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 transition cursor-pointer">' +
                        '<span id="futurModalLiveIcon">▶</span>' +
                        '<span id="futurModalLiveLabel">نبض لايف</span>' +
                    '</button>' +
                    '<button type="button" onclick="window.toggleFuturExpandedModal && window.toggleFuturExpandedModal()" class="inline-flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-bold bg-rose-600/20 hover:bg-rose-600/35 text-rose-200 border border-rose-500/40 transition cursor-pointer">' +
                        '<span>✕</span>' +
                        '<span>تصغير</span>' +
                    '</button>' +
                '</div>' +
            '</div>' +
            '<div id="futurModalScrollWrap" class="relative h-72 sm:h-96 w-full min-w-0 rounded-xl bg-slate-900/80 border border-slate-800 overflow-hidden">' +
                '<div id="futurModalTrack" class="relative w-full h-full">' +
                    '<canvas id="futurModalCanvas" class="block w-full h-full"></canvas>' +
                '</div>' +
            '</div>' +
            '<div id="futurModalReadout" class="text-xs sm:text-sm text-slate-200 bg-slate-900/80 border border-slate-800 rounded-xl px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">' +
                '<span>مرّر المؤشر على المخطط أو بدّل بين موجة ECG والمؤشر القوسي.</span>' +
            '</div>' +
        '</div>';

    document.body.appendChild(modal);
    window._futurExpandedOpen = true;
    if (label) label.textContent = 'تصغير';
    if (typeof window.syncFuturViewButtons === 'function') window.syncFuturViewButtons(window._futurChartView || 'ecg');
    if (typeof window.syncFuturRangeButtons === 'function') window.syncFuturRangeButtons(window._futurHeatmapMode || 30);
    if (typeof window.updateFuturLiveUi === 'function') window.updateFuturLiveUi();

    var scrollWrap = document.getElementById('futurModalScrollWrap');
    var redrawModalChart = function() {
        if (!window._futurExpandedOpen) return;
        if (typeof window.renderFuturEcg === 'function') {
            window.renderFuturEcg(window._futurHeatmapMode || 30, true);
        }
    };

    if (scrollWrap && typeof ResizeObserver === 'function') {
        var lastW = 0;
        var lastH = 0;
        window._futurModalResizeObserver = new ResizeObserver(function(entries) {
            for (var i = 0; i < entries.length; i++) {
                var cr = entries[i].contentRect;
                var w = Math.round(cr.width);
                var h = Math.round(cr.height);
                if (w > 0 && h > 0 && (w !== lastW || h !== lastH)) {
                    lastW = w;
                    lastH = h;
                    window.requestAnimationFrame(redrawModalChart);
                }
            }
        });
        window._futurModalResizeObserver.observe(scrollWrap);
    }

    window.requestAnimationFrame(function() {
        window.requestAnimationFrame(redrawModalChart);
    });
};

            window._paintFuturArcGaugeOnTarget = function _paintFuturArcGaugeOnTarget(scrollWrap, track, canvas, readoutEl, dataPack, animTs) {
                if (!scrollWrap || !track || !canvas || !dataPack) return;

                scrollWrap.classList.remove('overflow-x-auto');
                scrollWrap.classList.add('overflow-hidden');
                scrollWrap.scrollLeft = 0;

                var dayNodes = dataPack.dayNodes || [];
                var isLive = !!window._futurLiveEnabled && dayNodes.length > 0;
                var width = Math.max(240, scrollWrap.clientWidth || 600);
                var height = Math.max(120, scrollWrap.clientHeight || 180);

                track.style.width = '100%';
                track.style.height = '100%';
                canvas.style.width = width + 'px';
                canvas.style.height = height + 'px';

                var ctx = canvas.getContext('2d');
                var dpr = window.devicePixelRatio || 1;
                canvas.width = Math.round(width * dpr);
                canvas.height = Math.round(height * dpr);
                ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
                ctx.clearRect(0, 0, width, height);

                var cx = width * 0.5;
                var cy = height * 0.52;
                var outerR = Math.max(42, Math.min(width, height) * 0.38);
                var innerR = outerR * 0.74;

                // تجميع الأيام إلى قطاعات قوسية (حتى 14 قطاعاً لوضوح عالٍ دون تزاحم)
                var maxSegments = Math.min(14, dayNodes.length);
                var buckets = [];
                if (maxSegments > 0) {
                    var chunkSize = dayNodes.length / maxSegments;
                    for (var s = 0; s < maxSegments; s++) {
                        var startIdx = Math.floor(s * chunkSize);
                        var endIdx = Math.max(startIdx + 1, Math.floor((s + 1) * chunkSize));
                        var actCnt = 0;
                        var totalCnt = 0;
                        var firstDate = dayNodes[startIdx].dateStr;
                        var lastDate = dayNodes[endIdx - 1].dateStr;
                        for (var k = startIdx; k < endIdx; k++) {
                            totalCnt++;
                            if (dayNodes[k].isAct) actCnt++;
                        }
                        var ratio = actCnt / totalCnt;
                        buckets.push({
                            isActive: ratio >= 0.35,
                            actCnt: actCnt,
                            totalCnt: totalCnt,
                            firstDate: firstDate,
                            lastDate: lastDate,
                            ratio: ratio
                        });
                    }
                }

                var startAngle = Math.PI * 0.78;
                var totalSweep = Math.PI * 1.44;
                var gapAngle = buckets.length > 1 ? Math.min(0.045, (totalSweep / buckets.length) * 0.18) : 0;
                var segSweep = buckets.length > 0 ? ((totalSweep - gapAngle * Math.max(0, buckets.length - 1)) / buckets.length) : 0;
                var rotShift = isLive ? (((animTs || 0) / 1400) % (Math.PI * 2)) : 0;

                var activeFocusIdx = isLive && buckets.length > 0
                    ? Math.floor((((animTs || 0) / 550) % buckets.length))
                    : -1;

                var arcHitboxes = [];

                for (var idx = 0; idx < buckets.length; idx++) {
                    var bkt = buckets[idx];
                    var a0 = startAngle + rotShift + idx * (segSweep + gapAngle);
                    var a1 = a0 + segSweep;
                    var isAct = bkt.isActive;
                    var isHighlighted = (idx === activeFocusIdx);

                    var fillGrad = ctx.createRadialGradient(cx, cy, innerR * 0.85, cx, cy, outerR * 1.15);
                    if (isAct) {
                        fillGrad.addColorStop(0, isHighlighted ? 'rgba(52, 211, 153, 0.98)' : 'rgba(16, 185, 129, 0.82)');
                        fillGrad.addColorStop(1, isHighlighted ? 'rgba(16, 185, 129, 0.92)' : 'rgba(5, 150, 105, 0.68)');
                    } else {
                        fillGrad.addColorStop(0, isHighlighted ? 'rgba(251, 113, 133, 0.95)' : 'rgba(244, 63, 94, 0.72)');
                        fillGrad.addColorStop(1, isHighlighted ? 'rgba(225, 29, 72, 0.88)' : 'rgba(190, 18, 60, 0.56)');
                    }

                    ctx.save();
                    if (isHighlighted) {
                        ctx.shadowColor = isAct ? 'rgba(16, 185, 129, 0.85)' : 'rgba(244, 63, 94, 0.85)';
                        ctx.shadowBlur = 18;
                    } else {
                        ctx.shadowColor = isAct ? 'rgba(16, 185, 129, 0.25)' : 'rgba(244, 63, 94, 0.22)';
                        ctx.shadowBlur = 6;
                    }
                    ctx.fillStyle = fillGrad;
                    ctx.beginPath();
                    ctx.arc(cx, cy, outerR + (isHighlighted ? 2.5 : 0), a0, a1, false);
                    ctx.arc(cx, cy, innerR - (isHighlighted ? 1.5 : 0), a1, a0, true);
                    ctx.closePath();
                    ctx.fill();
                    ctx.restore();

                    arcHitboxes.push({
                        a0: a0,
                        a1: a1,
                        bucket: bkt
                    });
                }

                // حلقة داخلية تقنية في المنتصف كما في التصميم المرجعي
                var hubR = Math.max(18, innerR * 0.56);
                ctx.save();
                ctx.strokeStyle = 'rgba(52, 211, 153, 0.35)';
                ctx.lineWidth = 1.5;
                ctx.beginPath();
                ctx.arc(cx, cy, hubR + 6, 0, Math.PI * 2);
                ctx.stroke();

                var hubGrad = ctx.createRadialGradient(cx, cy, 2, cx, cy, hubR);
                hubGrad.addColorStop(0, 'rgba(15, 23, 42, 0.95)');
                hubGrad.addColorStop(1, 'rgba(30, 41, 59, 0.65)');
                ctx.fillStyle = hubGrad;
                ctx.beginPath();
                ctx.arc(cx, cy, hubR, 0, Math.PI * 2);
                ctx.fill();

                var activePercent = dayNodes.length > 0
                    ? Math.round((dataPack.activeDaysCount / dayNodes.length) * 100)
                    : 0;
                ctx.fillStyle = '#e2e8f0';
                ctx.font = 'bold ' + Math.max(11, Math.round(hubR * 0.42)) + 'px sans-serif';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText(activePercent + '%', cx, cy - 3);
                ctx.fillStyle = '#94a3b8';
                ctx.font = Math.max(9, Math.round(hubR * 0.24)) + 'px sans-serif';
                ctx.fillText('التزام', cx, cy + Math.max(9, hubR * 0.28));
                ctx.restore();

                if (isLive && activeFocusIdx >= 0 && buckets[activeFocusIdx] && readoutEl) {
                    var fb = buckets[activeFocusIdx];
                    readoutEl.textContent = fb.isActive
                        ? ('[مؤشر قوسي نشط] الفترة ' + fb.firstDate + ' إلى ' + fb.lastDate + ' (' + fb.actCnt + ' نشط من ' + fb.totalCnt + ' يوم)')
                        : ('[مؤشر قوسي فتور] الفترة ' + fb.firstDate + ' إلى ' + fb.lastDate + ' (' + fb.actCnt + ' نشط من ' + fb.totalCnt + ' يوم)');
                }

                canvas.onmousemove = function(e) {
                    var rect = canvas.getBoundingClientRect();
                    var mx = e.clientX - rect.left;
                    var my = e.clientY - rect.top;
                    var dx = mx - cx;
                    var dy = my - cy;
                    var dist = Math.sqrt(dx * dx + dy * dy);

                    if (dist >= innerR * 0.9 && dist <= outerR * 1.1) {
                        var ang = Math.atan2(dy, dx);
                        if (ang < 0) ang += Math.PI * 2;
                        for (var h = 0; h < arcHitboxes.length; h++) {
                            var hb = arcHitboxes[h];
                            var normA0 = ((hb.a0 % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
                            var normA1 = ((hb.a1 % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
                            var inside = normA0 <= normA1
                                ? (ang >= normA0 && ang <= normA1)
                                : (ang >= normA0 || ang <= normA1);
                            if (inside) {
                                var bk = hb.bucket;
                                if (readoutEl) {
                                    readoutEl.textContent = bk.isActive
                                        ? ('الفترة ' + bk.firstDate + ' إلى ' + bk.lastDate + ': نشاط مرتفع (' + bk.actCnt + ' من ' + bk.totalCnt + ' يوم)')
                                        : ('الفترة ' + bk.firstDate + ' إلى ' + bk.lastDate + ': فتور (' + bk.actCnt + ' من ' + bk.totalCnt + ' يوم)');
                                }
                                canvas.style.cursor = 'pointer';
                                return;
                            }
                        }
                    }
                    if (readoutEl && !window._futurLiveEnabled) {
                        readoutEl.textContent = 'مرّر المؤشر على قطاعات القوس لمعرفة حالة الفترة.';
                    }
                    canvas.style.cursor = 'default';
                };
            };

            if (!window._paintFuturEcgOnTarget) window._paintFuturEcgOnTarget = function _paintFuturEcgOnTarget(scrollWrap, track, canvas, readoutEl, dataPack, skipScrollReset, animTs) { /* PROTECT-NEW-FUTUR-PAINT-V66 */
    if (!scrollWrap || !track || !canvas || !dataPack) return;

    if (window._futurChartView === 'arc') {
        window._paintFuturArcGaugeOnTarget(scrollWrap, track, canvas, readoutEl, dataPack, animTs);
        return;
    }

    scrollWrap.classList.remove('overflow-x-auto');
    scrollWrap.classList.add('overflow-hidden');
    scrollWrap.scrollLeft = 0;

    var dayNodes = dataPack.dayNodes;
    var segments = dataPack.segments;
    var totalDays = dataPack.totalDays;
    var step = dataPack.step;
    var leftPad = dataPack.leftPad;
    var baseRatio = 0.65;

    var width = Math.max(240, scrollWrap.clientWidth || 600);
    var height = Math.max(120, scrollWrap.clientHeight || 180);

    track.style.width = '100%';
    track.style.height = '100%';
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';

    var ctx = canvas.getContext('2d');
    var dpr = window.devicePixelRatio || 1;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

    if (typeof ResizeObserver === 'function' && !scrollWrap._futurResizeBound) {
    scrollWrap._futurResizeBound = true;
    var lastW = scrollWrap.clientWidth;
    var lastH = scrollWrap.clientHeight;
    var ro = new ResizeObserver(function() {
        var nw = scrollWrap.clientWidth;
        var nh = scrollWrap.clientHeight;
        if (nw > 0 && nh > 0 && (Math.abs(nw - lastW) > 1 || Math.abs(nh - lastH) > 1)) {
            lastW = nw;
            lastH = nh;
            window.requestAnimationFrame(function() {
                if (typeof window.renderFuturEcg === 'function') {
                    window.renderFuturEcg(window._futurHeatmapMode || 30, true, performance.now());
                }
            });
        }
    });
    ro.observe(scrollWrap);
}

    var isLive = !!window._futurLiveEnabled && dayNodes.length > 0;
    var loopSpan = Math.max(1, width);
    var rawShift = Number(window._futurLiveShiftPx) || 0;
    var shiftPx = isLive ? (((rawShift % loopSpan) + loopSpan) % loopSpan) : 0;

    var scaleX = loopSpan / Math.max(1, dataPack.refWidth);
    var scaleY = height / Math.max(1, dataPack.refHeight);
    var baseY = height * baseRatio;

    ctx.save();
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.08)';
    ctx.lineWidth = 1;
    var gridStep = totalDays > 1 ? (loopSpan - leftPad * 2) / (totalDays - 1) : (loopSpan - leftPad * 2);
    var safeGridStep = Math.max(28, gridStep);
    var gridShift = isLive ? (shiftPx % safeGridStep) : 0;
    for (var gx = -gridShift; gx <= width + safeGridStep; gx += safeGridStep) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, height);
        ctx.stroke();
    }
    for (var r = 1; r < 5; r++) {
        var gy = (height / 5) * r;
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(width, gy);
        ctx.stroke();
    }
    ctx.restore();

    var offsets = isLive ? [-shiftPx, loopSpan - shiftPx] : [0];
    var mappedNodes = [];

    for (var pass = 0; pass < offsets.length; pass++) {
        var ox = offsets[pass];

        ctx.save();
        ctx.shadowColor = 'rgba(244, 63, 94, 0.42)';
        ctx.shadowBlur = 7;
        ctx.strokeStyle = '#f43f5e';
        ctx.lineWidth = 2.1;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        for (var i1 = 0; i1 < segments.length; i1++) {
            var s1 = segments[i1];
            if (s1.active) continue;
            var sx1 = ox + s1.x1 * scaleX;
            var sx2 = ox + s1.x2 * scaleX;
            if (sx2 < -40 || sx1 > width + 40) continue;
            ctx.beginPath();
            ctx.moveTo(sx1, baseY + (s1.y1 - dataPack.refBaseY) * scaleY);
            ctx.lineTo(sx2, baseY + (s1.y2 - dataPack.refBaseY) * scaleY);
            ctx.stroke();
        }
        ctx.restore();

        ctx.save();
        ctx.shadowColor = 'rgba(16, 185, 129, 0.65)';
        ctx.shadowBlur = 11;
        ctx.strokeStyle = '#10b981';
        ctx.lineWidth = 2.6;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        for (var i2 = 0; i2 < segments.length; i2++) {
            var s2 = segments[i2];
            if (!s2.active) continue;
            var ax1 = ox + s2.x1 * scaleX;
            var ax2 = ox + s2.x2 * scaleX;
            if (ax2 < -40 || ax1 > width + 40) continue;
            ctx.beginPath();
            ctx.moveTo(ax1, baseY + (s2.y1 - dataPack.refBaseY) * scaleY);
            ctx.lineTo(ax2, baseY + (s2.y2 - dataPack.refBaseY) * scaleY);
            ctx.stroke();
        }
        ctx.restore();

        for (var n = 0; n < dayNodes.length; n++) {
            var nd = dayNodes[n];
            var nx = ox + nd.x * scaleX;
            if (nx < -24 || nx > width + 24) continue;
            var ny = baseY + (nd.y - dataPack.refBaseY) * scaleY;
            if (nd.peak) {
                ctx.save();
                ctx.fillStyle = '#34d399';
                ctx.shadowColor = '#10b981';
                ctx.shadowBlur = 9;
                ctx.beginPath();
                ctx.arc(nx, ny, 3, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
            }
            mappedNodes.push({
                x: nx,
                y: ny,
                dateStr: nd.dateStr,
                isAct: nd.isAct,
                cnt: nd.cnt,
                peak: nd.peak
            });
        }
    }

    if (isLive && mappedNodes.length > 0) {
        var anchorX = width * 0.5;
        var nearest = mappedNodes[0];
        var bestD = Infinity;
        for (var mIdx = 0; mIdx < mappedNodes.length; mIdx++) {
            var distN = Math.abs(mappedNodes[mIdx].x - anchorX);
            if (distN < bestD) {
                bestD = distN;
                nearest = mappedNodes[mIdx];
            }
        }

        var dotX = nearest.x;
        var dotY = nearest.y;
        var isActDot = !!(nearest && nearest.isAct);
        var wavePhase = ((animTs || 0) / 140);
        var pulseR = 12 + 5 * Math.sin(wavePhase);

        var primaryColor = isActDot ? '16, 185, 129' : '244, 63, 94';
        var brightHex = isActDot ? '#6ee7b7' : '#fda4af';

        ctx.save();

        var beamHalfW = Math.min(110, width * 0.16);
        var hGrad = ctx.createLinearGradient(dotX - beamHalfW, dotY, dotX + beamHalfW, dotY);
        hGrad.addColorStop(0, 'rgba(' + primaryColor + ', 0)');
        hGrad.addColorStop(0.5, 'rgba(' + primaryColor + ', 0.45)');
        hGrad.addColorStop(1, 'rgba(' + primaryColor + ', 0)');
        ctx.strokeStyle = hGrad;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(dotX - beamHalfW, dotY);
        ctx.lineTo(dotX + beamHalfW, dotY);
        ctx.stroke();

        var vGrad = ctx.createLinearGradient(dotX, Math.max(0, dotY - 55), dotX, Math.min(height, dotY + 55));
        vGrad.addColorStop(0, 'rgba(' + primaryColor + ', 0)');
        vGrad.addColorStop(0.5, 'rgba(' + primaryColor + ', 0.35)');
        vGrad.addColorStop(1, 'rgba(' + primaryColor + ', 0)');
        ctx.strokeStyle = vGrad;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(dotX, Math.max(0, dotY - 55));
        ctx.lineTo(dotX, Math.min(height, dotY + 55));
        ctx.stroke();

        var radialGlow = ctx.createRadialGradient(dotX, dotY, 2, dotX, dotY, pulseR * 1.9);
        radialGlow.addColorStop(0, 'rgba(' + primaryColor + ', 0.65)');
        radialGlow.addColorStop(0.55, 'rgba(' + primaryColor + ', 0.22)');
        radialGlow.addColorStop(1, 'rgba(' + primaryColor + ', 0)');
        ctx.fillStyle = radialGlow;
        ctx.beginPath();
        ctx.arc(dotX, dotY, pulseR * 1.9, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = 'rgba(' + primaryColor + ', 0.55)';
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.arc(dotX, dotY, pulseR, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = brightHex;
        ctx.shadowColor = 'rgb(' + primaryColor + ')';
        ctx.shadowBlur = 18;
        ctx.beginPath();
        ctx.arc(dotX, dotY, 5.2, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();

        if (readoutEl) {
            readoutEl.textContent = isActDot
                ? ('[شعاع نبض مستمر] التاريخ ' + nearest.dateStr + ': يوم نشط (' + nearest.cnt + ' سجل)')
                : ('[شعاع نبض مستمر] التاريخ ' + nearest.dateStr + ': يوم فتور (بدون سجل)');
        }
    }

    canvas.onmousemove = function(e) {
        var rect = canvas.getBoundingClientRect();
        var mouseX = e.clientX - rect.left;
        var closest = null;
        var bestDist = Math.max(14, (step * scaleX) * 0.55);

        for (var k = 0; k < mappedNodes.length; k++) {
            var dist = Math.abs(mappedNodes[k].x - mouseX);
            if (dist < bestDist) {
                bestDist = dist;
                closest = mappedNodes[k];
            }
        }

        if (closest && readoutEl) {
            readoutEl.textContent = closest.isAct
                ? ('التاريخ ' + closest.dateStr + ': يوم نشط — نبضة (' + closest.cnt + ' سجل)')
                : ('التاريخ ' + closest.dateStr + ': يوم فتور — خط ثابت (بدون سجل)');
            canvas.style.cursor = 'pointer';
        } else if (readoutEl && !window._futurLiveEnabled) {
            readoutEl.textContent = 'مرّر المؤشر على خط النبض لمعرفة حالة اليوم والتاريخ.';
            canvas.style.cursor = 'default';
        }
    };
};

            window.renderFuturEcg = function renderFuturEcg(rangeMode, skipScrollReset, animTs) {
                window.setupFuturAutoStopGuards();
                var mode = rangeMode || window._futurHeatmapMode || 30;
                window._futurHeatmapMode = mode;

                var activeMap = {};
                var minEntryDate = null;

                if (Array.isArray(entries)) {
                    for (var i = 0; i < entries.length; i++) {
                        var raw = entries[i] && entries[i].date ? String(entries[i].date).trim() : '';
                        var m = raw.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
                        var dObj = m
                            ? new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]))
                            : (raw ? new Date(raw) : null);
                        if (dObj && !isNaN(dObj.getTime())) {
                            var cleanD = new Date(dObj.getFullYear(), dObj.getMonth(), dObj.getDate());
                            var key = cleanD.getFullYear() + '-' + String(cleanD.getMonth() + 1).padStart(2, '0') + '-' + String(cleanD.getDate()).padStart(2, '0');
                            activeMap[key] = (activeMap[key] || 0) + 1;
                            if (!minEntryDate || cleanD < minEntryDate) {
                                minEntryDate = cleanD;
                            }
                        }
                    }
                }

                var now = new Date();
                var endDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
                var startDay;

                if (mode === 'all') {
                    startDay = minEntryDate ? new Date(minEntryDate.getFullYear(), minEntryDate.getMonth(), minEntryDate.getDate()) : new Date(endDay.getFullYear(), endDay.getMonth(), endDay.getDate() - 29);
                } else if (mode === 'year') {
                    startDay = new Date(endDay.getFullYear(), 0, 1);
                } else {
                    var daysCount = Math.max(1, Number(mode) || 30);
                    startDay = new Date(endDay.getFullYear(), endDay.getMonth(), endDay.getDate() - (daysCount - 1));
                }
                if (minEntryDate && startDay < minEntryDate) {
                    startDay = new Date(minEntryDate.getFullYear(), minEntryDate.getMonth(), minEntryDate.getDate());
                }

                /* CLAMP-STARTDAY-TO-FIRST-ENTRY-V65 */ if (minEntryDate && startDay < minEntryDate) { startDay = new Date(minEntryDate.getFullYear(), minEntryDate.getMonth(), minEntryDate.getDate()); } if (startDay > endDay) { startDay = endDay; }

                var totalDays = Math.floor((endDay - startDay) / 86400000) + 1;
                var refHeight = 180;
                var refBaseY = refHeight * 0.65;
                var leftPad = 18;
                var refWidth = 1000;
                var step = totalDays > 1 ? (refWidth - leftPad * 2) / (totalDays - 1) : (refWidth - leftPad * 2);

                var dayNodes = [];
                var segments = [];
                var gapDaysCount = 0;
                var activeDaysCount = 0;

                var cur = new Date(startDay.getFullYear(), startDay.getMonth(), startDay.getDate());
                var dayIndex = 0;
                var prevX = 0;
                var prevY = refBaseY;

                while (cur <= endDay) {
                    var iso = cur.getFullYear() + '-' + String(cur.getMonth() + 1).padStart(2, '0') + '-' + String(cur.getDate()).padStart(2, '0');
                    var count = activeMap[iso] || 0;
                    var isActive = count > 0;
                    if (isActive) activeDaysCount++; else gapDaysCount++;

                    var centerX = totalDays > 1 ? (leftPad + step * dayIndex) : (refWidth * 0.5);
                    var span = Math.max(10, Math.min(34, step * 0.86));
                    var peakY = Math.max(12, refHeight * 0.14);
                    var dipY = Math.min(refHeight - 12, refHeight * 0.88);
                    var smallUpY = Math.max(16, refHeight * 0.45);

                    if (!isActive) {
                        var x1 = Math.max(0, centerX - span * 0.45);
                        var x2 = centerX - span * 0.12;
                        var x3 = centerX;
                        var x4 = centerX + span * 0.12;
                        var x5 = Math.min(refWidth, centerX + span * 0.45);

                        segments.push({ x1: prevX, y1: prevY, x2: x1, y2: refBaseY, active: false });
                        segments.push({ x1: x1, y1: refBaseY, x2: x2, y2: refBaseY, active: false });
                        segments.push({ x1: x2, y1: refBaseY, x2: x3, y2: refBaseY - 5, active: false });
                        segments.push({ x1: x3, y1: refBaseY - 5, x2: x4, y2: refBaseY, active: false });
                        segments.push({ x1: x4, y1: refBaseY, x2: x5, y2: refBaseY, active: false });

                        dayNodes.push({ x: centerX, y: refBaseY, dateStr: iso, isAct: false, cnt: 0, peak: false });
                        prevX = x5;
                        prevY = refBaseY;
                    } else {
                        var qX = Math.max(0, centerX - span * 0.22);
                        var rX = centerX;
                        var sX = Math.min(refWidth, centerX + span * 0.15);
                        var tX = Math.min(refWidth, centerX + span * 0.32);
                        var endX = Math.min(refWidth, centerX + span * 0.46);

                        segments.push({ x1: prevX, y1: prevY, x2: qX, y2: refBaseY, active: false });
                        segments.push({ x1: qX, y1: refBaseY, x2: qX + span * 0.05, y2: refBaseY + 7, active: true });
                        segments.push({ x1: qX + span * 0.05, y1: refBaseY + 7, x2: rX, y2: peakY, active: true });
                        segments.push({ x1: rX, y1: peakY, x2: sX, y2: dipY, active: true });
                        segments.push({ x1: sX, y1: dipY, x2: sX + span * 0.07, y2: refBaseY, active: true });
                        segments.push({ x1: sX + span * 0.07, y1: refBaseY, x2: tX, y2: smallUpY, active: true });
                        segments.push({ x1: tX, y1: smallUpY, x2: endX, y2: refBaseY, active: true });

                        dayNodes.push({ x: rX, y: peakY, dateStr: iso, isAct: true, cnt: count, peak: true });
                        prevX = endX;
                        prevY = refBaseY;
                    }

                    cur.setDate(cur.getDate() + 1);
                    dayIndex++;
                }

                if (prevX < refWidth) {
                    segments.push({ x1: prevX, y1: prevY, x2: refWidth, y2: refBaseY, active: false });
                }

                var dataPack = {
                    dayNodes: dayNodes,
                    segments: segments,
                    totalDays: totalDays,
                    activeDaysCount: activeDaysCount,
                    gapDaysCount: gapDaysCount,
                    step: step,
                    leftPad: leftPad,
                    refWidth: refWidth,
                    refHeight: refHeight,
                    refBaseY: refBaseY
                };

                var overlay = document.getElementById('futurEcgOverlay');
                if (overlay) {
                    overlay.classList.toggle('hidden', totalDays > 0);
                }

                var mainReadout = document.getElementById('futurCellReadout');
                window._paintFuturEcgOnTarget(
                    document.getElementById('futurHeatmapGrid'),
                    document.getElementById('futurEcgTrack'),
                    document.getElementById('futurEcgCanvas'),
                    mainReadout,
                    dataPack,
                    skipScrollReset,
                    animTs
                );

                if (document.getElementById('futurExpandedModal')) {
                    window._paintFuturEcgOnTarget(
                        document.getElementById('futurModalScrollWrap'),
                        document.getElementById('futurModalTrack'),
                        document.getElementById('futurModalCanvas'),
                        document.getElementById('futurModalReadout'),
                        dataPack,
                        skipScrollReset,
                        animTs
                    );
                }

                var summary = document.getElementById('futurHeatmapSummary');
                if (summary) {
                    summary.textContent = 'فتور ' + formatArabicDaysPhrase(gapDaysCount) + ' | نشط ' + activeDaysCount + ' من ' + totalDays;
                }

                window.syncFuturViewButtons(window._futurChartView || 'ecg');
                window.syncFuturRangeButtons(mode);
                window.updateFuturLiveUi();
            };
            window.renderFuturEcg(window._futurHeatmapMode || 30, true); /* FIX-HARDCODED-FUTUR-30-V66 */
/* FUTUR_CHART_JS_END */

            const badges = [
                { title: "قاريء الهمة", desc: `إنجاز ${totalPctAll}% من القرآن`, icon: '⭐' },
                { title: "حافظ السور", desc: `${uniqueCompletedHifz} سورة حفظ مكتملة`, icon: '🏆' },
                { title: "حافظ الأجزاء", desc: `${formatArabicCount(completedJuz, "جزء", "جزءان", "أجزاء", "جزءاً")} من 30 جزءاً`, icon: '📖' },
                { title: "مكثر التلاوة", desc: `مستوى ${recitationLevel} · ${formatLargeNumber(totalVersesAll)} آية`, icon: '🌟' },
                { title: "الصلاة على النبي", desc: `${formatLargeNumber(totalSalat)} صلاة مسجلة 💖`, icon: '<span class="text-emerald-400 text-3xl sm:text-4xl font-extrabold leading-none">ﷺ</span>' },
                { title: "همة الطاعات", desc: `${formatArabicDaysPhrase(activeDays)} استمرارية`, icon: '🔥' },
                { title: "سفير الخير", desc: "تطبيق مُتَنَافِسُونَ المعتمد", icon: '👑' }
            ];
/* FUTUR_BADGE_CARD_START */
            badges.push({
                title: 'الفتور',
                desc: futurGapText,
                icon: '⏳'
            });
/* FUTUR_BADGE_CARD_END */            container.className = 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 transition-all duration-300';

            container.innerHTML = badges.map((b) => `
                <div class="spectrum-card-wrap h-full">
                    <div class="spectrum-card-inner bg-slate-950/95 p-3.5 sm:p-4 h-full flex items-center gap-3 transition">
                        <div class="w-11 h-11 sm:w-14 sm:h-14 shrink-0 rounded-xl bg-slate-900/80 border border-slate-800/80 flex items-center justify-center text-xl sm:text-3xl overflow-hidden">${b.icon}</div>
                        <div class="min-w-0 flex-1 text-center">
                            <h4 class="stat-unified-title font-bold text-emerald-400 leading-snug break-words text-center w-full" style="font-family:Cairo,sans-serif;font-size:15px;">${b.title}</h4>
                            <p class="stat-unified-number text-[13.5px] sm:text-[14px] font-bold text-amber-400 mt-1 leading-relaxed break-words text-center w-full" style="display:block !important;width:100% !important;font-family:Cairo,sans-serif !important;font-size:14px !important;">${b.desc}</p>
                        </div>
                    </div>
                </div>
            `).join('');
        }

        function toggleCardExpansion(cardEl) {
            const expandedView = cardEl.querySelector('.card-expanded-view');
            const hint = cardEl.querySelector('.expand-hint');
            
            if (expandedView.classList.contains('hidden')) {
                expandedView.classList.remove('hidden');
                if(hint) hint.textContent = '▲';
                cardEl.classList.add('border-amber-400', 'shadow-2xl');
            } else {
                expandedView.classList.add('hidden');
                if(hint) hint.textContent = '▼';
                cardEl.classList.remove('border-amber-400', 'shadow-2xl');
            }
        }

        function renderKhatmahCards() {
            const container = document.getElementById('khatmahCardsContainer');
            if (!container) return;
            container.innerHTML = '';

            const t = translations.ar || {};
            const totalQuranVerses = 6236;

            const totalPrayersCount = entries
                .filter(e => e.type === 'صلاة على النبي')
                .reduce((acc, curr) => acc + Math.abs(curr.count || 0), 0);

            const prayerGoal = 6236;
            const prayerPercentage = parseFloat(((totalPrayersCount / prayerGoal) * 100).toFixed(2));
            const formattedPrayerPct = prayerPercentage >= 1000 ? formatLargeNumber(prayerPercentage) : prayerPercentage;
            const isPrayerGoalAchieved = totalPrayersCount >= prayerGoal;

            let masterCardsArray = [];

            // 🌟 الدالة الهندسية المعتمدة: ألوان متدرجة، شريط بحركة تدوير وتحميل حية (Shimmer)، ورقم دقيق ومستقر يتوهج عند الاكتمال
            function getAnimatedBarConfig(pct, isAchieved) {
                if (isAchieved) {
                    return {
                        gradient: 'from-amber-300 via-yellow-400 to-amber-500',
                        glowEffect: 'shadow-[0_0_20px_rgba(251,191,36,0.9)] animate-pulse',
                        textColor: 'text-amber-400 font-black animate-pulse drop-shadow-[0_0_10px_rgba(251,191,36,0.8)]'
                    };
                }
                if (pct <= 25) {
                    return { 
                        gradient: 'from-rose-500 via-red-600 to-red-700', 
                        glowEffect: 'shadow-[0_0_12px_rgba(239,68,68,0.7)]',
                        textColor: 'text-rose-500 font-bold'
                    };
                }
                if (pct <= 50) {
                    return { 
                        gradient: 'from-amber-400 via-orange-500 to-amber-600', 
                        glowEffect: 'shadow-[0_0_12px_rgba(245,158,11,0.7)]',
                        textColor: 'text-amber-500 font-bold' 
                    };
                }
                if (pct <= 75) {
                    return { 
                        gradient: 'from-cyan-400 via-sky-500 to-blue-600', 
                        glowEffect: 'shadow-[0_0_12px_rgba(56,189,248,0.7)]',
                        textColor: 'text-sky-400 font-bold' 
                    };
                }
                return { 
                    gradient: 'from-teal-400 via-emerald-500 to-green-600', 
                    glowEffect: 'shadow-[0_0_14px_rgba(16,185,129,0.8)]',
                    textColor: 'text-emerald-400 font-bold' 
                };
            }

            // 1. بطاقة الصلاة على النبي (تظهر فقط عند وجود سجل فعلي)
            if (totalPrayersCount > 0) {
                masterCardsArray.push({
                    type: 'prayer',
                    percentScore: prayerPercentage,
                    isSpecial: isPrayerGoalAchieved,
                    elementCreator: () => {
                        const prayerWrap = document.createElement('div');
                        prayerWrap.className = 'spectrum-card-wrap';
                        const prayerCard = document.createElement('div');
                        prayerCard.className = isPrayerGoalAchieved
                            ? 'khatmah-card spectrum-card-inner bg-gradient-to-br from-amber-950/80 via-slate-950 to-amber-950/70 p-5 relative overflow-hidden transition-all duration-300 cursor-pointer hover:scale-[1.01]'
                            : 'khatmah-card spectrum-card-inner bg-slate-950/95 p-5 relative overflow-hidden transition-all duration-300 cursor-pointer';
                        
                        prayerCard.setAttribute('onclick', 'toggleCardExpansion(this)');
                        const barConfig = getAnimatedBarConfig(prayerPercentage, isPrayerGoalAchieved);

                        prayerCard.innerHTML = `
                            <div class="absolute -left-4 -bottom-4 text-6xl opacity-5 text-emerald-400">ﷺ</div>
                            <div class="card-short-view space-y-3">
                                <div class="flex justify-between items-start">
                                    <span class="${isPrayerGoalAchieved ? 'bg-amber-950 text-amber-300 border-amber-700' : 'bg-emerald-950 text-emerald-300 border-emerald-700'} text-xs px-2.5 py-1 rounded-lg border font-bold inline-flex items-center gap-1.5">
                                        ${isPrayerGoalAchieved ? '👑 إنجاز ذهبي مبارك' : '<span class="text-base leading-none">ﷺ</span>'}
                                    </span>
                                    <div class="flex items-center gap-2">
                                        <span class="text-xs font-bold ${isPrayerGoalAchieved ? 'text-amber-400' : 'text-slate-400'}">التكرار: ${formatLargeNumber(totalPrayersCount)} مرة</span>
                                        <button onclick="event.stopPropagation(); sharePrayerAchievement(${totalPrayersCount})" class="share-btn text-slate-400 hover:text-emerald-500 transition bg-slate-800 p-1.5 rounded-lg shadow-sm" title="مشاركة الإنجاز">📲</button>
                                    </div>
                                </div>
                                <div class="text-right py-1">
                                    <h4 class="font-black text-lg flex items-center gap-2">
                                        <span class="${isPrayerGoalAchieved ? 'text-amber-400 drop-shadow-[0_0_8px_rgba(251,191,36,0.6)]' : 'text-[#D8D3C8]'}">الصلاة على النبي</span> <span class="text-emerald-400">ﷺ</span>
                                    </h4>
                                    <p class="text-xs text-slate-400 mt-1">
                                        إجمالي الصلوات المنجزة: <strong class="text-emerald-400">${formatLargeNumber(totalPrayersCount)} صلاة (${formattedPrayerPct}%)</strong> من الهدف الذهبي <span class="text-emerald-400">${formatLargeNumber(6236)}</span>
                                    </p>
                                    <p class="text-xs text-indigo-400 mt-0.5 font-semibold">
                                        ${isPrayerGoalAchieved ? `✨ مبارك! لقد تجاوزت بعدد صلواتك عدد آيات القرآن الكريم (${formatLargeNumber(6236)} آية) بنسبة (${formattedPrayerPct}%).` : `🎯 يتبقى لك ${formatLargeNumber(prayerGoal - totalPrayersCount)} صلاة لتصل إلى تمام الهدف الذهبي (${formatLargeNumber(6236)}).`}
                                    </p>
                                    
                                    <div class="mt-3 space-y-1">
                                        <div class="flex justify-between items-center text-[11px] font-bold px-1">
                                            <span class="${barConfig.textColor}">${formattedPrayerPct}%</span>
                                        </div>
                                        <div class="w-full bg-slate-950 h-3 rounded-full overflow-hidden p-0.5 border ${isPrayerGoalAchieved ? 'border-amber-500/40' : 'border-emerald-500/30'} shadow-inner flex">
                                            <div class="ml-auto bg-gradient-to-l ${barConfig.gradient} ${barConfig.glowEffect} h-full rounded-full transition-all duration-700 ease-out relative overflow-hidden" style="width: ${prayerPercentage % 100}%">
                                                <div class="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full animate-[shimmer_2s_infinite]"></div>
                                            </div>
                                        </div>
                                    </div>

                                </div>
                                <div class="text-center pt-1">
                                    <span class="expand-hint text-[11px] font-bold ${isPrayerGoalAchieved ? 'text-amber-400' : 'text-emerald-400'} hover:underline">▼ للتفاصيل</span>
                                </div>
                            </div>
                            <div class="card-expanded-view hidden pt-4 mt-3 border-t ${isPrayerGoalAchieved ? 'border-amber-500/30' : 'border-emerald-500/30'} space-y-3 text-xs leading-relaxed text-slate-300">
                                <p class="font-semibold text-slate-200 text-right">
                                    📊 تفاصيل إنجاز <span class="text-amber-400">الصلاة على النبي</span> <span class="text-emerald-400">ﷺ</span>:
                                </p>
                                <p class="text-right">• إجمالي الصلوات المنجزة: <strong class="text-emerald-400">${formatLargeNumber(totalPrayersCount)} صلاة (${formattedPrayerPct}%)</strong>.</p>
                                <p class="text-right">• الهدف الذهبي المماثل لآيات القرآن الكريم: <strong class="text-emerald-400">${formatLargeNumber(6236)} صلاة</strong>.</p>
                                ${isPrayerGoalAchieved ? `<div class="bg-amber-950/40 p-3 rounded-xl border border-amber-400/40 text-amber-300 font-bold text-right">👑 إنجاز ذهبي عظيم! لقد تجاوزت بعدد صلواتك عدد آيات القرآن الكريم (${formatLargeNumber(6236)} آية). زادك الله بركة ونوراً وأجرًا!</div>` : `<div class="bg-slate-800/80 p-3 rounded-xl border border-slate-700 text-slate-300 text-right">🎯 يتبقى لك <span class="text-emerald-400">${formatLargeNumber(prayerGoal - totalPrayersCount)}</span> صلاة للوصول إلى تمام الهدف الذهبي.</div>`}
                                <div class="text-center pt-1">
                                    <span class="expand-hint text-[11px] font-bold ${isPrayerGoalAchieved ? 'text-amber-400' : 'text-emerald-400'} hover:underline">▲ إخفاء التفاصيل</span>
                                </div>
                            </div>
                        `;
                        prayerWrap.appendChild(prayerCard);
                        return prayerWrap;
                    }
                });
            }

            // 2. بطاقات السور (تظهر فقط للسور التي اكتملت آياتها لكامل السورة في الحفظ أو المراجعة)
            const surahStatsMap = {};
            entries
                .filter(e => e.type === 'مراجعة' || e.type === 'حفظ')
                .forEach(e => {
                    if (!e.surah) return;
                    const sObjEntry = surahsData.find(s => s.name === e.surah);
                    if (!sObjEntry || !sObjEntry.total) return;

                    if (!surahStatsMap[e.surah]) {
                        surahStatsMap[e.surah] = {
                            reviewCount: 0,
                            hifzCount: 0,
                            reviewVerses: 0,
                            hifzVerses: 0,
                            reviewCoverage: new Set(),
                            hifzCoverage: new Set()
                        };
                    }
                    const verses = Math.abs(e.count || 0);
                    const rawF = e.from !== undefined ? parseInt(e.from, 10) : (e.startVerse !== undefined ? parseInt(e.startVerse, 10) : NaN);
                    const rawT = e.to !== undefined ? parseInt(e.to, 10) : (e.endVerse !== undefined ? parseInt(e.endVerse, 10) : NaN);
                    const hasRange = !isNaN(rawF) && !isNaN(rawT);
                    const start = hasRange ? Math.max(1, Math.min(rawF, rawT)) : 0;
                    const end = hasRange ? Math.min(sObjEntry.total, Math.max(rawF, rawT)) : 0;

                    if (e.type === 'مراجعة') {
                        surahStatsMap[e.surah].reviewCount += 1;
                        surahStatsMap[e.surah].reviewVerses += verses;
                        if (hasRange) {
                            for (let v = start; v <= end; v++) surahStatsMap[e.surah].reviewCoverage.add(v);
                        } else if (verses >= sObjEntry.total) {
                            for (let v = 1; v <= sObjEntry.total; v++) surahStatsMap[e.surah].reviewCoverage.add(v);
                        }
                    } else if (e.type === 'حفظ') {
                        surahStatsMap[e.surah].hifzCount += 1;
                        surahStatsMap[e.surah].hifzVerses += verses;
                        if (hasRange) {
                            for (let v = start; v <= end; v++) surahStatsMap[e.surah].hifzCoverage.add(v);
                        } else if (verses >= sObjEntry.total) {
                            for (let v = 1; v <= sObjEntry.total; v++) surahStatsMap[e.surah].hifzCoverage.add(v);
                        }
                    }
                });

            Object.entries(surahStatsMap).forEach(([surahName, stats]) => {
                const sObj = surahsData.find(s => s.name === surahName);
                if (!sObj || !sObj.total) return;

                const isHifzComplete = stats.hifzCoverage.size >= sObj.total || stats.hifzVerses >= sObj.total;
                const isReviewComplete = stats.reviewCoverage.size >= sObj.total || stats.reviewVerses >= sObj.total;

                // لا تُصدر البطاقة إلا إذا اكتملت كامل آيات السورة في الحفظ أو المراجعة
                if (!isHifzComplete && !isReviewComplete) return;

                const hifzRepeats = isHifzComplete ? Math.max(1, Math.floor(stats.hifzVerses / sObj.total)) : 0;
                const reviewRepeats = isReviewComplete ? Math.max(1, Math.floor(stats.reviewVerses / sObj.total)) : 0;

                const completedVerses = (isHifzComplete ? stats.hifzVerses : 0) + (isReviewComplete ? stats.reviewVerses : 0);
                const completedTimes = hifzRepeats + reviewRepeats;

                const typeLabel = (isHifzComplete && isReviewComplete)
                    ? 'حفظ ومراجعة مكتملة'
                    : (isHifzComplete ? 'حفظ مكتمل' : 'مراجعة مكتملة');

                const percentageVal = parseFloat(((completedVerses / totalQuranVerses) * 100).toFixed(2));
                const formattedSurahPct = percentageVal >= 1000 ? formatLargeNumber(percentageVal) : percentageVal;
                const isKhatmExceeded = completedVerses >= totalQuranVerses;

                masterCardsArray.push({
                    type: 'surah',
                    percentScore: percentageVal,
                    isSpecial: isKhatmExceeded,
                    elementCreator: () => {
                        const versesRemaining = totalQuranVerses - completedVerses;
                        const barConfig = getAnimatedBarConfig(percentageVal, isKhatmExceeded);

                        const surahWrap = document.createElement('div');
                        surahWrap.className = 'spectrum-card-wrap';
                        const card = document.createElement('div');
                        card.className = (isKhatmExceeded 
                            ? 'khatmah-card spectrum-card-inner bg-gradient-to-br from-amber-950/80 via-slate-950 to-amber-950/70 p-5 relative overflow-hidden transition-all duration-300 cursor-pointer hover:scale-[1.01]'
                            : 'khatmah-card spectrum-card-inner bg-slate-950/95 p-5 relative overflow-hidden transition-all duration-300 cursor-pointer');
                        
                        card.setAttribute('onclick', 'toggleCardExpansion(this)');

                        card.innerHTML = `
                            <div class="absolute -left-4 -bottom-4 text-6xl opacity-5">📖</div>
                            <div class="card-short-view space-y-3">
                                <div class="flex justify-between items-start gap-2">
                                    <div class="flex items-center gap-1.5 flex-wrap">
                                        <span class="${isKhatmExceeded ? 'bg-amber-950 text-amber-300 border-amber-700' : 'bg-emerald-950 text-emerald-400 border-emerald-800'} text-xs px-2.5 py-1 rounded-lg border font-bold flex items-center gap-1.5">
                                            ${isKhatmExceeded ? '👑 ' : ''}${surahName}
                                        </span>
                                        <span class="${isHifzComplete ? 'bg-indigo-950/80 text-indigo-300 border-indigo-700/60' : 'bg-slate-800 text-slate-300 border-slate-700'} text-[11px] px-2 py-0.5 rounded-lg border font-bold">
                                            ${typeLabel}
                                        </span>
                                    </div>
                                    <div class="flex items-center gap-2 shrink-0">
                                        <span class="text-xs font-bold ${isKhatmExceeded ? 'text-amber-400' : 'text-slate-400'}">${t.cardTimes}: ${formatLargeNumber(completedTimes)} ${t.cardTimesSuffix}</span>
                                        <button onclick="event.stopPropagation(); shareAchievement('${surahName}', ${completedVerses}, this)" class="share-btn text-slate-400 hover:text-emerald-500 transition bg-slate-800 p-1.5 rounded-lg shadow-sm" title="${t.btnShare || 'مشاركة الإنجاز'}">📲</button>
                                    </div>
                                </div>
                                <div>
    <h4 class="font-black text-lg flex items-center gap-2">
        <span class="${isKhatmExceeded ? 'text-amber-400 drop-shadow-[0_0_8px_rgba(251,191,36,0.6)]' : 'text-[#D8D3C8]'}">سورة ${surahName}</span>
        ${isKhatmExceeded ? `<span class="text-xs bg-amber-500 text-slate-950 px-2.5 py-0.5 rounded-full font-extrabold shadow animate-pulse">⭐ إنجاز ختم القرآن!</span>` : ''}
    </h4>
    <p class="text-xs text-slate-400 mt-1">
    إجمالي المكتمل: <strong class="${isKhatmExceeded ? 'text-amber-400 font-bold' : 'text-emerald-400'}">${formatLargeNumber(completedVerses)} آية</strong> ( <span class="${isKhatmExceeded ? 'text-amber-400 font-bold' : ''}">${formattedSurahPct}%</span> من إجمالي القرآن ${formatLargeNumber(6236)} آية )
</p>
    ${!isKhatmExceeded ? `<p class="text-[11px] text-indigo-400 mt-0.5 font-semibold">🎯 يتبقى لك ${formatLargeNumber(versesRemaining)} آية لتكمل ما يعادل ختمة قرآن كاملة!</p>` : `<p class="text-[11px] text-amber-400 mt-0.5 font-bold">✨ مبارك! لقد أتممت ما يعادل ختم القرآن وزيادة في هذه السورة.</p>`}
    
    <div class="mt-3 space-y-1">
        <div class="flex justify-between items-center text-[11px] font-bold px-1">
            <span class="${isKhatmExceeded ? 'text-amber-400 drop-shadow-[0_0_6px_rgba(251,191,36,0.5)]' : barConfig.textColor}">${formattedSurahPct}%</span>
        </div>
        <div class="w-full bg-slate-950 h-3 rounded-full overflow-hidden p-0.5 border ${isKhatmExceeded ? 'border-amber-500/40' : 'border-slate-800'} shadow-inner flex">
            <div class="ml-auto bg-gradient-to-l ${barConfig.gradient} ${barConfig.glowEffect} h-full rounded-full transition-all duration-700 ease-out relative overflow-hidden" style="width: ${percentageVal % 100}%">
                <div class="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full animate-[shimmer_2s_infinite]"></div>
            </div>
        </div>
    </div>
    <div class="text-center pt-1">
        <span class="expand-hint text-[11px] font-bold ${isKhatmExceeded ? 'text-amber-400' : 'text-emerald-400'} hover:underline">▼ للتفاصيل</span>
    </div>
</div>
                            <div class="card-expanded-view hidden pt-4 mt-3 border-t ${isKhatmExceeded ? 'border-amber-500/30' : 'border-slate-800'} space-y-3 text-xs leading-relaxed text-slate-300" dir="rtl">
    <p class="font-semibold text-slate-200 text-right">
        📊 مقارنة تفصيلية لسورة ${surahName} ( <bdi>${sObj.total} آية</bdi> ):
    </p>
    <!-- KHATMAH-CARD-COLORS-SPACING-V66 --><p class="text-right">• الحفظ المسجل: <strong class="text-indigo-400"><bdi>${formatLargeNumber(stats.hifzVerses)} آية</bdi></strong> <span class="text-slate-400">(</span>${isHifzComplete ? '<span class="text-emerald-300 font-semibold">مكتمل ✅</span>' : '<span class="text-rose-300 font-semibold">غير مكتمل</span>'}<span class="text-slate-400">)</span> <strong class="text-amber-400"><bdi>${formatLargeNumber(hifzRepeats)} ${repeatLabel(hifzRepeats)}</bdi></strong> <span class="inline-block whitespace-nowrap"><span class="text-slate-400">(</span><strong class="text-sky-400"><bdi>${formatLargeNumber(stats.hifzCount)} ${recordLabel(stats.hifzCount)}</bdi></strong><span class="text-slate-400">)</span>.</span></p>
    <p class="text-right">• المراجعة المسجلة: <strong class="text-emerald-400"><bdi>${formatLargeNumber(stats.reviewVerses)} آية</bdi></strong> <span class="text-slate-400">(</span>${isReviewComplete ? '<span class="text-emerald-300 font-semibold">مكتمل ✅</span>' : '<span class="text-rose-300 font-semibold">غير مكتمل</span>'}<span class="text-slate-400">)</span> <strong class="text-amber-400"><bdi>${formatLargeNumber(reviewRepeats)} ${repeatLabel(reviewRepeats)}</bdi></strong> <span class="inline-block whitespace-nowrap"><span class="text-slate-400">(</span><strong class="text-sky-400"><bdi>${formatLargeNumber(stats.reviewCount)} ${recordLabel(stats.reviewCount)}</bdi></strong><span class="text-slate-400">)</span>.</span></p>
    <p class="text-right">• إجمالي الآيات المحتسبة للبطاقة: <strong class="text-amber-300"><bdi>${formatLargeNumber(completedVerses)} آية</bdi></strong> <span class="inline-block whitespace-nowrap"><span class="text-slate-400">(</span><strong class="text-fuchsia-300"><bdi>${formattedSurahPct}%</bdi></strong> من <strong class="text-cyan-300"><bdi>${formatLargeNumber(6236)} آية</bdi></strong><span class="text-slate-400">)</span>.</span></p>
    ${isKhatmExceeded ? `<div class="bg-amber-950/40 p-3 rounded-xl border border-amber-400/40 text-amber-300 font-bold text-right">👑 شكر وتقدير: لقد أتممت بفضل الله ما يغطي ختم القرآن كاملاً في هذه السورة المباركة. استمر في مضاعفة الأجر!</div>` : `<div class="bg-emerald-950/40 p-3 rounded-xl border border-emerald-500/30 text-emerald-300 font-bold text-right">💪 واصل التميز! أنت تقترب بخطى ثابتة من ختم ما يعادل القرآن كاملاً. نسأل الله أن يتقبل عملك.</div>`}
    <div class="text-center pt-1">
        <span class="expand-hint text-[11px] font-bold ${isKhatmExceeded ? 'text-amber-400' : 'text-emerald-400'} hover:underline">▲ إخفاء التفاصيل</span>
    </div>
</div>
                        `;
                        surahWrap.appendChild(card);
                        return surahWrap;
                    }
                });
            });

            // 3. الفرز التنازلي للبطاقات
            masterCardsArray.sort((x, y) => {
                if (x.isSpecial && !y.isSpecial) return -1;
                if (!x.isSpecial && y.isSpecial) return 1;
                return y.percentScore - x.percentScore;
            });

            // 4. عرض البطاقات وتحديث العداد
            const cardsCountBadge = document.getElementById('khatmahCardsCountBadge');
            if (cardsCountBadge) cardsCountBadge.textContent = formatArabicCount(masterCardsArray.length, "بطاقة", "بطاقتان", "بطاقات", "بطاقة");
            masterCardsArray.forEach(item => {
                container.appendChild(item.elementCreator());
            });
        }

        async function sharePrayerAchievement(totalCount) {
            try {
                const prayerGoal = 6236;
                const rawPercentage = parseFloat(((totalCount / prayerGoal) * 100).toFixed(1));
                const percentage = rawPercentage >= 1000 ? formatLargeNumber(rawPercentage) : rawPercentage.toFixed(1);
                const isExceeded = totalCount >= prayerGoal;
                const divinePrayersCount = totalCount * 10;
                
                const currentUserName = (typeof username !== 'undefined' && username && username.trim() !== '') ? username : (localStorage.getItem('quran_username') || 'القارئ الكريم');

                // التوجيه الصحيح لقالب الصلاة
                const templateElement = document.getElementById('exportPrayerCardTemplate');
                if (!templateElement) { alert('قالب بطاقة الصلاة غير موجود'); return; }

                const bgGradient = isExceeded ? 'radial-gradient(circle at center, #0c2333 0%, #06090e 100%)' : 'radial-gradient(circle at center, #11261f 0%, #0d0f12 100%)';
                templateElement.style.background = bgGradient;
                templateElement.style.border = `2px solid ${isExceeded ? '#fbbf24' : '#10b981'}`;

                const safeSetText = (id, text) => {
                    const el = document.getElementById(id);
                    if (el) el.innerHTML = text;
                };

                const headerBadge = document.getElementById('tplPrayerHeaderBadge');
                if (headerBadge) {
                    headerBadge.style.color = isExceeded ? '#fbbf24' : '#34d399';
                    headerBadge.innerHTML = isExceeded ? `👑 إنجاز ذهبي مبارك` : `<span class="text-base leading-none">ﷺ</span>`;
                }

                safeSetText('tplPrayerRepeatsBadge', `التكرار: ${formatLargeNumber(totalCount)} مرة`);
                
                const mainTitle = document.getElementById('tplPrayerMainTitle');
                if (mainTitle) {
                    mainTitle.style.color = isExceeded ? '#fbbf24' : '#10b981';
                }
                
                safeSetText('tplPrayerTotal', `${formatLargeNumber(totalCount)} صلاة (<span style="color: #34d399;">${percentage}%</span>)`);
                
                const remTextEl = document.getElementById('tplPrayerRemainingText');
                if (remTextEl) {
                    if (isExceeded) {
                        remTextEl.innerHTML = `✨ مبارك! لقد تجاوزت بعدد صلواتك عدد آيات القرآن الكريم <span style="color: #34d399;">(6,236 آية)</span> بنسبة (<span style="color: #34d399;">${percentage}%</span>).`;
                    } else {
                        remTextEl.innerHTML = `🎯 يتبقى لك <span style="color: #34d399;">${(prayerGoal - totalCount).toLocaleString()}</span> صلاة لتصل إلى تمام الهدف الذهبي (<span style="color: #34d399;">6,236</span>).`;
                    }
                }
                
                safeSetText('tplPrayerDetailTotal', `• إجمالي الصلوات المنجزة: <strong style="color: #34d399;">${formatLargeNumber(totalCount)} صلاة (${percentage}%)</strong>.`);
                
                safeSetText('tplPrayerBoxCount', `${formatLargeNumber(totalCount)} صلاة`);
                safeSetText('tplPrayerBoxHasanaat', `${formatLargeNumber(divinePrayersCount)} صلاة من الله (10x)`);

                const msgBox = document.getElementById('tplPrayerMessageBox');
                if (msgBox) {
                    msgBox.style.border = `1px solid ${isExceeded ? '#fbbf24' : '#10b981'}`;
                    msgBox.style.background = isExceeded ? 'rgba(251, 191, 36, 0.08)' : 'rgba(16, 185, 129, 0.08)';
                }
                
                const msgText = document.getElementById('tplPrayerEncouragementMsg');
                if (msgText) {
                    if (isExceeded) {
                        msgText.innerHTML = `<div>👑 <strong>هنيئاً لك يا ${currentUserName}!</strong> «إِذاً تُكْفَى هَمَّكَ، وَيُغْفَرُ لَكَ ذَنْبُكَ».. زادك الله بركة ونوراً وأجراً!</div><div style="font-size:11px; color:#34d399; margin-top:4px;">عن أُبَيِّ بن كعب رضي الله عنه — رواه الترمذي</div>`;
                    } else {
                        msgText.innerHTML = `<div>💪 <strong>استمر في الإكثار يا ${currentUserName}!</strong> «مَنْ صَلَّى عَلَيَّ وَاحِدَةً صَلَّى اللهُ عَلَيْهِ عَشْرًا».. واصل لتبلغ الهدف الذهبي!</div><div style="font-size:11px; color:#34d399; margin-top:4px;">عن أبي هريرة رضي الله عنه — رواه مسلم</div>`;
                    }
                }

                if (typeof window.__ensureHtml2CanvasLoaded === "function") { try { await window.__ensureHtml2CanvasLoaded(); } catch (e) {} }
                if (typeof html2canvas === 'undefined') return;

                document.body.appendChild(templateElement);
                templateElement.style.setProperty('display', 'flex', 'important');
                templateElement.style.setProperty('flex-direction', 'column', 'important');
                templateElement.style.setProperty('position', 'fixed', 'important');
                templateElement.style.setProperty('left', '-9999px', 'important');
                templateElement.style.setProperty('top', '0', 'important');
                templateElement.style.setProperty('width', '620px', 'important');
                templateElement.style.setProperty('height', 'auto', 'important');
                templateElement.style.setProperty('opacity', '1', 'important');

                const htmlEl = document.documentElement;
                const originalTheme = htmlEl.className;
                htmlEl.classList.remove('theme-light', 'theme-sepia');
                htmlEl.classList.add('theme-dark', 'dark');

                const canvas = await html2canvas(templateElement, {
                    scale: 2,
                    backgroundColor: '#0d0f12',
                    useCORS: true,
                    allowTaint: false,
                    ignoreElements: (el) => el.tagName === 'CANVAS',
                    onclone: (clonedDoc) => {
                        clonedDoc.querySelectorAll('canvas').forEach((c) => c.remove());
                        const ct = clonedDoc.getElementById('exportPrayerCardTemplate');
                        if (ct) {
                            ct.style.position = 'static';
                            ct.style.left = '0';
                            ct.style.display = 'flex';
                            ct.style.opacity = '1';
                        }
                    }
                });
                htmlEl.className = originalTheme;
                if (window.applyMosqueOverlay) window.applyMosqueOverlay(canvas, 'nabawi');

                const text = `✨ عدد الصلوات على النبي ﷺ: ${totalCount.toLocaleString()} صلاة مباركة (${percentage}%) 💖\n\n«مَنْ صَلَّى عَلَيَّ وَاحِدَةً صَلَّى اللهُ عَلَيْهِ عَشْرًا»\nعن أبي هريرة رضي الله عنه — رواه مسلم\n\n«إِذاً تُكْفَى هَمَّكَ، وَيُغْفَرُ لَكَ ذَنْبُكَ»\nعن أُبَيِّ بن كعب رضي الله عنه — رواه الترمذي\n\n(عبر تطبيق #مُتَنَافِسُون)`;
                const dataUrl = canvas.toDataURL('image/png');

                const res = await fetch(dataUrl);
                const blob = await res.blob();
                const file = new File([blob], `Mutanafisun_Prayers.png`, { type: 'image/png' });

                if (navigator.canShare && navigator.canShare({ files: [file] })) {
                    await navigator.share({ title: 'إنجاز الصلاة على النبي ﷺ', text: text, files: [file] });
                } else {
                    const link = document.createElement('a');
                    link.download = `Mutanafisun_Prayers.png`;
                    link.href = dataUrl;
                    link.click();
                }

            } catch (err) {
                console.error('Error generating prayer card:', err);
            }
        }
        

function formatArabicCount(count, singular, dual, fewPlural, manySingular) {
    const n = Math.abs(Number(count) || 0);
    if (n === 0) return `0 ${singular}`;
    if (n === 1) return `1 ${singular}`;
    if (n === 2) return dual || `2 ${singular}`;
    if (n >= 3 && n <= 10) return `${n} ${fewPlural}`;
    return `${n} ${manySingular || singular}`;
}
function formatArabicNoun(count, { singular, dual, plural3to10, singularAccusative, hundredOrMore }) {
  const n = Math.abs(Number(count));
  if (!Number.isFinite(n)) return singularAccusative || plural3to10;

  if (!Number.isInteger(n)) {
    return singularAccusative || singular;
  }

  const mod100 = n % 100;

  if (n === 0) return plural3to10 || singularAccusative;
  if (mod100 === 1) return singular;
  if (mod100 === 2) return dual || singular;
  if (mod100 >= 3 && mod100 <= 10) return plural3to10;
  if (mod100 >= 11 && mod100 <= 99) return singularAccusative;

  return hundredOrMore || singular;
}

const repeatLabel = (n) =>
  formatArabicNoun(n, {
    singular: 'تكرار',
    dual: 'تكراران',
    plural3to10: 'تكرارات',
    singularAccusative: 'تكرارًا',
    hundredOrMore: 'تكرار',
  });

const recordLabel = (n) =>
  formatArabicNoun(n, {
    singular: 'سجل',
    dual: 'سجلان',
    plural3to10: 'سجلات',
    singularAccusative: 'سجلًا',
    hundredOrMore: 'سجل',
  });

function getArabicDayUnit(count) {
    const n = Math.abs(Number(count) || 0);
    if (n >= 3 && n <= 10) return 'أيام';
    if (n >= 11) return 'يوماً';
    return 'يوم';
}

function formatArabicDaysPhrase(count) {
    const n = Math.abs(Number(count) || 0);
    if (n === 0) return '0 يوم';
    if (n === 1) return 'يوم واحد';
    if (n === 2) return 'يومان';
    if (n >= 3 && n <= 10) return `${n} أيام`;
    return `${n} يوماً`;
}

function renderApprovalsTab(students) {
        const box = document.getElementById('mahdharaTabContent');
        if (!box) return;
        const escHtml = (typeof window.escHtml === 'function')
            ? window.escHtml
            : (typeof window.escapeHtml === 'function')
                ? window.escapeHtml
                : (v) => String(v ?? '').replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
        const readSubsSafe = () => {
            try {
                if (typeof loadSubmissions === 'function') {
                    const r = loadSubmissions();
                    if (Array.isArray(r)) return r;
                }
            } catch (_) {}
            try {
                if (typeof window.loadMahdharaSubmissions === 'function') {
                    const r = window.loadMahdharaSubmissions();
                    if (Array.isArray(r)) return r;
                }
            } catch (_) {}
            try {
                const raw = JSON.parse(localStorage.getItem('mutqinan_mahdhara_submissions_v1') || '[]');
                return Array.isArray(raw) ? raw : [];
            } catch (_) {
                return [];
            }
        };
        const safeStudents = Array.isArray(students) ? students : (typeof loadStudents === 'function' ? loadStudents() : []);
        const byId = Object.fromEntries(safeStudents.map((s) => [s.id, s]));
        const isStudentActive = (sub) => {
            const st = byId[sub.studentId];
            return Boolean(st && st.codeStatus === 'active');
        };
        const subs = readSubsSafe().filter(isStudentActive).slice();

        const activeFilter = window.__mahdharaApprovalFilter || 'all';
        const searchQuery = String(window.__mahdharaApprovalSearch || '').trim().toLowerCase();

        const priority = (st) => {
            const s = String(st || '').trim().toLowerCase();
            if (s === 'needs_review' || s === 'pending' || s === 'waiting_review') return 0;
            if (s === 'approved') return 2;
            return 1;
        };

        subs.sort((a, b) => {
            const pa = priority(a.status);
            const pb = priority(b.status);
            if (pa !== pb) return pa - pb;
            const ta = Number(a.submittedAt || a.createdAt || a.reviewedAt || 0);
            const tb = Number(b.submittedAt || b.createdAt || b.reviewedAt || 0);
            return tb - ta;
        });

        const filteredSubs = subs.filter((sub) => {
            const st = byId[sub.studentId];
            const status = String(sub.status || '').trim().toLowerCase();
            const isPendingGroup = status === 'needs_review' || status === 'pending' || status === 'waiting_review';

            if (activeFilter === 'pending' && !(status === 'pending' || status === 'waiting_review' || status === '')) return false;
            if (activeFilter === 'returned' && status !== 'needs_review') return false;
            if (activeFilter === 'approved' && status !== 'approved') return false;

            if (!searchQuery) return true;
            const haystack = [
                st && st.name,
                st && st.phone,
                sub.phone,
                sub.inviteCode,
                sub.studentId,
                sub.summary
            ].filter(Boolean).join(' ').toLowerCase();
            return haystack.includes(searchQuery);
        });

        const pendingTotal = subs.filter((x) => { const s = String(x.status || '').trim().toLowerCase(); return s === 'pending' || s === 'waiting_review' || s === ''; }).length;
        const returnedTotal = subs.filter((x) => String(x.status || '').trim().toLowerCase() === 'needs_review').length;
        const approvedTotal = subs.filter((x) => String(x.status || '').trim().toLowerCase() === 'approved').length;

        const filterBar = `
            <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 bg-slate-950/60 border border-slate-800 rounded-xl p-2.5" dir="rtl">
                <div class="flex flex-wrap items-center gap-1.5">
                    <button type="button" onclick="window.__mahdharaApprovalFilter='all'; window.__refreshMahdharaApprovals();" class="px-2.5 py-1 rounded-lg font-bold border cursor-pointer ${activeFilter === 'all' ? 'bg-amber-500/20 border-amber-400 text-amber-200' : 'bg-slate-900 border-slate-800 text-slate-400'}">الكل (${subs.length})</button>
                    <button type="button" onclick="window.__mahdharaApprovalFilter='pending'; window.__refreshMahdharaApprovals();" class="px-2.5 py-1 rounded-lg font-bold border cursor-pointer ${activeFilter === 'pending' ? 'bg-rose-500/20 border-rose-400 text-rose-200' : 'bg-slate-900 border-slate-800 text-slate-400'}">تحت الإجراء (${pendingTotal})</button>
                    <button type="button" onclick="window.__mahdharaApprovalFilter='returned'; window.__refreshMahdharaApprovals();" style="padding:4px 10px;border-radius:8px;font-size:12px;font-weight:700;cursor:pointer;border:1px solid ${activeFilter === 'returned' ? '#fb7185' : '#334155'};background:${activeFilter === 'returned' ? 'rgba(159,18,57,.45)' : '#0f172a'};color:${activeFilter === 'returned' ? '#fecdd3' : '#94a3b8'};">مُعاد للطالب (${returnedTotal})</button>
                    <button type="button" onclick="window.__mahdharaApprovalFilter='approved'; window.__refreshMahdharaApprovals();" class="px-2.5 py-1 rounded-lg font-bold border cursor-pointer ${activeFilter === 'approved' ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200' : 'bg-slate-900 border-slate-800 text-slate-400'}">معتمد (${approvedTotal})</button>
                </div>
                <input id="mahdharaApprovalSearchInput" type="text" value="${escHtml(window.__mahdharaApprovalSearch || '')}" onfocus="window.__mahdharaApprovalSearchFocused=true;" onblur="window.__mahdharaApprovalSearchFocused=false;" oninput="window.__mahdharaApprovalSearch=this.value; window.renderApprovalsTab(typeof loadStudents==='function'?loadStudents():[]);" placeholder="بحث باسم الطالب أو الجوال..." class="bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-slate-100 outline-none focus:border-amber-400 sm:w-64">
            </div>
        `;

        box.innerHTML = `
            <div class="space-y-2" dir="rtl">
                ${filterBar}
                ${(() => { window.__seShownCertKeys = new Set(); return ''; })()}${filteredSubs.length ? filteredSubs.map((sub) => {
                    const st = byId[sub.studentId];
                    const activeStudent = isStudentActive(sub);
                    const identifier = (st && st.phone) || sub.phone || sub.inviteCode || sub.studentId;
                    const status = String(sub.status || '').trim().toLowerCase();

                    const badge = status === 'approved'
                        ? '<span class="px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-500/40 whitespace-nowrap">معتمد</span>'
                        : status === 'needs_review'
                            ? '<span class="px-2 py-0.5 rounded bg-rose-950 text-rose-300 border border-rose-500/40 whitespace-nowrap">مُعاد للطالب</span>'
                            : '<span class="px-2 py-0.5 rounded bg-amber-950 text-amber-300 border border-amber-500/40 whitespace-nowrap">تحت الإجراء</span>';

                    const safeId = escHtml(sub.id);
                    const subTime = typeof formatSubmissionTime === 'function' ? formatSubmissionTime(sub) : '';

                    const approveBtn = (activeStudent && status !== 'needs_review' && status !== 'approved')
                        ? `<button type="button" onclick="reviewSubmissionWithNote('${safeId}', 'approved')" style="background:#059669;color:#fff;border:1px solid #34d399;border-radius:8px;padding:5px 12px;font-size:12px;font-weight:800;cursor:pointer;white-space:nowrap;box-shadow:0 0 10px rgba(16,185,129,.25);">✓ اعتماد الحفظ</button>`
                        : '';

                    const returnBtn = (activeStudent && status !== 'needs_review' && status !== 'approved')
                        ? `<button type="button" onclick="reviewSubmissionWithNote('${safeId}', 'needs_review')" style="background:#9f1239;color:#fff;border:1px solid #fb7185;border-radius:8px;padding:5px 12px;font-size:12px;font-weight:800;cursor:pointer;white-space:nowrap;">↩ إرجاع للطالب</button>`
                        : '';

                    const revertBtn = (activeStudent && status === 'approved')
                        ? `<button type="button" onclick="window.revertApprovedSubmission('${safeId}')" title="التراجع عن الاعتماد وإعادته لقائمة الانتظار" style="background:#3b1d2e;color:#fecdd3;border:1px solid #fb7185;border-radius:8px;padding:5px 10px;font-size:11px;font-weight:800;cursor:pointer;white-space:nowrap;">↩ تراجع</button>`
                        : '';

                    const hifzCheck = (status === 'approved' && typeof window.canIssueTypedJuzCertificate === 'function') ? window.canIssueTypedJuzCertificate(st, sub, 'hifz') : { ok: false };
                    const revCheck = (status === 'approved' && typeof window.canIssueTypedJuzCertificate === 'function') ? window.canIssueTypedJuzCertificate(st, sub, 'review') : { ok: false };
                    const certCheck = hifzCheck.ok ? hifzCheck : revCheck;
                    const certLabel = hifzCheck.ok ? ('📗 بطاقة إتمام حفظ (جزء ' + hifzCheck.juz + ')') : ('🏅 بطاقة إتقان ومراجعة (جزء ' + revCheck.juz + ')');
                    const certStyle = hifzCheck.ok
                        ? 'background:#065f46;color:#d1fae5;border:1px solid #34d399;border-radius:8px;padding:5px 10px;font-size:11px;font-weight:800;cursor:pointer;white-space:nowrap;'
                        : 'background:#78350f;color:#fef3c7;border:1px solid #fbbf24;border-radius:8px;padding:5px 10px;font-size:11px;font-weight:800;cursor:pointer;white-space:nowrap;';
                    const certDedupKey = certCheck.ok ? ((st ? st.id : sub.studentId) + '|' + certCheck.mode + '|' + certCheck.juz) : '';
                    const certFirstHere = certCheck.ok && (!window.__seShownCertKeys || !window.__seShownCertKeys.has(certDedupKey));
                    if (certFirstHere && window.__seShownCertKeys) window.__seShownCertKeys.add(certDedupKey);
                    const certBtn = (certFirstHere && typeof window.maybeOpenJuzCertificateAfterApproval === 'function')
                        ? `<button type="button" onclick="(function(){ window.__seCertMode='${certCheck.mode}'; const list=(function(){ try{ if(typeof loadSubmissions==='function'){ const r=loadSubmissions(); if(Array.isArray(r)) return r; } }catch(_){} try{ const raw=JSON.parse(localStorage.getItem('mutqinan_mahdhara_submissions_v1')||'[]'); return Array.isArray(raw)?raw:[]; }catch(_){ return []; } })(); const s=list.find(x=>x.id==='${safeId}'); const stList=(typeof loadStudents==='function'?loadStudents():[]); const st=(Array.isArray(stList)?stList:[]).find(x=>x.id===(s&&s.studentId))||null; if(s) window.maybeOpenJuzCertificateAfterApproval(s, st, s.supervisorNote||''); })()" style="${certStyle}">${certLabel}</button>`
                        : '';

                    return `
                        <div class="flex flex-col gap-2 bg-slate-950/80 border border-slate-800 rounded-xl p-3">
                            <div class="flex flex-wrap items-center justify-between gap-2">
                                <div class="space-y-0.5 min-w-0">
                                    <div class="font-bold text-white">${escHtml(st ? st.name : sub.studentId)} <span class="text-[11px] font-mono text-emerald-300" dir="ltr">(${escHtml(identifier)})</span></div>
                                    <div class="text-slate-300">${escHtml(sub.summary)}${subTime ? `<span class="text-[11px] font-mono text-slate-400 mr-2" dir="auto">(${escHtml(subTime)})</span>` : ''}${typeof sub.supervisorErrors === 'number' ? ` · تقدير المشرف: ${sub.supervisorErrors}` : ''}</div>
                                    ${sub.supervisorNote ? `<div class="text-[11px] text-amber-300">ملاحظة المشرف: ${escHtml(sub.supervisorNote)}</div>` : ''}
                                </div>
                                <div class="flex flex-wrap items-center justify-end gap-1.5 shrink-0" dir="rtl">
                                    ${badge}
                                    ${approveBtn}
                                    ${returnBtn}
                                    ${revertBtn}
                                    ${certBtn}
                                </div>
                            </div>
                            <div class="grid grid-cols-1 sm:grid-cols-4 gap-2">
                                <input id="subNote_${safeId}" type="text" value="${escHtml(sub.supervisorNote || '')}" placeholder="ملاحظة أو نطاق الإعادة للطالب" class="sm:col-span-3 bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-slate-100 outline-none focus:border-amber-400">
                                <input id="subErr_${safeId}" type="number" min="0" value="${typeof sub.supervisorErrors === 'number' ? sub.supervisorErrors : ''}" placeholder="ملاحظات حلقة التسميع (اختياري)" class="bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-slate-100 outline-none focus:border-amber-400">
                            </div>
                        </div>
                    `;
                }).join('') : '<div class="text-center text-slate-400 py-5">لا توجد إقرارات مطابقة للفلتر الحالي.</div>'}
            </div>
        `;

        if (window.__mahdharaApprovalSearchFocused) {
            const searchEl = document.getElementById('mahdharaApprovalSearchInput');
            if (searchEl) {
                searchEl.focus();
                const len = searchEl.value.length;
                searchEl.setSelectionRange(len, len);
            }
        }
    }
    window.renderApprovalsTab = renderApprovalsTab;

    window.reviewSubmissionWithNote = async function (subId, status) {
        const noteEl = document.getElementById('subNote_' + subId);
        const errEl = document.getElementById('subErr_' + subId);
        let note = (noteEl ? noteEl.value : '').trim();
        const rawErr = errEl ? errEl.value.trim() : '';
        const parsedErr = rawErr === '' ? undefined : Math.max(0, Number(rawErr));
        const readSubsSafe = () => {
            try {
                if (typeof loadSubmissions === 'function') {
                    const r = loadSubmissions();
                    if (Array.isArray(r)) return r;
                }
            } catch (_) {}
            try {
                const raw = JSON.parse(localStorage.getItem('mutqinan_mahdhara_submissions_v1') || '[]');
                return Array.isArray(raw) ? raw : [];
            } catch (_) {
                return [];
            }
        };
        const saveSubsSafe = (list) => {
            try {
                if (typeof saveSubmissions === 'function') saveSubmissions(list);
            } catch (_) {}
            try {
                localStorage.setItem('mutqinan_mahdhara_submissions_v1', JSON.stringify(list));
            } catch (_) {}
        };
        const subs = readSubsSafe();
        const target = subs.find((x) => x.id === subId);

        if (target) {
            const studentsList = typeof loadStudents === 'function' ? loadStudents() : [];
            const studentObj = Array.isArray(studentsList)
                ? studentsList.find((s) => s.id === target.studentId)
                : null;
            if (!studentObj || studentObj.codeStatus !== 'active') {
                (window.showToast || alert)('حساب الطالب موقوف في المحضرة');
                return;
            }

            if (status === 'needs_review' && !note) {
                note = 'ثم أرسل التعميد من جديد';
            }
            /* SE_CLEAR_AUTO_NOTE_ON_APPROVE_V66 */
            if (status === 'approved' && note === 'ثم أرسل التعميد من جديد') note = '';
            target.status = status;
            target.supervisorNote = note;
            if (typeof parsedErr === 'number' && !Number.isNaN(parsedErr)) target.supervisorErrors = parsedErr;
            target.reviewedAt = Date.now();

            if (status === 'needs_review') {
                target.endorsed = false;
                try {
                    const key = 'mutqinan_endorsed_entries_v1';
                    const arr = JSON.parse(localStorage.getItem(key) || '[]');
                    if (Array.isArray(arr)) {
                        const filtered = target.entryKey ? arr.filter((k) => k !== target.entryKey) : arr;
                        localStorage.setItem(key, JSON.stringify(filtered));
                    }
                } catch (_) {}
                try {
                    localStorage.setItem('mutqinan_returned_submission_v1', JSON.stringify({
                        id: target.id,
                        entryKey: target.entryKey || '',
                        summary: target.summary || '',
                        note,
                        at: Date.now()
                    }));
                } catch (_) {}
            } else if (status === 'approved') {
                target.endorsed = true;
                try { localStorage.removeItem('mutqinan_returned_submission_v1'); } catch (_) {}
            }

            saveSubsSafe(subs);
            /* SE_REV_LIVE_PUSH_V66 */
            if (studentObj && studentObj.inviteCode && typeof window.__sePushApprovedEntryV66 === 'function') {
                const _fA = Math.max(1, Number(target.from) || 1);
                const _tA = Math.max(_fA, Number(target.to) || _fA);
                const _cnt = Math.max(1, _tA - _fA + 1);
                const _nowD = new Date();
                const _dIso = target.date || (_nowD.getFullYear() + '-' + String(_nowD.getMonth() + 1).padStart(2, '0') + '-' + String(_nowD.getDate()).padStart(2, '0'));
                const _eObj = {
                    date: _dIso,
                    type: String(target.type || 'مراجعة').trim(),
                    surah: String(target.surah || '').trim(),
                    from: _fA,
                    to: _tA,
                    count: _cnt,
                    pages: Number((_cnt / 6).toFixed(1))
                };
                if (status === 'approved') _eObj.approvedBySheikh = true;
                else if (status === 'needs_review') _eObj.returnedBySheikh = true;
                window.__sePushApprovedEntryV66(studentObj.inviteCode, _eObj);
            }
        }

        if (typeof reviewSubmission === 'function') {
            await reviewSubmission(subId, status);
            if (target) {
                const fresh = readSubsSafe();
                const item = fresh.find((x) => x.id === subId);
                if (item) {
                    item.status = status;
                    item.supervisorNote = note;
                    if (typeof parsedErr === 'number' && !Number.isNaN(parsedErr)) item.supervisorErrors = parsedErr;
                    item.reviewedAt = Date.now();
                    if (status === 'needs_review') item.endorsed = false;
                    if (status === 'approved') item.endorsed = true;
                    saveSubsSafe(fresh);
                }
            }
        }

        if (typeof window.pushMahdharaToCloud === 'function') {
            try { await window.pushMahdharaToCloud(); } catch (_) {}
        }
        if (typeof window.renderTable === 'function') window.renderTable();
        if (typeof window.__refreshMahdharaApprovals === 'function') window.__refreshMahdharaApprovals();

        if (status === 'approved' && typeof window.maybeOpenJuzCertificateAfterApproval === 'function') {
            const latestSubs = readSubsSafe();
            const approvedSub = latestSubs.find((x) => x.id === subId) || target;
            const studentsList = typeof loadStudents === 'function' ? loadStudents() : [];
            const stObj = (Array.isArray(studentsList) ? studentsList : []).find(
                (s) => s.id === (approvedSub && approvedSub.studentId)
            ) || null;
            window.maybeOpenJuzCertificateAfterApproval(approvedSub, stObj, note);
        }
    };


function setHifzChartRange(range) {
    hifzChartRange = range || 'all';

    document.querySelectorAll('.hifz-range-btn').forEach(btn => {
        const isActive = btn.getAttribute('data-range') === hifzChartRange;
        btn.className = isActive
            ? 'hifz-range-btn px-2.5 py-1 rounded-lg text-xs font-bold bg-cyan-600 text-white shadow transition'
            : 'hifz-range-btn px-2.5 py-1 rounded-lg text-xs font-bold bg-slate-800 text-slate-300 hover:bg-slate-700 transition';
    });

    if (typeof renderCharts === 'function') {
        renderCharts();
    }
}

        window.qiraahShowAllSurahs = localStorage.getItem('muntanafisun_qiraah_all') === '1';

        window.syncQiraahToggleButton = function syncQiraahToggleButton() {
            const btn = document.getElementById('toggleQiraahAllBtn');
            const labelEl = document.getElementById('toggleQiraahAllLabel');
            const isAll = Boolean(window.qiraahShowAllSurahs);

            if (btn) {
                btn.setAttribute('aria-pressed', isAll ? 'true' : 'false');
                if (isAll) {
                    btn.classList.add('ring-1', 'ring-amber-400/60', 'bg-amber-500/15', 'text-amber-300');
                    btn.classList.remove('bg-sky-500/10', 'text-sky-300');
                } else {
                    btn.classList.remove('ring-1', 'ring-amber-400/60', 'bg-amber-500/15', 'text-amber-300');
                    btn.classList.add('bg-sky-500/10', 'text-sky-300');
                }
            }

            if (labelEl) {
                labelEl.textContent = isAll ? 'تجميع الزائد' : 'عرض كل السور';
            }
        };

        window.toggleQiraahAllSurahs = function toggleQiraahAllSurahs() {
            window.qiraahShowAllSurahs = !window.qiraahShowAllSurahs;
            localStorage.setItem('muntanafisun_qiraah_all', window.qiraahShowAllSurahs ? '1' : '0');
            window.syncQiraahToggleButton();

            if (typeof renderCharts === 'function') {
                renderCharts();
            }
        };

        window.salawatChartRange = window.salawatChartRange || localStorage.getItem('muntanafisun_salawat_range') || 'all';

window.syncSalawatRangeButtons = function syncSalawatRangeButtons() {
    const activeRange = window.salawatChartRange || 'all';
    const btns = document.querySelectorAll('.salawat-range-btn');
    btns.forEach(btn => {
        const r = btn.getAttribute('data-salawat-range');
        if (r === activeRange) {
            btn.className = 'salawat-range-btn px-2.5 py-1 rounded-lg text-xs font-bold bg-emerald-600 text-white shadow transition cursor-pointer';
        } else {
            btn.className = 'salawat-range-btn px-2.5 py-1 rounded-lg text-xs font-bold text-slate-300 hover:bg-slate-800 transition cursor-pointer';
        }
    });
};

window.setSalawatChartRange = function setSalawatChartRange(range) {
    window.salawatChartRange = range || 'all';
    localStorage.setItem('muntanafisun_salawat_range', window.salawatChartRange);
    window.syncSalawatRangeButtons();
    if (typeof renderCharts === 'function') {
        renderCharts();
    }
};

function renderCharts(...args) {
            try {
                if (!window.__seChartPeriodBindV66) {
                    window.__seChartPeriodBindV66 = true;
                    document.addEventListener('click', function (ev) {
                        try {
                            var el = ev.target && ev.target.closest ? ev.target.closest('button, [role="tab"], input[type="radio"]') : null;
                            if (!el || (ev.target && ev.target.closest && ev.target.closest('canvas'))) return;
                            var sig = ((el.id || '') + ' ' + (el.className || '') + ' ' + (el.getAttribute('data-period') || '') + ' ' + (el.getAttribute('onclick') || '') + ' ' + (el.textContent || '').trim().slice(0, 30));
                            if (/(period|range|chart|timeframe|renderCharts|7|14|30|90|365|week|month|year|day|أسبوع|اسبوع|شهر|سنة|سنه|يوم|الكل|فترة|مخصص)/i.test(sig)) {
                                window.__seChartPeriodDirtyV66 = true;
                            }
                        } catch (_) {}
                    }, true);
                    document.addEventListener('change', function (ev) {
                        try {
                            var el = ev.target;
                            if (!el || (el.closest && el.closest('canvas'))) return;
                            if (el.tagName === 'SELECT' || el.type === 'date' || el.type === 'radio' || el.type === 'checkbox') {
                                var sig = ((el.id || '') + ' ' + (el.name || '') + ' ' + (el.className || ''));
                                if (/(period|range|chart|timeframe|date|filter|mode|days|month|year|week)/i.test(sig)) {
                                    window.__seChartPeriodDirtyV66 = true;
                                }
                            }
                        } catch (_) {}
                    }, true);
                }
                var _seForceChart = (args && args.length > 0 && args[0] === true);
                var _seHash = function (s) {
                    var h = 2166136261;
                    for (var i = 0; i < s.length; i++) {
                        h ^= s.charCodeAt(i);
                        h = Math.imul(h, 16777619);
                    }
                    return s.length + ':' + (h >>> 0);
                };
                var _seLsExtra = '';
                for (var k = 0; k < localStorage.length; k++) {
                    var key = localStorage.key(k);
                    if (key && /(chart|period|range|timeframe|filter)/i.test(key)) {
                        _seLsExtra += key + '=' + (localStorage.getItem(key) || '') + ';';
                    }
                }
                var _seChartSig = [
                    (document.documentElement ? document.documentElement.className : ''),
                    _seHash(localStorage.getItem('quran_entries') || ''),
                    _seHash(localStorage.getItem('salawat_log') || ''),
                    (localStorage.getItem('app_lang') || ''),
                    _seHash(_seLsExtra)
                ].join('|');
                var _sePeriodDirty = !!window.__seChartPeriodDirtyV66;
                if (!_seForceChart && !_sePeriodDirty && window.__seLastChartSigV66 === _seChartSig) {
                    return;
                }
                if (!_seForceChart && window.__seLastChartAtV66 && (Date.now() - window.__seLastChartAtV66) < 250) {
                    return;
                }
                window.__seChartPeriodDirtyV66 = false;
                window.__seLastChartSigV66 = _seChartSig;
                window.__seLastChartAtV66 = Date.now();
            } catch (_) {}
  if (typeof Chart === "undefined") {
    window.addEventListener("load", () => {
      try { if (typeof Chart !== "undefined") renderCharts(...args); } catch (_) {}
    }, { once: true });
    return;
  }
  return __renderChartsImpl.apply(this, args);
}
function __renderChartsImpl() {
    const htmlEl = document.documentElement;
    const bodyEl = document.body;
    const isSepiaOrLight =
        htmlEl.classList.contains('theme-sepia') ||
        htmlEl.classList.contains('theme-light') ||
        htmlEl.classList.contains('light') ||
        htmlEl.classList.contains('light-mode') ||
        (bodyEl && (
            bodyEl.classList.contains('theme-sepia') ||
            bodyEl.classList.contains('theme-light') ||
            bodyEl.classList.contains('light') ||
            bodyEl.classList.contains('light-mode')
        )) ||
        !htmlEl.classList.contains('dark');

    const canvasBgColor = isSepiaOrLight ? '#f7f1e1' : '#0f172a';
    const gridColor = isSepiaOrLight ? 'rgba(120, 53, 15, 0.12)' : 'rgba(148, 163, 184, 0.12)';
    const textColor = isSepiaOrLight ? '#451a03' : '#94a3b8';
    const labelColor = isSepiaOrLight ? '#1c1917' : '#ffffff';
    const pointBorderColor = canvasBgColor;
    const today = new Date();
function shadeHexOrRgba(colorStr, percent) {
        if (!colorStr || typeof colorStr !== 'string') return 'rgba(15, 23, 42, 0.6)';
        const hexMatch = colorStr.trim().match(/^#([0-9a-f]{6})$/i);
        if (hexMatch) {
            const num = parseInt(hexMatch[1], 16);
            let r = (num >> 16) & 255;
            let g = (num >> 8) & 255;
            let b = num & 255;
            const factor = 1 + percent;
            r = Math.max(0, Math.min(255, Math.round(r * factor)));
            g = Math.max(0, Math.min(255, Math.round(g * factor)));
            b = Math.max(0, Math.min(255, Math.round(b * factor)));
            return `rgb(${r}, ${g}, ${b})`;
        }
        const rgbaMatch = colorStr.trim().match(/^rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)$/i);
        if (rgbaMatch) {
            const factor = 1 + percent;
            const r = Math.max(0, Math.min(255, Math.round(Number(rgbaMatch[1]) * factor)));
            const g = Math.max(0, Math.min(255, Math.round(Number(rgbaMatch[2]) * factor)));
            const b = Math.max(0, Math.min(255, Math.round(Number(rgbaMatch[3]) * factor)));
            const a = rgbaMatch[4] !== undefined ? Number(rgbaMatch[4]) : 1;
            return `rgba(${r}, ${g}, ${b}, ${a})`;
        }
        return colorStr;
    }
    const t = translations.ar || {};

    function getTotalSurahVerses(surahName) {
        if (!surahName || typeof surahsData === 'undefined' || !Array.isArray(surahsData)) return 0;
        const sObj = surahsData.find(s => s.name === surahName);
        return sObj && sObj.total ? parseInt(sObj.total, 10) : 0;
    }

    function getEntryCount(entry) {
        if (!entry) return 0;
        if (entry.count !== undefined && entry.count !== null && entry.count !== '') {
            const n = parseInt(entry.count, 10);
            if (!isNaN(n)) return Math.abs(n);
        }
        if (entry.value !== undefined && entry.value !== null && entry.value !== '') {
            const n = parseInt(entry.value, 10);
            if (!isNaN(n)) return Math.abs(n);
        }
        if (entry.from !== undefined && entry.to !== undefined && entry.from !== '' && entry.to !== '') {
            const f = parseInt(entry.from, 10);
            const tVal = parseInt(entry.to, 10);
            if (!isNaN(f) && !isNaN(tVal)) return Math.abs(tVal - f) + 1;
        }
        return 1;
    }

    function evaluateSurahEntry(entry) {
        const totalVerses = getTotalSurahVerses(entry.surah);
        const rawCount = getEntryCount(entry);

        const hasFromTo =
            entry.from !== undefined && entry.to !== undefined &&
            entry.from !== '' && entry.to !== '';

        const fromNum = hasFromTo ? parseInt(entry.from, 10) : null;
        const toNum = hasFromTo ? parseInt(entry.to, 10) : null;

        const reachedEndByRange =
            totalVerses > 0 &&
            hasFromTo &&
            !isNaN(fromNum) &&
            !isNaN(toNum) &&
            Math.min(fromNum, toNum) <= 1 &&
            Math.max(fromNum, toNum) >= totalVerses;

        const reachedEndByCount =
            totalVerses > 0 && rawCount >= totalVerses;

        if (totalVerses > 0) {
            if (reachedEndByRange || reachedEndByCount) {
                const repeatsInEntry = Math.max(1, Math.floor(rawCount / totalVerses));
                return {
                    completed: true,
                    repeats: repeatsInEntry,
                    remainingVerses: 0,
                    versesLogged: Math.max(rawCount, totalVerses),
                    totalVerses
                };
            }

            const remaining = Math.max(1, totalVerses - rawCount);
            return {
                completed: false,
                repeats: 0,
                remainingVerses: remaining,
                versesLogged: rawCount,
                totalVerses
            };
        }

        return {
            completed: true,
            repeats: Math.max(1, rawCount),
            remainingVerses: 0,
            versesLogged: rawCount,
            totalVerses: 0
        };
    }

    // 1. شارت المراجعة (تجميع تلقائي عند التكدس + زر تبديل عرض الكل / تجميع الزائد)
window.murajaahShowAllSurahs = typeof window.murajaahShowAllSurahs === 'boolean'
    ? window.murajaahShowAllSurahs
    : (localStorage.getItem('muntanafisun_murajaah_show_all') === 'true');

window.syncMurajaahToggleButton = function syncMurajaahToggleButton() {
    const btn = document.getElementById('toggleMurajaahAllBtn');
    const labelEl = document.getElementById('toggleMurajaahAllLabel');
    const isAll = Boolean(window.murajaahShowAllSurahs);
    if (btn) {
        btn.setAttribute('aria-pressed', isAll ? 'true' : 'false');
    }
    if (labelEl) {
        labelEl.textContent = isAll ? 'تجميع الزائد' : 'عرض كل السور';
    }
};

window.toggleMurajaahAllSurahs = function toggleMurajaahAllSurahs() {
    window.murajaahShowAllSurahs = !Boolean(window.murajaahShowAllSurahs);
    localStorage.setItem('muntanafisun_murajaah_show_all', String(window.murajaahShowAllSurahs));
    window.syncMurajaahToggleButton();
    if (typeof renderCharts === 'function') {
        renderCharts();
    }
};

window.syncMurajaahToggleButton();

const murajaahDataObj = {};
const murajaahMetaObj = {};
const murajaahCoverageSets = {};

function addEntryVersesToSet(set, entry, totalVerses) {
    if (!set || !entry) return false;
    const rawFrom = entry.from ?? entry.startVerse;
    const rawTo = entry.to ?? entry.endVerse;
    const fromV = parseInt(rawFrom, 10);
    const toV = parseInt(rawTo, 10);

    if (!isNaN(fromV) && !isNaN(toV)) {
        const safeTotal = totalVerses > 0 ? totalVerses : Math.max(fromV, toV);
        const start = Math.max(1, Math.min(fromV, toV));
        const end = Math.min(safeTotal, Math.max(fromV, toV));
        for (let v = start; v <= end; v++) {
            set.add(v);
        }
        return true;
    }
    return false;
}

entries.filter(e => e.type === 'مراجعة').forEach(e => {
    if (!e.surah) return;
    const res = evaluateSurahEntry(e);
    const surahName = e.surah;

    if (!murajaahMetaObj[surahName]) {
        const fallbackTotal = Number(res.totalVerses) || (typeof getTotalSurahVerses === 'function' ? Number(getTotalSurahVerses(surahName)) : 0) || 0;
        murajaahMetaObj[surahName] = {
            totalVerses: fallbackTotal,
            repeats: 0,
            remainingVerses: fallbackTotal,
            hasIncomplete: false,
            coveredVersesCount: 0
        };
        murajaahCoverageSets[surahName] = new Set();
    }

    const meta = murajaahMetaObj[surahName];
    const totalV = meta.totalVerses || Number(res.totalVerses) || 0;
    if (totalV > meta.totalVerses) meta.totalVerses = totalV;

    const usedRange = addEntryVersesToSet(murajaahCoverageSets[surahName], e, meta.totalVerses);
    if (!usedRange && res.completed && meta.totalVerses > 0) {
        for (let v = 1; v <= meta.totalVerses; v++) {
            murajaahCoverageSets[surahName].add(v);
        }
    }
});

Object.keys(murajaahMetaObj).forEach(surahName => {
    const meta = murajaahMetaObj[surahName];
    const coveredSet = murajaahCoverageSets[surahName] || new Set();
    const totalV = meta.totalVerses || 0;

    const surahReviewEntries = entries.filter(e => e.type === 'مراجعة' && e.surah === surahName);
    let fullEntriesRepeats = 0;
    let spanSum = 0;

    surahReviewEntries.forEach(e => {
        const r = evaluateSurahEntry(e);
        if (r.completed) fullEntriesRepeats += (r.repeats || 1);
        const f = parseInt(e.from ?? e.startVerse, 10);
        const t = parseInt(e.to ?? e.endVerse, 10);
        if (!isNaN(f) && !isNaN(t)) {
            spanSum += Math.max(0, Math.max(f, t) - Math.min(f, t) + 1);
        } else if (typeof getEntryCount === 'function') {
            spanSum += Number(getEntryCount(e)) || 0;
        }
    });

    const coveredCount = totalV > 0 ? Math.min(totalV, coveredSet.size) : coveredSet.size;
    const isCompleted = totalV > 0 ? (coveredCount >= totalV || fullEntriesRepeats > 0) : (fullEntriesRepeats > 0);
    const estimatedRepeats = totalV > 0 ? Math.floor(spanSum / totalV) : 0;

    meta.coveredVersesCount = coveredCount;
    meta.repeats = isCompleted ? Math.max(1, fullEntriesRepeats, estimatedRepeats) : 0;
    meta.remainingVerses = isCompleted ? 0 : Math.max(0, totalV - coveredCount);
    meta.hasIncomplete = !isCompleted && totalV > 0 && meta.remainingVerses > 0;

    /* MURAJAAH-CHART-COMPLETED-HIFZ-ONLY-V66 */
    const __hifzSetForChart = new Set();
    if (Array.isArray(entries)) {
        for (let __i = 0; __i < entries.length; __i++) {
            const __e = entries[__i];
            if (!__e || __e.type !== 'حفظ' || !__e.surah) continue;
            if (String(__e.surah).trim() !== String(surahName).trim()) continue;
            const __f = Math.max(1, Number(__e.from) || 1);
            const __t = Math.max(__f, Number(__e.to) || __f);
            for (let __v = __f; __v <= __t; __v++) __hifzSetForChart.add(__v);
        }
    }
    if (totalV > 0 && __hifzSetForChart.size < totalV) {
        delete murajaahDataObj[surahName];
        return;
    }
    if (meta.repeats > 0 && !meta.hasIncomplete) {
        murajaahDataObj[surahName] = meta.repeats;
    } else if (meta.hasIncomplete) {
        murajaahDataObj[surahName] = meta.remainingVerses;
    } else {
        murajaahDataObj[surahName] = Math.max(1, meta.repeats);
    }
});

const mSortedList = Object.keys(murajaahDataObj)
    .map(surahKey => ({
        key: surahKey,
        val: murajaahDataObj[surahKey] || 0,
        meta: murajaahMetaObj[surahKey]
    }))
    .sort((a, b) => b.val - a.val);

const showAllMurajaahMode = Boolean(window.murajaahShowAllSurahs);
const maxVisibleMurajaahSurahs = 12;
let finalMList = mSortedList;

if (!showAllMurajaahMode && mSortedList.length > maxVisibleMurajaahSurahs) {
    const topMSurahs = mSortedList.slice(0, maxVisibleMurajaahSurahs);
    const overflowMSurahs = mSortedList.slice(maxVisibleMurajaahSurahs);

    let overflowMRepeats = 0;
    let overflowMRemaining = 0;
    let overflowMIncomplete = false;
    let overflowMDisplayVal = 0;

    overflowMSurahs.forEach(item => {
        const iMeta = item.meta || {};
        overflowMRepeats += iMeta.repeats || 0;
        if (iMeta.hasIncomplete) {
            overflowMIncomplete = true;
            overflowMRemaining += iMeta.remainingVerses || 0;
        }
        overflowMDisplayVal += item.val || 0;
    });

    const otherMKey = 'سور أخرى';
    murajaahMetaObj[otherMKey] = {
        totalVerses: 0,
        repeats: overflowMRepeats,
        remainingVerses: overflowMRemaining,
        hasIncomplete: overflowMIncomplete,
        countSurahs: overflowMSurahs.length,
        aggregatedValue: overflowMDisplayVal
    };

    finalMList = [
        ...topMSurahs,
        {
            key: otherMKey,
            val: overflowMDisplayVal,
            meta: murajaahMetaObj[otherMKey]
        }
    ];
}

const mLabels = finalMList.map(item => item.key);
const mValues = finalMList.map(item => item.val);

const mPalette = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#14b8a6', '#6366f1', '#06b6d4', '#84cc16', '#f97316', '#a855f7', '#94a3b8'];

const ctxM = document.getElementById('murajaahChart');
const existingMurajaahChart = (typeof Chart !== 'undefined' && Chart.getChart && ctxM)
    ? Chart.getChart(ctxM)
    : null;
if (existingMurajaahChart) {
    existingMurajaahChart.destroy();
}
if (typeof murajaahChartInstance !== 'undefined' && murajaahChartInstance && murajaahChartInstance !== existingMurajaahChart) {
    murajaahChartInstance.destroy();
}
if (window.murajaahChartInstance && window.murajaahChartInstance !== existingMurajaahChart) {
    window.murajaahChartInstance.destroy();
}

if (ctxM) {
    const denseMMode = mLabels.length > 8;
    const builtMurajaahChart = new Chart(ctxM.getContext('2d'), {
        type: 'bar',
        data: {
            labels: mLabels.length ? mLabels : ['No Data'],
            datasets: [{
                label: t.chartReviewLabel || 'المراجعة',
                data: mValues.length ? mValues : [0],
                backgroundColor: (mLabels.length ? mLabels : ['No Data']).map((_, i) => mPalette[i % mPalette.length]),
                borderRadius: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            layout: {
                padding: {
                    top: 12,
                    right: 12,
                    bottom: 4,
                    left: 6
                }
            },
            plugins: {
                legend: { display: false },
                tooltip: {
                    callbacks: {
                        label: function(ctx) {
                            const surahLabel = ctx.label;
                            const meta = murajaahMetaObj[surahLabel];
                            if (!meta) return `التكرار: ${ctx.parsed.y || 0}`;
                            if (meta.countSurahs) {
                                const parts = [`${meta.countSurahs} سور إضافية`];
                                if (meta.repeats > 0) parts.push(`التكرار: ${meta.repeats}`);
                                if (meta.hasIncomplete && meta.remainingVerses > 0) parts.push(`متبقي ${meta.remainingVerses} آية`);
                                return parts.join(' — ');
                            }
                            if (meta.hasIncomplete && meta.totalVerses > 0) {
                                const pct = Math.min(100, Math.round(((meta.totalVerses - meta.remainingVerses) / meta.totalVerses) * 100));
                                return `غير مكتملة — متبقي ${meta.remainingVerses} آية (${pct}%)`;
                            }
                            return `مكتملة — التكرار: ${meta.repeats}`;
                        }
                    }
                }
            },
            scales: {
                y: {
                    min: 0,
                    ticks: { color: textColor, font: { family: 'Cairo', size: 11 } },
                    grid: {
                        display: true,
                        color: gridColor,
                        lineWidth: 1,
                        tickLength: 0
                    },
                    border: {
                        display: false,
                        dash: [4, 4]
                    }
                },
                x: {
                    ticks: {
                        color: textColor,
                        font: { weight: 'bold', family: 'Cairo', size: denseMMode ? 9 : 11 },
                        maxRotation: 40,
                        minRotation: 35
                    },
                    grid: { display: false }
                }
            }
        },
        plugins: [{
            id: 'customCanvasBackgroundColor',
            beforeDraw: (chart) => {
                const { ctx, chartArea: { left, top, width, height } } = chart;
                ctx.save();
                ctx.fillStyle = canvasBgColor;
                ctx.fillRect(left, top, width, height);
                ctx.restore();
            }
        }, {
            id: 'bar3DExtrusion',
            afterDatasetsDraw(chart) {
                const { ctx, chartArea } = chart;
                const meta = chart.getDatasetMeta(0);
                if (!meta || !meta.data) return;

                const depthX = denseMMode ? 5 : 8;
                const depthY = denseMMode ? 4 : 6;
                const bgColors = chart.data.datasets[0].backgroundColor || [];

                ctx.save();
                meta.data.forEach((bar, index) => {
                    const val = chart.data.datasets[0].data[index] || 0;
                    if (val <= 0) return;

                    const baseColor = Array.isArray(bgColors) ? bgColors[index] : bgColors;
                    const sideColor = shadeHexOrRgba(baseColor, -0.32);
                    const topColor = shadeHexOrRgba(baseColor, 0.24);

                    const halfW = bar.width / 2;
                    const left = bar.x - halfW;
                    const right = bar.x + halfW;
                    const top = bar.y;
                    const bottom = bar.base;

                    if (bottom - top < 2) return;

                    // ظل أرضي خفيف
                    ctx.save();
                    ctx.fillStyle = isSepiaOrLight ? 'rgba(15, 23, 42, 0.14)' : 'rgba(0, 0, 0, 0.42)';
                    ctx.beginPath();
                    ctx.ellipse(bar.x + depthX * 0.4, bottom + 2, halfW + 3, 4, 0, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.restore();

                    // الوجه الجانبي الأيمن 3D
                    ctx.fillStyle = sideColor;
                    ctx.beginPath();
                    ctx.moveTo(right, top + 3);
                    ctx.lineTo(right + depthX, Math.max(chartArea.top + 2, top - depthY + 3));
                    ctx.lineTo(right + depthX, bottom - depthY);
                    ctx.lineTo(right, bottom);
                    ctx.closePath();
                    ctx.fill();

                    // الوجه العلوي 3D
                    ctx.fillStyle = topColor;
                    ctx.beginPath();
                    ctx.moveTo(left + 2, top);
                    ctx.lineTo(left + depthX + 2, Math.max(chartArea.top + 2, top - depthY));
                    ctx.lineTo(right + depthX, Math.max(chartArea.top + 2, top - depthY + 2));
                    ctx.lineTo(right, top + 2);
                    ctx.closePath();
                    ctx.fill();
                });
                ctx.restore();
            }
        }, {
            id: 'barValues',
            afterDatasetsDraw(chart) {
                const { ctx } = chart;
                ctx.save();
                ctx.font = denseMMode ? 'bold 10px Cairo, sans-serif' : 'bold 11px Cairo, sans-serif';
                ctx.fillStyle = labelColor;
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';

                chart.data.datasets.forEach((dataset, i) => {
                    const meta = chart.getDatasetMeta(i);
                    meta.data.forEach((bar, index) => {
                        const surahLabel = chart.data.labels[index];
                        const sMeta = murajaahMetaObj[surahLabel];
                        const value = dataset.data[index];
                        if (value > 0 && sMeta) {
                            let displayText = `${sMeta.repeats}`;
                            if (sMeta.countSurahs) {
                                displayText = sMeta.repeats > 0 ? `${sMeta.repeats}` : `${value}`;
                            } else if (sMeta.hasIncomplete) {
                                displayText = `متبقي ${sMeta.remainingVerses} آية`;
                            }
                            const textY = Math.max(bar.y + 14, chart.chartArea.top + 14);
                            ctx.fillText(displayText, bar.x, textY);
                        }
                    });
                });
                ctx.restore();
            }
        }]
    });

    window.murajaahChartInstance = builtMurajaahChart;
    if (typeof murajaahChartInstance !== 'undefined') {
        try { murajaahChartInstance = builtMurajaahChart; } catch (_) {}
    }
}

    // 2. شارت الحفظ عبر الأيام (تجميع نطاقات الآيات بـ Set لتفادي التكرار في اليوم نفسه)
    const hifzRawEntries = entries
        .filter(e => e.type === 'حفظ' && e.date)
        .sort((a, b) => String(a.date).slice(0, 10).localeCompare(String(b.date).slice(0, 10)));

    let hLabels = [];
    let hValues = [];
    let subLabels = [];
    let pointColors = [];
    let pointRadii = [];
    let hasCompletedSurahAnywhere = false;

    function parseLocalDate(str) {
        const [y, m, d] = String(str).slice(0, 10).split('-').map(Number);
        return new Date(y, (m || 1) - 1, d || 1);
    }

    function formatLocalDate(dt) {
        const y = dt.getFullYear();
        const m = String(dt.getMonth() + 1).padStart(2, '0');
        const d = String(dt.getDate()).padStart(2, '0');
        return `${y}-${m}-${d}`;
    }

    function collectEntryVersesIntoSet(targetSet, entry, totalSurahVerses) {
        const rawFrom = entry.from ?? entry.startVerse;
        const rawTo = entry.to ?? entry.endVerse;
        const fromV = parseInt(rawFrom, 10);
        const toV = parseInt(rawTo, 10);

        if (!isNaN(fromV) && !isNaN(toV)) {
            const safeMax = totalSurahVerses > 0 ? totalSurahVerses : Math.max(fromV, toV);
            const start = Math.max(1, Math.min(fromV, toV));
            const end = Math.min(safeMax, Math.max(fromV, toV));
            for (let v = start; v <= end; v++) {
                targetSet.add(v);
            }
            return true;
        }
        return false;
    }

    if (hifzRawEntries.length > 0) {
        const surahRunningSets = {};
        const surahRunningFallbackCount = {};
        const startDate = parseLocalDate(hifzRawEntries[0].date);
        const endDate = parseLocalDate(hifzRawEntries[hifzRawEntries.length - 1].date);

        const allDaysPoints = [];

        for (let d = new Date(startDate.getTime()); d <= endDate; d.setDate(d.getDate() + 1)) {
            const dateStr = formatLocalDate(d);
            const dayEntries = hifzRawEntries.filter(e => String(e.date).slice(0, 10) === dateStr);

            if (dayEntries.length > 0) {
                const daySurahSets = {};
                let dayFallbackVerses = 0;
                let dayCompletedAnySurah = false;
                const daySurahNames = [];

                dayEntries.forEach(found => {
                    const surahName = found.surah || 'سورة';
                    const totalSurahVerses = Number(getTotalSurahVerses(surahName)) || 0;

                    if (found.surah && !daySurahNames.includes(found.surah)) {
                        daySurahNames.push(found.surah);
                    }

                    if (!surahRunningSets[surahName]) surahRunningSets[surahName] = new Set();
                    if (!daySurahSets[surahName]) daySurahSets[surahName] = new Set();

                    const usedRange = collectEntryVersesIntoSet(daySurahSets[surahName], found, totalSurahVerses);
                    if (usedRange) {
                        collectEntryVersesIntoSet(surahRunningSets[surahName], found, totalSurahVerses);
                    } else {
                        const fallbackCount = Number(getEntryCount(found)) || 0;
                        dayFallbackVerses += fallbackCount;
                        surahRunningFallbackCount[surahName] = (surahRunningFallbackCount[surahName] || 0) + fallbackCount;
                    }

                    const cumulativeCount = surahRunningSets[surahName].size > 0
                        ? surahRunningSets[surahName].size
                        : (surahRunningFallbackCount[surahName] || 0);

                    const isCompleted = totalSurahVerses > 0 && cumulativeCount >= totalSurahVerses;
                    if (isCompleted) {
                        dayCompletedAnySurah = true;
                        hasCompletedSurahAnywhere = true;
                    }
                });

                const dayUniqueVerses = Object.values(daySurahSets)
                    .reduce((sum, sSet) => sum + sSet.size, 0);
                const dayTotalVerses = dayUniqueVerses + dayFallbackVerses;

                const joinedNames = daySurahNames.join(' + ');
                allDaysPoints.push({
                    label: dateStr,
                    value: dayTotalVerses,
                    subLabel: dayCompletedAnySurah ? `${joinedNames} ⭐` : joinedNames,
                    color: dayCompletedAnySurah ? '#fbbf24' : '#06b6d4',
                    radius: dayCompletedAnySurah ? 9 : 6
                });
            } else {
                allDaysPoints.push({
                    label: dateStr,
                    value: 0,
                    subLabel: `(${t.statusIdle || 'فارغ'})`,
                    color: '#ef4444',
                    radius: 5
                });
            }
        }

        let visiblePoints = allDaysPoints;
        const rangeDaysMap = {
            daily: 7,
            weekly: 14,
            monthly: 30,
            yearly: 365,
            '14': 14,
            '30': 30,
            '365': 365
        };

        if (rangeDaysMap[hifzChartRange]) {
            visiblePoints = allDaysPoints.slice(-rangeDaysMap[hifzChartRange]);
        }

        hLabels = visiblePoints.map(p => p.label);
        hValues = visiblePoints.map(p => p.value);
        subLabels = visiblePoints.map(p => p.subLabel);
        pointColors = visiblePoints.map(p => p.color);
        pointRadii = visiblePoints.map(p => p.radius);
    } else {
        hLabels = ['No Data'];
        hValues = [0];
        subLabels = ['No Data'];
        pointColors = ['#06b6d4'];
        pointRadii = [6];
    }

    const badgeBanner = document.getElementById('hifzBadgeBanner');
    if (badgeBanner) {
        badgeBanner.classList.add('hidden');
    }

    if (hifzChartInstance) hifzChartInstance.destroy();
    const ctxH = document.getElementById('hifzChart');
    if (ctxH) {
        const maxHifzVal = Math.max(0, ...hValues);
        const isSinglePoint = hLabels.length === 1;

        const existingHifz = Chart.getChart('hifzChart') || (typeof hifzCtx !== 'undefined' ? Chart.getChart(hifzCtx) : null);
        if (existingHifz) existingHifz.destroy();
        hifzChartInstance = new Chart(ctxH.getContext('2d'), {
            type: 'line',
            data: {
                labels: hLabels,
                datasets: [{
                    label: t.chartHifzLabel || 'الحفظ',
                    data: hValues,
                    borderColor: '#06b6d4',
                    backgroundColor: isSepiaOrLight ? 'rgba(6, 182, 212, 0.18)' : 'rgba(6, 182, 212, 0.15)',
                    fill: true,
                    tension: 0.3,
                    pointBackgroundColor: pointColors,
                    pointBorderColor: pointBorderColor,
                    pointBorderWidth: 2,
                    pointRadius: isSinglePoint ? 8 : pointRadii,
                    pointHoverRadius: 10
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                layout: {
                    padding: {
                        top: 12,
                        right: 12,
                        bottom: 4,
                        left: 6
                    }
                },
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        callbacks: {
                            label: function(ctx) {
                                const idx = ctx.dataIndex;
                                const val = ctx.parsed.y || 0;
                                const surahText = subLabels[idx] || '';
                                return `${val} ${t.ayahSuffix || 'آية'} — ${surahText}`;
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        min: 0,
                        suggestedMax: maxHifzVal > 0 ? Math.ceil(maxHifzVal * 1.2) : 10,
                        ticks: {
                            color: textColor,
                            font: { family: 'Cairo', size: 11 },
                            callback: function(val) { return val; }
                        },
                        grid: {
                            display: true,
                            color: gridColor,
                            lineWidth: 1,
                            tickLength: 0
                        },
                        border: {
                            display: false,
                            dash: [4, 4]
                        }
                    },
                    x: {
                        ticks: {
                            color: textColor,
                            font: { family: 'Cairo', size: hLabels.length > 25 ? 9 : 10 },
                            autoSkip: true,
                            maxTicksLimit: hLabels.length > 30 ? 12 : 18,
                            maxRotation: 40,
                            minRotation: 35,
                            callback: function(value, index) {
                                const dateStr = hLabels[index] || '';
                                const labelName = subLabels[index] || '';
                                return labelName && !labelName.startsWith('(') ? `${dateStr} (${labelName.replace(' ⭐', '')})` : dateStr;
                            }
                        },
                        grid: { display: false }
                    }
                }
            },
            plugins: [{
                id: 'customCanvasBackgroundColor',
                beforeDraw: (chart) => {
                    const { ctx, chartArea: { left, top, width, height } } = chart;
                    ctx.save();
                    ctx.fillStyle = canvasBgColor;
                    ctx.fillRect(left, top, width, height);
                    ctx.restore();
                }
            }, {
                id: 'line3DEffect',
                beforeDatasetsDraw(chart) {
                    const { ctx } = chart;
                    ctx.save();
                    ctx.shadowColor = isSepiaOrLight ? 'rgba(6, 182, 212, 0.35)' : 'rgba(6, 182, 212, 0.55)';
                    ctx.shadowBlur = 12;
                    ctx.shadowOffsetX = 0;
                    ctx.shadowOffsetY = 8;
                },
                afterDatasetsDraw(chart) {
                    const { ctx } = chart;
                    ctx.restore();

                    const meta = chart.getDatasetMeta(0);
                    if (!meta || !meta.data) return;
                    ctx.save();
                    meta.data.forEach((pt, idx) => {
                        const val = chart.data.datasets[0].data[idx] || 0;
                        if (val <= 0) return;
                        const r = pt.options?.radius || 6;
                        const grad = ctx.createRadialGradient(pt.x - r * 0.3, pt.y - r * 0.3, 1, pt.x, pt.y, r);
                        grad.addColorStop(0, 'rgba(255, 255, 255, 0.85)');
                        grad.addColorStop(0.45, 'rgba(255, 255, 255, 0.15)');
                        grad.addColorStop(1, 'rgba(0, 0, 0, 0.25)');
                        ctx.fillStyle = grad;
                        ctx.beginPath();
                        ctx.arc(pt.x, pt.y, r, 0, Math.PI * 2);
                        ctx.fill();
                    });
                    ctx.restore();
                }
            }, {
                id: 'lineLabels',
                afterDatasetsDraw(chart) {
                    const { ctx } = chart;
                    ctx.save();
                    ctx.textAlign = 'center';

                    const meta = chart.getDatasetMeta(0);
                    meta.data.forEach((point, index) => {
                        const value = chart.data.datasets[0].data[index];
                        const isCompletedPoint = pointColors[index] === '#fbbf24';
                        if (value > 0) {
                            const goldColor = isSepiaOrLight ? '#b45309' : '#fbbf24';
                            const valueY = Math.max(point.y - 14, chart.chartArea.top + 12);
                            ctx.font = 'bold 11px Cairo, sans-serif';
                            ctx.fillStyle = isCompletedPoint ? goldColor : labelColor;
                            ctx.fillText(`${value}`, point.x, valueY);

                            if (isCompletedPoint) {
                                const badgeY = Math.max(valueY - 14, chart.chartArea.top + 10);
                                ctx.font = 'bold 11px Cairo, sans-serif';
                                ctx.fillStyle = goldColor;
                                ctx.fillText('⭐', point.x, badgeY);
                            }
                        }
                    });
                    ctx.restore();
                }
            }]
        });
    }

    // 3. شارت القراءة (مخطط قطبي متعدد الدرجات + تجميع نطاقات الآيات بـ Set)
    window.syncQiraahToggleButton();

    const qiraahMetaObj = {};
    const qiraahCoverageSets = {};

    function addQiraahEntryVersesToSet(targetSet, entry, totalVerses) {
        if (!targetSet || !entry) return false;
        const rawFrom = entry.from ?? entry.startVerse;
        const rawTo = entry.to ?? entry.endVerse;
        const fromV = parseInt(rawFrom, 10);
        const toV = parseInt(rawTo, 10);

        if (!isNaN(fromV) && !isNaN(toV)) {
            const safeMax = totalVerses > 0 ? totalVerses : Math.max(fromV, toV);
            const start = Math.max(1, Math.min(fromV, toV));
            const end = Math.min(safeMax, Math.max(fromV, toV));
            for (let v = start; v <= end; v++) {
                targetSet.add(v);
            }
            return true;
        }
        return false;
    }

    const qiraahEntries = entries.filter(e => e.type === 'قراءة');

    qiraahEntries.forEach(e => {
        const key = e.surah || e.title || e.note || 'قراءة';
        const res = evaluateSurahEntry(e);

        if (!qiraahMetaObj[key]) {
            const fallbackTotal = Number(res.totalVerses) || (
                e.surah && typeof getTotalSurahVerses === 'function'
                    ? Number(getTotalSurahVerses(e.surah))
                    : 0
            ) || 0;

            qiraahMetaObj[key] = {
                totalVerses: fallbackTotal,
                repeats: 0,
                remainingVerses: fallbackTotal,
                hasIncomplete: false,
                coveredVersesCount: 0,
                hasRangeEntries: false
            };
            qiraahCoverageSets[key] = new Set();
        }

        const meta = qiraahMetaObj[key];
        const totalV = Math.max(meta.totalVerses || 0, Number(res.totalVerses) || 0);
        meta.totalVerses = totalV;

        const usedRange = addQiraahEntryVersesToSet(qiraahCoverageSets[key], e, totalV);
        if (usedRange) {
            meta.hasRangeEntries = true;
        } else if (res.completed) {
            meta.repeats += (res.repeats || 1);
            if (totalV > 0) {
                for (let v = 1; v <= totalV; v++) {
                    qiraahCoverageSets[key].add(v);
                }
            }
        } else {
            meta.hasIncomplete = true;
            meta.remainingVerses = res.remainingVerses;
        }
    });

    Object.keys(qiraahMetaObj).forEach(key => {
        const meta = qiraahMetaObj[key];
        const coveredSet = qiraahCoverageSets[key] || new Set();
        const totalV = meta.totalVerses || 0;

        if (meta.hasRangeEntries) {
            const keyEntries = qiraahEntries.filter(e => (e.surah || e.title || e.note || 'قراءة') === key);
            let fullRepeats = 0;
            let spanSum = 0;

            keyEntries.forEach(e => {
                const r = evaluateSurahEntry(e);
                if (r.completed) fullRepeats += (r.repeats || 1);
                const f = parseInt(e.from ?? e.startVerse, 10);
                const t = parseInt(e.to ?? e.endVerse, 10);
                if (!isNaN(f) && !isNaN(t)) {
                    spanSum += Math.max(0, Math.max(f, t) - Math.min(f, t) + 1);
                } else if (typeof getEntryCount === 'function') {
                    spanSum += Number(getEntryCount(e)) || 0;
                }
            });

            const coveredCount = totalV > 0 ? Math.min(totalV, coveredSet.size) : coveredSet.size;
            const isCompleted = totalV > 0 ? (coveredCount >= totalV || fullRepeats > 0) : (fullRepeats > 0);
            const estimatedRepeats = totalV > 0 ? Math.floor(spanSum / totalV) : 0;

            meta.coveredVersesCount = coveredCount;
            meta.repeats = isCompleted ? Math.max(1, fullRepeats, estimatedRepeats) : 0;
            meta.remainingVerses = isCompleted ? 0 : Math.max(0, totalV - coveredCount);
            meta.hasIncomplete = !isCompleted && totalV > 0 && meta.remainingVerses > 0;
        } else if (meta.repeats > 0) {
            meta.hasIncomplete = false;
            meta.remainingVerses = 0;
        }
    });

    const qSortedEntries = Object.entries(qiraahMetaObj)
        .map(([key, meta]) => {
            let pct = 100;
            if (meta.totalVerses > 0) {
                if (!meta.hasIncomplete && meta.repeats > 0) {
                    pct = 100;
                } else if (meta.hasIncomplete) {
                    const doneVerses = Math.max(0, meta.totalVerses - meta.remainingVerses);
                    pct = Math.min(99, Math.max(5, Math.round((doneVerses / meta.totalVerses) * 100)));
                }
            }
            return { key, meta, pct };
        })
        .sort((a, b) => {
            if (b.pct !== a.pct) return b.pct - a.pct;
            return (b.meta.repeats || 0) - (a.meta.repeats || 0);
        });

    const showAllSurahsMode = Boolean(window.qiraahShowAllSurahs);
    const maxVisibleSurahs = 12;
    let finalQList = qSortedEntries;

    if (!showAllSurahsMode && qSortedEntries.length > maxVisibleSurahs) {
        const topItems = qSortedEntries.slice(0, maxVisibleSurahs);
        const overflowItems = qSortedEntries.slice(maxVisibleSurahs);

        let overflowPctSum = 0;
        let overflowRepeats = 0;
        let overflowRemaining = 0;
        let overflowIncomplete = false;

        overflowItems.forEach(item => {
            overflowPctSum += item.pct;
            overflowRepeats += item.meta.repeats || 0;
            if (item.meta.hasIncomplete) {
                overflowIncomplete = true;
                overflowRemaining += item.meta.remainingVerses || 0;
            }
        });

        const otherPct = Math.min(100, Math.max(5, Math.round(overflowPctSum / overflowItems.length)));
        qiraahMetaObj['سور أخرى'] = {
            totalVerses: 0,
            repeats: overflowRepeats,
            remainingVerses: overflowRemaining,
            hasIncomplete: overflowIncomplete,
            countSurahs: overflowItems.length
        };

        finalQList = [
            ...topItems,
            { key: 'سور أخرى', meta: qiraahMetaObj['سور أخرى'], pct: otherPct }
        ];
    }

    const qLabels = finalQList.map(item => item.key);
    const qValues = finalQList.map(item => item.pct);

    const qPaletteDark = [
        'rgba(56, 189, 248, 0.72)',
        'rgba(16, 185, 129, 0.72)',
        'rgba(245, 158, 11, 0.72)',
        'rgba(168, 85, 247, 0.72)',
        'rgba(236, 72, 153, 0.72)',
        'rgba(99, 102, 241, 0.72)',
        'rgba(20, 184, 166, 0.72)',
        'rgba(251, 146, 60, 0.72)',
        'rgba(148, 163, 184, 0.65)'
    ];
    const qPaletteLight = [
        'rgba(2, 132, 199, 0.78)',
        'rgba(5, 150, 105, 0.78)',
        'rgba(217, 119, 6, 0.78)',
        'rgba(147, 51, 234, 0.78)',
        'rgba(219, 39, 119, 0.78)',
        'rgba(79, 70, 229, 0.78)',
        'rgba(13, 148, 136, 0.78)',
        'rgba(234, 88, 12, 0.78)',
        'rgba(100, 116, 139, 0.72)'
    ];
    const activeQPalette = isSepiaOrLight ? qPaletteLight : qPaletteDark;

    if (typeof qiraahChartInstance !== 'undefined' && qiraahChartInstance) qiraahChartInstance.destroy();
    const ctxQ = document.getElementById('qiraahChart');
    if (ctxQ) {
        const denseMode = qLabels.length > 6;
        const showLegend = qLabels.length <= 8;
        const showPointLabels = qLabels.length <= 14;

        window.qiraahChartInstance = new Chart(ctxQ.getContext('2d'), {
            type: 'polarArea',
            data: {
                labels: qLabels.length ? qLabels : ['No Data'],
                datasets: [{
                    label: 'نسبة الإنجاز',
                    data: qValues.length ? qValues : [0],
                    backgroundColor: (qLabels.length ? qLabels : ['No Data']).map((_, i) => activeQPalette[i % activeQPalette.length]),
                    borderColor: pointBorderColor,
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: showLegend,
                        position: 'bottom',
                        labels: {
                            color: textColor,
                            font: { family: 'Cairo', size: denseMode ? 10 : 11, weight: 'bold' },
                            boxWidth: denseMode ? 10 : 12,
                            padding: denseMode ? 8 : 12
                        }
                    },
                    tooltip: {
                        callbacks: {
                            label: function(ctx) {
                                const keyLabel = ctx.label;
                                const pctVal = ctx.parsed.r || 0;
                                const meta = qiraahMetaObj[keyLabel];
                                if (!meta) return `الإنجاز: ${pctVal}%`;
                                if (meta.countSurahs) {
                                    return `${meta.countSurahs} سور إضافية — متوسط الإنجاز ${pctVal}%${meta.repeats ? ` (التكرار: ${meta.repeats})` : ''}`;
                                }
                                if (meta.hasIncomplete && meta.totalVerses > 0) {
                                    return `غير مكتملة (${pctVal}%) — متبقي ${meta.remainingVerses} آية`;
                                }
                                return `مكتملة (${pctVal}%) — التكرار: ${meta.repeats}`;
                            }
                        }
                    }
                },
                scales: {
                    r: {
                        min: 0,
                        max: 100,
                        ticks: {
                            stepSize: 20,
                            color: textColor,
                            backdropColor: canvasBgColor,
                            font: { family: 'Cairo', size: 10 },
                            callback: (val) => `${val}%`
                        },
                        grid: {
                            color: gridColor
                        },
                        angleLines: {
                            color: gridColor
                        },
                        pointLabels: {
                            display: showPointLabels,
                            centerPointLabels: true,
                            color: labelColor,
                            font: { family: 'Cairo', size: denseMode ? 10 : 11, weight: 'bold' }
                        }
                    }
                }
            },
            plugins: [{
                id: 'qiraahCanvasBg',
                beforeDraw: (chart) => {
                    const { ctx, width, height } = chart;
                    ctx.save();
                    ctx.fillStyle = canvasBgColor;
                    ctx.fillRect(0, 0, width, height);
                    ctx.restore();
                }
            }, {
                id: 'qiraah3DDepth',
                beforeDatasetsDraw(chart) {
                    const { ctx } = chart;
                    const meta = chart.getDatasetMeta(0);
                    if (!meta || !meta.data) return;

                    const bgColors = chart.data.datasets[0].backgroundColor || [];
                    const depthOffset = 7;

                    ctx.save();

                    const firstArc = meta.data.find(a => a && a.outerRadius > 2);
                    if (firstArc) {
                        ctx.save();
                        ctx.fillStyle = isSepiaOrLight ? 'rgba(15, 23, 42, 0.12)' : 'rgba(0, 0, 0, 0.35)';
                        ctx.beginPath();
                        ctx.ellipse(
                            firstArc.x,
                            firstArc.y + firstArc.outerRadius + depthOffset + 1,
                            firstArc.outerRadius * 0.72,
                            4,
                            0,
                            0,
                            Math.PI * 2
                        );
                        ctx.fill();
                        ctx.restore();
                    }

                    meta.data.forEach((arc, idx) => {
                        const val = chart.data.datasets[0].data[idx] || 0;
                        if (val <= 0 || arc.outerRadius <= 2) return;
                        const baseColor = Array.isArray(bgColors) ? bgColors[idx] : bgColors;
                        ctx.fillStyle = shadeHexOrRgba(baseColor, -0.38);
                        ctx.beginPath();
                        ctx.arc(arc.x, arc.y + depthOffset, arc.outerRadius, arc.startAngle, arc.endAngle);
                        ctx.lineTo(arc.x, arc.y + depthOffset);
                        ctx.closePath();
                        ctx.fill();
                    });
                    ctx.restore();
                }
            }, {
                id: 'qiraahSectorLabels',
                afterDatasetsDraw(chart) {
                    const { ctx, chartArea } = chart;
                    const meta = chart.getDatasetMeta(0);
                    if (!meta || !meta.data) return;

                    ctx.save();
                    ctx.direction = 'ltr';
                    ctx.font = denseMode ? 'bold 10px Cairo, sans-serif' : 'bold 11px Cairo, sans-serif';
                    ctx.textAlign = 'center';
                    ctx.textBaseline = 'middle';

                    meta.data.forEach((arc, index) => {
                        const pctVal = chart.data.datasets[0].data[index] || 0;
                        const keyLabel = chart.data.labels[index];
                        if (!keyLabel || keyLabel === 'No Data' || pctVal <= 0) return;

                        const sweepAngle = Math.abs(arc.endAngle - arc.startAngle);
                        if (sweepAngle < 0.22) return;

                        const midAngle = (arc.startAngle + arc.endAngle) / 2;
                        const radiusDist = arc.outerRadius >= 45
                            ? arc.outerRadius * 0.62
                            : Math.min(arc.outerRadius + 16, 48);

                        let labelX = arc.x + Math.cos(midAngle) * radiusDist;
                        let labelY = arc.y + Math.sin(midAngle) * radiusDist;

                        if (chartArea) {
                            labelX = Math.max(chartArea.left + 32, Math.min(chartArea.right - 32, labelX));
                            labelY = Math.max(chartArea.top + 14, Math.min(chartArea.bottom - 14, labelY));
                        }

                        const qMeta = qiraahMetaObj[keyLabel];
                        const repeatCount = qMeta ? (qMeta.repeats || 0) : 0;
                        const isRepeatedCompleted = Boolean(qMeta && !qMeta.hasIncomplete && repeatCount > 1);
                        const textToDraw = isRepeatedCompleted
                            ? `${pctVal}% ×${repeatCount}`
                            : `${pctVal}%`;

                        ctx.lineWidth = 3;
                        ctx.strokeStyle = canvasBgColor;
                        ctx.strokeText(textToDraw, labelX, labelY);

                        ctx.fillStyle = labelColor;
                        ctx.fillText(textToDraw, labelX, labelY);
                    });

                    ctx.restore();
                }
            }]
        });
    }

    // 4. شارت الصلاة على النبي ﷺ (أزرار يومي / أسبوعي / شهري / الكل + تجميع تلقائي في وضع الكل + عرض الإجمالي في المنتصف + ضغط لوغاريتمي)
    if (typeof window.syncSalawatRangeButtons === 'function') {
        window.syncSalawatRangeButtons();
    }

    function formatSalawatNum(val) {
        const n = Number(val) || 0;
        if (typeof formatLargeNumber === 'function') {
            return formatLargeNumber(n);
        }
        return n.toLocaleString('en-US');
    }

    const salawatEntries = entries.filter(e => e.type === 'صلاة على النبي');
    const salawatDayMap = {};

    salawatEntries.forEach(e => {
        const rawDate = String(e.date || '').slice(0, 10);
        const dayKey = /^\d{4}-\d{2}-\d{2}$/.test(rawDate) ? rawDate : 'بدون تاريخ';
        salawatDayMap[dayKey] = (salawatDayMap[dayKey] || 0) + getEntryCount(e);
    });

    const activeSalawatRange = window.salawatChartRange || 'all';
    const allDatedKeys = Object.keys(salawatDayMap)
        .filter(k => k !== 'بدون تاريخ')
        .sort((a, b) => a.localeCompare(b));

    let filteredDayKeys = Object.keys(salawatDayMap).sort((a, b) => a.localeCompare(b));
    if (activeSalawatRange !== 'all' && allDatedKeys.length > 0) {
        const latestDateStr = allDatedKeys[allDatedKeys.length - 1];
        const latestDateObj = new Date(latestDateStr + 'T00:00:00');
        const daysWindow = activeSalawatRange === 'daily' ? 7 : (activeSalawatRange === 'weekly' ? 30 : 365);
        const cutoffObj = new Date(latestDateObj.getTime());
        cutoffObj.setDate(cutoffObj.getDate() - (daysWindow - 1));
        const yC = cutoffObj.getFullYear();
        const mC = String(cutoffObj.getMonth() + 1).padStart(2, '0');
        const dC = String(cutoffObj.getDate()).padStart(2, '0');
        const cutoffStr = `${yC}-${mC}-${dC}`;

        filteredDayKeys = filteredDayKeys.filter(k => k === 'بدون تاريخ' || k >= cutoffStr);
    }

    const filteredDatedKeys = filteredDayKeys.filter(k => k !== 'بدون تاريخ').sort((a, b) => a.localeCompare(b));
    let spanDays = 0;
    if (filteredDatedKeys.length >= 2) {
        const dStart = new Date(filteredDatedKeys[0] + 'T00:00:00');
        const dEnd = new Date(filteredDatedKeys[filteredDatedKeys.length - 1] + 'T00:00:00');
        spanDays = Math.max(0, Math.round((dEnd - dStart) / (1000 * 60 * 60 * 24)));
    }

    let effectiveBucket = activeSalawatRange;
    if (activeSalawatRange === 'all') {
        if (spanDays > 90) {
            effectiveBucket = 'monthly';
        } else if (spanDays > 14) {
            effectiveBucket = 'weekly';
        } else {
            effectiveBucket = 'daily';
        }
    }

    function getSalawatBucketKey(dayKey) {
        if (dayKey === 'بدون تاريخ' || effectiveBucket === 'daily') return dayKey;
        if (effectiveBucket === 'monthly') {
            return dayKey.slice(0, 7);
        }
        const dt = new Date(dayKey + 'T00:00:00');
        const dayOfWeek = dt.getDay();
        const diffToSaturday = (dayOfWeek + 1) % 7;
        dt.setDate(dt.getDate() - diffToSaturday);
        const y = dt.getFullYear();
        const m = String(dt.getMonth() + 1).padStart(2, '0');
        const d = String(dt.getDate()).padStart(2, '0');
        return `أسبوع ${y}-${m}-${d}`;
    }

    const bucketMap = {};
    filteredDayKeys.forEach(dayKey => {
        const bKey = getSalawatBucketKey(dayKey);
        bucketMap[bKey] = (bucketMap[bKey] || 0) + (salawatDayMap[dayKey] || 0);
    });

    const sortedBuckets = Object.keys(bucketMap).sort((a, b) => a.localeCompare(b));
    const totalSalawatCount = sortedBuckets.reduce((acc, k) => acc + (bucketMap[k] || 0), 0);

    let sLabels = [];
    let sValues = [];
    const maxSalawatSlices = 8;
    const olderLabel = effectiveBucket === 'monthly'
        ? 'شهور سابقة'
        : (effectiveBucket === 'weekly' ? 'أسابيع سابقة' : 'أيام سابقة');

    if (sortedBuckets.length > maxSalawatSlices) {
        const recentBuckets = sortedBuckets.slice(-maxSalawatSlices);
        const olderBuckets = sortedBuckets.slice(0, -maxSalawatSlices);
        const olderSum = olderBuckets.reduce((sum, k) => sum + (bucketMap[k] || 0), 0);

        sLabels = [olderLabel, ...recentBuckets];
        sValues = [olderSum, ...recentBuckets.map(k => bucketMap[k] || 0)];
    } else {
        sLabels = sortedBuckets;
        sValues = sortedBuckets.map(k => bucketMap[k] || 0);
    }

    const sPaletteDark = [
        'rgba(34, 211, 238, 0.85)',
        'rgba(56, 189, 248, 0.85)',
        'rgba(16, 185, 129, 0.85)',
        'rgba(99, 102, 241, 0.85)',
        'rgba(168, 85, 247, 0.85)',
        'rgba(245, 158, 11, 0.85)',
        'rgba(20, 184, 166, 0.85)',
        'rgba(59, 130, 246, 0.85)',
        'rgba(148, 163, 184, 0.65)'
    ];
    const sPaletteLight = [
        'rgba(8, 145, 178, 0.88)',
        'rgba(2, 132, 199, 0.88)',
        'rgba(5, 150, 105, 0.88)',
        'rgba(79, 70, 229, 0.88)',
        'rgba(147, 51, 234, 0.88)',
        'rgba(217, 119, 6, 0.88)',
        'rgba(13, 148, 136, 0.88)',
        'rgba(37, 99, 235, 0.88)',
        'rgba(100, 116, 139, 0.75)'
    ];
    const activeSPalette = isSepiaOrLight ? sPaletteLight : sPaletteDark;

    const hasSalawatData = sValues.some(v => v > 0);
    const chartSLabels = hasSalawatData ? sLabels : ['لا توجد بيانات'];
    const chartSActualValues = hasSalawatData ? sValues : [0];

    const maxSalawatVal = Math.max(0, ...chartSActualValues);
    const minSalawatVal = Math.min(...chartSActualValues.filter(v => v > 0), maxSalawatVal || 1);
    const skewRatio = maxSalawatVal / Math.max(1, minSalawatVal);
    const useCompressedVisualArcs = hasSalawatData && skewRatio > 20;

    const chartSVisualValues = hasSalawatData
        ? chartSActualValues.map(v => {
            if (v <= 0) return 0;
            return useCompressedVisualArcs ? Math.log10(v + 1) : v;
        })
        : [1];

    const ctxS = document.getElementById('salawatChart');
    const existingSalawatChart = (typeof Chart !== 'undefined' && Chart.getChart && ctxS)
        ? Chart.getChart(ctxS)
        : null;
    if (existingSalawatChart) {
        existingSalawatChart.destroy();
    }
    if (typeof salawatChartInstance !== 'undefined' && salawatChartInstance && salawatChartInstance !== existingSalawatChart) {
        salawatChartInstance.destroy();
    }
    if (window.salawatChartInstance && window.salawatChartInstance !== existingSalawatChart) {
        window.salawatChartInstance.destroy();
    }

    if (ctxS) {
        const builtSalawatChart = new Chart(ctxS.getContext('2d'), {
            type: 'doughnut',
            data: {
                labels: chartSLabels,
                datasets: [{
                    label: 'الصلاة على النبي ﷺ',
                    data: chartSVisualValues,
                    actualValues: chartSActualValues,
                    backgroundColor: hasSalawatData
                        ? chartSLabels.map((_, i) => activeSPalette[i % activeSPalette.length])
                        : [isSepiaOrLight ? 'rgba(120, 53, 15, 0.14)' : 'rgba(148, 163, 184, 0.16)'],
                    borderColor: pointBorderColor,
                    borderWidth: 2,
                    hoverOffset: 6
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: '66%',
                plugins: {
                    legend: {
                        display: hasSalawatData,
                        position: 'bottom',
                        labels: {
                            color: textColor,
                            font: { family: 'Cairo', size: 11, weight: 'bold' },
                            boxWidth: 12,
                            padding: 12
                        }
                    },
                    tooltip: {
                        enabled: hasSalawatData,
                        callbacks: {
                            label: function(ctx) {
                                const ds = ctx.dataset;
                                const realVal = Array.isArray(ds.actualValues)
                                    ? (ds.actualValues[ctx.dataIndex] || 0)
                                    : (ctx.parsed || 0);
                                const pct = totalSalawatCount > 0
                                    ? Math.round((realVal / totalSalawatCount) * 100)
                                    : 0;
                                return `${ctx.label}: ${formatSalawatNum(realVal)} (${pct}%)`;
                            }
                        }
                    }
                }
            },
            plugins: [{
                id: 'salawatCanvasBg',
                beforeDraw: (chart) => {
                    const { ctx, width, height } = chart;
                    ctx.save();
                    ctx.fillStyle = canvasBgColor;
                    ctx.fillRect(0, 0, width, height);
                    ctx.restore();
                }
            }, {
                }, {
                   }, {
                id: 'salawat3DDonut',
                beforeDatasetsDraw(chart) {
                    if (!hasSalawatData || totalSalawatCount <= 0) return;
                    const { ctx } = chart;
                    const meta = chart.getDatasetMeta(0);
                    if (!meta || !meta.data) return;

                    const bgColors = chart.data.datasets[0].backgroundColor || [];
                    const depthOffset = 7;

                    ctx.save();
                    // ظل خفيف ملاصق لأسفل السماكة 3D بنفس إحساس القراءة
                    const firstArc = meta.data[0];
                    if (firstArc) {
                        ctx.save();
                        ctx.fillStyle = isSepiaOrLight ? 'rgba(15, 23, 42, 0.12)' : 'rgba(0, 0, 0, 0.35)';
                        ctx.beginPath();
                        ctx.ellipse(firstArc.x, firstArc.y + firstArc.outerRadius + depthOffset + 1, firstArc.outerRadius * 0.72, 3.5, 0, 0, Math.PI * 2);
                        ctx.fill();
                        ctx.restore();
                    }

                    // السماكة السفلية 3D للحلقة
                    meta.data.forEach((arc, idx) => {
                        const baseColor = Array.isArray(bgColors) ? bgColors[idx] : bgColors;
                        ctx.fillStyle = shadeHexOrRgba(baseColor, -0.38);
                        ctx.beginPath();
                        ctx.arc(arc.x, arc.y + depthOffset, arc.outerRadius, arc.startAngle, arc.endAngle);
                        ctx.arc(arc.x, arc.y + depthOffset, arc.innerRadius, arc.endAngle, arc.startAngle, true);
                        ctx.closePath();
                        ctx.fill();
                    });
                    ctx.restore();
                }
            }, { 
                id: 'salawatSliceLabels',
                afterDatasetsDraw(chart) {
                    if (!hasSalawatData || totalSalawatCount <= 0) return;
                    const { ctx, chartArea } = chart;
                    const meta = chart.getDatasetMeta(0);
                    const actualList = chart.data.datasets[0].actualValues || [];
                    const labelsList = chart.data.labels || [];
                    if (!meta || !meta.data) return;

                    const sliceStrokeColor = isSepiaOrLight ? 'rgba(15, 23, 42, 0.35)' : canvasBgColor;

                    ctx.save();
                    ctx.textAlign = 'center';
                    ctx.textBaseline = 'middle';

                    meta.data.forEach((arc, index) => {
                        const realVal = actualList[index] || 0;
                        if (realVal <= 0) return;

                        const sweepAngle = Math.abs(arc.endAngle - arc.startAngle);
                        if (sweepAngle < 0.35) return;

                        const midAngle = (arc.startAngle + arc.endAngle) / 2;
                        const midRadius = (arc.innerRadius + arc.outerRadius) / 2;

                        let labelX = arc.x + Math.cos(midAngle) * midRadius;
                        let labelY = arc.y + Math.sin(midAngle) * midRadius;

                        if (chartArea) {
                            labelX = Math.max(chartArea.left + 28, Math.min(chartArea.right - 28, labelX));
                            labelY = Math.max(chartArea.top + 18, Math.min(chartArea.bottom - 18, labelY));
                        }

                        const numText = formatSalawatNum(realVal);
                        const rawLabel = String(labelsList[index] || '');
                        let shortDateText = rawLabel;
                        if (/^\d{4}-\d{2}-\d{2}$/.test(rawLabel)) {
                            shortDateText = rawLabel.slice(5);
                        } else if (rawLabel.startsWith('أسبوع ')) {
                            shortDateText = 'أسبوع ' + rawLabel.slice(12);
                        }

                        const canShowDateInside = sweepAngle >= 0.72 && shortDateText;

                        ctx.save();
                        ctx.direction = 'ltr';
                        ctx.font = numText.length > 5 ? 'bold 10px Cairo, sans-serif' : 'bold 11.5px Cairo, sans-serif';
                        const numY = canShowDateInside ? labelY - 7 : labelY;

                        ctx.lineWidth = 2.5;
                        ctx.strokeStyle = sliceStrokeColor;
                        ctx.strokeText(numText, labelX, numY);

                        ctx.fillStyle = '#ffffff';
                        ctx.fillText(numText, labelX, numY);
                        ctx.restore();

                        if (canShowDateInside) {
                            ctx.save();
                            ctx.direction = 'rtl';
                            ctx.font = 'bold 9px Cairo, sans-serif';
                            const dateY = labelY + 8;

                            ctx.lineWidth = 2;
                            ctx.strokeStyle = sliceStrokeColor;
                            ctx.strokeText(shortDateText, labelX, dateY);

                            ctx.fillStyle = '#f8fafc';
                            ctx.fillText(shortDateText, labelX, dateY);
                            ctx.restore();
                        }
                    });

                    ctx.restore();
                }
            }, {
                id: 'salawatCenterTotal',
                afterDatasetsDraw(chart) {
                    const { ctx, chartArea } = chart;
                    const meta = chart.getDatasetMeta(0);
                    const firstArc = meta && meta.data && meta.data[0];

                    const centerX = firstArc
                        ? firstArc.x
                        : (chartArea ? (chartArea.left + chartArea.right) / 2 : chart.width / 2);
                    const centerY = firstArc
                        ? firstArc.y
                        : (chartArea ? (chartArea.top + chartArea.bottom) / 2 : chart.height / 2);

                    ctx.save();
                    ctx.direction = 'ltr';
                    ctx.textAlign = 'center';
                    ctx.textBaseline = 'middle';

                    ctx.save();
                    ctx.direction = 'rtl';
                    ctx.font = 'bold 11px Cairo, sans-serif';
                    ctx.fillStyle = textColor;
                    ctx.fillText('إجمالي الصلاة', centerX, centerY - 13);
                    ctx.restore();

                    const formattedTotal = formatSalawatNum(totalSalawatCount);
                    const totalFontSize = formattedTotal.length > 6 ? 15 : 18;
                    ctx.font = `bold ${totalFontSize}px Cairo, sans-serif`;
                    ctx.fillStyle = labelColor;
                    ctx.fillText(formattedTotal, centerX, centerY + 9);

                    ctx.restore();
                }
            }]
        });

        window.salawatChartInstance = builtSalawatChart;
        if (typeof salawatChartInstance !== 'undefined') {
            try { salawatChartInstance = builtSalawatChart; } catch (_) {}
        }
    }
    if (typeof window.refreshExpandedChartModalIfOpen === 'function') {
        window.refreshExpandedChartModalIfOpen();
    }
}

window.expandedChartInstance = null;
window.activeExpandedSourceCanvasId = null;

window.closeExpandedChartModal = function closeExpandedChartModal() {
  const modal = document.getElementById('expandedChartModal');
  if (window.expandedChartInstance) {
    window.expandedChartInstance.destroy();
    window.expandedChartInstance = null;
  }
  window.activeExpandedSourceCanvasId = null;
  if (modal) {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    modal.style.display = 'none';
  }
  document.body.classList.remove('overflow-hidden');
};

window.openExpandedChartModal = function openExpandedChartModal(sourceCanvasId, titleText) {
  const sourceCanvas = document.getElementById(sourceCanvasId);
  const modal = document.getElementById('expandedChartModal');
  const titleEl = document.getElementById('expandedChartTitle');
  const targetCanvas = document.getElementById('expandedChartCanvas');

  if (!sourceCanvas || !modal || !targetCanvas || typeof Chart === 'undefined') return;

  const sourceChart = Chart.getChart ? Chart.getChart(sourceCanvas) : null;
  if (!sourceChart) return;

  if (titleEl) {
    titleEl.textContent = titleText || 'عرض الشارت';
  }

  if (modal.parentElement !== document.body) {
    document.body.appendChild(modal);
  }

  window.activeExpandedSourceCanvasId = sourceCanvasId;
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  modal.style.display = 'flex';
  modal.style.zIndex = '100000';
  document.body.classList.add('overflow-hidden');

    try {
        const _expSig = String(sourceChart && sourceChart.config && sourceChart.config.type || '') + '|' + JSON.stringify((sourceChart && sourceChart.data && sourceChart.data.labels) || []) + '|' + JSON.stringify(((sourceChart && sourceChart.data && sourceChart.data.datasets) || []).map(d => d && d.data));
        const _expJustActed = window.__seLastUserChartActV66 && (Date.now() - window.__seLastUserChartActV66 < 1200);
        if (!_expJustActed && window.expandedChartInstance && window.__seLastExpSigV66 === _expSig) return;
        window.__seLastExpSigV66 = _expSig;
    } catch (_) {}
    if (window.expandedChartInstance) {
        window.expandedChartInstance.destroy();
        window.expandedChartInstance = null;
    }

    const clonedData = {
        labels: Array.isArray(sourceChart.data.labels) ? [...sourceChart.data.labels] : [],
        datasets: (sourceChart.data.datasets || []).map(ds => {
            const copyDs = {};
            Object.keys(ds).forEach(key => {
                const val = ds[key];
                if (Array.isArray(val)) {
                    copyDs[key] = [...val];
                } else if (val && typeof val === 'object') {
                    copyDs[key] = { ...val };
                } else {
                    copyDs[key] = val;
                }
            });
            return copyDs;
        })
    };

    const clonedOptions = {
        animation: false,
        responsive: true,
        maintainAspectRatio: false,
        cutout: sourceChart.config.options && sourceChart.config.options.cutout,
        layout: sourceChart.config.options && sourceChart.config.options.layout ? { ...sourceChart.config.options.layout } : undefined,
        plugins: sourceChart.config.options && sourceChart.config.options.plugins ? { ...sourceChart.config.options.plugins } : {},
        scales: sourceChart.config.options && sourceChart.config.options.scales ? { ...sourceChart.config.options.scales } : undefined
    };

    const clonedPlugins = Array.isArray(sourceChart.config.options?.plugins)
        ? []
        : (sourceChart.config.plugins ? [...sourceChart.config.plugins] : []);

    window.expandedChartInstance = new Chart(targetCanvas.getContext('2d'), {
        type: sourceChart.config.type,
        data: clonedData,
        options: clonedOptions,
        plugins: clonedPlugins
    });
};

window.refreshExpandedChartModalIfOpen = function refreshExpandedChartModalIfOpen() {
    const modal = document.getElementById('expandedChartModal');
    if (window.activeExpandedSourceCanvasId && modal && !modal.classList.contains('hidden')) {
        const activeTitle = document.getElementById('expandedChartTitle')?.textContent || '';
        window.openExpandedChartModal(window.activeExpandedSourceCanvasId, activeTitle);
    }
};

document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        const modal = document.getElementById('expandedChartModal');
        if (modal && !modal.classList.contains('hidden')) {
            window.closeExpandedChartModal();
        }
    }
});

(function syncChartsWithTheme() {
    let __chartsRefreshTimer = null;
    function refreshChartsSafely() {
      if (typeof Chart === "undefined") return;
      if (__chartsRefreshTimer) clearTimeout(__chartsRefreshTimer);
      __chartsRefreshTimer = setTimeout(() => {
        __chartsRefreshTimer = null;
        if (typeof renderCharts === 'function') {
          renderCharts();
          if (typeof window.refreshExpandedChartModalIfOpen === 'function') {
            window.refreshExpandedChartModalIfOpen();
          }
        }
      }, 120);
    }
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => {
        setTimeout(refreshChartsSafely, 50);
      });
    } else {
      setTimeout(refreshChartsSafely, 50);
    }
    window.addEventListener('load', () => {
      setTimeout(refreshChartsSafely, 100);
    });
    const observer = new MutationObserver(() => {
        refreshChartsSafely();
    });

    observer.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['class']
    });
})();
function renderTable() { window.__seRenderTable = renderTable;
    const tbody = document.getElementById('entriesTableBody');
    if (!tbody) return;
    tbody.innerHTML = '';

    const t = (typeof translations !== 'undefined' && translations.ar) || {};
    const searchQuery = (document.getElementById('filterSearch')?.value || '').toLowerCase().trim();
    const typeQuery = document.getElementById('filterType')?.value || '';

    const sourceList = Array.isArray(entries) ? entries : [];
    const filteredEntries = sourceList.filter(item => {
        const surah = String(item?.surah || '').toLowerCase();
        const date = String(item?.date || '');
        const matchSearch = !searchQuery || surah.includes(searchQuery) || date.includes(searchQuery);
        const matchType = typeQuery === '' || item?.type === typeQuery;
        return matchSearch && matchType;
    });

    const badge = document.getElementById('entriesCountBadge');
    if (badge) {
        if (typeof formatArabicCount === 'function') {
            const filteredLabel = formatArabicCount(filteredEntries.length, 'سجل', 'سجلان', 'سجلات', 'سجلاً');
            const totalLabel = formatArabicCount(sourceList.length, 'سجل', 'سجلان', 'سجلات', 'سجلاً');
            badge.textContent = `${filteredLabel} من ${totalLabel}`;
        } else {
            badge.textContent = `${filteredEntries.length} من ${sourceList.length} سجل`;
        }
    }

    if (filteredEntries.length === 0) {
        tbody.innerHTML = `<tr><td colspan="8" class="p-6 text-center text-slate-400">${t.noEntries || 'لا توجد سجلات'}</td></tr>`;
        return;
    }

    const mergedCoverageSets = {};
    if (typeof surahsData !== 'undefined' && Array.isArray(surahsData)) {
        sourceList.forEach(entry => {
            if (!entry || !entry.surah || entry.type === 'صلاة على النبي') return;
            const sObjEntry = surahsData.find(s => s.name === entry.surah);
            if (!sObjEntry) return;

            const groupKey = `${entry.type}__${entry.surah}`;
            const f = entry.from !== undefined ? parseInt(entry.from, 10) : 1;
            const tVal = entry.to !== undefined ? parseInt(entry.to, 10) : sObjEntry.total;
            if (isNaN(f) || isNaN(tVal)) return;

            if (!mergedCoverageSets[groupKey]) mergedCoverageSets[groupKey] = new Set();
            const start = Math.max(1, Math.min(f, tVal));
            const end = Math.min(sObjEntry.total, Math.max(f, tVal));
            for (let v = start; v <= end; v++) mergedCoverageSets[groupKey].add(v);
        });
    }

    const fmtNum = (n) => (typeof formatLargeNumber === 'function' ? formatLargeNumber(n) : n);
    const fragment = document.createDocumentFragment();

    filteredEntries.slice().reverse().forEach((item, idx) => {
        const origIndex = sourceList.indexOf(item);
        const tr = document.createElement('tr');
        tr.className = 'hover:bg-slate-800/50 transition';

        const mahdharaCell = (() => {
            if (typeof window.renderEntryActionCell !== 'function') return '';
            const safeIdx = origIndex >= 0 ? origIndex : idx;
            const rowKey = typeof buildMahdharaRowKey === 'function'
                ? buildMahdharaRowKey(item, safeIdx)
                : ((item && item.entryKey) || `idx_${safeIdx}_${item?.date || ''}_${item?.type || ''}_${item?.surah || ''}`);

            let isMatched = false;
            let isStudentSuspended = false;
            try {
                const subs = JSON.parse(localStorage.getItem('mutqinan_mahdhara_submissions_v1') || '[]');
                const ret = JSON.parse(localStorage.getItem('mutqinan_returned_submission_v1') || 'null');
                const endorsed = JSON.parse(localStorage.getItem('mutqinan_endorsed_entries_v1') || '[]');
                const list = Array.isArray(subs) ? subs : [];

                const linked = JSON.parse(localStorage.getItem('mutqinan_student_linked_v1') || 'null');
                const students = JSON.parse(localStorage.getItem('mutqinan_mahdhara_students_v1') || '[]');
                if (linked && Array.isArray(students)) {
                    const normPhone = (p) => String(p || '').replace(/\D+/g, '');
                    const student = students.find((s) =>
                        s.id === linked.studentId ||
                        (linked.inviteCode && String(s.inviteCode || '').toUpperCase() === String(linked.inviteCode || '').toUpperCase()) ||
                        (linked.phone && normPhone(s.phone) && normPhone(s.phone) === normPhone(linked.phone))
                    );
                    if (!student || student.codeStatus !== 'active') {
                        isStudentSuspended = true;
                    }
                }

                const matchByKeyOrFields = (s) => {
                    if (!s || typeof s !== 'object') return false;
                    if (s.entryKey && String(s.entryKey) === String(rowKey)) return true;
                    const sameDate = String(s.date || '').slice(0, 10) === String(item?.date || '').slice(0, 10);
                    const sameType = String(s.type || '').trim() === String(item?.type || '').trim();
                    const sameSurah = String(s.surah || '').trim() === String(item?.surah || '').trim();
                    return Boolean(sameDate && sameType && sameSurah);
                };

                isMatched =
                    list.some(matchByKeyOrFields) ||
                    (ret && matchByKeyOrFields(ret)) ||
                    (Array.isArray(endorsed) && endorsed.includes(rowKey));
            } catch (_) {
                isMatched = false;
            }

            if (isStudentSuspended || (typeof window.__seIsActiveMahdharaStudent === 'function' && !window.__seIsActiveMahdharaStudent())) return '';

            if (!isMatched) {
                if (typeof window.submitEntryForEndorsement === 'function' && safeIdx >= 0) {
                    return `<button type="button" onclick="window.submitEntryForEndorsement(${safeIdx})" title="إرسال للتعميد" class="text-amber-300 hover:text-amber-200 bg-amber-950/40 px-2.5 py-1 rounded-lg border border-amber-900 text-xs whitespace-nowrap cursor-pointer transition">للتعميد</button>`;
                }
                return '';
            }
            const html = window.renderEntryActionCell(item, safeIdx) || '';
            /* SE_FALLBACK_ENDORSE_BTN_V66 */
            if (!html && typeof window.submitEntryForEndorsement === 'function' && safeIdx >= 0) {
                return `<button type="button" onclick="window.submitEntryForEndorsement(${safeIdx})" title="إرسال للتعميد" class="text-amber-300 hover:text-amber-200 bg-amber-950/40 px-2.5 py-1 rounded-lg border border-amber-900 text-xs whitespace-nowrap cursor-pointer transition">للتعميد</button>`;
            }
            return html ? `<span>${html}</span>` : '';
        })();

        const toLatnNum = (val) => {
            const s = String(val ?? '');
            return s.replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 1632))
                    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 1776));
        };
        const fmtLatn = (val) => toLatnNum(fmtNum(val));

        if (item.type === 'صلاة على النبي') {
            const cleanSalatLabel = String(item.type || '').replace(/ﷺ/g, '').trim();
            tr.innerHTML = `
                <td class="p-4 text-center whitespace-nowrap" dir="ltr">${toLatnNum(item.date)}</td>
                <td class="p-4 text-center"><span class="inline-flex items-center justify-center gap-1 whitespace-nowrap px-2.5 py-1 rounded-lg text-xs font-semibold border bg-emerald-950 text-emerald-300 border-emerald-800">${cleanSalatLabel} <span class="text-emerald-400">ﷺ</span></span></td>
                <td class="p-4 text-center font-bold text-white whitespace-nowrap" colspan="5">
                    ${cleanSalatLabel} <span class="text-emerald-400">ﷺ</span><span class="text-emerald-400 font-extrabold" dir="ltr">${fmtLatn(item.count)}</span> مرة
                </td>
                <td class="p-4 text-center whitespace-nowrap align-middle">
                    <div class="inline-flex items-center justify-center gap-2 flex-wrap">
                        <button type="button" onclick="editEntry(${origIndex})" class="text-cyan-400 hover:text-cyan-500 bg-cyan-950/40 px-2.5 py-1 rounded-lg border border-cyan-900 text-xs whitespace-nowrap transition">${t.btnEdit || 'تعديل'}</button>
                        <button type="button" onclick="deleteEntry(${origIndex})" class="text-red-400 hover:text-red-500 bg-red-950/40 px-2.5 py-1 rounded-lg border border-red-900 text-xs whitespace-nowrap transition">${t.btnDelete || 'حذف'}</button>
                        ${mahdharaCell}
                    </div>
                </td>
            `;
        } else {
            const rawF = item.from !== undefined ? parseInt(item.from, 10) : 1;
            const rawT = item.to !== undefined ? parseInt(item.to, 10) : 7;
            const displayFrom = Math.min(rawF, rawT);
            const displayTo = Math.max(rawF, rawT);

            let countDisplay = Math.abs((displayTo - displayFrom) + 1);
            const sObj = typeof surahsData !== 'undefined' ? surahsData.find(s => s.name === item.surah) : null;
            if (sObj && countDisplay > sObj.total) countDisplay = sObj.total;

            const groupKey = `${item.type}__${item.surah}`;
            const mergedSet = mergedCoverageSets[groupKey];
            const isMergedComplete = !!(sObj && mergedSet && mergedSet.size >= sObj.total);
            const isSingleRecordComplete = !!(sObj && displayFrom === 1 && displayTo >= sObj.total && countDisplay >= sObj.total);
            const isIncomplete = !!(sObj && !isMergedComplete && !isSingleRecordComplete && (displayFrom > 1 || displayTo < sObj.total || countDisplay < sObj.total));

            const formattedPages = toLatnNum((countDisplay / 6).toFixed(1));
            let localizedType = item.type;
            if (item.type === 'مراجعة') localizedType = t.optReview || 'مراجعة';
            if (item.type === 'حفظ') localizedType = t.optHifz || 'حفظ';
            if (item.type === 'قراءة') localizedType = '📖 قراءة';

            let badgeColor = 'bg-indigo-950 text-indigo-300 border-indigo-800';
            if (item.type === 'مراجعة') badgeColor = 'bg-amber-950 text-amber-300 border-amber-800';
            if (item.type === 'قراءة') badgeColor = 'bg-sky-950 text-sky-300 border-sky-700';

            tr.innerHTML = `
                <td class="p-4 text-center whitespace-nowrap" dir="ltr">${toLatnNum(item.date)}</td>
                <td class="p-4 text-center"><span class="inline-flex items-center justify-center gap-1 whitespace-nowrap px-2.5 py-1 rounded-lg text-xs font-semibold border ${badgeColor}">${localizedType}</span></td>
                <td class="p-4 text-center font-bold text-white whitespace-nowrap">${item.surah}</td>
                <td class="p-4 text-center whitespace-nowrap ${isIncomplete ? 'text-amber-400 font-bold' : 'text-emerald-400 font-semibold'}" dir="ltr">${toLatnNum(displayFrom)}</td>
                <td class="p-4 text-center whitespace-nowrap ${isIncomplete ? 'text-amber-400 font-bold' : 'text-emerald-400 font-semibold'}" dir="ltr">${toLatnNum(displayTo)}</td>
                <td class="p-4 text-center whitespace-nowrap ${isIncomplete ? 'text-rose-400 font-bold' : 'font-semibold text-emerald-400'}" dir="ltr">${fmtLatn(countDisplay)}</td>
                <td class="p-4 text-center text-cyan-400 whitespace-nowrap" dir="ltr">${formattedPages}</td>
                <td class="p-4 text-center whitespace-nowrap align-middle">
                    <div class="inline-flex items-center justify-center gap-2 flex-wrap">
                        <button type="button" onclick="editEntry(${origIndex})" class="text-cyan-400 hover:text-cyan-500 bg-cyan-950/40 px-2.5 py-1 rounded-lg border border-cyan-900 text-xs whitespace-nowrap transition">${t.btnEdit || 'تعديل'}</button>
                        <button type="button" onclick="deleteEntry(${origIndex})" class="text-red-400 hover:text-red-500 bg-red-950/40 px-2.5 py-1 rounded-lg border border-red-900 text-xs whitespace-nowrap transition">${t.btnDelete || 'حذف'}</button>
                        ${mahdharaCell}
                    </div>
                </td>
            `;
        }
        fragment.appendChild(tr);
    });

    tbody.appendChild(fragment);
}
window.renderTable = renderTable;

function buildMahdharaRowKey(row, idx) {
    if (row && row.entryKey) return String(row.entryKey);
    const date = row?.date || '';
    const type = row?.type || row?.entryType || '';
    const surah = row?.surah || row?.surahName || '';
    return `idx_${idx}_${date}_${type}_${surah}`;
}

window.reendorseReturnedEntry = async function reendorseReturnedEntry(entryKeyOrIdx) {
    const readJson = (key, fallback) => {
        try {
            const raw = localStorage.getItem(key);
            return raw ? JSON.parse(raw) : fallback;
        } catch (_) {
            return fallback;
        }
    };

    const entries = readJson('quran_entries', []);
    const ret = readJson('mutqinan_returned_submission_v1', null);
    const linked = readJson('mutqinan_student_linked_v1', {});
    /* FIX-TARGET-ENTRY-LOOKUP-V66 */
    const __allEntries = Array.isArray(entries) ? entries : [];
    const targetKey = (typeof entryKeyOrIdx === 'string' && entryKeyOrIdx)
        || (ret && ret.entryKey)
        || buildMahdharaRowKey(__allEntries[0] || {}, 0);
    const first = (typeof entryKeyOrIdx === 'number' && __allEntries[entryKeyOrIdx])
        ? __allEntries[entryKeyOrIdx]
        : (__allEntries.find((e, i) => buildMahdharaRowKey(e, i) === targetKey)
            || (function () {
                const m = String(targetKey || '').match(/^idx_(\d+)_/);
                return (m && __allEntries[Number(m[1])]) ? __allEntries[Number(m[1])] : (__allEntries[0] || {});
            })());

    const endorsed = readJson('mutqinan_endorsed_entries_v1', []);
    const nextEndorsed = Array.from(new Set([...(Array.isArray(endorsed) ? endorsed : []).filter(k => k !== targetKey), targetKey]));
    try {
        localStorage.setItem('mutqinan_endorsed_entries_v1', JSON.stringify(nextEndorsed));
        localStorage.removeItem('mutqinan_returned_submission_v1');
    } catch (_) {}

    const subsKey = 'mutqinan_mahdhara_submissions_v1';
    const subs = readJson(subsKey, []);
    const subId = ret && ret.id;
    let matched = false;
    let resolvedStudentId = linked.studentId || linked.id || '';

    const nextSubs = (Array.isArray(subs) ? subs : []).map((s) => {
        const isMatch = (subId && s.id === subId)
            || (s.entryKey && s.entryKey === targetKey)
            || (s.status === 'needs_review' && (!linked.phone || !s.phone || s.phone === linked.phone));
        if (isMatch) {
            matched = true;
            resolvedStudentId = s.studentId || resolvedStudentId;
            /* FIX-REENDORSE-UPDATE-SUMMARY-V66 */
            const __newFrom = (first && first.fromVerse !== undefined) ? first.fromVerse : (first && first.from !== undefined ? first.from : s.from);
            const __newTo = (first && first.toVerse !== undefined) ? first.toVerse : (first && first.to !== undefined ? first.to : s.to);
            const __newType = (first && first.type) || s.type || '';
            const __newSurah = (first && first.surah) || s.surah || '';
            const __newSummary = (`${__newType} ${__newSurah} ${__newFrom ?? ''}-${__newTo ?? ''}`).trim() || s.summary || '';
            return {
                ...s,
                status: 'pending',
                endorsed: true,
                reendorsedAt: Date.now(),
                entryKey: s.entryKey || targetKey,
                previousReturnNote: s.supervisorNote || (ret && ret.note) || '',
                summary: __newSummary,
                type: __newType,
                surah: __newSurah,
                from: __newFrom,
                to: __newTo
            };
        }
        return s;
    });

    if (!matched) {
        nextSubs.unshift({
            id: subId || ('sub_' + Date.now()),
            studentId: resolvedStudentId || '',
            phone: linked.phone || '',
            entryKey: targetKey,
            summary: `${first.type || ''} ${first.surah || ''} ${first.fromVerse ?? ''}-${first.toVerse ?? ''}`.trim() || (ret && ret.summary) || '',
            status: 'pending',
            endorsed: true,
            submittedAt: Date.now()
        });
    }

    try {
        localStorage.setItem(subsKey, JSON.stringify(nextSubs));
    } catch (_) {}

    const currentEntries = (typeof entries !== 'undefined' && Array.isArray(entries) && entries.length)
        ? entries
        : (Array.isArray(window.entries) && window.entries.length ? window.entries : readJson('quran_entries', []));

    if (typeof window.syncRegisteredStudentEntriesToCloud === 'function') {
        try {
            await window.syncRegisteredStudentEntriesToCloud(currentEntries, resolvedStudentId);
        } catch (_) {}
    }

    if (typeof window.pushMahdharaToCloud === 'function') {
        try { await window.pushMahdharaToCloud(); } catch (_) {}
    }
    if (typeof window.renderTable === 'function') window.renderTable();
    if (typeof window.__refreshMahdharaApprovals === 'function') window.__refreshMahdharaApprovals();
};

window.renderEntryActionCell = function renderEntryActionCell(row, idx) { if (row && row.approvedBySheikh) return '<span data-se-approved="1" style="display:inline-flex;align-items:center;gap:4px;padding:3px 9px;border-radius:999px;background:rgba(16,185,129,.18);border:1px solid rgba(16,185,129,.55);color:#6ee7b7;font-size:.72rem;font-weight:800;white-space:nowrap;">✅ معتمد من الشيخ</span>'; if (typeof window.__seIsActiveMahdharaStudent === 'function' && !window.__seIsActiveMahdharaStudent()) return '';
    const readJson = (key, fallback) => {
        try {
            const raw = localStorage.getItem(key);
            return raw ? JSON.parse(raw) : fallback;
        } catch (_) {
            return fallback;
        }
    };

    const ret = readJson('mutqinan_returned_submission_v1', null);
    const endorsed = readJson('mutqinan_endorsed_entries_v1', []);
    const subs = readJson('mutqinan_mahdhara_submissions_v1', []);
    const linked = readJson('mutqinan_student_linked_v1', {});

    const rowKey = typeof buildMahdharaRowKey === 'function'
        ? buildMahdharaRowKey(row, idx)
        : ((row && row.entryKey) || `idx_${idx}_${row?.date || ''}_${row?.type || row?.entryType || ''}_${row?.surah || row?.surahName || ''}`);

    const studentSubs = Array.isArray(subs)
        ? subs.filter((s) => (
            (!linked.phone || !s.phone || String(s.phone) === String(linked.phone)) ||
            (linked.studentId && s.studentId === linked.studentId)
        ))
        : [];

    const matchedSub =
        studentSubs.find((s) => s.entryKey && s.entryKey === rowKey) ||
        studentSubs.find((s) => ret && ret.id && s.id === ret.id) ||
        (idx === 0 ? studentSubs.find((s) => s.status === 'needs_review') : null);

    const status = String(matchedSub?.status || '').trim().toLowerCase();
    const isReturned = Boolean(
        status === 'needs_review' ||
        (ret && ((ret.entryKey && ret.entryKey === rowKey) || (!ret.entryKey && idx === 0)))
    );

    if (isReturned) {
        if (matchedSub && !ret) {
            try {
                localStorage.setItem('mutqinan_returned_submission_v1', JSON.stringify({
                    id: matchedSub.id,
                    entryKey: matchedSub.entryKey || rowKey,
                    summary: matchedSub.summary || '',
                    note: matchedSub.supervisorNote || '',
                    at: Date.now()
                }));
            } catch (_) {}
        }
        const safeKey = String(rowKey).replace(/\\/g, '\\\\').replace(/'/g, "\\'");
        const _noteAttr = String((matchedSub && matchedSub.supervisorNote) || "").replace(/"/g, "&quot;");
        /* SHOW-RETURN-NOTE-VISIBLE-V66 */ const _rawRetNote = String((matchedSub && matchedSub.supervisorNote) || (ret && ret.note) || "").trim(); const _safeRetHtml = _rawRetNote.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"); return `<div style="display:flex;flex-direction:column;align-items:center;gap:4px;"><button type="button" title="${_noteAttr || 'مُعاد من الشيخ — اضغط لإعادة الإرسال'}" onclick="window.reendorseReturnedEntry('${safeKey}')" style="background:#881337;color:#fecdd3;border:1px solid #fb7185;border-radius:8px;padding:4px 10px;font-size:11px;font-weight:800;white-space:nowrap;cursor:pointer;">↩ مُعاد من الشيخ</button>${_safeRetHtml ? `<span style="max-width:220px;font-size:10.5px;line-height:1.45;color:#fde68a;background:rgba(120,53,15,.48);border:1px solid rgba(251,191,36,.42);border-radius:6px;padding:2px 8px;white-space:normal;text-align:center;">💬 ${_safeRetHtml}${_safeRetHtml.includes("أرسل التعميد من جديد") ? "" : " — ثم أرسل التعميد من جديد"}</span>` : ""}</div>`;
    }

    if (status === 'pending' || status === 'waiting_review') {
        return '<span data-se-pending="1" class="inline-flex items-center justify-center text-amber-300 bg-amber-950/40 px-2.5 py-1 rounded-lg border border-amber-900 text-xs whitespace-nowrap transition">تحت الإجراء</span>';
    }

    if (status === 'approved' || (Array.isArray(endorsed) && endorsed.includes(rowKey))) {
        return '<span data-se-approved="1" style="display:inline-flex;align-items:center;justify-content:center;gap:4px;padding:3px 10px;border-radius:999px;background:rgba(16,185,129,.18);border:1px solid rgba(16,185,129,.55);color:#6ee7b7;font-size:.72rem;font-weight:800;white-space:nowrap;">✅ معتمد من الشيخ</span>';
    }

    return '';
};

window.submitEntryForEndorsement = async function submitEntryForEndorsement(origIndex) {
    const readJson = (key, fallback) => {
        try {
            const raw = localStorage.getItem(key);
            return raw ? JSON.parse(raw) : fallback;
        } catch (_) {
            return fallback;
        }
    };

    const linked = readJson('mutqinan_student_linked_v1', null);
    if (linked && (linked.studentId || linked.inviteCode || linked.phone)) {
        const students = readJson('mutqinan_mahdhara_students_v1', []);
        const normPhone = (p) => String(p || '').replace(/\D+/g, '');
        const student = Array.isArray(students)
            ? students.find((s) =>
                (linked.studentId && s.id === linked.studentId) ||
                (linked.inviteCode && String(s.inviteCode || '').toUpperCase() === String(linked.inviteCode || '').toUpperCase()) ||
                (linked.phone && normPhone(s.phone) && normPhone(s.phone) === normPhone(linked.phone))
            )
            : null;
        if (!student || student.codeStatus !== 'active') {
            (window.showToast || alert)('حسابك موقوف في المحضرة');
            return;
        }
    }

    const _lsList = readJson('quran_entries', []); const list = (Array.isArray(_lsList) && _lsList.length) ? _lsList : (Array.isArray(window.entries) ? window.entries : []);
    const item = list[origIndex];
    if (!item) return;
    /* SE_GUARD_REVIEW_NEEDS_HIFZ_V66 */
    if (String(item.type || '').trim() === 'مراجعة' && !item.approvedBySheikh) {
        const _normSRev = (s) => String(s || '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/^سورة\s+/, '').replace(/\s+/g, '').trim();
        const _rSurah = _normSRev(item.surah);
        const _rFrom = Math.max(1, Number(item.from) || 1);
        const _rTo = Math.max(_rFrom, Number(item.to) || _rFrom);
        const _covered = new Set();
        list.forEach((e) => {
            if (!e || String(e.type || '').trim() !== 'حفظ') return;
            if (_normSRev(e.surah) !== _rSurah) return;
            const _ef = Math.max(1, Number(e.from) || 1);
            const _et = Math.max(_ef, Number(e.to) || _ef);
            const _s = Math.max(_rFrom, _ef);
            const _e = Math.min(_rTo, _et);
            for (let a = _s; a <= _e; a++) _covered.add(a);
        });
        let _missingAyah = 0;
        for (let a = _rFrom; a <= _rTo; a++) {
            if (!_covered.has(a)) { _missingAyah = a; break; }
        }
        if (_missingAyah > 0) {
            (window.showToast || alert)('لا يمكن رفع مراجعة (' + (item.surah || '') + ' ' + _rFrom + '–' + _rTo + ') لأنها غير مسجلة حفظاً بالكامل (أول آية غير محفوظة: ' + _missingAyah + ').');
            return;
        }
    }
    /* SE_GUARD_DUP_HIFZ_V66 */
    if (String(item.type || '').trim() === 'حفظ' && !item.approvedBySheikh) {
        const _normSName = (s) => String(s || '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/^سورة\s+/, '').replace(/\s+/g, '').trim();
        const _iSurah = _normSName(item.surah);
        const _iFrom = Math.max(1, Number(item.from) || 1);
        const _iTo = Math.max(_iFrom, Number(item.to) || _iFrom);
        const _overlap = list.find((e, ei) => {
            if (ei === origIndex || !e || !e.approvedBySheikh) return false;
            if (String(e.type || '').trim() !== 'حفظ') return false;
            if (_normSName(e.surah) !== _iSurah) return false;
            const _eFrom = Math.max(1, Number(e.from) || 1);
            const _eTo = Math.max(_eFrom, Number(e.to) || _eFrom);
            return Math.max(_iFrom, _eFrom) <= Math.min(_iTo, _eTo);
        });
        if (_overlap) {
            (window.showToast || alert)('تم اعتماد حفظ هذا المقطع سابقاً (' + (_overlap.surah || item.surah) + ' ' + _overlap.from + '–' + _overlap.to + '). يمكنك تسجيله كمراجعة أو قراءة.');
            return;
        }
    }

    const linkedObj = linked || {};
    const targetStudentId = String(linkedObj.studentId || linkedObj.id || window.__mahdharaActiveStudentId || '').trim();
    const rowKey = typeof buildMahdharaRowKey === 'function'
        ? buildMahdharaRowKey(item, origIndex)
        : (item.entryKey || `idx_${origIndex}_${item.date || ''}_${item.type || ''}_${item.surah || ''}`);

    const snapshotEntries = Array.isArray(list) && list.length ? list.slice(-1000) : readJson('quran_entries', []);
    const subsKey = 'mutqinan_mahdhara_submissions_v1';
    const subs = readJson(subsKey, []);
    const arr = Array.isArray(subs) ? subs : [];

    const existingIdx = arr.findIndex((s) => s && s.entryKey && String(s.entryKey) === String(rowKey));
    /* SE_RESUBMIT_RETURNED_V66 */
    const _retIdx = (existingIdx !== -1 && arr[existingIdx] && arr[existingIdx].status === 'needs_review')
        ? existingIdx
        : arr.findIndex((s) => s && s.status === 'needs_review' &&
            String(s.surah || '').trim() === String(item.surah || '').trim() &&
            String(s.type || '').trim() === String(item.type || '').trim() &&
            Number(s.from) === Number(item.from) &&
            Number(s.to) === Number(item.to));
    if (_retIdx !== -1) {
        arr[_retIdx].status = 'pending';
        arr[_retIdx].endorsed = false;
        arr[_retIdx].entryKey = rowKey;
        arr[_retIdx].submittedAt = Date.now();
        arr[_retIdx].entriesSnapshot = snapshotEntries;
        arr[_retIdx].entriesSyncedAt = new Date().toISOString();
        try {
            localStorage.setItem(subsKey, JSON.stringify(arr));
            if (typeof window.__saveMahdharaSubmissions === 'function') window.__saveMahdharaSubmissions(arr);
        } catch (_e) {}
        if (item && item.returnedBySheikh) {
            delete item.returnedBySheikh;
            try {
                localStorage.setItem('quran_entries', JSON.stringify(list));
                if (Array.isArray(window.entries)) window.entries = list;
                if (typeof window.__seRenderTable === 'function') window.__seRenderTable();
            } catch (_e) {}
        }
    }
    if (existingIdx === -1) {
        arr.unshift({
            id: 'sub_' + Date.now() + '_' + origIndex,
            studentId: targetStudentId,
            phone: linkedObj.phone || '',
            entryKey: rowKey,
            date: item.date || '',
            type: item.type || '',
            surah: item.surah || '',
            from: item.from,
            to: item.to,
            summary: `${item.type || ''} ${item.surah || ''} ${item.from ?? ''}-${item.to ?? ''}`.trim(),
            status: 'pending',
            endorsed: false,
            entriesSnapshot: snapshotEntries,
            entriesSyncedAt: new Date().toISOString(),
            submittedAt: Date.now()
        });
    } else {
        arr[existingIdx] = Object.assign({}, arr[existingIdx], {
            studentId: arr[existingIdx].studentId || targetStudentId,
            entriesSnapshot: snapshotEntries,
            entriesSyncedAt: new Date().toISOString()
        });
    }

    try {
        localStorage.setItem(subsKey, JSON.stringify(arr));
    } catch (_) {}

    if (typeof window.syncRegisteredStudentEntriesToCloud === 'function') {
        try {
            await window.syncRegisteredStudentEntriesToCloud(snapshotEntries, targetStudentId);
        } catch (_) {}
    }

    if (typeof window.pushMahdharaToCloud === 'function') {
        try { await window.pushMahdharaToCloud(); } catch (_) {}
    }
    if (typeof window.renderTable === 'function') window.renderTable();
    if (typeof window.__refreshMahdharaApprovals === 'function') window.__refreshMahdharaApprovals();
};

function renderAll() {
    if (typeof renderStats === 'function') renderStats();
    if (typeof renderBadges === 'function') renderBadges();
    if (typeof renderKhatmahCards === 'function') renderKhatmahCards();
    if (typeof renderTable === 'function') {
        renderTable();
    } else if (typeof window.renderTable === 'function') {
        window.renderTable();
    }
    if (typeof renderCharts === 'function') renderCharts();
    if (typeof updateAllGroupCounters === 'function') {
        updateAllGroupCounters();
    }
}

// التهيئة عند تحميل الصفحة واسترجاع آخر نوع إدخال مفضل
document.addEventListener('DOMContentLoaded', () => {
    const typeSelect = document.getElementById('entryType');
    if (typeSelect) {
        const savedType = localStorage.getItem('last_entry_type') || 'مراجعة';
        if (typeof selectEntryTypePill === 'function') {
            selectEntryTypePill(savedType);
        } else {
            typeSelect.value = savedType;
            if (typeof onEntryTypeChange === 'function') {
                onEntryTypeChange(savedType);
            }
        }
    }
    if (typeof loadAthanOffset === 'function') {
        loadAthanOffset();
    }
});

initApp();
/* __sePatchSyncFuturCustomV66 */
(function(){
  var _origSync = window.syncFuturRangeButtons;
  window.syncFuturRangeButtons = function(activeMode) {
    if (typeof _origSync === 'function') _origSync(activeMode);
    var mStr = String(activeMode || '');
    var isCustom = (mStr !== '30' && mStr !== '90' && mStr !== 'year' && mStr !== 'all' && /^\d+$/.test(mStr));
    var btns = document.querySelectorAll('[data-futur-range="custom"], [data-smart-range="custom"]');
    for (var i = 0; i < btns.length; i++) {
      var b = btns[i];
      b.textContent = isCustom ? ('مخصص (' + mStr + ')') : 'مخصص';
      var isSmartBtn = b.hasAttribute('data-smart-range');
      if (isSmartBtn) {
        b.className = isCustom
          ? 'smart-futur-range-btn px-2 py-1 rounded-md text-[11px] font-bold bg-rose-600 text-white border border-rose-400/50 transition cursor-pointer'
          : 'smart-futur-range-btn px-2 py-1 rounded-md text-[11px] font-bold transition cursor-pointer text-slate-300';
      } else {
        b.className = isCustom
          ? 'futur-range-btn px-2.5 py-1 rounded-lg text-xs font-bold bg-rose-600 text-white border border-rose-400/50 shadow-sm transition cursor-pointer'
          : 'futur-range-btn px-2.5 py-1 rounded-lg text-xs font-bold text-slate-300 hover:bg-slate-800 hover:text-white border border-transparent transition cursor-pointer';
      }
    }
  };
})();