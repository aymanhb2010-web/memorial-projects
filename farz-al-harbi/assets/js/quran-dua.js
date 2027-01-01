(function () {
  if (window.QuranDuaTaawudhModule) return;

  const DATA = [
    // ==================== الأدعية: الأنبياء ====================
    { id: "dua-musa-38", mode: "dua", category: "prophets", prophet: "موسى عليه السلام", surah: 7, ayah: 156, ref: "الأعراف: 155 - 156", title: "أنت ولينا فاغفر لنا وارحمنا وأنت خير الغافرين واكتب لنا في هذه الدنيا حسنة وفي الآخرة إنا هدنا إليك" },
    { id: "dua-muhammad-26", mode: "dua", category: "prophets", prophet: "محمد ﷺ", surah: 42, ayah: 52, ref: "الشورى: 52 - 53", title: "وكذلك أوحينا إليك روحاً من أمرنا ما كنت تدري ما الكتاب ولا الإيمان ولكن جعلناه نوراً نهدي به من نشاء" },
    { id: "dua-muhammad-27", mode: "dua", category: "prophets", prophet: "محمد ﷺ", surah: 74, ayah: 1, ref: "المدثر: 1 - 5", title: "يا أيها المدثر قم فأنذر وربك فكبر وثيابك فطهر والرجز فاهجر" },
    { id: "dua-muhammad-29", mode: "dua", category: "prophets", prophet: "محمد ﷺ", surah: 94, ayah: 1, ref: "الشرح: 1 - 8", title: "ألم نشرح لك صدرك ووضعنا عنك وزرك الذي أنقض ظهرك ورفعنا لك ذكرك" },
    { id: "dua-muhammad-30", mode: "dua", category: "prophets", prophet: "محمد ﷺ", surah: 15, ayah: 94, ref: "الحجر: 94 - 96", title: "فاصدع بما تؤمر وأعرض عن المشركين إنا كفيناك المستهزئين" },
    { id: "dua-muhammad-31", mode: "dua", category: "prophets", prophet: "محمد ﷺ", surah: 26, ayah: 214, ref: "الشعراء: 214", title: "وأنذر عشيرتك الأقربين" },
    { id: "dua-yusuf-22", mode: "dua", category: "prophets", prophet: "يوسف عليه السلام", surah: 12, ayah: 42, ref: "يوسف: 42", title: "وقال للذي ظن أنه ناج منهما اذكرني عند ربك فأنساه الشيطان ذكر ربه فلبث في السجن بضع سنين" },
    { id: "dua-zakariya-7", mode: "dua", category: "prophets", prophet: "زكريا عليه السلام", surah: 3, ayah: 40, ref: "آل عمران: 40", title: "قال رب أنى يكون لي غلام وقد بلغني الكبر وامرأتي عاقر قال كذلك الله يفعل ما يشاء" },
    { id: "dua-musa-25", mode: "dua", category: "prophets", prophet: "موسى عليه السلام", surah: 28, ayah: 34, ref: "القصص: 34 - 35", title: "وأخي هارون هو أفصح مني لساناً فأرسله معي ردءاً يصدقني إني أخاف أن يكذبون" },
    { id: "dua-muhammad-22", mode: "dua", category: "prophets", prophet: "محمد ﷺ", surah: 48, ayah: 9, ref: "الفتح: 9 - 10", title: "لتؤمنوا بالله ورسوله وتعزروه وتوقروه وتسبحوه بكرة وأصيلاً" },
    { id: "dua-yusuf-18", mode: "dua", category: "prophets", prophet: "يوسف عليه السلام", surah: 12, ayah: 108, ref: "يوسف: 108", title: "قل هذه سبيلي أدعو إلى الله على بصيرة أنا ومن اتبعني وسبحان الله وما أنا من المشركين" },
    { id: "dua-musa-24", mode: "dua", category: "prophets", prophet: "موسى عليه السلام", surah: 28, ayah: 32, ref: "القصص: 32", title: "اسلك يدك في جيبك تخرج بيضاء من غير سوء واضمم إليك جناحك من الرهب" },
    { id: "dua-dawud-9", mode: "dua", category: "prophets", prophet: "داود عليه السلام", surah: 34, ayah: 11, ref: "سبأ: 11", title: "أن اعمل سابغات وقدر في السرد واعملوا صالحاً إني بما تعملون بصير" },
    { id: "dua-zakariya-6", mode: "dua", category: "prophets", prophet: "زكريا عليه السلام", surah: 3, ayah: 41, ref: "آل عمران: 41", title: "قال رب اجعل لي آية قال آيتك ألا تكلم الناس ثلاثة أيام إلا رمزاً واذكر ربك كثيراً وسبح بالعشي والإبكار" },
    { id: "dua-muhammad-20", mode: "dua", category: "prophets", prophet: "محمد ﷺ", surah: 48, ayah: 8, ref: "الفتح: 8 - 9", title: "إنا أرسلناك شاهداً ومبشراً ونذيراً لتؤمنوا بالله ورسوله وتعزروه وتوقروه وتسبحوه بكرة وأصيلاً" },
    { id: "dua-musa-23", mode: "dua", category: "prophets", prophet: "موسى عليه السلام", surah: 28, ayah: 31, ref: "القصص: 31", title: "وأن ألق عصاك فلما رآها تهتز كأنها جان ولى مدبراً ولم يعقب يا موسى أقبل ولا تخف إنك من الآمنين" },
    { id: "dua-ibrahim-18", mode: "dua", category: "prophets", prophet: "إبراهيم عليه السلام", surah: 6, ayah: 79, ref: "الأنعام: 79", title: "إني وجهت وجهي للذي فطر السماوات والأرض حنيفاً وما أنا من المشركين" },
    { id: "dua-muhammad-19", mode: "dua", category: "prophets", prophet: "محمد ﷺ", surah: 33, ayah: 59, ref: "الأحزاب: 59", title: "يا أيها النبي قل لأزواجك وبناتك ونساء المؤمنين يدنين عليهن من جلابيبهن" },
    { id: "dua-zakariya-4", mode: "dua", category: "prophets", prophet: "زكريا عليه السلام", surah: 19, ayah: 5, ref: "مريم: 5 - 6", title: "وإني خفت الموالي من ورائي وكانت امرأتي عاقراً فهب لي من لدنك ولياً" },
    { id: "dua-zakariya-3", mode: "dua", category: "prophets", prophet: "زكريا عليه السلام", surah: 19, ayah: 4, ref: "مريم: 4 - 6", title: "قال رب إني وهن العظم مني واشتعل الرأس شيباً ولم أكن بدعائك رب شقياً" },
    { id: "dua-ibrahim-15", mode: "dua", category: "prophets", prophet: "إبراهيم عليه السلام", surah: 2, ayah: 132, ref: "البقرة: 132", title: "يا بني إن الله اصطفى لكم الدين فلا تموتن إلا وأنتم مسلمون" },
    { id: "dua-ibrahim-14", mode: "dua", category: "prophets", prophet: "إبراهيم عليه السلام", surah: 2, ayah: 131, ref: "البقرة: 131 - 132", title: "إذ قال له ربه أسلم قال أسلمت لرب العالمين ووصى بها إبراهيم بنيه ويعقوب" },
    { id: "dua-dawud-4", mode: "dua", category: "prophets", prophet: "داود عليه السلام", surah: 38, ayah: 26, ref: "ص: 26", title: "يا داود إنا جعلناك خليفة في الأرض فاحكم بين الناس بالحق ولا تتبع الهوى فيضلك عن سبيل الله" },
    { id: "dua-muhammad-11", mode: "dua", category: "prophets", prophet: "محمد ﷺ", surah: 73, ayah: 19, ref: "المزمل: 19", title: "إن هذه تذكرة فمن شاء اتخذ إلى ربه سبيلاً" },
    { id: "dua-ibrahim-13", mode: "dua", category: "prophets", prophet: "إبراهيم عليه السلام", surah: 14, ayah: 38, ref: "إبراهيم: 38", title: "ربنا إنك تعلم ما نخفي وما نعلن وما يخفى على الله من شيء في الأرض ولا في السماء" },
    { id: "dua-sulayman-6", mode: "dua", category: "prophets", prophet: "سليمان عليه السلام", surah: 27, ayah: 44, ref: "النمل: 44", title: "قالت رب إني ظلمت نفسي وأسلمت مع سليمان لله رب العالمين" },
    { id: "dua-muhammad-9", mode: "dua", category: "prophets", prophet: "محمد ﷺ", surah: 66, ayah: 9, ref: "التحريم: 9", title: "يا أيها النبي جاهد الكفار والمنافقين واغلظ عليهم ومأواهم جهنم وبئس المصير" },
    { id: "dua-sulayman-5", mode: "dua", category: "prophets", prophet: "سليمان عليه السلام", surah: 27, ayah: 30, ref: "النمل: 30 - 31", title: "إنه من سليمان وإنه بسم الله الرحمن الرحيم ألا تعلوا علي وأتوني مسلمين" },
    { id: "dua-dawud-2", mode: "dua", category: "prophets", prophet: "داود عليه السلام", surah: 38, ayah: 17, ref: "ص: 17 - 18", title: "اصبر على ما يقولون واذكر عبدنا داود ذا الأيد إنه أواب" },
    { id: "dua-yusuf-9", mode: "dua", category: "prophets", prophet: "يوسف عليه السلام", surah: 12, ayah: 53, ref: "يوسف: 53", title: "وما أبرئ نفسي إن النفس لأمارة بالسوء إلا ما رحم ربي إن ربي غفور رحيم" },
    { id: "dua-musa-14", mode: "dua", category: "prophets", prophet: "موسى عليه السلام", surah: 20, ayah: 45, ref: "طه: 45 - 46", title: "قول موسى وهارون: ربنا إننا نخاف أن يفرط علينا أو أن يطغى قال لا تخافا إنني معكما أسمع وأرى" },
    { id: "dua-musa-15", mode: "dua", category: "prophets", prophet: "موسى عليه السلام", surah: 26, ayah: 62, ref: "الشعراء: 62", title: "قال كلا إن معي ربي سيهدين" },
    { id: "dua-ayyub-2", mode: "dua", category: "prophets", prophet: "أيوب عليه السلام", surah: 38, ayah: 41, ref: "ص: 41", title: "واذكر عبدنا أيوب إذ نادى ربه أني مسني الشيطان بنصب وعذاب" },
    { id: "dua-muhammad-4", mode: "dua", category: "prophets", prophet: "محمد ﷺ", surah: 48, ayah: 2, ref: "الفتح: 2", title: "ليغفر لك الله ما تقدم من ذنبك وما تأخر ويتم نعمته عليك ويهديك صراطاً مستقيماً" },
    { id: "dua-muhammad-5", mode: "dua", category: "prophets", prophet: "محمد ﷺ", surah: 73, ayah: 20, ref: "المزمل: 20", title: "واستغفروا الله إن الله غفور رحيم" },
    { id: "dua-salih-1", mode: "dua", category: "prophets", prophet: "صالح عليه السلام", surah: 11, ayah: 61, ref: "هود: 61", title: "دعوة صالح قومه إلى عبادة الله وحده والاستغفار والتوبة إليه" },
    { id: "dua-ibrahim-11", mode: "dua", category: "prophets", prophet: "إبراهيم عليه السلام", surah: 14, ayah: 36, ref: "إبراهيم: 36", title: "دعاء إبراهيم: رب إنهن أضللن كثيراً من الناس فمن تبعني فإنه مني ومن عصاني فإنك غفور رحيم" },
    { id: "dua-musa-11", mode: "dua", category: "prophets", prophet: "موسى عليه السلام", surah: 7, ayah: 151, ref: "الأعراف: 151", title: "دعاء موسى: رب اغفر لي ولأخي وأدخلنا في رحمتك وأنت أرحم الراحمين" },
    { id: "dua-musa-12", mode: "dua", category: "prophets", prophet: "موسى عليه السلام", surah: 10, ayah: 88, ref: "يونس: 88", title: "دعاء موسى: ربنا إنك آتيت فرعون وملأه زينة وأموالاً في الحياة الدنيا ليضلوا عن سبيلك ربنا اطمس على أموالهم" },
    { id: "dua-musa-13", mode: "dua", category: "prophets", prophet: "موسى عليه السلام", surah: 20, ayah: 29, ref: "طه: 29 - 35", title: "سؤال موسى أن يجعل له وزيراً من أهله هارون أخاه ليشد أزره ويشركه في أمره ويسبحوا الله كثيراً" },
    { id: "dua-yunus-2", mode: "dua", category: "prophets", prophet: "يونس عليه السلام", surah: 37, ayah: 143, ref: "الصافات: 143 - 144", title: "تسبيح يونس في بطن الحوت ونجاته من البقاء فيه إلى يوم يبعثون لولا أنه كان من المسبحين" },
    { id: "dua-hud-1", mode: "dua", category: "prophets", prophet: "هود عليه السلام", surah: 11, ayah: 57, ref: "هود: 57", title: "إبلاغ الرسالة والتوكل على الله وهو على كل شيء حفيظ" },
    { id: "dua-musa-9", mode: "dua", category: "prophets", prophet: "موسى عليه السلام", surah: 28, ayah: 22, ref: "القصص: 22", title: "توجه موسى تلقاء مدين وسؤاله ربه أن يهديه سواء السبيل" },
    { id: "dua-ibrahim-8", mode: "dua", category: "prophets", prophet: "إبراهيم عليه السلام", surah: 14, ayah: 41, ref: "إبراهيم: 41", title: "دعاء إبراهيم بالمغفرة له ولوالديه وللمؤمنين يوم يقوم الحساب" },
    { id: "dua-yusuf-4", mode: "dua", category: "prophets", prophet: "يوسف عليه السلام", surah: 12, ayah: 37, ref: "يوسف: 37", title: "دعاء يوسف وتركه ملة قوم لا يؤمنون بالله واتباعه ملة آبائه" },
    { id: "dua-yusuf-2", mode: "dua", category: "prophets", prophet: "يوسف عليه السلام", surah: 12, ayah: 33, ref: "يوسف: 33", title: "دعاء يوسف بصرف كيد النسوة عنه وألا يكون من الجاهلين" },
    { id: "dua-ibrahim-7", mode: "dua", category: "prophets", prophet: "إبراهيم عليه السلام", surah: 2, ayah: 129, ref: "البقرة: 129", title: "دعاء إبراهيم وإسماعيل ببعث رسول منهم يتلو الآيات ويعلم الكتاب والحكمة ويزكيهم" },
    { id: "dua-shuayb-2", mode: "dua", category: "prophets", prophet: "شعيب عليه السلام", surah: 11, ayah: 88, ref: "هود: 88", title: "دعاء شعيب بأن ما يريد إلا الإصلاح وما توفيقه إلا بالله عليه توكل وإليه ينيب" },
    { id: "dua-ibrahim-6", mode: "dua", category: "prophets", prophet: "إبراهيم عليه السلام", surah: 2, ayah: 128, ref: "البقرة: 128", title: "دعاء إبراهيم وإسماعيل بجعل ذريتهما أمة مسلمة وتعليم مناسكهم والتوبة عليهما" },
    { id: "dua-musa-4", mode: "dua", category: "prophets", prophet: "موسى عليه السلام", surah: 28, ayah: 16, ref: "القصص: 16", title: "استغفار موسى واعترافه بظلم النفس وطلب المغفرة" },
    { id: "dua-lut-1", mode: "dua", category: "prophets", prophet: "لوط عليه السلام", surah: 26, ayah: 169, ref: "الشعراء: 169", title: "دعاء لوط بنجاته وأهله مما يعمل القوم" },
    { id: "dua-adam-1", mode: "dua", category: "prophets", prophet: "آدم عليه السلام", surah: 7, ayah: 23, ref: "الأعراف: 23", title: "دعاء آدم وحواء بالمغفرة والرحمة" },
    { id: "dua-nuh-1", mode: "dua", category: "prophets", prophet: "نوح عليه السلام", surah: 11, ayah: 47, ref: "هود: 47", title: "دعاء نوح بالاستعاذة من سؤال ما ليس به علم وطلب المغفرة" },
    { id: "dua-nuh-2", mode: "dua", category: "prophets", prophet: "نوح عليه السلام", surah: 71, ayah: 28, ref: "نوح: 28", title: "دعاء نوح له ولوالديه وللمؤمنين والمؤمنات" },
    { id: "dua-ibrahim-1", mode: "dua", category: "prophets", prophet: "إبراهيم عليه السلام", surah: 2, ayah: 127, ref: "البقرة: 127", title: "دعاء إبراهيم وإسماعيل بقبول العمل" },
    { id: "dua-ibrahim-4", mode: "dua", category: "prophets", prophet: "إبراهيم عليه السلام", surah: 14, ayah: 37, ref: "إبراهيم: 37", title: "دعاء إبراهيم لإسكان ذريته عند البيت المحرم" },
    { id: "dua-ibrahim-2", mode: "dua", category: "prophets", prophet: "إبراهيم عليه السلام", surah: 14, ayah: 40, ref: "إبراهيم: 40 - 41", title: "دعاء إبراهيم بإقامة الصلاة والمغفرة" },
    { id: "dua-ibrahim-3", mode: "dua", category: "prophets", prophet: "إبراهيم عليه السلام", surah: 26, ayah: 83, ref: "الشعراء: 83 - 85", title: "دعاء إبراهيم بالحكمة ولسان الصدق وجنة النعيم" },
    { id: "dua-ibrahim-5", mode: "dua", category: "prophets", prophet: "إبراهيم عليه السلام", surah: 60, ayah: 4, ref: "الممتحنة: 4", title: "دعاء إبراهيم بالتوكل على الله والإنابة والمصير إليه" },
    { id: "dua-shuayb-1", mode: "dua", category: "prophets", prophet: "شعيب عليه السلام", surah: 7, ayah: 89, ref: "الأعراف: 89", title: "دعاء شعيب بالفتح والحكم بالحق بينه وبين قومه" },
    { id: "dua-yaqub-1", mode: "dua", category: "prophets", prophet: "يعقوب عليه السلام", surah: 12, ayah: 18, ref: "يوسف: 18", title: "دعاء يعقوب بالصبر الجميل والاستعانة بالله" },
    { id: "dua-yusuf-1", mode: "dua", category: "prophets", prophet: "يوسف عليه السلام", surah: 12, ayah: 101, ref: "يوسف: 101", title: "دعاء يوسف بالوفاة على الإسلام واللحاق بالصالحين" },
    { id: "dua-ayyub-1", mode: "dua", category: "prophets", prophet: "أيوب عليه السلام", surah: 21, ayah: 83, ref: "الأنبياء: 83", title: "دعاء أيوب عند مسّ الضر" },
    { id: "dua-musa-1", mode: "dua", category: "prophets", prophet: "موسى عليه السلام", surah: 20, ayah: 25, ref: "طه: 25 - 28", title: "دعاء موسى بشرح الصدر وتيسير الأمر وحل عقدة اللسان" },
    { id: "dua-musa-3", mode: "dua", category: "prophets", prophet: "موسى عليه السلام", surah: 7, ayah: 155, ref: "الأعراف: 155", title: "دعاء موسى بالرحمة والمغفرة والهداية والولاية" },
    { id: "dua-musa-2", mode: "dua", category: "prophets", prophet: "موسى عليه السلام", surah: 28, ayah: 24, ref: "القصص: 24", title: "دعاء موسى بالافتقار إلى خير الله" },
    { id: "dua-yunus-1", mode: "dua", category: "prophets", prophet: "يونس عليه السلام", surah: 21, ayah: 87, ref: "الأنبياء: 87", title: "دعاء يونس في الظلمات بالتسبيح والاعتراف" },
    { id: "dua-dawud-1", mode: "dua", category: "prophets", prophet: "داود عليه السلام", surah: 38, ayah: 24, ref: "ص: 24", title: "استغفار داود والإنابة إلى ربه" },
    { id: "dua-sulayman-1", mode: "dua", category: "prophets", prophet: "سليمان عليه السلام", surah: 27, ayah: 19, ref: "النمل: 19", title: "دعاء سليمان بشكر النعمة والعمل الصالح" },
    { id: "dua-sulayman-2", mode: "dua", category: "prophets", prophet: "سليمان عليه السلام", surah: 38, ayah: 35, ref: "ص: 35", title: "دعاء سليمان بالمغفرة وهبة الملك الذي لا ينبغي لأحد من بعده" },
    { id: "dua-zakariya-1", mode: "dua", category: "prophets", prophet: "زكريا عليه السلام", surah: 3, ayah: 38, ref: "آل عمران: 38", title: "دعاء زكريا بالذرية الطيبة" },
    { id: "dua-zakariya-2", mode: "dua", category: "prophets", prophet: "زكريا عليه السلام", surah: 21, ayah: 89, ref: "الأنبياء: 89", title: "دعاء زكريا بألا يذره الله فرداً" },
    { id: "dua-isa-1", mode: "dua", category: "prophets", prophet: "عيسى عليه السلام", surah: 5, ayah: 114, ref: "المائدة: 114", title: "دعاء عيسى ابن مريم بإنزال المائدة والرزق" },
    { id: "dua-muhammad-1", mode: "dua", category: "prophets", prophet: "محمد ﷺ", surah: 20, ayah: 114, ref: "طه: 114", title: "دعاء النبي ﷺ بالزيادة في العلم" },
    { id: "dua-muhammad-2", mode: "dua", category: "prophets", prophet: "محمد ﷺ", surah: 23, ayah: 118, ref: "المؤمنون: 118", title: "دعاء النبي ﷺ بالمغفرة والرحمة" },

    // ==================== الأدعية: المؤمنون ====================
    { id: "dua-believers-139", mode: "dua", category: "believers", prophet: "", surah: 27, ayah: 93, ref: "النمل: 93", title: "وقل الحمد لله سيريكم آياته فتعرفونها وما ربك بغافل عما تعملون" },
    { id: "dua-believers-130", mode: "dua", category: "believers", prophet: "", surah: 2, ayah: 260, ref: "البقرة: 260", title: "وإذ قال إبراهيم رب أرني كيف تحيي الموتى قال أولم تؤمن قال بلى ولكن ليطمئن قلبي" },
    { id: "dua-believers-127", mode: "dua", category: "believers", prophet: "", surah: 27, ayah: 91, ref: "النمل: 91 - 92", title: "إنما أمرت أن أعبد رب هذه البلدة الذي حرمها وله كل شيء وأمرت أن أكون من المسلمين" },
    { id: "dua-believers-117", mode: "dua", category: "believers", prophet: "", surah: 67, ayah: 29, ref: "الملك: 29", title: "قل هو الرحمن آمنا به وعليه توكلنا فستعلمون من هو في ضلال مبين" },
    { id: "dua-believers-103", mode: "dua", category: "believers", prophet: "", surah: 5, ayah: 84, ref: "المائدة: 84", title: "وما لنا لا نؤمن بالله وما جاءنا من الحق ونطمع أن يدخلنا ربنا مع القوم الصالحين" },
    { id: "dua-believers-109", mode: "dua", category: "believers", prophet: "", surah: 66, ayah: 11, ref: "التحريم: 11 (ثبات الإيمان)", title: "وضرب الله مثلاً للذين آمنوا امرأت فرعون إذ قالت رب ابن لي عندك بيتاً في الجنة" },
    { id: "dua-believers-89", mode: "dua", category: "believers", prophet: "", surah: 10, ayah: 84, ref: "يونس: 84", title: "وقال موسى يا قوم إن كنتم آمنتم بالله فعليه توكلوا إن كنتم مسلمين" },
    { id: "dua-believers-71", mode: "dua", category: "believers", prophet: "", surah: 5, ayah: 7, ref: "المائدة: 7", title: "واذكروا نعمة الله عليكم وميثاقه الذي واثقكم به إذ قلتم سمعنا وأطعنا واتقوا الله" },
    { id: "dua-believers-72", mode: "dua", category: "believers", prophet: "", surah: 8, ayah: 46, ref: "الأنفال: 46", title: "وأطيعوا الله ورسوله ولا تنازعوا فتفشلوا وتذهب ريحكم واصبروا إن الله مع الصابرين" },
    { id: "dua-believers-74", mode: "dua", category: "believers", prophet: "", surah: 24, ayah: 31, ref: "النور: 31", title: "وتوبوا إلى الله جميعاً أيها المؤمنون لعلكم تفلحون" },
    { id: "dua-believers-75", mode: "dua", category: "believers", prophet: "", surah: 25, ayah: 65, ref: "الفرقان: 65 - 66", title: "والذين يقولون ربنا اصرف عنا عذاب جهنم إن عذابها كان غراماً إنها ساءت مستقراً ومقاماً" },
    { id: "dua-believers-64", mode: "dua", category: "believers", prophet: "", surah: 8, ayah: 45, ref: "الأنفال: 45", title: "يا أيها الذين آمنوا إذا لقيتم فئة فاثبتوا واذكروا الله كثيراً لعلكم تفلحون" },
    { id: "dua-believers-46", mode: "dua", category: "believers", prophet: "", surah: 2, ayah: 185, ref: "البقرة: 185", title: "ولتكبروا الله على ما هداكم ولعلكم تشكرون" },
    { id: "dua-believers-39", mode: "dua", category: "believers", prophet: "", surah: 9, ayah: 51, ref: "التوبة: 51", title: "قل لن يصيبنا إلا ما كتب الله لنا هو مولانا وعلى الله فليتوكل المؤمنون" },
    { id: "dua-believers-40", mode: "dua", category: "believers", prophet: "", surah: 10, ayah: 10, ref: "يونس: 10", title: "دعوى المؤمنين في الجنة: سبحانك اللهم وتحيتهم فيها سلام وآخر دعواهم أن الحمد لله رب العالمين" },
    { id: "dua-believers-41", mode: "dua", category: "believers", prophet: "", surah: 14, ayah: 39, ref: "إبراهيم: 39", title: "الحمد لله الذي وهب لي على الكبر إسماعيل وإسحاق إن ربي لسميع الدعاء" },
    { id: "dua-believers-44", mode: "dua", category: "believers", prophet: "", surah: 33, ayah: 56, ref: "الأحزاب: 56", title: "إن الله وملائكته يصلون على النبي يا أيها الذين آمنوا صلوا عليه وسلموا تسليماً" },
    { id: "dua-believers-34", mode: "dua", category: "believers", prophet: "", surah: 2, ayah: 136, ref: "البقرة: 136", title: "قول المؤمنين: آمنا بالله وما أنزل إلينا وما أنزل إلى إبراهيم وإسماعيل وإسحاق ويعقوب والأسباط" },
    { id: "dua-believers-25", mode: "dua", category: "believers", prophet: "", surah: 24, ayah: 51, ref: "النور: 51", title: "قول المؤمنين عند الدعوة إلى الله ورسوله: سمعنا وأطعنا" },
    { id: "dua-believers-21", mode: "dua", category: "believers", prophet: "", surah: 4, ayah: 75, ref: "النساء: 75", title: "دعاء المستضعفين من الرجال والنساء والولدان بإخراجهم من القرية الظالم أهلها وجعل ولي ونصير" },
    { id: "dua-believers-18", mode: "dua", category: "believers", prophet: "", surah: 3, ayah: 193, ref: "آل عمران: 193 - 194", title: "دعاء المؤمنين بغفران الذنوب وتكفير السيئات والوفاة مع الأبرار وإنجاز الموعود" },
    { id: "dua-believers-19", mode: "dua", category: "believers", prophet: "", surah: 5, ayah: 83, ref: "المائدة: 83", title: "إقرار المؤمنين بالإيمان وكتابة الشهادة مع الشاهدين" },
    { id: "dua-believers-20", mode: "dua", category: "believers", prophet: "", surah: 7, ayah: 126, ref: "الأعراف: 126", title: "دعاء السحرة حين آمنوا بإفراغ الصبر والتوفي مسلمين" },
    { id: "dua-believers-16", mode: "dua", category: "believers", prophet: "", surah: 7, ayah: 47, ref: "الأعراف: 47", title: "دعاء أصحاب الأعراف بعدم جعلهم مع القوم الظالمين" },
    { id: "dua-believers-1", mode: "dua", category: "believers", prophet: "", surah: 2, ayah: 201, ref: "البقرة: 201", title: "دعاء المؤمنين بحسنة الدنيا وحسنة الآخرة والوقاية من النار" },
    { id: "dua-believers-2", mode: "dua", category: "believers", prophet: "", surah: 2, ayah: 250, ref: "البقرة: 250", title: "دعاء المؤمنين بإفراغ الصبر وتثبيت الأقدام" },
    { id: "dua-believers-8", mode: "dua", category: "believers", prophet: "", surah: 2, ayah: 285, ref: "البقرة: 285", title: "إقرار المؤمنين بالإيمان والسمع والطاعة وطلب المصير إلى الله" },
    { id: "dua-believers-3", mode: "dua", category: "believers", prophet: "", surah: 2, ayah: 286, ref: "البقرة: 286", title: "دعاء المؤمنين في خواتيم سورة البقرة" },
    { id: "dua-believers-4", mode: "dua", category: "believers", prophet: "", surah: 3, ayah: 8, ref: "آل عمران: 8", title: "دعاء الراسخين في العلم بثبات القلوب بعد الهداية" },
    { id: "dua-believers-9", mode: "dua", category: "believers", prophet: "", surah: 3, ayah: 16, ref: "آل عمران: 16", title: "دعاء المؤمنين المتقين بالمغفرة والوقاية من عذاب النار" },
    { id: "dua-believers-10", mode: "dua", category: "believers", prophet: "", surah: 3, ayah: 53, ref: "آل عمران: 53", title: "دعاء حواريي عيسى والمؤمنين بالإيمان وكتابة الشهادة مع الشاهدين" },
    { id: "dua-believers-11", mode: "dua", category: "believers", prophet: "", surah: 3, ayah: 147, ref: "آل عمران: 147", title: "دعاء المؤمنين بغفران الذنوب وتثبيت الأقدام والنصرة على القوم الكافرين" },
    { id: "dua-believers-12", mode: "dua", category: "believers", prophet: "", surah: 3, ayah: 191, ref: "آل عمران: 191 - 193", title: "دعاء أولي الألباب بعدم جعلهم فتنة للظالمين والنجاة برحمة الله" },
    { id: "dua-believers-5", mode: "dua", category: "believers", prophet: "", surah: 18, ayah: 10, ref: "الكهف: 10", title: "دعاء أصحاب الكهف بالرحمة والرشد" },
    { id: "dua-believers-13", mode: "dua", category: "believers", prophet: "", surah: 23, ayah: 109, ref: "المؤمنون: 109", title: "دعاء المؤمنين بالمغفرة والرحمة وهم خير الراحمين" },
    { id: "dua-believers-6", mode: "dua", category: "believers", prophet: "", surah: 25, ayah: 74, ref: "الفرقان: 74", title: "دعاء عباد الرحمن بقرة الأعين في الأزواج والذريات" },
    { id: "dua-believers-7", mode: "dua", category: "believers", prophet: "", surah: 59, ayah: 10, ref: "الحشر: 10", title: "دعاء المؤمنين بالمغفرة وسلامة الصدور لإخوانهم" },
    { id: "dua-believers-14", mode: "dua", category: "believers", prophet: "", surah: 60, ayah: 5, ref: "الممتحنة: 5", title: "دعاء المؤمنين بألا يجعلهم الله فتنة للذين كفروا والمغفرة" },

    // ==================== الأدعية: ما أمر الله به أو أرشد إليه ====================
    { id: "dua-guided-133", mode: "dua", category: "guided", prophet: "", surah: 6, ayah: 155, ref: "الأنعام: 155", title: "وهذا كتاب أنزلناه مبارك فاتبعوه واتقوا لعلكم ترحمون" },
    { id: "dua-guided-113", mode: "dua", category: "guided", prophet: "", surah: 2, ayah: 224, ref: "البقرة: 224", title: "ولا تجعلوا الله عرضة لأيمانكم أن تبروا وتتقوا وتصلحوا بين الناس والله سميع عليم" },
    { id: "dua-guided-105", mode: "dua", category: "guided", prophet: "", surah: 2, ayah: 223, ref: "البقرة: 223", title: "وقدموا لأنفسكم واتقوا الله واعلموا أنكم ملاقوه وبشر المؤمنين" },
    { id: "dua-guided-108", mode: "dua", category: "guided", prophet: "", surah: 6, ayah: 153, ref: "الأنعام: 153", title: "وأن هذا صراطي مستقيماً فاتبعوه ولا تتبعوا السبل فتفرق بكم عن سبيله" },
    { id: "dua-guided-109", mode: "dua", category: "guided", prophet: "", surah: 11, ayah: 115, ref: "هود: 115", title: "واصبر فإن الله لا يضيع أجر المحسنين" },
    { id: "dua-guided-101", mode: "dua", category: "guided", prophet: "", surah: 11, ayah: 114, ref: "هود: 114", title: "وأقم الصلاة طرفي النهار وزلفاً من الليل إن الحسنات يذهبن السيئات ذلك ذكرى للذاكرين" },
    { id: "dua-guided-104", mode: "dua", category: "guided", prophet: "", surah: 76, ayah: 24, ref: "الإنسان: 24", title: "فاصبر لحكم ربك ولا تطع منهم آثماً أو كفوراً" },
    { id: "dua-guided-92", mode: "dua", category: "guided", prophet: "", surah: 6, ayah: 151, ref: "الأنعام: 151 - 152", title: "قل تعالوا أتل ما حرم ربكم عليكم ألا تشركوا به شيئاً وبالوالدين إحساناً" },
    { id: "dua-guided-96", mode: "dua", category: "guided", prophet: "", surah: 73, ayah: 4, ref: "المزمل: 20 (الاستغفار والقيام)", title: "فاقرأوا ما تيسر من القرآن وأقيموا الصلاة وآتوا الزكاة وأقرضوا الله قرضاً حسناً" },
    { id: "dua-guided-81", mode: "dua", category: "guided", prophet: "", surah: 2, ayah: 208, ref: "البقرة: 208", title: "يا أيها الذين آمنوا ادخلوا في السلم كافة ولا تتبعوا خطوات الشيطان" },
    { id: "dua-guided-84", mode: "dua", category: "guided", prophet: "", surah: 5, ayah: 100, ref: "المائدة: 100", title: "قل لا يستوي الخبيث والطيب ولو أعجبك كثرة الخبيث فاتقوا الله يا أولي الألباب لعلكم تفلحون" },
    { id: "dua-guided-87", mode: "dua", category: "guided", prophet: "", surah: 39, ayah: 10, ref: "الزمر: 10", title: "قل يا عباد الذين آمنوا اتقوا ربكم للذين أحسنوا في هذه الدنيا حسنة وأرض الله واسعة" },
    { id: "dua-guided-73", mode: "dua", category: "guided", prophet: "", surah: 2, ayah: 195, ref: "البقرة: 195", title: "وأنفقوا في سبيل الله ولا تلقوا بأيديكم إلى التهلكة وأحسنوا إن الله يحب المحسنين" },
    { id: "dua-guided-78", mode: "dua", category: "guided", prophet: "", surah: 18, ayah: 110, ref: "الكهف: 110", title: "فمن كان يرجو لقاء ربه فليعمل عملاً صالحاً ولا يشرك بعبادة ربه أحداً" },
    { id: "dua-guided-80", mode: "dua", category: "guided", prophet: "", surah: 65, ayah: 2, ref: "الطلاق: 2 - 3", title: "ومن يتق الله يجعل له مخرجاً ويرزقه من حيث لا يحتسب ومن يتوكل على الله فهو حسبه" },
    { id: "dua-guided-66", mode: "dua", category: "guided", prophet: "", surah: 3, ayah: 104, ref: "آل عمران: 104", title: "ولتكن منكم أمة يدعون إلى الخير ويأمرون بالمعروف وينهون عن المنكر وأولئك هم المفلحون" },
    { id: "dua-guided-67", mode: "dua", category: "guided", prophet: "", surah: 4, ayah: 136, ref: "النساء: 136", title: "يا أيها الذين آمنوا آمنوا بالله ورسوله والكتاب الذي نزل على رسوله والكتاب الذي أنزل من قبل" },
    { id: "dua-guided-69", mode: "dua", category: "guided", prophet: "", surah: 8, ayah: 29, ref: "الأنفال: 29", title: "يا أيها الذين آمنوا إن تتقوا الله يجعل لكم فرقاناً ويكفر عنكم سيئاتكم ويغفر لكم" },
    { id: "dua-guided-72", mode: "dua", category: "guided", prophet: "", surah: 62, ayah: 11, ref: "الجمعة: 11", title: "وقل ما عند الله خير من اللهو ومن التجارة والله خير الرازقين" },
    { id: "dua-guided-58", mode: "dua", category: "guided", prophet: "", surah: 3, ayah: 103, ref: "آل عمران: 103", title: "واعتصموا بحبل الله جميعاً ولا تفرقوا واذكروا نعمة الله عليكم" },
    { id: "dua-guided-62", mode: "dua", category: "guided", prophet: "", surah: 18, ayah: 28, ref: "الكهف: 28", title: "واصبر نفسك مع الذين يدعون ربهم بالغداة والعشي يريدون وجهه" },
    { id: "dua-guided-64", mode: "dua", category: "guided", prophet: "", surah: 62, ayah: 9, ref: "الجمعة: 9", title: "يا أيها الذين آمنوا إذا نودي للصلاة من يوم الجمعة فاسعوا إلى ذكر الله وذروا البيع" },
    { id: "dua-guided-51", mode: "dua", category: "guided", prophet: "", surah: 3, ayah: 133, ref: "آل عمران: 133 - 134", title: "وسارعوا إلى مغفرة من ربكم وجنة عرضها السماوات والأرض أعدت للمتقين" },
    { id: "dua-guided-52", mode: "dua", category: "guided", prophet: "", surah: 4, ayah: 36, ref: "النساء: 36", title: "واعبدوا الله ولا تشركوا به شيئاً وبالوالدين إحساناً" },
    { id: "dua-guided-53", mode: "dua", category: "guided", prophet: "", surah: 5, ayah: 2, ref: "المائدة: 2", title: "وتعاونوا على البر والتقوى ولا تعاونوا على الإثم والعدوان واتقوا الله" },
    { id: "dua-guided-55", mode: "dua", category: "guided", prophet: "", surah: 29, ayah: 45, ref: "العنكبوت: 45", title: "اتل ما أوحي إليك من الكتاب وأقم الصلاة إن الصلاة تنهى عن الفحشاء والمنكر" },
    { id: "dua-guided-41", mode: "dua", category: "guided", prophet: "", surah: 2, ayah: 156, ref: "البقرة: 156", title: "الذين إذا أصابتهم مصيبة قالوا إنا لله وإنا إليه راجعون" },
    { id: "dua-guided-42", mode: "dua", category: "guided", prophet: "", surah: 3, ayah: 159, ref: "آل عمران: 159", title: "فإذا عزمت فتوكل على الله إن الله يحب المتوكلين" },
    { id: "dua-guided-45", mode: "dua", category: "guided", prophet: "", surah: 7, ayah: 199, ref: "الأعراف: 199", title: "خذ العفو وأمر بالعرف وأعرض عن الجاهلين" },
    { id: "dua-guided-46", mode: "dua", category: "guided", prophet: "", surah: 11, ayah: 112, ref: "هود: 112", title: "فاستقم كما أمرت ومن تاب معك ولا تطغوا إنه بما تعملون بصير" },
    { id: "dua-guided-48", mode: "dua", category: "guided", prophet: "", surah: 41, ayah: 34, ref: "فصلت: 34", title: "ادفع بالتي هي أحسن فإذا الذي بينك وبينه عداوة كأنه ولي حميم" },
    { id: "dua-guided-33", mode: "dua", category: "guided", prophet: "", surah: 5, ayah: 35, ref: "المائدة: 35", title: "اتقاء الله وابتغاء الوسيلة إليه والجهاد في سبيله لعلهم يفلحون" },
    { id: "dua-guided-34", mode: "dua", category: "guided", prophet: "", surah: 7, ayah: 55, ref: "الأعراف: 55 - 56", title: "ادعوا ربكم تضرعاً وخفية إنه لا يحب المعتدين ولا تفسدوا في الأرض بعد إصلاحها" },
    { id: "dua-guided-37", mode: "dua", category: "guided", prophet: "", surah: 22, ayah: 77, ref: "الحج: 77 - 78", title: "اركعوا واسجدوا واعبدوا ربكم وافعلوا الخير لعلكم تفلحون وجاهدوا في الله حق جهاده" },
    { id: "dua-guided-39", mode: "dua", category: "guided", prophet: "", surah: 39, ayah: 53, ref: "الزمر: 53", title: "قل يا عبادي الذين أسرفوا على أنفسهم لا تقنطوا من رحمة الله إن الله يغفر الذنوب جميعاً" },
    { id: "dua-guided-40", mode: "dua", category: "guided", prophet: "", surah: 40, ayah: 60, ref: "غافر: 60", title: "وقال ربكم ادعوني أستجب لكم إن الذين يستكبرون عن عبادتي سيدخلون جهنم داخرين" },
    { id: "dua-guided-27", mode: "dua", category: "guided", prophet: "", surah: 62, ayah: 10, ref: "الجمعة: 10", title: "الانتشار في الأرض وابتغاء فضل الله وذكر الله كثيراً لعلهم يفلحون" },
    { id: "dua-guided-28", mode: "dua", category: "guided", prophet: "", surah: 87, ayah: 14, ref: "الأعلى: 14 - 15", title: "الفلاح لمن تزكى وذكر اسم ربه فصلى" },
    { id: "dua-guided-29", mode: "dua", category: "guided", prophet: "", surah: 2, ayah: 45, ref: "البقرة: 45", title: "الاستعانة بالصبر والصلاة وإنها لكبيرة إلا على الخاشعين" },
    { id: "dua-guided-30", mode: "dua", category: "guided", prophet: "", surah: 2, ayah: 153, ref: "البقرة: 153", title: "الاستعانة بالصبر والصلاة إن الله مع الصابرين" },
    { id: "dua-guided-32", mode: "dua", category: "guided", prophet: "", surah: 4, ayah: 1, ref: "النساء: 1", title: "تقوى الرب الذي خلقكم من نفس واحدة واتقاء الأرحام إن الله كان عليكم رقيباً" },
    { id: "dua-guided-26", mode: "dua", category: "guided", prophet: "", surah: 76, ayah: 25, ref: "الإنسان: 25 - 26", title: "ذكر اسم الرب بكرة وأصيلاً والسجود والتسبيح طويلاً" },
    { id: "dua-guided-23", mode: "dua", category: "guided", prophet: "", surah: 51, ayah: 50, ref: "الذاريات: 50", title: "الفرار إلى الله فإني لكم منه نذير مبين" },
    { id: "dua-guided-24", mode: "dua", category: "guided", prophet: "", surah: 73, ayah: 8, ref: "المزمل: 8 - 9", title: "ذكر اسم الرب والتبتل إليه تبتيلاً" },
    { id: "dua-guided-22", mode: "dua", category: "guided", prophet: "", surah: 57, ayah: 12, ref: "الحديد: 12", title: "دعاء المؤمنين بإتمام نورهم والمغفرة لهم" },
    { id: "dua-guided-20", mode: "dua", category: "guided", prophet: "", surah: 33, ayah: 70, ref: "الأحزاب: 70 - 71", title: "تقوى الله وقول القول السديد لإصلاح الأعمال وغفران الذنوب" },
    { id: "dua-guided-16", mode: "dua", category: "guided", prophet: "", surah: 2, ayah: 197, ref: "البقرة: 197", title: "التزود للحج والتقوى وخشية الله" },
    { id: "dua-guided-18", mode: "dua", category: "guided", prophet: "", surah: 16, ayah: 125, ref: "النحل: 125", title: "الدعوة إلى سبيل ربك بالحكمة والموعظة الحسنة" },
    { id: "dua-guided-13", mode: "dua", category: "guided", prophet: "", surah: 2, ayah: 152, ref: "البقرة: 152", title: "ذكر الله وشكره وعدم كفرانه" },
    { id: "dua-guided-14", mode: "dua", category: "guided", prophet: "", surah: 3, ayah: 26, ref: "آل عمران: 26 - 27", title: "تفويض الملك والعز والرزق بيد الله وحده" },
    { id: "dua-guided-15", mode: "dua", category: "guided", prophet: "", surah: 6, ayah: 162, ref: "الأنعام: 162 - 163", title: "إخلاص الصلاة والنسك والمحيا والممات لله رب العالمين" },
    { id: "dua-guided-10", mode: "dua", category: "guided", prophet: "", surah: 2, ayah: 186, ref: "البقرة: 186", title: "قرب الله وإجابة دعوة الداعي إذا دعاه" },
    { id: "dua-guided-11", mode: "dua", category: "guided", prophet: "", surah: 3, ayah: 173, ref: "آل عمران: 173", title: "حسبنا الله ونعم الوكيل عند اجتماع الناس أو التهديد" },
    { id: "dua-guided-12", mode: "dua", category: "guided", prophet: "", surah: 9, ayah: 129, ref: "التوبة: 129", title: "حسبي الله لا إله إلا هو عليه توكلت وهو رب العرش العظيم" },
    { id: "dua-guided-1", mode: "dua", category: "guided", prophet: "", surah: 1, ayah: 6, ref: "الفاتحة: 6 - 7", title: "طلب الهداية إلى الصراط المستقيم" },
    { id: "dua-guided-5", mode: "dua", category: "guided", prophet: "", surah: 2, ayah: 126, ref: "البقرة: 126", title: "الدعاء بجعل البلد آمناً ورزق أهله من الثمرات" },
    { id: "dua-guided-2", mode: "dua", category: "guided", prophet: "", surah: 17, ayah: 24, ref: "الإسراء: 24", title: "الدعاء للوالدين بالرحمة" },
    { id: "dua-guided-3", mode: "dua", category: "guided", prophet: "", surah: 17, ayah: 80, ref: "الإسراء: 80", title: "الدعاء بمدخل الصدق ومخرج الصدق والسلطان النصير" },
    { id: "dua-guided-4", mode: "dua", category: "guided", prophet: "", surah: 23, ayah: 29, ref: "المؤمنون: 29", title: "الدعاء بالمنزل المبارك" },
    { id: "dua-guided-6", mode: "dua", category: "guided", prophet: "", surah: 23, ayah: 93, ref: "المؤمنون: 93 - 94", title: "الدعاء بعدم جعل العبد في القوم الظالمين أو إراءة ما يوعدون" },
    { id: "dua-guided-7", mode: "dua", category: "guided", prophet: "", surah: 28, ayah: 21, ref: "القصص: 21", title: "الدعاء بالنجاة من القوم الظالمين" },
    { id: "dua-guided-8", mode: "dua", category: "guided", prophet: "", surah: 40, ayah: 7, ref: "غافر: 7 - 9", title: "دعاء حملة العرش للمؤمنين بالمغفرة والرحمة ووقاية السيئات والجنات" },
    { id: "dua-guided-9", mode: "dua", category: "guided", prophet: "", surah: 66, ayah: 8, ref: "التحريم: 8", title: "الدعاء بالتوبة النصوح وتكفير السيئات وإدخال الجنات وإتمام النور" },

    // ==================== التعاويذ والاستعاذات: الأنبياء ====================
    { id: "taawudh-muhammad-2", mode: "taawudh", category: "prophets", prophet: "محمد ﷺ", surah: 15, ayah: 97, ref: "الحجر: 97 - 99", title: "ولقد نعلم أنك يضيق صدرك بما يقولون فسبح بحمد ربك وكن من الساجدين واعبد ربك حتى يأتيك اليقين" },
    { id: "taawudh-muhammad-3", mode: "taawudh", category: "prophets", prophet: "محمد ﷺ", surah: 26, ayah: 217, ref: "الشعراء: 217 - 220", title: "وتوكل على العزيز الرحيم الذي يراك حين تقوم وتقلبك في الساجدين إنه هو السميع العليم" },
    { id: "taawudh-ibrahim-1", mode: "taawudh", category: "prophets", prophet: "إبراهيم عليه السلام", surah: 14, ayah: 35, ref: "إبراهيم: 35", title: "دعاء إبراهيم بتجنيبه وبنيه عبادة الأصنام" },
    { id: "taawudh-musa-4", mode: "taawudh", category: "prophets", prophet: "موسى عليه السلام", surah: 28, ayah: 33, ref: "القصص: 33", title: "تخوف موسى من قتل نفس فيهم واللجوء إلى الله" },
    { id: "taawudh-nuh-1", mode: "taawudh", category: "prophets", prophet: "نوح عليه السلام", surah: 11, ayah: 47, ref: "هود: 47", title: "استعاذة نوح بالله من سؤال ما ليس به علم" },
    { id: "taawudh-yusuf-1", mode: "taawudh", category: "prophets", prophet: "يوسف عليه السلام", surah: 12, ayah: 23, ref: "يوسف: 23", title: "استعاذة يوسف بالله عند الفتنة والمعصية" },
    { id: "taawudh-yusuf-2", mode: "taawudh", category: "prophets", prophet: "يوسف عليه السلام", surah: 12, ayah: 79, ref: "يوسف: 79", title: "استعاذة يوسف بالله من الظلم وأخذ البريء" },
    { id: "taawudh-musa-1", mode: "taawudh", category: "prophets", prophet: "موسى عليه السلام", surah: 2, ayah: 67, ref: "البقرة: 67", title: "استعاذة موسى بالله من أن يكون من الجاهلين" },
    { id: "taawudh-musa-2", mode: "taawudh", category: "prophets", prophet: "موسى عليه السلام", surah: 40, ayah: 27, ref: "غافر: 27", title: "استعاذة موسى بربه من كل متكبر لا يؤمن بيوم الحساب" },
    { id: "taawudh-musa-3", mode: "taawudh", category: "prophets", prophet: "موسى عليه السلام", surah: 44, ayah: 20, ref: "الدخان: 20", title: "استعاذة موسى بربه من أذى قومه ورجمهم" },
    { id: "taawudh-maryam-1", mode: "taawudh", category: "prophets", prophet: "مريم عليها السلام", surah: 19, ayah: 18, ref: "مريم: 18", title: "استعاذة مريم بالرحمن عند تمثّل الملك لها" },
    { id: "taawudh-muhammad-1", mode: "taawudh", category: "prophets", prophet: "محمد ﷺ", surah: 23, ayah: 97, ref: "المؤمنون: 97 - 98", title: "استعاذة النبي ﷺ من همزات الشياطين وحضورهم" },

    // ==================== التعاويذ والاستعاذات: المؤمنون ====================
    { id: "taawudh-believers-3", mode: "taawudh", category: "believers", prophet: "", surah: 66, ayah: 11, ref: "التحريم: 11", title: "دعاء امرأة فرعون بالنجاة من فرعون وعمله والقوم الظالمين" },
    { id: "taawudh-believers-1", mode: "taawudh", category: "believers", prophet: "", surah: 3, ayah: 36, ref: "آل عمران: 36", title: "إعاذة امرأة عمران لمريم وذريتها بالله من الشيطان الرجيم" },
    { id: "taawudh-believers-2", mode: "taawudh", category: "believers", prophet: "", surah: 2, ayah: 286, ref: "البقرة: 286", title: "استعاذة المؤمنين من المؤاخذة على النسيان أو الخطأ وتحميل ما لا طاقة به" },

    // ==================== التعاويذ والاستعاذات: ما أمر الله به أو أرشد إليه ====================
    { id: "taawudh-guided-72", mode: "taawudh", category: "guided", prophet: "", surah: 73, ayah: 1, ref: "المزمل: 1 - 10", title: "يا أيها المزمل قم الليل إلا قليلاً نصفه أو انقص منه قليلاً" },
    { id: "taawudh-guided-65", mode: "taawudh", category: "guided", prophet: "", surah: 60, ayah: 1, ref: "الممتحنة: 1 - 6", title: "يا أيها الذين آمنوا لا تتخذوا عدوي وعدوكم أولياء تلقون إليهم بالمودة" },
    { id: "taawudh-guided-59", mode: "taawudh", category: "guided", prophet: "", surah: 74, ayah: 1, ref: "المدثر: 1 - 7", title: "يا أيها المدثر قم فأنذر وربك فكبر" },
    { id: "taawudh-guided-55", mode: "taawudh", category: "guided", prophet: "", surah: 70, ayah: 1, ref: "المعارج: 1 - 5", title: "سأل سائل بعذاب واقع للكافرين ليس له دافع فاصبر صبراً جميلاً" },
    { id: "taawudh-guided-41", mode: "taawudh", category: "guided", prophet: "", surah: 109, ayah: 1, ref: "الكافرون: 1 - 6", title: "قل يا أيها الكافرون لا أعبد ما تعبدون لكم دينكم ولي دين" },
    { id: "taawudh-guided-42", mode: "taawudh", category: "guided", prophet: "", surah: 87, ayah: 1, ref: "الأعلى: 1 - 7", title: "سبح اسم ربك الأعلى الذي خلق فسوى والذي قدر فهدى" },
    { id: "taawudh-guided-38", mode: "taawudh", category: "guided", prophet: "", surah: 106, ayah: 1, ref: "قريش: 1 - 4", title: "لإيلاف قريش فليعبدوا رب هذا البيت الذي أطعمهم من جوع وآمنهم من خوف" },
    { id: "taawudh-guided-40", mode: "taawudh", category: "guided", prophet: "", surah: 108, ayah: 1, ref: "الكوثر: 1 - 3", title: "إنا أعطيناك الكوثر فصل لربك وانحر إن شانئك هو الأبتر" },
    { id: "taawudh-guided-28", mode: "taawudh", category: "guided", prophet: "", surah: 94, ayah: 1, ref: "الشرح: 1 - 8", title: "ألم نشرح لك صدرك ووضعنا عنك وزرك فإن مع العسر يسراً" },
    { id: "taawudh-guided-10", mode: "taawudh", category: "guided", prophet: "", surah: 110, ayah: 1, ref: "النصر: 1 - 3", title: "التسبيح بحمد الرب والاستغفار فإنه كان تواباً" },
    { id: "taawudh-guided-8", mode: "taawudh", category: "guided", prophet: "", surah: 23, ayah: 98, ref: "المؤمنون: 98", title: "الاستعاذة بالله من حضور الشياطين" },
    { id: "taawudh-guided-kursi-1", mode: "taawudh", category: "guided", prophet: "", surah: 2, ayah: 255, ref: "البقرة: 255", title: "التحصين بآية الكرسي: حرز وحفظ من الشيطان عند النوم ودبر الصلوات" },
    { id: "taawudh-guided-baqarah-end-1", mode: "taawudh", category: "guided", prophet: "", surah: 2, ayah: 285, ref: "البقرة: 285 - 286", title: "خواتيم سورة البقرة: كفاية من قرأهما في ليلة" },
    { id: "taawudh-guided-1", mode: "taawudh", category: "guided", prophet: "", surah: 7, ayah: 200, ref: "الأعراف: 200", title: "الأمر بالاستعاذة بالله عند نزغ الشيطان" },
    { id: "taawudh-guided-2", mode: "taawudh", category: "guided", prophet: "", surah: 16, ayah: 98, ref: "النحل: 98", title: "الأمر بالاستعاذة بالله من الشيطان الرجيم عند قراءة القرآن" },
    { id: "taawudh-guided-3", mode: "taawudh", category: "guided", prophet: "", surah: 40, ayah: 56, ref: "غافر: 56", title: "الأمر بالاستعاذة بالله من أهل الكبر والجدال في آيات الله" },
    { id: "taawudh-guided-4", mode: "taawudh", category: "guided", prophet: "", surah: 41, ayah: 36, ref: "فصلت: 36", title: "الأمر بالاستعاذة بالله عند نزغ الشيطان في الدعوة والمعاملة" },
    { id: "taawudh-guided-ikhlas-1", mode: "taawudh", category: "guided", prophet: "", surah: 112, ayah: 1, ref: "الإخلاص: 1 - 4", title: "سورة الإخلاص: تعدل ثلث القرآن وتُقرأ مع المعوذتين للتحصين" },
    { id: "taawudh-guided-5", mode: "taawudh", category: "guided", prophet: "", surah: 113, ayah: 1, ref: "الفلق: 1 - 5", title: "المعوذة الأولى: الاستعاذة برب الفلق من شرور المخلوقات والغاسق والنفاثات والحاسد" },
    { id: "taawudh-guided-6", mode: "taawudh", category: "guided", prophet: "", surah: 114, ayah: 1, ref: "الناس: 1 - 6", title: "المعوذة الثانية: الاستعاذة برب الناس من شر الوسواس الخناس" }
];

  // ==================== قاموس أسماء الأقسام لتوضيح مكان التكرار ====================
  const CATEGORY_LABELS = {
    prophets: "الأنبياء",
    believers: "المؤمنون",
    guided: "ما أمر الله به أو أرشد إليه"
  };

  function getCategoryLabel(cat) {
    const val = String(cat || "").trim();
    return CATEGORY_LABELS[val] ? `${CATEGORY_LABELS[val]} (${val})` : (val || "غير محدد");
  }

  // === بداية فحص منع التكرار حسب المود ورقم السورة ورقم الآية ===
  function validateUniqueSurahAyah(items, options = {}) {
    const strictAcrossAllModes = Boolean(options.strictAcrossAllModes);
    const seen = new Map();
    const duplicates = [];

    (items || []).forEach((item, index) => {
      const surahNum = Number(item.surah);
      const ayahNum = Number(item.ayah);
      const modeVal = String(item.mode || "");
      const catLabel = getCategoryLabel(item.category);

      if (!surahNum || !ayahNum) {
        duplicates.push({
          index,
          reason: "بيانات السورة أو الآية غير مكتملة",
          id: item.id || "(بدون id)",
          category: catLabel,
          surah: item.surah,
          ayah: item.ayah,
          title: item.title || ""
        });
        return;
      }

      const key = strictAcrossAllModes
        ? `${surahNum}:${ayahNum}`
        : `${modeVal}:${surahNum}:${ayahNum}`;

      if (seen.has(key)) {
        const first = seen.get(key);
        const firstCatLabel = getCategoryLabel(first.category);
        duplicates.push({
          index,
          key,
          surah: surahNum,
          ayah: ayahNum,
          mode: modeVal,
          firstId: first.id,
          duplicateId: item.id,
          firstCategory: firstCatLabel,
          duplicateCategory: catLabel,
          firstTitle: first.title,
          duplicateTitle: item.title
        });
      } else {
        seen.set(key, item);
      }
    });

    if (duplicates.length > 0) {
      console.groupCollapsed(`⚠️ تنبيه: يوجد ${duplicates.length} تكرار في (السورة:الآية) داخل DATA`);
      duplicates.forEach(dup => {
        console.error(
          `مكرر [${dup.key || `${dup.surah}:${dup.ayah}`}] -> العنصر الجديد (${dup.duplicateId}: "${dup.duplicateTitle}") يطابق العنصر السابق (${dup.firstId}: "${dup.firstTitle}")`
        );
      });
      console.table(duplicates);
      console.groupEnd();
    } else {
      console.log("✅ فحص التكرار (السورة:الآية): لا يوجد أي تكرار في DATA.");
    }

    return duplicates;
  }

  const duplicateSurahAyahList = validateUniqueSurahAyah(DATA, { strictAcrossAllModes: false });
  if (
    duplicateSurahAyahList.length > 0 &&
    (location.hostname === "127.0.0.1" || location.hostname === "localhost")
  ) {
    const warnBanner = document.createElement("div");
    warnBanner.style.cssText =
      "position:fixed;bottom:14px;right:14px;z-index:200000;max-width:460px;background:#450a0a;color:#fecaca;border:1px solid #f87171;border-radius:12px;padding:10px 14px;font-size:12px;font-weight:700;box-shadow:0 12px 30px rgba(0,0,0,0.5);";
    warnBanner.textContent = `⚠️ تنبيه محلي: يوجد ${duplicateSurahAyahList.length} تكرار في (السورة:الآية) داخل DATA. راجع Console قبل الرفع.`;
    document.body.appendChild(warnBanner);
  }
  // === نهاية فحص منع التكرار ===

  const state = {
    mode: "dua",
    category: "all",
    prophet: "الكل",
    search: "",
    lastReturnContext: null
  };

  const verseCache = new Map();
  const failedVerseKeys = new Set();
  const FALLBACK_VERSES = {};
  let bulkCachePromise = null;

  function getFromMushafCache(key) {
    if (window.__mushafAyahsMap && window.__mushafAyahsMap.has(key)) {
      return window.__mushafAyahsMap.get(key) || "";
    }
    try {
      const stored = {};
      if (stored && stored[key]) {
        window.__mushafAyahsMap = window.__mushafAyahsMap || new Map();
        window.__mushafAyahsMap.set(key, stored[key]);
        return stored[key];
      }
    } catch (_) {}
    return "";
  }

  function warmUpMushafCacheInBackground() {
    if (bulkCachePromise) return bulkCachePromise;

    window.__mushafAyahsMap = window.__mushafAyahsMap || new Map();
    let storedAyahs = {};
    try {
      storedAyahs = {};
    } catch (_) {
      storedAyahs = {};
    }

    const neededSurahs = Array.from(
      new Set(
        DATA.map(item => Number(item.surah)).filter(sNum => {
          if (!sNum) return false;
          const sampleItem = DATA.find(x => Number(x.surah) === sNum);
          const key = `${sNum}:${Number(sampleItem ? sampleItem.ayah : 1)}`;
          return !getFromMushafCache(key);
        })
      )
    );

    if (neededSurahs.length === 0) {
      bulkCachePromise = Promise.resolve(false);
      return bulkCachePromise;
    }

    bulkCachePromise = Promise.all(
      neededSurahs.map(sNum =>
        fetch(`https://api.alquran.cloud/v1/surah/${sNum}/quran-uthmani`)
          .then(res => (res && res.ok ? res.json() : null))
          .then(data => {
            if (!data || data.code !== 200 || !data.data || !Array.isArray(data.data.ayahs)) {
              return 0;
            }
            let addedForSurah = 0;
            data.data.ayahs.forEach(a => {
              let cleanText = String(a.text || "");
              if (sNum != 1 && sNum != 9 && Number(a.numberInSurah) === 1) {
                cleanText = cleanText
                  .replace(/^\s*ب[\u064b-\u065f\u0670\u0640\u06d6-\u06ed]*س[\u064b-\u065f\u0670\u0640\u06d6-\u06ed]*م[\u064b-\u065f\u0670\u0640\u06d6-\u06ed]*\s+(?:\S+\s+){2}\S+\s*/u, "")
                  .trimStart();
              }
              const key = `${sNum}:${Number(a.numberInSurah)}`;
              const trimmed = cleanText.trim();
              if (trimmed) {
                if (!window.__mushafAyahsMap.has(key)) {
                  window.__mushafAyahsMap.set(key, trimmed);
                  addedForSurah++;
                }
                if (!storedAyahs[key]) {
                  storedAyahs[key] = trimmed;
                }
              }
            });
            return addedForSurah;
          })
          .catch(() => 0)
      )
    )
      .then(counts => {
        const totalAdded = counts.reduce((acc, n) => acc + n, 0);
        if (totalAdded > 0) {
          try {
            if (typeof window.__persistMushafBulkMapAsync === "function") { window.__persistMushafBulkMapAsync(window.__mushafAyahsMap); }
          } catch (_) {}
        }
        return totalAdded > 0;
      })
      .catch(() => false);

    return bulkCachePromise;
  }

  const _inFlightVersePromises = new Map();
  const _verseQueue = [];
  let _activeVerseFetches = 0;
  const _MAX_CONCURRENT_VERSES = 3;

  function _enqueueVerseFetch(fn) {
    return new Promise((resolve, reject) => {
      const run = () => {
        _activeVerseFetches++;
        Promise.resolve()
          .then(fn)
          .then(resolve, reject)
          .finally(() => {
            _activeVerseFetches--;
            const next = _verseQueue.shift();
            if (next) next();
          });
      };

      if (_activeVerseFetches < _MAX_CONCURRENT_VERSES) {
        run();
      } else {
        _verseQueue.push(run);
      }
    });
  }

  function _fetchSingleVerseWithRetry(url, retries = 1) {
    return fetch(url)
      .then(res => (res && res.ok ? res.json() : null))
      .then(data => {
        const text =
          data && data.code === 200 && data.data && data.data.text
            ? String(data.data.text).trim()
            : "";
        if (!text) throw new Error("Empty verse text");
        return text;
      })
      .catch(err => {
        if (retries > 0) {
          return new Promise(r => setTimeout(r, 400)).then(() =>
            _fetchSingleVerseWithRetry(url, retries - 1)
          );
        }
        throw err;
      });
  }

  function fetchQuranVerseFromApi(surah, ayah) {
    const key = `${Number(surah)}:${Number(ayah)}`;
    const fromMushaf = getFromMushafCache(key);
    if (fromMushaf) {
      verseCache.set(key, fromMushaf);
      return Promise.resolve(fromMushaf);
    }
    if (verseCache.has(key)) {
      return Promise.resolve(verseCache.get(key));
    }
    if (failedVerseKeys.has(key)) {
      return Promise.resolve(FALLBACK_VERSES[key] || "");
    }
    if (_inFlightVersePromises.has(key)) {
      return _inFlightVersePromises.get(key);
    }

    const promise = warmUpMushafCacheInBackground()
      .then(() => {
        const afterWarmup = getFromMushafCache(key);
        if (afterWarmup) {
          verseCache.set(key, afterWarmup);
          return afterWarmup;
        }

        const url = `https://api.alquran.cloud/v1/ayah/${key}/quran-uthmani`;
        return _enqueueVerseFetch(() => _fetchSingleVerseWithRetry(url, 1))
          .then(text => {
            verseCache.set(key, text);
            return text;
          })
          .catch(() => {
            failedVerseKeys.add(key);
            return FALLBACK_VERSES[key] || "";
          });
      })
      .finally(() => {
        _inFlightVersePromises.delete(key);
      });

    _inFlightVersePromises.set(key, promise);
    return promise;
  }

  function getQuranVerseText(surah, ayah) {
    const key = `${Number(surah)}:${Number(ayah)}`;
    const fromMushaf = getFromMushafCache(key);
    if (fromMushaf) {
      verseCache.set(key, fromMushaf);
      return fromMushaf;
    }
    if (verseCache.has(key)) {
      return verseCache.get(key);
    }
    return FALLBACK_VERSES[key] || "";
  }

  function ensureModal() {
    let modal = document.getElementById("quranDuaTaawudhModal");
    if (modal) return modal;

    modal = document.createElement("div");
    modal.id = "quranDuaTaawudhModal";
    modal.style.cssText = "position:fixed;inset:0;z-index:100005;display:none;align-items:center;justify-content:center;background:rgba(2,6,23,0.86);backdrop-filter:blur(6px);padding:12px;";
    modal.dir = "rtl";

    modal.innerHTML = `
      <div id="quranDuaTaawudhCard" style="width:100%;max-width:960px;max-height:92vh;display:flex;flex-direction:column;border-radius:18px;border:1px solid rgba(148,163,184,0.25);background:#0f172a;color:#f8fafc;overflow:hidden;box-shadow:0 24px 60px rgba(0,0,0,0.65);">
        <div id="jdtHeader" style="position:relative;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;padding:14px 16px;padding-left:52px;border-bottom:1px solid #1e293b;background:#020617;">
          <button type="button" id="jdtCloseBtn" title="إغلاق" aria-label="إغلاق" style="position:absolute;top:12px;left:12px;width:32px;height:32px;display:inline-flex;align-items:center;justify-content:center;border-radius:10px;font-size:15px;font-weight:900;line-height:1;cursor:pointer;border:1px solid rgba(239,68,68,0.75);background:rgba(153,27,27,0.35);color:#fca5a5;">✕</button>
          <div style="display:flex;align-items:center;gap:8px;min-width:0;flex:1 1 220px;">
            <span id="jdtHeaderIcon" style="font-size:20px;flex-shrink:0;">🌿</span>
            <div style="min-width:0;">
              <h3 id="jdtHeaderTitle" style="margin:0;font-size:16px;font-weight:800;color:#fcd34d;">دَعْوَةَ الدَّاعِ إِذَا دَعَانِ</h3>
              <p id="jdtHeaderSub" style="margin:2px 0 0;font-size:11px;color:#94a3b8;">فهرس الأدعية القرآنية المرتبة مع الانتقال المباشر إلى الآية في المصحف</p>
            </div>
          </div>
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
            <button type="button" id="jdtSwitchDua" style="padding:6px 12px;border-radius:10px;font-size:12px;font-weight:800;cursor:pointer;border:1px solid rgba(16,185,129,0.6);background:rgba(6,78,59,0.45);color:#fcd34d;box-shadow:0 0 12px rgba(16,185,129,0.35);transition:transform .2s ease,box-shadow .2s ease;">🌿 دَعْوَةَ الدَّاعِ إِذَا دَعَانِ</button>
            <button type="button" id="jdtSwitchTaawudh" class="shrink-0 inline-flex items-center justify-center px-3 py-1.5 text-xs font-extrabold rounded-xl border border-rose-500/60 bg-rose-950/45 text-rose-300 animate-pulse-rose hover:bg-rose-900/50 transition-colors cursor-pointer">🛡️ فَاسْتَعِذْ بِاللَّهِ</button>
          </div>
        </div>
        <div style="padding:10px 16px;border-bottom:1px solid #1e293b;background:#0b1220;display:flex;flex-direction:column;gap:8px;">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
            <div id="jdtCategoryTabs" style="display:flex;flex-wrap:wrap;gap:6px;">
              <button type="button" data-cat="all" class="jdt-cat-btn" style="padding:5px 11px;border-radius:9px;font-size:12px;font-weight:700;cursor:pointer;">الكل</button>
              <button type="button" data-cat="prophets" class="jdt-cat-btn" style="padding:5px 11px;border-radius:9px;font-size:12px;font-weight:700;cursor:pointer;">الأنبياء</button>
              <button type="button" data-cat="believers" class="jdt-cat-btn" style="padding:5px 11px;border-radius:9px;font-size:12px;font-weight:700;cursor:pointer;">المؤمنون</button>
              <button type="button" data-cat="guided" class="jdt-cat-btn" style="padding:5px 11px;border-radius:9px;font-size:12px;font-weight:700;cursor:pointer;">ما أمر الله به أو أرشد إليه</button>
            </div>
            <input type="text" id="jdtSearchInput" placeholder="ابحث باسم النبي أو الموضوع أو السورة..." style="flex:1;min-width:200px;max-width:300px;background:#020617;border:1px solid #334155;border-radius:10px;padding:6px 10px;font-size:12px;color:#f8fafc;outline:none;" aria-label="بحث في جدول المتابعة">
          </div>
          <div id="jdtProphetsBar" style="display:flex;flex-wrap:wrap;gap:5px;align-items:center;"></div>
          <div id="jdtCountLine" style="font-size:11px;color:#94a3b8;"></div>
        </div>
        <div id="jdtList" style="flex:1;overflow-y:auto;padding:14px 16px;display:flex;flex-direction:column;gap:10px;"></div>
      </div>
    `;

    document.body.appendChild(modal);

    modal.addEventListener("click", function (e) {
      if (e.target === modal) closeModal();
    });

    document.getElementById("jdtCloseBtn").addEventListener("click", closeModal);
    document.getElementById("jdtSwitchDua").addEventListener("click", function () {
      state.mode = "dua";
      state.category = "all";
      state.prophet = "الكل";
      render();
    });
    document.getElementById("jdtSwitchTaawudh").addEventListener("click", function () {
      state.mode = "taawudh";
      state.category = "all";
      state.prophet = "الكل";
      render();
    });

    modal.querySelectorAll(".jdt-cat-btn").forEach(btn => {
      btn.addEventListener("click", function () {
        state.category = this.getAttribute("data-cat") || "all";
        if (state.category !== "prophets" && state.category !== "all") {
          state.prophet = "الكل";
        }
        render();
      });
    });

    document.getElementById("jdtSearchInput").addEventListener("input", function () {
      state.search = this.value || "";
      render();
    });

    if (!window._jdtResizeBound) {
      window._jdtResizeBound = true;
      window.addEventListener("resize", function () {
        const m = document.getElementById("quranDuaTaawudhModal");
        if (m && m.style.display !== "none" && typeof render === "function") {
          render();
        }
      });
    }

    return modal;
  }

  function findSearchRowTarget() {
    const quranModal = document.getElementById("quranModal");
    if (!quranModal) return null;

    const searchInput =
      quranModal.querySelector('input[placeholder*="ابحث"]') ||
      quranModal.querySelector('input[type="search"]') ||
      quranModal.querySelector('input[type="text"]');

    if (searchInput && searchInput.parentElement) {
      const parent = searchInput.parentElement;
      const computed = window.getComputedStyle(parent);
      if (computed.display !== "flex") {
        parent.style.display = "flex";
        parent.style.flexWrap = "wrap";
        parent.style.alignItems = "center";
        parent.style.gap = "8px";
      }
      return { parent: parent, anchor: searchInput };
    }

    const allBtns = Array.from(quranModal.querySelectorAll("button"));
    const searchBtn = allBtns.find(b => (b.textContent || "").trim() === "ابحث");
    if (searchBtn && searchBtn.parentElement) {
      return { parent: searchBtn.parentElement, anchor: searchBtn };
    }

    return null;
  }

  function updateReturnButtonInMushaf() {
    let btn = document.getElementById("btnReturnFromDuaTaawudh");
    const ctx = state.lastReturnContext;

    const oldRow = document.getElementById("jdtReturnActionRow");
    if (oldRow && oldRow.parentElement) {
      oldRow.parentElement.removeChild(oldRow);
    }

    if (!ctx) {
      if (btn) btn.style.display = "none";
      return;
    }

    if (!btn) {
      btn = document.createElement("button");
      btn.type = "button";
      btn.id = "btnReturnFromDuaTaawudh";
      btn.innerHTML = `<span id="returnFromDuaTaawudhIcon"></span><span id="returnFromDuaTaawudhLabel"></span>`;
      btn.addEventListener("click", function (ev) {
        ev.preventDefault();
        ev.stopPropagation();
        returnFromQuran();
      });
    }

    const target = findSearchRowTarget();
    if (target && target.parent && target.parent.parentElement) {
      if (btn.previousElementSibling !== target.parent) {
        target.parent.insertAdjacentElement("afterend", btn);
      }
    } else if (target && target.parent) {
      if (btn.parentElement !== target.parent) {
        target.parent.appendChild(btn);
      }
    } else if (!btn.parentElement) {
      document.body.appendChild(btn);
    }

    btn.classList.remove("hidden");
    const iconEl = document.getElementById("returnFromDuaTaawudhIcon");
    const labelEl = document.getElementById("returnFromDuaTaawudhLabel");
    const isMobile = window.innerWidth < 640;

    if (ctx.mode === "taawudh") {
      if (iconEl) iconEl.textContent = "🛡️";
      if (labelEl) labelEl.textContent = "فَاسْتَعِذْ بِاللَّهِ";
      btn.style.cssText = `display:flex;align-items:center;justify-content:center;${isMobile ? "width:100%;margin-top:8px;" : "width:auto;margin-top:8px;align-self:center;"}max-width:100%;box-sizing:border-box;padding:7px 14px;border-radius:10px;font-size:12px;font-weight:800;gap:6px;white-space:nowrap;cursor:pointer;z-index:50;border:1px solid rgba(244,63,94,0.75);background:rgba(136,19,55,0.85);color:#fda4af;`;
    } else {
      if (iconEl) iconEl.textContent = "🌿";
      if (labelEl) labelEl.textContent = "دَعْوَةَ الدَّاعِ إِذَا دَعَانِ";
      btn.style.cssText = `display:flex;align-items:center;justify-content:center;${isMobile ? "width:100%;margin-top:8px;" : "width:auto;margin-top:8px;align-self:center;"}max-width:100%;box-sizing:border-box;padding:7px 14px;border-radius:10px;font-size:12px;font-weight:800;gap:6px;white-space:nowrap;cursor:pointer;z-index:50;border:1px solid rgba(16,185,129,0.75);background:rgba(6,78,59,0.85);color:#fcd34d;`;
    }
  }

  function jumpToMushaf(item) {
    const listEl = document.getElementById("jdtList");
    state.lastReturnContext = {
      mode: state.mode,
      category: state.category,
      prophet: state.prophet,
      search: state.search,
      scrollTop: listEl ? listEl.scrollTop : 0,
      itemId: item.id
    };

    closeModal();
    updateReturnButtonInMushaf();

    const quranModal = document.getElementById("quranModal");
    if (quranModal && quranModal.classList.contains("hidden") && typeof toggleQuranModal === "function") {
      toggleQuranModal();
    }

    setTimeout(function () {
      if (typeof goToSearchResult === "function") {
        goToSearchResult(item.surah, item.ayah);
      }
    }, 80);
  }

  function returnFromQuran() {
    const ctx = state.lastReturnContext;
    const quranModal = document.getElementById("quranModal");
    if (quranModal && !quranModal.classList.contains("hidden") && typeof toggleQuranModal === "function") {
      toggleQuranModal();
    }

    state.lastReturnContext = null;
    updateReturnButtonInMushaf();

    if (ctx) {
      state.mode = ctx.mode;
      state.category = ctx.category;
      state.prophet = ctx.prophet;
      state.search = ctx.search;
      openJdtModal(ctx.mode, ctx);
    } else {
      openJdtModal(state.mode);
    }
  }

  function getCategoryLabel(cat) {
    if (cat === "prophets") return "الأنبياء";
    if (cat === "believers") return "المؤمنون";
    if (cat === "guided") return "ما أمر الله به أو أرشد إليه";
    return "الكل";
  }

  function render() {
    const modal = ensureModal();
    const isTaawudh = state.mode === "taawudh";

    const headerIcon = document.getElementById("jdtHeaderIcon");
    const headerTitle = document.getElementById("jdtHeaderTitle");
    const headerSub = document.getElementById("jdtHeaderSub");
    const swDua = document.getElementById("jdtSwitchDua");
    const swTaawudh = document.getElementById("jdtSwitchTaawudh");

    if (isTaawudh) {
      headerIcon.textContent = "🛡️";
      headerTitle.textContent = "فَاسْتَعِذْ بِاللَّهِ";
      headerTitle.style.color = "#fda4af";
      headerSub.textContent = "فهرس التعاويذ والاستعاذات القرآنية مع الانتقال المباشر إلى الآية في المصحف";
      swTaawudh.style.opacity = "1";
      swTaawudh.style.boxShadow = "0 0 0 2px rgba(244,63,94,0.45)";
      swDua.style.opacity = "0.65";
      swDua.style.boxShadow = "none";
    } else {
      headerIcon.textContent = "🌿";
      headerTitle.textContent = "دَعْوَةَ الدَّاعِ إِذَا دَعَانِ";
      headerTitle.style.color = "#fcd34d";
      headerSub.textContent = "فهرس الأدعية القرآنية المرتبة مع الانتقال المباشر إلى الآية في المصحف";
      swDua.style.opacity = "1";
      swDua.style.boxShadow = "0 0 0 2px rgba(16,185,129,0.45)";
      swTaawudh.style.opacity = "0.65";
      swTaawudh.style.boxShadow = "none";
    }

    modal.querySelectorAll(".jdt-cat-btn").forEach(btn => {
      const cat = btn.getAttribute("data-cat");
      const active = cat === state.category;
      btn.style.border = active
        ? (isTaawudh ? "1px solid rgba(244,63,94,0.75)" : "1px solid rgba(16,185,129,0.75)")
        : "1px solid #334155";
      btn.style.background = active
        ? (isTaawudh ? "rgba(136,19,55,0.45)" : "rgba(6,78,59,0.45)")
        : "#020617";
      btn.style.color = active
        ? (isTaawudh ? "#fda4af" : "#fcd34d")
        : "#cbd5e1";
    });

    const modeItems = DATA.filter(x => x.mode === state.mode);
    const prophets = ["الكل", ...Array.from(new Set(modeItems.filter(x => x.category === "prophets" && x.prophet).map(x => x.prophet)))];
    const prophetsBar = document.getElementById("jdtProphetsBar");

    if (state.category === "prophets" || state.category === "all") {
      prophetsBar.style.display = "flex";
      prophetsBar.innerHTML = "";

      if (window.innerWidth < 640) {
        const select = document.createElement("select");
        select.id = "jdtProphetSelectMobile";
        select.setAttribute("aria-label", "اختر النبي");
        select.style.cssText = `width:100%;padding:7px 10px;border-radius:10px;font-size:12px;font-weight:700;background:#020617;color:${isTaawudh ? "#fda4af" : "#fcd34d"};border:1px solid ${isTaawudh ? "rgba(244,63,94,0.65)" : "rgba(16,185,129,0.65)"};outline:none;`;

        prophets.forEach(pName => {
          const opt = document.createElement("option");
          opt.value = pName;
          opt.textContent = pName === "الكل" ? "الأنبياء: الكل" : pName;
          if (state.prophet === pName) opt.selected = true;
          select.appendChild(opt);
        });

        select.addEventListener("change", function () {
          state.prophet = this.value || "الكل";
          if (state.prophet !== "الكل") state.category = "prophets";
          render();
        });

        prophetsBar.appendChild(select);
      } else {
        const lbl = document.createElement("span");
        lbl.textContent = "الأنبياء:";
        lbl.style.cssText = "font-size:11px;font-weight:700;color:#94a3b8;margin-left:4px;";
        prophetsBar.appendChild(lbl);

        prophets.forEach(pName => {
          const pBtn = document.createElement("button");
          pBtn.type = "button";
          pBtn.textContent = pName;
          const active = state.prophet === pName;
          pBtn.style.cssText = `padding:3px 9px;border-radius:8px;font-size:11px;font-weight:700;cursor:pointer;border:1px solid ${active ? (isTaawudh ? "rgba(244,63,94,0.7)" : "rgba(16,185,129,0.7)") : "#1e293b"};background:${active ? (isTaawudh ? "rgba(136,19,55,0.4)" : "rgba(6,78,59,0.4)") : "#020617"};color:${active ? (isTaawudh ? "#fda4af" : "#fcd34d") : "#94a3b8"};`;
          pBtn.addEventListener("click", function () {
            state.prophet = pName;
            if (pName !== "الكل") state.category = "prophets";
            render();
          });
          prophetsBar.appendChild(pBtn);
        });
      }
    } else {
      prophetsBar.style.display = "none";
    }

    const q = state.search.trim().toLowerCase();
    const filtered = modeItems.filter(item => {
      if (state.category !== "all" && item.category !== state.category) return false;
      if (state.prophet !== "الكل" && item.prophet !== state.prophet) return false;
      if (!q) return true;
      const verseText = getQuranVerseText(item.surah, item.ayah);
      return [item.title, verseText, item.prophet, item.ref, getCategoryLabel(item.category)]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(q);
    });

    const countLine = document.getElementById("jdtCountLine");
    if (countLine) {
      countLine.textContent = `عدد المواضع: ${filtered.length} | القسم: ${getCategoryLabel(state.category)}${state.prophet !== "الكل" ? " — " + state.prophet : ""}`;
    }

    const listEl = document.getElementById("jdtList");
    listEl.innerHTML = "";

    if (filtered.length === 0) {
      const empty = document.createElement("div");
      empty.style.cssText = "padding:24px;text-align:center;border-radius:12px;border:1px solid #1e293b;background:#020617;color:#94a3b8;font-size:13px;";
      empty.textContent = "لا توجد مواضع مطابقة للتصفية الحالية.";
      listEl.appendChild(empty);
      return;
    }

    filtered.forEach((item, idx) => {
      const card = document.createElement("div");
      card.id = "jdt-card-" + item.id;
      card.style.cssText = `border-radius:14px;border:1px solid ${isTaawudh ? "rgba(244,63,94,0.28)" : "rgba(16,185,129,0.28)"};background:#020617;padding:14px 16px;display:flex;flex-direction:column;gap:10px;`;

      const top = document.createElement("div");
      top.style.cssText = "display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;";

      const title = document.createElement("div");
      title.style.cssText = `font-size:14px;font-weight:800;color:${isTaawudh ? "#fda4af" : "#fcd34d"};`;
      title.textContent = `${idx + 1}. ${item.title}`;

      const badge = document.createElement("span");
      badge.style.cssText = `padding:3px 9px;border-radius:8px;font-size:11px;font-weight:700;background:${isTaawudh ? "rgba(136,19,55,0.4)" : "rgba(6,78,59,0.4)"};color:${isTaawudh ? "#fecdd3" : "#6ee7b7"};`;
      badge.textContent = item.prophet ? `${item.prophet} • ${item.ref}` : `${getCategoryLabel(item.category)} • ${item.ref}`;

      top.appendChild(title);
      top.appendChild(badge);

      const verseBox = document.createElement("div");
      verseBox.className = "jdt-verse-box";
      verseBox.style.cssText = "border-radius:12px;border:1px solid #1e293b;background:rgba(15,23,42,0.75);padding:12px 14px;color:#f8fafc;word-break:break-word;min-height:52px;";

      const cachedVerse = getQuranVerseText(item.surah, item.ayah);
      if (cachedVerse) {
        verseBox.textContent = cachedVerse;
      } else {
        verseBox.textContent = `(${item.ref})`;
        fetchQuranVerseFromApi(item.surah, item.ayah).then(fetchedText => {
          if (fetchedText && verseBox.isConnected) {
            verseBox.textContent = fetchedText;
          }
        });
      }

      const footer = document.createElement("div");
      footer.style.cssText = "display:flex;align-items:center;justify-content:flex-end;gap:8px;padding-top:4px;";

      const goBtn = document.createElement("button");
      goBtn.type = "button";
      goBtn.style.cssText = `padding:6px 14px;border-radius:9px;font-size:12px;font-weight:800;cursor:pointer;border:1px solid ${isTaawudh ? "rgba(244,63,94,0.6)" : "rgba(16,185,129,0.6)"};background:${isTaawudh ? "rgba(136,19,55,0.45)" : "rgba(6,78,59,0.45)"};color:${isTaawudh ? "#fda4af" : "#fcd34d"};`;
      goBtn.textContent = "الانتقال إلى الآية ↗";
      goBtn.addEventListener("click", function (ev) {
        ev.stopPropagation();
        jumpToMushaf(item);
      });

      footer.appendChild(goBtn);

      card.appendChild(top);
      card.appendChild(verseBox);
      card.appendChild(footer);
      listEl.appendChild(card);
    });
  }

  function openJdtModal(mode, restoreCtx) {
    const modal = ensureModal();
    if (!restoreCtx) {
      state.mode = mode === "taawudh" ? "taawudh" : "dua";
      state.category = "all";
      state.prophet = "الكل";
      state.search = "";
    }
    const searchInput = document.getElementById("jdtSearchInput");
    if (searchInput) searchInput.value = state.search;

    render();
    modal.style.display = "flex";
    warmUpMushafCacheInBackground().then(updated => {
      if (updated && modal.style.display !== "none") {
        render();
      }
    });

    if (restoreCtx) {
      const listEl = document.getElementById("jdtList");
      if (listEl && typeof restoreCtx.scrollTop === "number") {
        listEl.scrollTop = restoreCtx.scrollTop;
      }
      if (restoreCtx.itemId) {
        const targetCard = document.getElementById("jdt-card-" + restoreCtx.itemId);
        if (targetCard) {
          targetCard.scrollIntoView({ block: "center", behavior: "smooth" });
          targetCard.style.boxShadow = "0 0 0 2px #fbbf24";
          setTimeout(() => { if (targetCard) targetCard.style.boxShadow = "none"; }, 1800);
        }
      }
    }
  }

  // ==================== أداة تنظيف التكرارات محلياً فقط ====================
  (function setupLocalDedupTool() {
    const isLocalHost =
      location.hostname === "127.0.0.1" || location.hostname === "localhost";

    if (!isLocalHost || typeof DATA === "undefined" || !Array.isArray(DATA)) {
      return;
    }

    function getUniqueDataItems(list) {
      const seen = new Set();
      const cleaned = [];
      const removed = [];

      for (const item of list) {
        const modeVal = String(item.mode || "");
        const surahNum = Number(item.surah);
        const ayahNum = Number(item.ayah);

        if (!surahNum || !ayahNum) {
          cleaned.push(item);
          continue;
        }

        const key = `${modeVal}:${surahNum}:${ayahNum}`;
        if (seen.has(key)) {
          removed.push({ id: item.id, key, title: item.title });
        } else {
          seen.add(key);
          cleaned.push(item);
        }
      }

      return { cleaned, removed };
    }

    function renderLocalDedupButton() {
      const { removed } = getUniqueDataItems(DATA);
      const existingBtn = document.getElementById("local-dedup-btn");

      if (removed.length === 0) {
        if (existingBtn) existingBtn.remove();
        return;
      }

      if (existingBtn) return;

      const btn = document.createElement("button");
      btn.id = "local-dedup-btn";
      btn.type = "button";
      btn.textContent = `تنظيف ${removed.length} تكرار ونسخ DATA`;
      Object.assign(btn.style, {
        position: "fixed",
        bottom: "52px",
        left: "14px",
        zIndex: "99999",
        padding: "8px 14px",
        borderRadius: "8px",
        border: "1px solid rgba(255,255,255,0.22)",
        background: "#b91c1c",
        color: "#fff",
        fontSize: "12px",
        fontWeight: "700",
        cursor: "pointer",
        boxShadow: "0 6px 18px rgba(0,0,0,0.45)"
      });

      btn.addEventListener("click", async () => {
        const { cleaned, removed: currentRemoved } = getUniqueDataItems(DATA);
        const formattedOutput =
          "const DATA = [\n" +
          cleaned.map((obj) => "  " + JSON.stringify(obj)).join(",\n") +
          "\n];";

        try {
          await navigator.clipboard.writeText(formattedOutput);
          console.info(
            `تم تجهيز DATA بدون ${currentRemoved.length} تكرار ونسخها إلى الحافظة.`
          );
          btn.textContent = "تم النسخ! الصق في DATA وأعد التحميل";
          btn.style.background = "#15803d";
        } catch (err) {
          const blob = new Blob([formattedOutput], {
            type: "application/javascript;charset=utf-8"
          });
          const url = URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = url;
          a.download = "DATA_clean.js";
          a.click();
          URL.revokeObjectURL(url);
          btn.textContent = "تم تنزيل DATA_clean.js";
          btn.style.background = "#15803d";
        }
      });

      document.body.appendChild(btn);
    }

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", renderLocalDedupButton);
    } else {
      renderLocalDedupButton();
    }
  })();

  // ==================== إيقاف صوت الأذان وإخفاء إشعار وقت الصلاة ====================
  window.dismissAdhanToast = function dismissAdhanToast() {
    document.querySelectorAll("audio").forEach((audio) => {
      if (!audio.paused) {
        audio.pause();
        audio.currentTime = 0;
      }
    });

    if (typeof adhanAudio !== "undefined" && adhanAudio && typeof adhanAudio.pause === "function") {
      adhanAudio.pause();
      adhanAudio.currentTime = 0;
    }

    if (typeof stopAdhanSound === "function") {
      stopAdhanSound();
    }

    const toastEl = document.getElementById("adhanToast");
    if (toastEl) {
      toastEl.classList.add("-translate-y-20", "opacity-0", "pointer-events-none");
      toastEl.classList.remove("translate-y-0", "opacity-100");
    }
  };

  function closeModal() {
    const modal = document.getElementById("quranDuaTaawudhModal");
    if (modal) modal.style.display = "none";
  }

  document.addEventListener("click", function (e) {
    const target = e.target && e.target.closest ? e.target : null;
    if (!target) return;

    if (target.closest("#btnQuranDua")) {
      e.preventDefault();
      e.stopPropagation();
      openJdtModal("dua");
      return;
    }

    if (target.closest("#btnQuranTaawudh")) {
      e.preventDefault();
      e.stopPropagation();
      openJdtModal("taawudh");
      return;
    }

    if (target.closest("#btnReturnFromDuaTaawudh")) {
      e.preventDefault();
      e.stopPropagation();
      returnFromQuran();
    }
  }, true);

  window.openQuranDuaModal = function (mode) {
    openJdtModal(mode || "dua");
  };

  window.openModal = function (mode, restoreCtx) {
    openJdtModal(mode || "dua", restoreCtx);
  };

  window.QuranDuaTaawudhModule = {
    open: function (mode, restoreCtx) {
      openJdtModal(mode || "dua", restoreCtx);
    },
    close: closeModal,
    returnFromQuran: returnFromQuran
  };
})();