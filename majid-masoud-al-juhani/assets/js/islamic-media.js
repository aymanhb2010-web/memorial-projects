(function () {
  if (window.__islamicMediaLibLoadedV66) return;
  window.__islamicMediaLibLoadedV66 = true;

  const BOOKS = [
    {
      title: 'هذا الحبيب محمد ﷺ يا محب',
      author: 'أبو بكر جابر الجزائري',
      category: 'السيرة',
      summary: 'عرض ميسّر ومحبّب للسيرة النبوية الشريفة مع استنباط العِبر والدروس.',
      links: [
        { type: 'read', label: '📖 قراءة (الوقفية)', url: 'https://waqfeya.net/books/%D9%87%D8%B0%D8%A7-%D8%A7%D9%84%D8%AD%D8%A8%D9%8A%D8%A8-%D9%85%D8%AD%D9%85%D8%AF-%D8%B1%D8%B3%D9%88%D9%84-%D8%A7%D9%84%D9%84%D9%87-%D8%B5%D9%84%D9%89-%D8%A7%D9%84%D9%84%D9%87-%D8%B9%D9%84%D9%8A%D9%87-%D9%88%D8%B3%D9%84%D9%85-%D9%8A%D8%A7-%D9%85%D8%AD%D8%A8-94e23cb8107341f8be410833f29ce672' },
        { type: 'video', label: '🎬 تشغيل هنا', embed: 'https://www.youtube-nocookie.com/embed/xGbo6D5Rkw4?rel=0', url: 'https://www.youtube.com/watch?v=xGbo6D5Rkw4' }
      ]
    },
    {
      title: 'الرحيق المختوم',
      author: 'صفي الرحمن المباركفوري',
      category: 'السيرة',
      summary: 'أشهر كتب السيرة المعاصرة، حاز المركز الأول عالمياً لوضوحه ودقة ترتيبه.',
      links: [
        { type: 'read', label: '📖 قراءة (الشاملة)', url: 'https://shamela.ws/book/9820' },
        { type: 'video', label: '🎬 تشغيل السلسلة هنا', embed: 'https://www.youtube-nocookie.com/embed/videoseries?list=PL8rt9UbE3WNb3ds_UbciwBD4j_ZH2MmLe&rel=0', url: 'https://www.youtube.com/playlist?list=PL8rt9UbE3WNb3ds_UbciwBD4j_ZH2MmLe' }
      ]
    },
    {
      title: 'الداء والدواء (الجواب الكافي)',
      author: 'الإمام ابن قيم الجوزية',
      category: 'الرقائق',
      summary: 'تحفة في تزكية القلوب وعلاج المعاصي وأسباب إجابة الدعاء.',
      links: [
        { type: 'read', label: '📖 قراءة (الشاملة)', url: 'https://shamela.ws/book/98093' },
        { type: 'video', label: '🎬 تشغيل السلسلة هنا', embed: 'https://www.youtube-nocookie.com/embed/videoseries?list=PLb5EYVu9yA0c44k1B77NunYgtl1ZytQ-5&rel=0', url: 'https://www.youtube.com/playlist?list=PLb5EYVu9yA0c44k1B77NunYgtl1ZytQ-5' }
      ]
    },
    {
      title: 'رياض الصالحين',
      author: 'الإمام أبو زكريا النووي',
      category: 'الحديث',
      summary: 'جامع للأحاديث الصحيحة في الآداب والأخلاق والعبادات والزهد.',
      links: [
        { type: 'read', label: '📖 قراءة (الشاملة)', url: 'https://shamela.ws/book/12014' },
        { type: 'audio', label: '🎧 شرح ابن باز الصوتي', url: 'https://binbaz.org.sa/audios/series/29/%D8%B1%D9%8A%D8%A7%D8%B6-%D8%A7%D9%84%D8%B5%D8%A7%D9%84%D8%AD%D9%8A%D9%86-%D8%A7%D9%84%D8%B4%D8%B1%D8%AD-%D8%A7%D9%84%D8%A7%D9%88%D9%84' },
        { type: 'video', label: '🎬 تشغيل شرح ابن عثيمين', embed: 'https://www.youtube-nocookie.com/embed/videoseries?list=PLXS0usquloW-51dRvua1AxOxIWldGeM4O&rel=0', url: 'https://www.youtube.com/playlist?list=PLXS0usquloW-51dRvua1AxOxIWldGeM4O' }
      ]
    },
    {
      title: 'الكافية الشافية (نونية ابن القيم)',
      author: 'الإمام ابن قيم الجوزية',
      category: 'العقيدة',
      summary: 'منظومة عظمى في العقيدة والرد على الشبهات ووصف الجنة ونعيمها.',
      links: [
        { type: 'read', label: '📖 قراءة (الشاملة)', url: 'https://shamela.ws/book/16422' },
        { type: 'read', label: '📖 شرحها (توضيح المقاصد)', url: 'https://shamela.ws/book/6362' },
        { type: 'video', label: '🎬 تشغيل شرح ابن عثيمين', embed: 'https://www.youtube-nocookie.com/embed/videoseries?list=PL_GZilwnc83WPozOaTQRbDI8i2pPH_Q1Q&rel=0', url: 'https://www.youtube.com/playlist?list=PL_GZilwnc83WPozOaTQRbDI8i2pPH_Q1Q' }
      ]
    },
    {
      title: 'كتاب التوحيد',
      author: 'الإمام محمد بن عبد الوهاب',
      category: 'العقيدة',
      summary: 'متن أصيل يبيّن حق الله تعالى على العبيد مستمدّ من الكتاب والسنة.',
      links: [
        { type: 'audio', label: '🎧 شرح ابن باز الصوتي', url: 'https://binbaz.org.sa/audios/series/83/%D8%B4%D8%B1%D8%AD-%D9%83%D8%AA%D8%A7%D8%A8-%D8%A7%D9%84%D8%AA%D9%88%D8%AD%D9%8A%D8%AF' },
        { type: 'audio', label: '🎧 قراءة المتن صوتياً', url: 'https://binbaz.org.sa/audios/series/85/%D9%83%D8%AA%D8%A7%D8%A8-%D8%A7%D9%84%D8%AA%D9%88%D8%AD%D9%8A%D8%AF---%D9%82%D8%B1%D8%A7%D8%A1%D8%A9-%D8%A7%D9%84%D8%A7%D8%B3%D8%AA%D8%A7%D8%B0-%D8%AD%D9%85%D8%AF-%D8%A7%D9%84%D8%AF%D8%B1%D9%8A%D9%87%D9%85' },
        { type: 'video', label: '🎬 تشغيل شرح ابن عثيمين', embed: 'https://www.youtube-nocookie.com/embed/videoseries?list=PLlkZOv2UibjRNRqJFBB-Id8RbaMSZo5W0&rel=0', url: 'https://www.youtube.com/playlist?list=PLlkZOv2UibjRNRqJFBB-Id8RbaMSZo5W0' }
      ]
    },
    {
      title: 'شرح الأربعين النووية',
      author: 'النووي · شرح ابن دقيق العيد / الخميس / الخضير',
      category: 'الحديث',
      summary: 'جوامع الكلم وأصول الإسلام في أحاديث معدودة سهلة الحفظ والفهم.',
      links: [
        { type: 'read', label: '📖 ابن دقيق العيد (الشاملة)', url: 'https://shamela.ws/book/11244' },
        { type: 'read', label: '📖 شرح الخضير (الشاملة)', url: 'https://shamela.ws/book/23423' },
        { type: 'video', label: '🎬 تشغيل هنا (الخميس)', embed: 'https://www.youtube-nocookie.com/embed/kj0eBa-mwt0?rel=0', url: 'https://www.youtube.com/watch?v=kj0eBa-mwt0' }
      ]
    },
    {
      title: 'تيسير الكريم الرحمن (تفسير السعدي)',
      author: 'العلامة عبد الرحمن السعدي',
      category: 'التفسير',
      summary: 'تفسير واضح العبارة، قريب المأخذ، يركّز على الهدايات والفوائد القرآنية.',
      links: [
        { type: 'read', label: '📖 قراءة (الشاملة)', url: 'https://shamela.ws/book/42' },
        { type: 'video', label: '🎬 تشغيل السلسلة هنا', embed: 'https://www.youtube-nocookie.com/embed/videoseries?list=PLpSMiyqQhGBz4BbfGXZsZ2AdjtSSOsG-3&rel=0', url: 'https://www.youtube.com/playlist?list=PLpSMiyqQhGBz4BbfGXZsZ2AdjtSSOsG-3' }
      ]
    },
    /* ISLAMIC-LIB-BATCH2-V66 */
    {
      title: 'الشمائل المحمدية',
      author: 'الإمام أبو عيسى الترمذي',
      category: 'السيرة',
      summary: 'وصف جامع لخَلق النبي ﷺ وخُلقه وهديه في عبادته ومعيشته.',
      links: [
        { type: 'read', label: '📖 قراءة (الشاملة)', url: 'https://shamela.ws/book/23647' },
        { type: 'video', label: '🎬 تشغيل السلسلة هنا', embed: 'https://www.youtube-nocookie.com/embed/videoseries?list=PLML8BV7PM3VA&rel=0', url: 'https://www.youtube.com/playlist?list=PLML8BV7PM3VA' }
      ]
    },
    {
      title: 'الوابل الصيب من الكلم الطيب',
      author: 'الإمام ابن قيم الجوزية',
      category: 'الرقائق',
      summary: 'رسالة جامعة في فضل الذكر وأثره في طمأنينة القلب وحياة الروح.',
      links: [
        { type: 'read', label: '📖 قراءة (الشاملة)', url: 'https://shamela.ws/book/18128' },
        { type: 'video', label: '🎬 تشغيل شرح القاسم', embed: 'https://www.youtube-nocookie.com/embed/videoseries?list=PLGeu80ApFDrkhrjuK7YcTHcdzIgtlyoEO&rel=0', url: 'https://www.youtube.com/playlist?list=PLGeu80ApFDrkhrjuK7YcTHcdzIgtlyoEO' }
      ]
    },
    {
      title: 'الفوائد',
      author: 'الإمام ابن قيم الجوزية',
      category: 'الرقائق',
      summary: 'تأملات إيمانية ولطائف قرآنية عميقة في التوحيد والقلب والسير إلى الله.',
      links: [
        { type: 'read', label: '📖 قراءة (الشاملة)', url: 'https://shamela.ws/book/212' }
      ]
    },
    {
      title: 'الأذكار النووية',
      author: 'الإمام أبو زكريا النووي',
      category: 'الحديث',
      summary: 'مرجع أصيل في أذكار اليوم والليلة والأدعية النبوية الصحيحة.',
      links: [
        { type: 'read', label: '📖 قراءة (الشاملة)', url: 'https://shamela.ws/book/1956' }
      ]
    },
    {
      title: 'زاد المعاد في هدي خير العباد',
      author: 'الإمام ابن قيم الجوزية',
      category: 'السيرة',
      summary: 'موسوعة في هدي النبي ﷺ في العبادات والغزوات والطب والآداب.',
      links: [
        { type: 'read', label: '📖 قراءة (الشاملة)', url: 'https://shamela.ws/book/197' }
      ]
    },
    {
      title: 'تفسير القرآن العظيم (ابن كثير)',
      author: 'الإمام إسماعيل بن كثير',
      category: 'التفسير',
      summary: 'أشهر تفاسير المأثور، يشرح القرآن بالقرآن والسنة وأقوال السلف.',
      links: [
        { type: 'read', label: '📖 قراءة (الشاملة)', url: 'https://shamela.ws/book/8473' }
      ]
    },
    /* ISLAMIC-LIB-BATCH3-V66 */
    {
      title: 'العقيدة الواسطية',
      author: 'شيخ الإسلام ابن تيمية',
      category: 'العقيدة',
      summary: 'متن مختصر جامع لاعتقاد أهل السنة والجماعة بالأدلة من الكتاب والسنة.',
      links: [
        { type: 'read', label: '📖 قراءة (الشاملة)', url: 'https://shamela.ws/book/22665' },
        { type: 'read', label: '📖 شرحها (المصلح)', url: 'https://shamela.ws/book/11249' },
        { type: 'audio', label: '🎧 شرح الفوزان هنا', embed: 'https://www.youtube-nocookie.com/embed/videoseries?list=PL_GZilwnc83WqYLuXmeoH5wn4KqXuExIL&rel=0', url: 'https://www.youtube.com/playlist?list=PL_GZilwnc83WqYLuXmeoH5wn4KqXuExIL' }
      ]
    },
    {
      title: 'الأصول الثلاثة',
      author: 'الإمام محمد بن عبد الوهاب',
      category: 'العقيدة',
      summary: 'رسالة ميسّرة في معرفة العبد ربه ودينه ونبيه محمد ﷺ بالأدلة.',
      links: [
        { type: 'read', label: '📖 قراءة (الشاملة)', url: 'https://shamela.ws/book/11126' },
        { type: 'audio', label: '🎧 شرح الفوزان هنا', embed: 'https://www.youtube-nocookie.com/embed/videoseries?list=PL_GZilwnc83VFEcj66aL46Q9DPKfJiZfP&rel=0', url: 'https://www.youtube.com/playlist?list=PL_GZilwnc83VFEcj66aL46Q9DPKfJiZfP' }
      ]
    },
    {
      title: 'منهاج المسلم',
      author: 'أبو بكر جابر الجزائري',
      category: 'الفقه',
      summary: 'كتاب جامع وميسّر في العقائد والآداب والأخلاق والعبادات والمعاملات.',
      links: [
        { type: 'read', label: '📖 قراءة (الوقفية)', url: 'https://waqfeya.net/books/%D9%85%D9%86%D9%87%D8%A7%D8%AC-%D8%A7%D9%84%D9%85%D8%B3%D9%84%D9%85--91fcf5be9b054e689e8797f44e681359' }
      ]
    },
    {
      title: 'عمدة الأحكام',
      author: 'الحافظ عبد الغني المقدسي',
      category: 'الفقه',
      summary: 'نخبة من أحاديث الأحكام المتفق عليها بين البخاري ومسلم.',
      links: [
        { type: 'read', label: '📖 قراءة (الشاملة)', url: 'https://shamela.ws/book/6075' },
        { type: 'read', label: '📖 طبعة القاسم (الشاملة)', url: 'https://shamela.ws/book/538' },
        { type: 'audio', label: '🎧 شرح ابن عثيمين هنا', embed: 'https://www.youtube-nocookie.com/embed/videoseries?list=PLWzzF688g_njBq3yiysEdOqwbU4D6cCUJ&rel=0', url: 'https://www.youtube.com/playlist?list=PLWzzF688g_njBq3yiysEdOqwbU4D6cCUJ' }
      ]
    },
    {
      title: 'فقه السنة',
      author: 'الشيخ السيد سابق',
      category: 'الفقه',
      summary: 'عرض ميسّر ومقارن لأبواب الفقه الإسلامي مقروناً بالأدلة الصحيحة.',
      links: [
        { type: 'read', label: '📖 قراءة (الشاملة)', url: 'https://shamela.ws/book/9486' }
      ]
    },
    {
      title: 'مدارج السالكين',
      author: 'الإمام ابن قيم الجوزية',
      category: 'الرقائق',
      summary: 'موسوعة إيمانية في شرح منازل «إياك نعبد وإياك نستعين» وأعمال القلوب.',
      links: [
        { type: 'read', label: '📖 قراءة (الشاملة)', url: 'https://shamela.ws/book/199' }
      ]
    },
    {
      title: 'صيد الخاطر',
      author: 'الإمام ابن الجوزي',
      category: 'الرقائق',
      summary: 'خواطر وتجارب حياتية ونصائح في تهذيب النفس واستثمار العمر.',
      links: [
        { type: 'read', label: '📖 قراءة (الشاملة)', url: 'https://shamela.ws/book/12028' }
      ]
    },
    {
      title: 'مختصر منهاج القاصدين',
      author: 'ابن قدامة المقدسي',
      category: 'الرقائق',
      summary: 'خلاصة نافعة في العبادات والعادات والمهلكات والمنجيات وتزكية النفس.',
      links: [
        { type: 'read', label: '📖 قراءة (الشاملة)', url: 'https://shamela.ws/book/98087' }
      ]
    },
    {
      title: 'صحيح البخاري',
      author: 'الإمام محمد بن إسماعيل البخاري',
      category: 'الحديث',
      summary: 'أصح كتاب بعد كتاب الله تعالى في الحديث النبوي الشريف.',
      links: [
        { type: 'read', label: '📖 قراءة (الشاملة)', url: 'https://shamela.ws/book/1681' }
      ]
    },
    {
      title: 'صحيح مسلم',
      author: 'الإمام مسلم بن الحجاج',
      category: 'الحديث',
      summary: 'ثاني أصح دواوين السنة النبوية، يتميز بدقة التبويب وسوق الروايات.',
      links: [
        { type: 'read', label: '📖 قراءة (الشاملة)', url: 'https://shamela.ws/book/1727' }
      ]
    },
    {
      title: 'الأدب المفرد',
      author: 'الإمام محمد بن إسماعيل البخاري',
      category: 'الحديث',
      summary: 'موسوعة حديثية متخصصة في الآداب والأخلاق وبر الوالدين وصلة الرحم.',
      links: [
        { type: 'read', label: '📖 قراءة (الشاملة)', url: 'https://shamela.ws/book/12991' },
        { type: 'read', label: '📖 بأحكام الألباني', url: 'https://shamela.ws/book/9647' }
      ]
    },
    {
      title: 'قصص الأنبياء',
      author: 'الإمام إسماعيل بن كثير',
      category: 'التاريخ',
      summary: 'سير الأنبياء والرسل عليهم السلام مستمدة من القرآن والسنة الصحيحة.',
      links: [
        { type: 'read', label: '📖 قراءة (الشاملة)', url: 'https://shamela.ws/book/932' },
        { type: 'audio', label: '🎧 قراءة صوتية هنا', embed: 'https://www.youtube-nocookie.com/embed/videoseries?list=PLwbGOghSQp8RMKbnghjbHSLU161XuVv9j&rel=0', url: 'https://www.youtube.com/playlist?list=PLwbGOghSQp8RMKbnghjbHSLU161XuVv9j' }
      ]
    },
    {
      title: 'صور من حياة الصحابة',
      author: 'د. عبد الرحمن رأفت الباشا',
      category: 'التاريخ',
      summary: 'مواقف مضيئة ومؤثرة من سير الصحابة رضوان الله عليهم بأسلوب أدبي مشوّق.',
      links: [
        { type: 'read', label: '📖 قراءة (الوقفية)', url: 'https://waqfeya.net/books/%D8%B5%D9%88%D8%B1-%D9%85%D9%86-%D8%AD%D9%8A%D8%A7%D8%A9-%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9-c44ca0d68aed4304888d82233b984fab' }
      ]
    },
    /* ISLAMIC-LIB-BATCH4-ENCYC-V66 */
    {
      title: 'مجموع الفتاوى',
      author: 'شيخ الإسلام ابن تيمية',
      category: 'الفقه',
      summary: 'موسوعة كبرى من 37 مجلداً في العقيدة والتفسير والفقه والفتاوى.',
      links: [
        { type: 'read', label: '📖 قراءة (الشاملة)', url: 'https://shamela.ws/book/7289' },
        { type: 'read', label: '📖 المستدرك (5 أجزاء)', url: 'https://shamela.ws/book/10284' }
      ]
    },
    {
      title: 'المغني',
      author: 'الإمام ابن قدامة المقدسي',
      category: 'الفقه',
      summary: 'عمدة الفقه المقارن بين المذاهب الأربعة (15 جزءاً، تحقيق التركي والحلو).',
      links: [
        { type: 'read', label: '📖 قراءة (الشاملة)', url: 'https://shamela.ws/book/6910' }
      ]
    },
    {
      title: 'المجموع شرح المهذب',
      author: 'الإمام أبو زكريا النووي',
      category: 'الفقه',
      summary: 'مرجع الفقه الشافعي والمقارن، مع إمكانية متابعة تكملة المطيعي.',
      links: [
        { type: 'read', label: '📖 أصل النووي (الشاملة)', url: 'https://shamela.ws/book/2186' },
        { type: 'read', label: '📖 تكملة المطيعي', url: 'https://shamela.ws/book/1026' }
      ]
    },
    {
      title: 'مسند الإمام أحمد بن حنبل',
      author: 'الإمام أحمد بن حنبل',
      category: 'الحديث',
      summary: 'أضخم دواوين السنة المسندة (50 جزءاً، طبعة مؤسسة الرسالة بتحقيق الأرنؤوط).',
      links: [
        { type: 'read', label: '📖 قراءة (الشاملة)', url: 'https://shamela.ws/book/25794' }
      ]
    },
    {
      title: 'فتح الباري شرح صحيح البخاري',
      author: 'الحافظ ابن حجر العسقلاني',
      category: 'الحديث',
      summary: 'أشهر وأجمع شروح صحيح البخاري (13 جزءاً، الطبعة السلفية).',
      links: [
        { type: 'read', label: '📖 قراءة (الشاملة)', url: 'https://shamela.ws/book/1673' },
        { type: 'read', label: '📖 المقدمة (هدي الساري)', url: 'https://shamela.ws/book/1224' }
      ]
    },
    {
      title: 'المنهاج شرح صحيح مسلم',
      author: 'الإمام أبو زكريا النووي',
      category: 'الحديث',
      summary: 'الشرح المعتمد لصحيح مسلم، يجمع فقه الحديث وضبط الألفاظ والرواة.',
      links: [
        { type: 'read', label: '📖 قراءة (الشاملة)', url: 'https://shamela.ws/book/1711' }
      ]
    },
    {
      title: 'سير أعلام النبلاء',
      author: 'الحافظ شمس الدين الذهبي',
      category: 'التاريخ',
      summary: 'أعظم موسوعة تراجم للصحابة والعلماء والأعلام (طبعة مؤسسة الرسالة).',
      links: [
        { type: 'read', label: '📖 قراءة (الشاملة)', url: 'https://shamela.ws/book/10906' }
      ]
    },
    {
      title: 'البداية والنهاية',
      author: 'الإمام إسماعيل بن كثير',
      category: 'التاريخ',
      summary: 'موسوعة تاريخية شاملة من بدء الخلق إلى عصر المؤلف (20 جزءاً، دار ابن كثير).',
      links: [
        { type: 'read', label: '📖 قراءة (الشاملة)', url: 'https://shamela.ws/book/30097' }
      ]
    },
    {
      title: 'تفسير الطبري (جامع البيان)',
      author: 'الإمام ابن جرير الطبري',
      category: 'التفسير',
      summary: 'إمام التفاسير بالمأثور ومرجع المفسرين الأول (26 جزءاً، تحقيق التركي).',
      links: [
        { type: 'read', label: '📖 قراءة (الشاملة)', url: 'https://shamela.ws/book/7798' }
      ]
    },
    {
      title: 'تفسير القرطبي (الجامع لأحكام القرآن)',
      author: 'الإمام محمد بن أحمد القرطبي',
      category: 'التفسير',
      summary: 'المرجع الأوسع في تفسير آيات الأحكام والفقه واللغة (20 جزءاً).',
      links: [
        { type: 'read', label: '📖 قراءة (الشاملة)', url: 'https://shamela.ws/book/20855' }
      ]
    },
    {
      title: 'لسان العرب',
      author: 'الإمام ابن منظور',
      category: 'اللغة',
      summary: 'أشهر وأضخم معاجم اللغة العربية الكلاسيكية (15 جزءاً، دار صادر).',
      links: [
        { type: 'read', label: '📖 قراءة (الشاملة)', url: 'https://shamela.ws/book/1687' }
      ]
    },
    /* ISLAMIC-LIB-BATCH5-GOLDEN50-V66 */
    {
      title: 'سنن أبي داود',
      author: 'الإمام أبو داود السجستاني',
      category: 'الحديث',
      summary: 'أحد الكتب الستة، يعنى بأحاديث الأحكام والسنن (طبعة دار الرسالة العالمية).',
      links: [
        { type: 'read', label: '📖 قراءة (الشاملة)', url: 'https://shamela.ws/book/117359' }
      ]
    },
    {
      title: 'جامع الترمذي (السنن)',
      author: 'الإمام أبو عيسى الترمذي',
      category: 'الحديث',
      summary: 'أحد الكتب الستة، يتميز ببيان درجة الحديث ومذاهب الفقهاء (ت بشار عواد).',
      links: [
        { type: 'read', label: '📖 قراءة (الشاملة)', url: 'https://shamela.ws/book/7895' }
      ]
    },
    {
      title: 'سنن النسائي (المجتبى)',
      author: 'الإمام أحمد بن شعيب النسائي',
      category: 'الحديث',
      summary: 'أحد الكتب الستة، يشتهر بدقة الشروط وصنعة الإسناد (طبعة الرسالة).',
      links: [
        { type: 'read', label: '📖 قراءة (الشاملة)', url: 'https://shamela.ws/book/1339' }
      ]
    },
    {
      title: 'سنن ابن ماجه',
      author: 'الإمام محمد بن يزيد ابن ماجه',
      category: 'الحديث',
      summary: 'متمّم الكتب الستة، مرتّب على أبواب الفقه والسنن (ت محمد فؤاد عبد الباقي).',
      links: [
        { type: 'read', label: '📖 قراءة (الشاملة)', url: 'https://shamela.ws/book/1198' }
      ]
    },
    {
      title: 'موطأ الإمام مالك',
      author: 'الإمام مالك بن أنس',
      category: 'الحديث',
      summary: 'أقدم مصنّف جامع بين الحديث والفقه (رواية يحيى، ت الأعظمي).',
      links: [
        { type: 'read', label: '📖 قراءة (الشاملة)', url: 'https://shamela.ws/book/28107' }
      ]
    },
    {
      title: 'جامع العلوم والحكم',
      author: 'الحافظ ابن رجب الحنبلي',
      category: 'الحديث',
      summary: 'أنفس شرح لخمسين حديثاً من جوامع الكلم (الأربعين النووية وزياداتها).',
      links: [
        { type: 'read', label: '📖 قراءة (الشاملة)', url: 'https://shamela.ws/book/4268' }
      ]
    },
    {
      title: 'بلوغ المرام من أدلة الأحكام',
      author: 'الحافظ ابن حجر العسقلاني',
      category: 'الفقه',
      summary: 'مرجع طالب العلم في أحاديث الأحكام مع بيان مخرّجها ودرجتها (ت الفحل).',
      links: [
        { type: 'read', label: '📖 قراءة (الشاملة)', url: 'https://shamela.ws/book/17757' }
      ]
    },
    {
      title: 'الرسالة',
      author: 'الإمام محمد بن إدريس الشافعي',
      category: 'أصول الفقه',
      summary: 'أول كتاب مصنّف في تاريخ أصول الفقه وقواعد الاستنباط (ت أحمد شاكر).',
      links: [
        { type: 'read', label: '📖 قراءة (الشاملة)', url: 'https://shamela.ws/book/8180' }
      ]
    },
    {
      title: 'الموافقات',
      author: 'الإمام أبو إسحاق الشاطبي',
      category: 'أصول الفقه',
      summary: 'عمدة كتب مقاصد الشريعة والكليات الشرعية (7 أجزاء، ت مشهور آل سلمان).',
      links: [
        { type: 'read', label: '📖 قراءة (الشاملة)', url: 'https://shamela.ws/book/11435' }
      ]
    },
    {
      title: 'الإتقان في علوم القرآن',
      author: 'الحافظ جلال الدين السيوطي',
      category: 'التفسير',
      summary: 'المرجع الأشمل في علوم القرآن: نزوله وجمعه وقراءاته وإعجازه.',
      links: [
        { type: 'read', label: '📖 قراءة (الشاملة)', url: 'https://shamela.ws/book/11728' }
      ]
    },
    {
      title: 'أضواء البيان في إيضاح القرآن بالقرآن',
      author: 'العلامة محمد الأمين الشنقيطي',
      category: 'التفسير',
      summary: 'من أعظم تفاسير العصر الحديث، يفسّر القرآن بالقرآن مع تحقيق المسائل الفقهية.',
      links: [
        { type: 'read', label: '📖 قراءة (الشاملة)', url: 'https://shamela.ws/book/20766' }
      ]
    },
    {
      title: 'شرح العقيدة الطحاوية',
      author: 'الإمام ابن أبي العز الحنفي',
      category: 'العقيدة',
      summary: 'أعظم شرح لعقيدة أهل السنة والجماعة (ت التركي والأرنؤوط، الرسالة).',
      links: [
        { type: 'read', label: '📖 قراءة (الشاملة)', url: 'https://shamela.ws/book/8352' }
      ]
    }
  ];

  const TYPE_STYLES = {
    read:  'bg-emerald-950/70 text-emerald-300 border-emerald-500/40 hover:bg-emerald-900/80',
    audio: 'bg-sky-950/70 text-sky-300 border-sky-500/40 hover:bg-sky-900/80',
    video: 'bg-rose-950/70 text-rose-300 border-rose-500/40 hover:bg-rose-900/80'
  };

  /* ISLAMIC-LIB-FAV-SLEEP-V66 */
  const FAV_KEY = 'mutanafisun_islamic_lib_favs_v1';
  let currentFilter = 'all';
  let currentCat = 'الكل';
  let sleepTimerId = null;
  let sleepEndAt = 0;

  function loadFavs() {
    try {
      const arr = JSON.parse(localStorage.getItem(FAV_KEY) || '[]');
      return Array.isArray(arr) ? arr : [];
    } catch (_) { return []; }
  }
  function saveFavs(list) {
    try { localStorage.setItem(FAV_KEY, JSON.stringify(list)); } catch (_) {}
  }
  function toggleFav(title) {
    const list = loadFavs();
    const idx = list.indexOf(title);
    if (idx >= 0) list.splice(idx, 1); else list.push(title);
    saveFavs(list);
    renderList();
  }
  function clearSleepTimer() {
    if (sleepTimerId) { clearInterval(sleepTimerId); sleepTimerId = null; }
    sleepEndAt = 0;
    const lbl = document.getElementById('islamicLibSleepStatus');
    if (lbl) lbl.textContent = '';
    document.querySelectorAll('#islamicMediaPlayerWrap [data-sleep]').forEach((b) => {
      b.className = 'px-1.5 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 text-[10px] font-bold cursor-pointer';
    });
  }
  function setSleepTimer(mins) {
    const wasSame = sleepTimerId && Number(sleepEndAt - Date.now()) > 0 && mins === 0;
    clearSleepTimer();
    if (!mins || wasSame) return;
    sleepEndAt = Date.now() + mins * 60000;
    const lbl = document.getElementById('islamicLibSleepStatus');
    const tick = () => {
      /* ISLAMIC-LIB-FADEOUT-V66 */
      const left = sleepEndAt - Date.now();
      const frameEl = document.getElementById('islamicMediaPlayerFrame');
      if (left > 0 && left <= 10000 && frameEl && frameEl.contentWindow) {
        const vol = Math.max(0, Math.round((left / 10000) * 100));
        try {
          frameEl.contentWindow.postMessage(JSON.stringify({ event: 'command', func: 'setVolume', args: [vol] }), '*');
        } catch (_) {}
      }
      if (left <= 0) {
        if (frameEl && frameEl.contentWindow) {
          try { frameEl.contentWindow.postMessage(JSON.stringify({ event: 'command', func: 'stopVideo', args: [] }), '*'); } catch (_) {}
        }
        stopPlayer();
        if (typeof window.showToast === 'function') window.showToast('🌙 انتهى مؤقت النوم وتم إيقاف التشغيل');
        return;
      }
      const m = Math.floor(left / 60000);
      const s = Math.floor((left % 60000) / 1000);
      if (lbl) lbl.textContent = '🌙 ' + String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
    };
    tick();
    sleepTimerId = setInterval(tick, 1000);
    document.querySelectorAll('#islamicMediaPlayerWrap [data-sleep]').forEach((b) => {
      const active = Number(b.getAttribute('data-sleep')) === mins;
      b.className = active
        ? 'px-1.5 py-0.5 rounded bg-amber-600 text-white border border-amber-400 text-[10px] font-bold cursor-pointer'
        : 'px-1.5 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 text-[10px] font-bold cursor-pointer';
    });
  }

  function buildModal() {
    if (document.getElementById('islamicMediaLibModal')) return;
    const modal = document.createElement('div');
    modal.id = 'islamicMediaLibModal';
    modal.dir = 'rtl';
    modal.className = 'fixed inset-0 z-[120] hidden bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5';
    modal.style.fontFamily = "'Cairo', sans-serif";
    modal.innerHTML = `
      <div class="w-full max-w-4xl max-h-[90vh] flex flex-col bg-slate-900 border border-emerald-500/30 rounded-2xl shadow-2xl overflow-hidden">
        <div class="flex items-center justify-between gap-3 px-4 py-3 bg-slate-950/80 border-b border-slate-800 shrink-0">
          <div>
            <h2 class="text-base sm:text-lg font-extrabold text-emerald-300 m-0">📚 المكتبة العلمية <span id="islamicMediaCountBadge" class="text-[11px] font-bold text-amber-300 bg-slate-800 border border-amber-500/30 rounded-lg px-2 py-0.5 align-middle mr-1"></span></h2>
            <p class="text-[11px] text-slate-400 m-0">كتب موثوقة مفتوحة المصدر (قراءة، صوتي، ومشاهدة داخل التطبيق)</p>
          </div>
          <button type="button" id="closeIslamicMediaLibBtn" aria-label="إغلاق" class="w-8 h-8 rounded-lg bg-rose-600/90 hover:bg-rose-700 text-white font-bold flex items-center justify-center cursor-pointer border-0">✕</button>
        </div>

        <!-- ISLAMIC-LIB-HARAMAIN-PLAYER-V66 -->
        <div id="islamicMediaPlayerWrap" class="hidden bg-black flex-col flex-1 overflow-hidden">
          <div class="flex items-center justify-between gap-2 px-3.5 py-2.5 bg-slate-950 border-b border-slate-800 shrink-0">
            <div class="flex items-center gap-2 min-w-0">
              <button type="button" id="closeIslamicMediaPlayerBtn" class="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-300 text-[11px] font-bold border border-amber-500/30 cursor-pointer shrink-0">← رجوع للمكتبة</button>
              <span id="islamicMediaPlayerTitle" class="text-xs sm:text-sm font-extrabold text-emerald-300 truncate"></span>
            </div>
            <div class="flex items-center gap-1 shrink-0">
              <span id="islamicLibSleepStatus" class="text-[10px] font-bold text-amber-300 px-1"></span>
              <button type="button" data-sleep="15" title="مؤقت نوم 15 دقيقة" class="px-1.5 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 text-[10px] font-bold cursor-pointer">15د</button>
              <button type="button" data-sleep="30" title="مؤقت نوم 30 دقيقة" class="px-1.5 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 text-[10px] font-bold cursor-pointer">30د</button>
              <button type="button" data-sleep="60" title="مؤقت نوم 60 دقيقة" class="px-1.5 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 text-[10px] font-bold cursor-pointer">60د</button>
              <a id="islamicMediaPlayerExt" href="#" target="_blank" rel="noopener noreferrer" class="px-2.5 py-1 rounded-lg bg-rose-950/70 hover:bg-rose-900 text-rose-200 border border-rose-500/40 text-[11px] font-bold no-underline shrink-0">↗️ يوتيوب</a>
            </div>
          </div>
          <div style="position:relative;width:100%;aspect-ratio:16/9;background:#000;">
            <iframe id="islamicMediaPlayerFrame" src="" title="مشغّل الدروس المرئية" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen style="position:absolute;inset:0;width:100%;height:100%;border:0;"></iframe>
          </div>
        </div>

        <div id="islamicMediaControlsBar" class="p-3 sm:p-4 border-b border-slate-800 space-y-2.5 shrink-0 bg-slate-900/95">
          <input id="islamicMediaSearch" type="search" placeholder="ابحث باسم الكتاب أو المؤلف أو الموضوع..." class="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500" />
          <div class="flex flex-wrap items-center gap-1.5" id="islamicMediaTypeFilters">
            <button type="button" data-mf="all" class="px-2.5 py-1 rounded-lg text-[11px] font-bold border cursor-pointer">الكل</button>
            <button type="button" data-mf="read" class="px-2.5 py-1 rounded-lg text-[11px] font-bold border cursor-pointer">📖 قراءة</button>
            <button type="button" data-mf="audio" class="px-2.5 py-1 rounded-lg text-[11px] font-bold border cursor-pointer">🎧 صوتي</button>
            <button type="button" data-mf="video" class="px-2.5 py-1 rounded-lg text-[11px] font-bold border cursor-pointer">🎬 مرئي</button>
            <button type="button" data-mf="fav" class="px-2.5 py-1 rounded-lg text-[11px] font-bold border cursor-pointer">⭐ المفضلة</button>
            <span class="mx-1 text-slate-700">|</span>
            ${['السيرة','العقيدة','الحديث','الرقائق','التفسير','الفقه','أصول الفقه','التاريخ','اللغة'].map(c => `<button type="button" data-cat="${c}" class="px-2.5 py-1 rounded-lg text-[11px] font-bold border cursor-pointer">${c}</button>`).join('')}
          </div>
        </div>

        <div id="islamicMediaLibGrid" class="p-3 sm:p-4 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-3"></div>

        <!-- ISLAMIC-LIB-SOURCES-FOOTER-V66 -->
        <div class="px-4 py-2.5 bg-slate-950/90 border-t border-slate-800 text-[11px] text-slate-400 flex flex-wrap items-center justify-between gap-2 shrink-0">
          <span>المصادر المعتمدة (دون تخزين محلي، الحقوق محفوظة لأصحابها):</span>
          <div class="flex flex-wrap items-center gap-2 font-bold">
            <a href="https://shamela.ws" target="_blank" rel="noopener noreferrer" class="text-emerald-400 hover:underline no-underline">المكتبة الشاملة</a>
            <span class="text-slate-700">•</span>
            <a href="https://waqfeya.net" target="_blank" rel="noopener noreferrer" class="text-emerald-400 hover:underline no-underline">المكتبة الوقفية</a>
            <span class="text-slate-700">•</span>
            <a href="https://binbaz.org.sa" target="_blank" rel="noopener noreferrer" class="text-sky-400 hover:underline no-underline">موقع ابن باز</a>
            <span class="text-slate-700">•</span>
            <a href="https://www.youtube.com" target="_blank" rel="noopener noreferrer" class="text-rose-400 hover:underline no-underline">YouTube</a>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
    document.getElementById('closeIslamicMediaLibBtn').addEventListener('click', closeModal);
    document.getElementById('closeIslamicMediaPlayerBtn').addEventListener('click', stopPlayer);
    modal.querySelectorAll('[data-sleep]').forEach((b) => { b.addEventListener('click', () => { const m = Number(b.getAttribute('data-sleep')); const curActive = b.className.includes('bg-amber-600'); setSleepTimer(curActive ? 0 : m); }); });
    document.getElementById('islamicMediaSearch').addEventListener('input', renderList);
    modal.querySelectorAll('[data-mf]').forEach((btn) => {
      btn.addEventListener('click', () => {
        currentFilter = btn.getAttribute('data-mf') || 'all';
        if (currentFilter === 'all') currentCat = 'الكل';
        renderList();
      });
    });
    modal.querySelectorAll('[data-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        currentCat = btn.getAttribute('data-cat') || 'الكل';
        renderList();
      });
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
        closeModal();
      }
    });
  }

  function openPlayer(title, embedUrl, extUrl) {
    const wrap = document.getElementById('islamicMediaPlayerWrap');
    const frame = document.getElementById('islamicMediaPlayerFrame');
    const titleEl = document.getElementById('islamicMediaPlayerTitle');
    const extEl = document.getElementById('islamicMediaPlayerExt');
    if (!wrap || !frame) return;
    if (titleEl) titleEl.textContent = title || 'مشاهدة الدرس';
    if (extEl) extEl.href = extUrl || embedUrl;
    frame.src = embedUrl + (embedUrl.includes("?") ? "&" : "?") + "autoplay=1&enablejsapi=1";
    wrap.classList.remove('hidden');
    wrap.classList.add('flex');
    const ctrl = document.getElementById('islamicMediaControlsBar');
    const grid = document.getElementById('islamicMediaLibGrid');
    if (ctrl) ctrl.classList.add('hidden');
    if (grid) grid.classList.add('hidden');
  }

  function stopPlayer() {
    clearSleepTimer();
    const wrap = document.getElementById('islamicMediaPlayerWrap');
    const frame = document.getElementById('islamicMediaPlayerFrame');
    if (frame) frame.src = '';
    if (wrap) { wrap.classList.add('hidden'); wrap.classList.remove('flex'); }
    const ctrl = document.getElementById('islamicMediaControlsBar');
    const grid = document.getElementById('islamicMediaLibGrid');
    if (ctrl) ctrl.classList.remove('hidden');
    if (grid) grid.classList.remove('hidden');
  }

  function renderList() {
    const modal = document.getElementById('islamicMediaLibModal');
    const grid = document.getElementById('islamicMediaLibGrid');
    if (!modal || !grid) return;

    /* ISLAMIC-LIB-COUNTS-V66 */
    const favsList = loadFavs();
    const mfLabels = { all: 'الكل', read: '📖 قراءة', audio: '🎧 صوتي', video: '🎬 مرئي', fav: '⭐ المفضلة' };
    modal.querySelectorAll('[data-mf]').forEach((b) => {
      const mf = b.getAttribute('data-mf');
      const active = mf === currentFilter;
      const cnt = mf === 'all'
        ? BOOKS.length
        : mf === 'fav'
          ? BOOKS.filter((bk) => favsList.includes(bk.title)).length
          : BOOKS.filter((bk) => bk.links.some((l) => l.type === mf)).length;
      b.textContent = (mfLabels[mf] || mf) + ' (' + cnt + ')';
      b.className = 'px-2.5 py-1 rounded-lg text-[11px] font-bold border cursor-pointer transition ' +
        (active ? 'bg-emerald-600 text-white border-emerald-400' : 'bg-slate-950 text-slate-300 border-slate-700 hover:border-emerald-500/50');
    });
    modal.querySelectorAll('[data-cat]').forEach((b) => {
      const cat = b.getAttribute('data-cat');
      const active = cat === currentCat;
      const cnt = BOOKS.filter((bk) => bk.category === cat).length;
      b.textContent = cat + ' (' + cnt + ')';
      b.className = 'px-2.5 py-1 rounded-lg text-[11px] font-bold border cursor-pointer transition ' +
        (active ? 'bg-amber-600 text-white border-amber-400' : 'bg-slate-950 text-slate-300 border-slate-700 hover:border-amber-500/50');
    });

    const q = (document.getElementById('islamicMediaSearch')?.value || '').trim().toLowerCase();
    const filtered = BOOKS.filter((b) => {
      if (currentCat !== 'الكل' && b.category !== currentCat) return false;
      if (currentFilter === 'fav' && !favsList.includes(b.title)) return false;
      if (currentFilter !== 'all' && currentFilter !== 'fav' && !b.links.some((l) => l.type === currentFilter)) return false;
      if (q) {
        const hay = (b.title + ' ' + b.author + ' ' + b.category + ' ' + b.summary).toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const _cntBadge = document.getElementById('islamicMediaCountBadge');
    if (_cntBadge) _cntBadge.textContent = filtered.length === BOOKS.length ? (BOOKS.length + ' مرجعاً') : (filtered.length + ' من ' + BOOKS.length);

    if (!filtered.length) {
      grid.innerHTML = '<div class="sm:col-span-2 text-center text-slate-400 text-sm py-8">لا توجد نتائج مطابقة لبحثك حالياً.</div>';
      return;
    }

    grid.innerHTML = filtered.map((b, idx) => {
      const linksHtml = b.links
        .filter((l) => currentFilter === 'all' || currentFilter === 'fav' || l.type === currentFilter)
        .map((l) => {
          /* ISLAMIC-LIB-AUDIO-EMBED-V66 */ if ((l.type === 'video' || l.type === 'audio') && l.embed) {
            return `<button type="button" data-embed="${l.embed}" data-ext="${l.url}" data-title="${b.title}" class="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-bold border transition cursor-pointer ${TYPE_STYLES[l.type] || TYPE_STYLES.video}">${l.label}</button>`;
          }
          return `<a href="${l.url}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-bold border transition no-underline ${TYPE_STYLES[l.type] || TYPE_STYLES.read}">${l.label}</a>`;
        })
        .join('');
      return `
        <article class="bg-slate-950/75 border border-slate-800 rounded-xl p-3.5 flex flex-col gap-2 hover:border-emerald-500/40 transition">
          <div class="flex items-start justify-between gap-2">
            <div class="flex items-start gap-1.5 min-w-0"><button type="button" data-fav-title="${b.title}" title="إضافة/إزالة من المفضلة" class="text-sm leading-none bg-transparent border-0 p-0 cursor-pointer shrink-0">${favsList.includes(b.title) ? '⭐' : '☆'}</button><h3 class="text-sm font-extrabold text-white m-0 leading-snug">${b.title}</h3></div>
            <span class="shrink-0 text-[10px] font-bold px-2 py-0.5 rounded-md bg-slate-800 text-amber-300 border border-amber-500/30">${b.category}</span>
          </div>
          <p class="text-[11px] font-bold text-emerald-400 m-0">${b.author}</p>
          <p class="text-xs text-slate-300 m-0 leading-relaxed">${b.summary}</p>
          <div class="flex flex-wrap gap-1.5 pt-1 mt-auto">${linksHtml}</div>
        </article>
      `;
    }).join('');

    grid.querySelectorAll('button[data-fav-title]').forEach((btn) => { btn.addEventListener('click', () => toggleFav(btn.getAttribute('data-fav-title'))); });

    grid.querySelectorAll('button[data-embed]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openPlayer(
          btn.getAttribute('data-title'),
          btn.getAttribute('data-embed'),
          btn.getAttribute('data-ext')
        );
      });
    });
  }

  function closeModal() {
    stopPlayer();
    const modal = document.getElementById('islamicMediaLibModal');
    if (modal) modal.classList.add('hidden');
  }

  window.openIslamicMediaLibrary = function () {
    buildModal();
    const modal = document.getElementById('islamicMediaLibModal');
    if (modal) {
      modal.classList.remove('hidden');
      renderList();
    }
  };
})();