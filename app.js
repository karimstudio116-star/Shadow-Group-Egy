/* =========================================================
   SHADOW GROUP — INTERACTIVE BILINGUAL APP (AR / EN)
   Showreel + Swipe Gestures + Animated Tabs + Lightbox
   ========================================================= */

const TRANSLATIONS = {
  en: {
    brandSub: "Hotel & Touristic Equipment",
    navHome: "Showreel",
    navAbout: "About",
    navScope: "Scope of Work",
    navProjects: "Projects",
    navWorks: "Our Works",
    navServices: "Services",
    navContact: "Contact",
    callNow: "Call Now",
    callPrimary: "Call: 015 56888143",
    whatsappUs: "WhatsApp Us",
    heroEyebrow: "Hospitality & Commercial Kitchens • Egypt",
    heroCallBtn: "Call 015 56888143",
    heroWaBtn: "WhatsApp Inquiry",
    heroExploreBtn: "Explore Our Works",
    swipeHint: "Swipe or drag slides",
    aboutKicker: "Who We Are",
    aboutTitle1: "ABOUT",
    aboutTitle2: "SHADOW GROUP",
    tabCompany: "About Company",
    tabVision: "Our Vision",
    tabMission: "Our Mission",
    aboutLead: "Shadow Group is a leading provider of professional kitchen equipment and custom stainless-steel manufacturing serving hotels, resorts, restaurants, and catering projects throughout Egypt.",
    aboutBody: "Our focus is to use our deep industry knowledge and local manufacturing experience to continuously elevate the quality, hygiene, and performance of commercial kitchen equipment manufactured in Egypt.",
    aboutCallout: "Serving five-star Red Sea resorts, hotels, restaurants, and Nile cruises with custom-engineered kitchens built for efficiency, hygiene, and lasting durability.",
    capMainLine: "Main Kitchen Lines",
    capVentilation: "Ventilation & Systems",
    visionHeading: "Our Vision",
    visionLead: "To be Egypt’s most trusted name in professional kitchen equipment and stainless-steel manufacturing.",
    visionBody: "Known for excellence, integrity, and customer-centered service, we envision a future where every commercial kitchen we build reflects operational efficiency, food safety, and smart ergonomic design.",
    val1: "Excellence & Integrity",
    val2: "Efficiency & Safety",
    val3: "Smart Design",
    capStandards: "Hospitality Standards",
    capDiningArch: "Dining Architecture",
    missionHeading: "Our Mission",
    missionLead: "Delivering innovative, reliable, and customized kitchen solutions that empower Egypt’s hospitality industry.",
    missionBody: "We aim to set the benchmark for quality, durability, and customer satisfaction in every project we undertake, backed by a steadfast commitment to service excellence and local Egyptian manufacturing expertise.",
    val4: "Lasting Durability",
    val5: "Local Expertise",
    val6: "Customer Satisfaction",
    capPartner: "Trusted Partnerships",
    capLocalMfg: "Local Craftsmanship",
    pil1Title: "Hospitality Specialists",
    pil1Desc: "Tailored for 5-star hotels, resorts, restaurants & Nile cruises.",
    pil2Title: "Custom Fabrication",
    pil2Desc: "Precision stainless-steel kitchens & bespoke buffet counters.",
    pil3Title: "Quality & Support",
    pil3Desc: "Full technical consultancy, spare parts & engineering care.",
    coreCapTitle: "Core Hospitality Capabilities",
    cap1: "Electric & Gas Cooking Lines",
    cap2: "Refrigerators & Cold Rooms",
    cap3: "Stainless Tables & Sinks",
    cap4: "Kitchen Ventilation Hoods",
    cap5: "Shelving, Cabinets & Trolleys",
    cap6: "Hot, Cold & Live Buffets",
    scopeKicker: "Core Capabilities & Systems",
    scopeTitle1: "SCOPE OF",
    scopeTitle2: "WORK",
    scopeSub: "From heavy-duty main hotel kitchens to bespoke backlit buffet counters — engineered, manufactured, and installed across Egypt.",
    scopeAll: "All Capabilities (06)",
    scopeKitchen: "Main Kitchen & Systems",
    scopeBuffet: "Bespoke Buffets",
    projKicker: "Portfolio & Track Record",
    projTitle1: "TRUSTED BY LEADING",
    projTitle2: "HOTELS & RESORTS",
    projIntro: "Our name is synonymous with success and reliability. Shadow Group has delivered foodservice and buffet counter projects for a distinguished portfolio of hotels, resorts, restaurants, and Nile cruises across Egypt.",
    capNileCruise: "Nile Cruise & Resort Deck — LED-Lit Buffet",
    egyptBadge: "Egypt",
    dahabKicker: "Featured Case Study",
    dahabTitle: "TROPITAL DAHAB RESORT — BUFFET & LIVE COOKING LINE",
    dragGalleryHint: "Drag or swipe gallery",
    worksKicker: "Realized Installations & Equipment",
    worksTitle1: "OUR",
    worksTitle2: "WORKS",
    wfAll: "All Works",
    wfBuffet: "Buffet Lines",
    wfCooking: "Heavy Cooking",
    wfStainless: "Stainless & Mobile",
    servKicker: "Dedicated Support",
    servTitle1: "OUR OFFERED",
    servTitle2: "SERVICES",
    servSub: "Comprehensive technical guidance before installation and dependable engineering care long after handover.",
    servQuoteTitle: "The Best Value Comes From Expertise & Reliability.",
    servQuoteSub: "Qualified Engineers, Genuine Spare Parts & Budget-Aligned Advice.",
    serv1Title: "Consultancy",
    serv1Desc: "We assist in choosing the best equipment that your kitchen requires according to your budget. Our experienced team not only supplies equipment, but also advises you to make the best out of your professional kitchen.",
    serv1B1: "Budget-Aligned Equipment Selection",
    serv1B2: "Kitchen Workflow Optimization",
    serv1B3: "Hospitality Specification Advisory",
    serv2Title: "After-Sale Service",
    serv2Desc: "Supplying all kinds of spare parts and presenting a special kind of after-sales service through a qualified and trained engineering and technician team to keep your operation running smoothly.",
    serv2B1: "All Kinds of Commercial Spare Parts",
    serv2B2: "Trained Engineering & Technician Team",
    serv2B3: "Dedicated Post-Installation Support",
    ctaEyebrow: "Start Your Project",
    ctaHeading: "Ready to Equip Your Kitchen?",
    ctaDesc: "Speak directly with our Hurghada specialists for tailored hospitality quotations and bespoke buffet designs.",
    ctaBtn: "Call Us Today",
    contactKicker: "Get In Touch",
    contactTitle1: "CONTACT",
    contactTitle2: "US",
    contactInvite: "Feel free to reach out to us for further information!",
    lblAddress: "Address",
    valAddress: "187 Al-Nour Street – Al Kawthar – Hurghada, Egypt",
    lblMobile: "Mobile",
    lblLandline: "Landline",
    lblEmail: "Email",
    copyBtn: "Copy",
    copiedToast: "Copied to clipboard!",
    formTitle: "Request a Project Quotation",
    formSub: "Send your project details directly to our sales engineers via WhatsApp or Email.",
    fNameLbl: "Your Name / Property Name",
    fTypeLbl: "Project Type",
    fScopeLbl: "Required Scope",
    fMsgLbl: "Project Details",
    optHotel: "Hotel / Resort",
    optRest: "Restaurant / Catering",
    optCruise: "Nile Cruise",
    optMaint: "Maintenance / Spare Parts",
    optBuffet: "Bespoke Buffet Counters",
    optMain: "Full Main Kitchen",
    optSteel: "Stainless Fabrication",
    optHoods: "Ventilation Hoods",
    fSubmitWa: "Send via WhatsApp",
    fCallDirect: "Call Direct: 015 56888143",
    footerCopy: "© Shadow Group — Hotel & Touristic Project Equipment • Hurghada, Egypt",
    lbHint: "Swipe, drag, or use arrow keys • Click image to zoom",
    featuredTag: "Featured Case Study →"
  },
  ar: {
    brandSub: "تجهيز الفنادق والمشروعات السياحية",
    navHome: "معرض الأعمال",
    navAbout: "عن الشركة",
    navScope: "نطاق العمل",
    navProjects: "المشروعات",
    navWorks: "أعمالنا",
    navServices: "خدماتنا",
    navContact: "تواصل معنا",
    callNow: "اتصل الآن",
    callPrimary: "اتصال: \u2066015 56888143\u2069",
    whatsappUs: "تواصل واتساب",
    heroEyebrow: "المطابخ الفندقية والتجارية • مصر",
    heroCallBtn: "اتصل الآن \u2066015 56888143\u2069",
    heroWaBtn: "استفسار عبر واتساب",
    heroExploreBtn: "تصفح أعمالنا",
    swipeHint: "اسحب للتنقل بين الأعمال",
    aboutKicker: "من نحن",
    aboutTitle1: "عن شركة",
    aboutTitle2: "شادو جروب",
    tabCompany: "عن الشركة",
    tabVision: "رؤيتنا",
    tabMission: "رسالتنا",
    aboutLead: "شادو جروب شركة رائدة في توريد معدات المطابخ الاحترافية وتصنيع وحدات الستانلس ستيل المخصصة للفنادق والمنتجعات والمطاعم ومشروعات الكاترينج في جميع أنحاء مصر.",
    aboutBody: "نركز على توظيف خبرتنا العميقة في المجال لرفع جودة وكفاءة معدات المطابخ التجارية المصنّعة محلياً في مصر بأعلى معايير النظافة والمتانة.",
    aboutCallout: "نخدم فنادق ومنتجعات البحر الأحمر والمطاعم والمراكب النيلية بمطابخ مصممة خصيصاً لتحقيق أعلى كفاءة تشغيلية وأناقة معمارية.",
    capMainLine: "خطوط المطبخ الرئيسي",
    capVentilation: "التهوية وأنظمة المطبخ",
    visionHeading: "رؤيتنا",
    visionLead: "أن نكون الاسم الأكثر ثقة في مصر في مجال معدات المطابخ الاحترافية وتصنيع الستانلس ستيل.",
    visionBody: "نُعرف بالتميز والنزاهة والخدمة التي تضع العميل في المقدمة، ونتطلع إلى مستقبل يعكس فيه كل مطبخ ننفذه الكفاءة والأمان والتصميم الذكي.",
    val1: "التميز والنزاهة",
    val2: "الكفاءة والأمان",
    val3: "التصميم الذكي",
    capStandards: "معايير الضيافة الفندقية",
    capDiningArch: "هندسة صالات البوفيه",
    missionHeading: "رسالتنا",
    missionLead: "تقديم حلول مطابخ مبتكرة وموثوقة ومخصصة تدعم قطاع الضيافة والخدمات الغذائية في مصر.",
    missionBody: "نهدف لوضع المعيار الأعلى للجودة والمتانة ورضا العملاء في كل مشروع ننفذه، مع التزام كامل بتميز الخدمة والخبرة التصنيعية المحلية.",
    val4: "متانة تدوم طويلاً",
    val5: "خبرة تصنيع محلية",
    val6: "رضا العملاء",
    capPartner: "شراكات طويلة الأمد",
    capLocalMfg: "حرفية التصنيع المحلي",
    pil1Title: "تخصص فندقي",
    pil1Desc: "حلول مخصصة لفنادق 5 نجوم والمنتجعات والمطاعم والمراكب النيلية.",
    pil2Title: "تصنيع حسب الطلب",
    pil2Desc: "دقة عالية في تصنيع وحدات الستانلس ستيل وكونترات البوفيه الفاخرة.",
    pil3Title: "جودة ودعم متكامل",
    pil3Desc: "استشارات فنية شاملة، قطع غيار، وفريق مهندسين وفنيين متخصصين.",
    coreCapTitle: "قدراتنا الفندقية الأساسية",
    cap1: "خطوط الطهي بالكهرباء والغاز",
    cap2: "الثلاجات وغرف التبريد",
    cap3: "ترابيزات وأحواض ستانلس ستيل",
    cap4: "شفاطات وهودات التهوية",
    cap5: "الأرفف والدواليب والتروليات",
    cap6: "بوفيهات ساخن وبارد ولايف كوكينج",
    scopeKicker: "القدرات والأنظمة المتكاملة",
    scopeTitle1: "نطاق",
    scopeTitle2: "العمل",
    scopeSub: "من خطوط المطابخ الفندقية الثقيلة إلى كونترات البوفيه المضيئة المصممة حسب الطلب — تصميم وتصنيع وتوريد وتركيب في جميع أنحاء مصر.",
    scopeAll: "جميع التخصصات (06)",
    scopeKitchen: "المطبخ الرئيسي والأنظمة",
    scopeBuffet: "كونترات البوفيه",
    projKicker: "سابقة الأعمال والثقة",
    projTitle1: "شريك النجاح لكبرى",
    projTitle2: "الفنادق والمنتجعات",
    projIntro: "اسمنا مرادف للنجاح والاعتمادية. نفذت شادو جروب مشروعات تجهيزات غذائية وبوفيهات لعدد كبير من الفنادق والمنتجعات والمطاعم والمشروعات السياحية في مصر.",
    capNileCruise: "بوفيه خارجي مضاء بالليد — المراكب النيلية",
    egyptBadge: "مصر",
    dahabKicker: "مشروع مميز",
    dahabTitle: "منتجع تروبيتال دهب — خطوط البوفيه واللايف كوكينج",
    dragGalleryHint: "اسحب للتصفح",
    worksKicker: "تنفيذات حقيقية ومعدات",
    worksTitle1: "أبرز",
    worksTitle2: "أعمالنا",
    wfAll: "كل الأعمال",
    wfBuffet: "خطوط البوفيه",
    wfCooking: "خطوط الطهي الثقيلة",
    wfStainless: "الستانلس والوحدات المتحركة",
    servKicker: "دعم فني متكامل",
    servTitle1: "الخدمات",
    servTitle2: "المقدّمة",
    servSub: "استشارات فنية دقيقة قبل التأسيس ودعم هندسي موثوق وقطع غيار بعد التسليم.",
    servQuoteTitle: "أفضل قيمة تأتي من الخبرة والاعتمادية.",
    servQuoteSub: "مهندسون مؤهلون، قطع غيار أصلية، وتوجيه يناسب ميزانيتك.",
    serv1Title: "الاستشارات الفنية",
    serv1Desc: "نساعدك في اختيار أفضل المعدات التي يحتاجها مطبخك بما يتناسب مع ميزانيتك. فريقنا ذو الخبرة لا يكتفي بالتوريد فقط، بل يوجهك لتحقيق أقصى استفادة وكفاءة من مطبخك الاحترافي.",
    serv1B1: "اختيار المعدات حسب الميزانية",
    serv1B2: "تحسين تدفق العمل داخل المطبخ",
    serv1B3: "استشارات فنية للمشروعات الفندقية",
    serv2Title: "خدمة ما بعد البيع",
    serv2Desc: "توفير جميع أنواع قطع الغيار وتقديم خدمة ما بعد بيع مميزة من خلال فريق مؤهل ومدرّب من المهندسين والفنيين لضمان استمرارية التشغيل بأعلى كفاءة.",
    serv2B1: "توفير جميع أنواع قطع الغيار",
    serv2B2: "فريق مهندسين وفنيين مدرّب",
    serv2B3: "متابعة وصيانة مستمرة بعد التركيب",
    ctaEyebrow: "ابدأ مشروعك",
    ctaHeading: "جاهز لتجهيز مطبخك؟",
    ctaDesc: "تواصل مباشرة مع فريقنا في الغردقة للحصول على عرض سعر مخصص وتصميمات بوفيه احترافية.",
    ctaBtn: "اتصل بنا اليوم",
    contactKicker: "تواصل معنا",
    contactTitle1: "بيانات",
    contactTitle2: "التواصل",
    contactInvite: "يسعدنا تواصلكم معنا في أي وقت لمزيد من المعلومات وعروض الأسعار!",
    lblAddress: "العنوان",
    valAddress: "187 شارع النور – الكوثر – الغردقة، مصر",
    lblMobile: "الموبايل",
    lblLandline: "الأرضي",
    lblEmail: "البريد الإلكتروني",
    copyBtn: "نسخ",
    copiedToast: "تم النسخ بنجاح!",
    formTitle: "اطلب عرض سعر لمشروعك",
    formSub: "أرسل تفاصيل مشروعك مباشرة إلى فريق المبيعات عبر واتساب أو اتصل بنا فوراً.",
    fNameLbl: "الاسم / اسم الفندق أو المشروع",
    fTypeLbl: "نوع المشروع",
    fScopeLbl: "التجهيزات المطلوبة",
    fMsgLbl: "تفاصيل المشروع",
    optHotel: "فندق / منتجع سياحي",
    optRest: "مطعم / كاترينج",
    optCruise: "مركب نيلي (نايل كروز)",
    optMaint: "صيانة / قطع غيار",
    optBuffet: "كونترات بوفيه مخصصة",
    optMain: "مطبخ رئيسي متكامل",
    optSteel: "تصنيع وحدات ستانلس ستيل",
    optHoods: "شفاطات وهودات تهوية",
    fSubmitWa: "إرسال الطلب عبر واتساب",
    fCallDirect: "اتصال مباشر: \u2066015 56888143\u2069",
    footerCopy: "© شادو جروب — تجهيز الفنادق والمشروعات السياحية • الغردقة، مصر",
    lbHint: "اسحب يميناً أو يساراً أو استخدم الأسهم • اضغط على الصورة للتكبير",
    featuredTag: "مشروع مميز ←"
  }
};

/* Showreel Slides Data */
const SHOWREEL_SLIDES = [
  {
    src: "assets/p06_img33_obj158_972x648.jpg",
    titleEn: "BESPOKE <span>HOTEL BUFFET</span> COUNTERS",
    titleAr: "كونترات <span>بوفيه فندقية</span> بتصميمات فاخرة",
    subEn: "Architectural backlit buffet lines, live cooking stations, and turnkey commercial kitchens engineered for five-star hotels and resorts across Egypt.",
    subAr: "خطوط بوفيه مضيئة ومحطات لايف كوكينج ومطابخ تجارية متكاملة مصممة ومصنّعة خصيصاً للفنادق والمنتجعات الفاخرة في مصر."
  },
  {
    src: "assets/p08_img39_obj184_1600x1200.jpg",
    titleEn: "TROPITAL DAHAB <span>RESORT SHOWCASE</span>",
    titleAr: "مشروع <span>منتجع تروبيتال دهب</span> السياحي",
    subEn: "Centerpiece cold & salad buffet islands with illuminated geometric fretwork, black granite tops, and custom stainless sneezeguards.",
    subAr: "جزر بوفيه مركزية للسلطات والمقبلات بإضاءة زخرفية مدمجة وأسطح جرانيت أسود وزجاج حماية ستانلس ستيل."
  },
  {
    src: "assets/p09_img49_obj214_1600x1200.jpg",
    titleEn: "SEAMLESS <span>RESORT DINING</span> ARCHITECTURE",
    titleAr: "تصميم متكامل <span>لصالات الطعام</span> والمنتجعات",
    subEn: "Harmonising interior aesthetics with effortless guest flow — delivering maximum buffet efficiency with optimal investment.",
    subAr: "تناغم تام مع الديكور الداخلي للمطعم وانسيابية في حركة النزلاء — أعلى كفاءة تشغيلية بأفضل استثمار."
  },
  {
    src: "assets/p07_img37_obj174_1024x768.jpg",
    titleEn: "NILE CRUISES &amp; <span>OUTDOOR DECKS</span>",
    titleAr: "بوفيهات <span>المراكب النيلية</span> والمساحات المفتوحة",
    subEn: "Weather-ready LED-illuminated buffet lines built for Farah Nile Cruise (Aswan) and Egypt’s premier coastal resorts.",
    subAr: "خطوط بوفيه خارجية مضاءة بالليد ومجهزة للعمل في الهواء الطلق للمراكب النيلية وكبرى المنتجعات الساحلية."
  },
  {
    src: "assets/p08_img41_obj189_1600x1200.jpg",
    titleEn: "LIVE COOKING &amp; <span>CANOPY HOODS</span>",
    titleAr: "محطات <span>اللايف كوكينج</span> وهودات التهوية",
    subEn: "Custom wood-clad ventilation canopies integrated seamlessly with griddles, bain-maries, and recessed warm plate storage.",
    subAr: "شفاطات وهودات تهوية مكسوّة بالخشب مدمجة مع الجريلات والبان ماري ووحدات تخزين الأطباق الساخنة."
  },
  {
    src: "assets/p04_img21_obj111_626x626.jpg",
    titleEn: "HEAVY-DUTY <span>MAIN KITCHENS</span>",
    titleAr: "تجهيز <span>المطابخ الرئيسية</span> للخدمة الشاقة",
    subEn: "Electric & gas ranges, commercial ovens, fryers, cold rooms, and hygienic local stainless-steel fabrication built to last.",
    subAr: "أفران ومواقد كهرباء وغاز وقلايات وغرف تبريد وتصنيع محلي لوحدات الستانلس ستيل بأعلى معايير الجودة."
  },
  {
    src: "assets/p11_img73_obj282_1152x538.jpg",
    titleEn: "PRECISION <span>LOCAL MANUFACTURING</span>",
    titleAr: "دقة <span>التصنيع المحلي</span> في مصر",
    subEn: "Serving Egypt’s leading hospitality brands from our Hurghada headquarters with turnkey consultancy and after-sale engineering.",
    subAr: "نخدم كبرى العلامات الفندقية في مصر من مقرنا بالغردقة باستشارات فنية متكاملة وخدمة ما بعد بيع موثوقة."
  }
];

const CLIENTS = [
  { num: "01", en: "Al-Batros", ar: "الباتروس (Al-Batros)" },
  { num: "02", en: "Hilton Long Beach", ar: "هيلتون لونج بيتش (Hilton Long Beach)" },
  { num: "03", en: "Lagona Vista", ar: "لاجونا فيستا (Lagona Vista)" },
  { num: "04", en: "Aqua Marine", ar: "أكوا مارين (Aqua Marine)" },
  { num: "05", en: "Jaz Grand Marsa", ar: "جاز جراند مرسى (Jaz Grand Marsa)" },
  { num: "06", en: "Nile Cruise", ar: "نايل كروز (Nile Cruise)" },
  { num: "07", en: "Jasmine Palace", ar: "ياسمين بالاس (Jasmine Palace)" },
  { num: "08", en: "Farah Nile Cruise (Aswan)", ar: "فرح نايل كروز – أسوان" },
  { num: "09", en: "Tropital Dahab Resort", ar: "منتجع تروبيتال دهب (Tropital Dahab)", featured: true }
];

const SCOPE_ITEMS = [
  {
    num: "01",
    cat: "kitchen",
    img: "assets/p04_img19_obj106_736x736.jpg",
    titleEn: "Equipment for the Main Kitchen",
    titleAr: "معدات المطبخ الرئيسي",
    descEn: "Manufactured electric and gas main kitchen equipment including commercial ovens, grills, and fryers, alongside refrigerators and cold rooms.",
    descAr: "تصنيع وتوريد معدات المطبخ الرئيسي بالكهرباء والغاز مثل الأفران والجريلات والقلايات، بالإضافة إلى الثلاجات وغرف التبريد.",
    bulletsEn: ["Electric & Gas Commercial Ovens", "Heavy-Duty Grills & Deep Fryers", "Commercial Refrigerators & Cold Rooms"],
    bulletsAr: ["أفران تجارية بالكهرباء والغاز", "جريلات وقلايات للخدمة الشاقة", "ثلاجات تجارية وغرف تبريد"]
  },
  {
    num: "02",
    cat: "kitchen",
    img: "assets/p04_img21_obj111_626x626.jpg",
    titleEn: "Stainless-Steel Tables & Sinks",
    titleAr: "تصميم وتصنيع ترابيزات وأحواض الستانلس",
    descEn: "Custom design and fabrication of stainless-steel tables and commercial sinks tailored to functional and hygienic kitchen standards.",
    descAr: "تصميم وتصنيع ترابيزات التحضير وأحواض الغسيل من الستانلس ستيل بما يحقق المتطلبات التشغيلية والصحية للمطابخ التجارية.",
    bulletsEn: ["Custom Preparation Work Tables", "Hygienic Commercial Sinks", "Ergonomic Kitchen Layouts"],
    bulletsAr: ["ترابيزات تحضير بمقاسات مخصصة", "أحواض غسيل صحية للخدمة الشاقة", "تخطيط مريح لمساحات العمل"]
  },
  {
    num: "03",
    cat: "kitchen",
    img: "assets/p05_img26_obj136_1024x683.jpg",
    titleEn: "Kitchen Ventilation Hoods",
    titleAr: "شفاطات وهودات التهوية",
    descEn: "Manufacturing and professional installation of commercial kitchen ventilation and extraction hoods engineered for clean airflow.",
    descAr: "تصنيع وتركيب هودات وشفاطات تهوية المطابخ التجارية لضمان سحب فعّال للأدخنة وبيئة عمل آمنة ونظيفة.",
    bulletsEn: ["Custom-Sized Extraction Hoods", "Professional On-Site Installation", "Safe & Clean Kitchen Airflow"],
    bulletsAr: ["تصنيع هودات بمقاسات مخصصة", "تركيب احترافي في الموقع", "توزيع وسحب هواء آمن وفعّال"]
  },
  {
    num: "04",
    cat: "kitchen",
    img: "assets/p11_img83_obj307_896x896.jpg",
    titleEn: "Storage & Trolley Solutions",
    titleAr: "حلول التخزين والتروليات",
    descEn: "Providing durable storage solutions including heavy-duty shelving units, stainless cabinets, and mobile service trolleys.",
    descAr: "توفير حلول التخزين المتكاملة بما يشمل وحدات الأرفف والدواليب الستانلس ستيل وتروليات الخدمة والحفلات.",
    bulletsEn: ["Heavy-Duty Shelving Units", "Stainless Storage Cabinets", "Mobile Banquet & Service Trolleys"],
    bulletsAr: ["وحدات أرفف تخزين متينة", "دواليب تخزين ستانلس ستيل", "تروليات خدمة وحفلات متحركة"]
  },
  {
    num: "05",
    cat: "kitchen",
    img: "assets/p11_img71_obj277_896x896.jpg",
    titleEn: "Stainless-Steel Kitchen Units",
    titleAr: "وحدات ومكملات الستانلس ستيل",
    descEn: "Precision fabrication of complete stainless-steel kitchen units, hygienic worktops, sinks, and integrated storage systems.",
    descAr: "تصنيع وحدات المطابخ الستانلس ستيل وأسطح العمل والأحواض وأنظمة التخزين المدمجة بدقة عالية.",
    bulletsEn: ["Seamless Hygienic Worktops", "Integrated Sinks & Prep Units", "Durable Egyptian Fabrication"],
    bulletsAr: ["أسطح عمل صحية وسهلة التنظيف", "وحدات تحضير وأحواض مدمجة", "جودة تصنيع محلي عالية المتانة"]
  },
  {
    num: "06",
    cat: "buffet",
    img: "assets/p06_img33_obj158_972x648.jpg",
    titleEn: "Bespoke Buffet Counters",
    titleAr: "كونترات البوفيه المصممة حسب الطلب",
    descEn: "Design, manufacture, and supply of hot, cold, and live cooking buffet counters harmonising with every hotel & resort dining interior.",
    descAr: "تصميم وتصنيع وتوريد كونترات البوفيه الساخن والبارد واللايف كوكينج بأرقى التشطيبات المتناغمة مع الديكور الداخلي للفنادق.",
    bulletsEn: ["Hot, Cold & Salad Display Sections", "Integrated Live Cooking Stations", "Optimal Investment & Luxury Finish"],
    bulletsAr: ["أقسام عرض ساخن وبارد وسلطات", "محطات طهي مباشر (لايف كوكينج)", "تشطيبات فاخرة بأفضل استثمار"]
  }
];

const DAHAB_PHOTOS = [
  { src: "assets/p08_img39_obj184_1600x1200.jpg", en: "Centerpiece Cold & Salad Island", ar: "جزيرة بوفيه السلطات المركزية" },
  { src: "assets/p08_img41_obj189_1600x1200.jpg", en: "Wood-Clad Canopy & Live Cooking Line", ar: "خط اللايف كوكينج وهود الخشب" },
  { src: "assets/p09_img49_obj214_1600x1200.jpg", en: "Main Dining Hall — Seamless Flow", ar: "صالة الطعام الرئيسية — تروبيتال دهب" },
  { src: "assets/p08_img43_obj194_1600x1200.jpg", en: "Hot Display & Warm Plate Storage", ar: "خط الساخن وتخزين الأطباق المضيء" },
  { src: "assets/p09_img53_obj224_1200x1600.jpg", en: "Illuminated Lattice Island Detail", ar: "تفاصيل الإضاءة الزخرفية للجزيرة", portrait: true },
  { src: "assets/p08_img45_obj199_1600x1200.jpg", en: "Integrated Griddle & Bain-Marie", ar: "وحدة الجريل والبان ماري المدمجة" },
  { src: "assets/p09_img55_obj229_1200x1600.jpg", en: "Black Granite & Glass Sneezeguard", ar: "أسطح الجرانيت وزجاج الحماية", portrait: true },
  { src: "assets/p08_img47_obj204_1600x1200.jpg", en: "L-Shaped Corner Service Counter", ar: "كونتر خدمة زاوية بإضاءة خلفية" },
  { src: "assets/p09_img57_obj234_1200x1600.jpg", en: "Daylit Arched Window Buffet Line", ar: "خط بوفيه بجوار نافذة المنتجع", portrait: true },
  { src: "assets/p09_img51_obj219_1600x1200.jpg", en: "Architectural Column Integration", ar: "دمج معماري للعمود مع جزيرة البوفيه" }
];

const WORKS_ITEMS = [
  { num: "01", cat: "buffet", mode: "cover", src: "assets/p11_img73_obj282_1152x538.jpg", en: "Panoramic Stone-Clad Resort Buffet Line", ar: "خط بوفيه فندقي بانورامي بزجاج حماية" },
  { num: "02", cat: "buffet", mode: "cover", src: "assets/p10_img59_obj242_538x404.jpg", en: "Granite Chafing Buffet Line", ar: "خط بوفيه جرانيت بسخانات شافينج ديش" },
  { num: "03", cat: "buffet", mode: "cover", src: "assets/p10_img61_obj247_768x576.jpg", en: "Backlit Lattice Corner Buffet", ar: "بوفيه زاوية بواجهات مضيئة" },
  { num: "04", cat: "buffet", mode: "cover", src: "assets/p10_img63_obj252_768x576.jpg", en: "LED-Lit Granite Serving Station", ar: "محطة تقديم جرانيت بإضاءة LED" },
  { num: "05", cat: "cooking", mode: "contain", src: "assets/p10_img65_obj259_452x308.jpg", en: "Heavy-Duty 6-Plate Electric Range & Oven", ar: "بوتاجاز كهربائي 6 بلاطات بفرن للخدمة الشاقة" },
  { num: "06", cat: "cooking", mode: "contain", src: "assets/p10_img69_obj269_421x359.jpg", en: "Heavy-Duty 6-Burner Gas Range & Oven", ar: "بوتاجاز غاز 6 شعلات بفرن فندقي" },
  { num: "07", cat: "cooking", mode: "cover", src: "assets/p10_img67_obj264_662x432.jpg", en: "Twin-Well Commercial Deep Fryer", ar: "قلاية تجارية مزدوجة الحوض" },
  { num: "08", cat: "cooking", mode: "cover", bg: "#B5B6BE", src: "assets/p11_img77_obj292_896x896.jpg", en: "Commercial Chargrill Unit", ar: "وحدة جريل شواء تجارية" },
  { num: "09", cat: "cooking", mode: "cover", src: "assets/p11_img79_obj297_896x896.jpg", en: "6-Well Recessed Warming Station", ar: "وحدة تسخين مدمجة 6 عيون" },
  { num: "10", cat: "stainless", mode: "cover", src: "assets/p11_img71_obj277_896x896.jpg", en: "Double-Tier Stainless Prep & Pass Table", ar: "ترابيزة تحضير وباص ستانلس دورين" },
  { num: "11", cat: "stainless", mode: "contain", bg: "#EEE6EC", src: "assets/p11_img75_obj287_328x667.jpg", en: "Hands-Free Hygienic Wash Station", ar: "حوض غسيل أيدي صحي ستانلس ستيل" },
  { num: "12", cat: "stainless", mode: "contain", src: "assets/p11_img81_obj302_545x562.jpg", en: "Double-Door Heated Banquet Cabinet", ar: "كابينة تسخين حفلات ببابين متحركة" },
  { num: "13", cat: "stainless", mode: "cover", src: "assets/p11_img83_obj307_896x896.jpg", en: "Mobile Insulated Banquet Trolley", ar: "ترولي حفلات معزول ستانلس ستيل" }
];

let currentLang = localStorage.getItem("sg_lang") || "en";
let reelIdx = 0;
let reelTimer = null;
let reelPaused = false;
let currentScopeFilter = "all";
let currentWorkFilter = "all";

/* =========================================================
   INIT
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  buildShowreel();
  buildMarquee();
  buildClients();
  buildDahabRail();
  renderScopeCards("all");
  renderWorksGrid("all");
  applyLanguage(currentLang, false);
  setupNavbarAndScroll();
  setupPillTabs();
  setupShowreelGestures();
  setupDahabDrag();
  setupLightbox();
  setupCopyAndForm();
  setupRevealObserver();
});

/* =========================================================
   LANGUAGE ENGINE (AR RTL <-> EN LTR)
   ========================================================= */
function applyLanguage(lang, save = true) {
  currentLang = lang;
  if (save) localStorage.setItem("sg_lang", lang);

  const html = document.documentElement;
  html.lang = lang;
  html.dir = lang === "ar" ? "rtl" : "ltr";

  const dict = TRANSLATIONS[lang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });

  // Update placeholders
  document.querySelectorAll("[data-placeholder-en]").forEach((el) => {
    el.placeholder = lang === "ar" ? el.getAttribute("data-placeholder-ar") : el.getAttribute("data-placeholder-en");
  });

  // Update toggle pill active state
  document.querySelectorAll(".lang-opt").forEach((opt) => {
    opt.classList.toggle("active", opt.dataset.lang === lang);
  });

  // Refresh dynamic sections
  updateShowreelText(false);
  buildClients();
  buildDahabRail();
  renderScopeCards(currentScopeFilter);
  renderWorksGrid(currentWorkFilter);

  // Recalculate animated tab indicators after direction flip
  requestAnimationFrame(() => {
    document.querySelectorAll(".pill-tabs").forEach(positionTabIndicator);
  });
}

document.getElementById("langToggle").addEventListener("click", () => {
  applyLanguage(currentLang === "en" ? "ar" : "en");
});

/* =========================================================
   CINEMATIC HORIZONTAL SHOWREEL + DRAG/SWIPE GESTURES
   ========================================================= */
function buildShowreel() {
  const track = document.getElementById("reelTrack");
  const thumbs = document.getElementById("reelThumbs");
  document.getElementById("reelTotalNum").textContent = String(SHOWREEL_SLIDES.length).padStart(2, "0");

  track.innerHTML = SHOWREEL_SLIDES.map((s, i) => `
    <div class="reel-slide ${i === 0 ? "is-active" : ""}" data-slide="${i}">
      <img src="${s.src}" alt="Shadow Group Showcase ${i + 1}" ${i > 1 ? 'loading="lazy"' : ''} />
    </div>
  `).join("");

  thumbs.innerHTML = SHOWREEL_SLIDES.map((s, i) => `
    <button class="reel-thumb ${i === 0 ? "active" : ""}" data-goto="${i}" type="button" aria-label="Slide ${i + 1}">
      <img src="${s.src}" alt="" />
      <span class="reel-thumb__bar"><span class="reel-thumb__fill"></span></span>
    </button>
  `).join("");

  thumbs.querySelectorAll(".reel-thumb").forEach((btn) => {
    btn.addEventListener("click", () => {
      goToSlide(Number(btn.dataset.goto));
      restartReelAutoplay();
    });
  });

  document.getElementById("reelPrev").addEventListener("click", () => {
    goToSlide(reelIdx - 1);
    restartReelAutoplay();
  });
  document.getElementById("reelNext").addEventListener("click", () => {
    goToSlide(reelIdx + 1);
    restartReelAutoplay();
  });

  const playBtn = document.getElementById("reelPlayPause");
  playBtn.addEventListener("click", () => {
    reelPaused = !reelPaused;
    document.getElementById("showreel").classList.toggle("paused", reelPaused);
    document.getElementById("iconPause").style.display = reelPaused ? "none" : "block";
    document.getElementById("iconPlay").style.display = reelPaused ? "block" : "none";
    if (reelPaused) clearInterval(reelTimer);
    else restartReelAutoplay();
  });

  updateShowreelText(false);
  restartReelAutoplay();
}

function goToSlide(idx) {
  const total = SHOWREEL_SLIDES.length;
  reelIdx = (idx + total) % total;
  const track = document.getElementById("reelTrack");
  track.style.transform = `translate3d(-${reelIdx * 100}%, 0, 0)`;

  document.querySelectorAll(".reel-slide").forEach((s, i) => {
    s.classList.toggle("is-active", i === reelIdx);
  });

  // Reset progress bar animation cleanly
  document.querySelectorAll(".reel-thumb").forEach((t, i) => {
    t.classList.remove("active");
    if (i === reelIdx) {
      void t.offsetWidth;
      t.classList.add("active");
    }
  });

  document.getElementById("reelCurrentNum").textContent = String(reelIdx + 1).padStart(2, "0");
  updateShowreelText(true);
}

function updateShowreelText(animate) {
  const s = SHOWREEL_SLIDES[reelIdx];
  const titleEl = document.getElementById("reelTitle");
  const subEl = document.getElementById("reelSubtitle");
  const titleHtml = currentLang === "ar" ? s.titleAr : s.titleEn;
  const subTxt = currentLang === "ar" ? s.subAr : s.subEn;

  if (!animate) {
    titleEl.innerHTML = titleHtml;
    subEl.textContent = subTxt;
    return;
  }
  titleEl.classList.add("hero-text-swap");
  subEl.classList.add("hero-text-swap");
  setTimeout(() => {
    titleEl.innerHTML = titleHtml;
    subEl.textContent = subTxt;
    titleEl.classList.remove("hero-text-swap");
    subEl.classList.remove("hero-text-swap");
  }, 190);
}

function restartReelAutoplay() {
  clearInterval(reelTimer);
  if (reelPaused) return;
  reelTimer = setInterval(() => {
    goToSlide(reelIdx + 1);
  }, 5500);
}

function setupShowreelGestures() {
  const vp = document.getElementById("reelViewport");
  const track = document.getElementById("reelTrack");
  let startX = 0, deltaX = 0, dragging = false;

  vp.addEventListener("pointerdown", (e) => {
    if (e.target.closest("a, button")) return;
    dragging = true;
    startX = e.clientX;
    deltaX = 0;
    vp.classList.add("dragging");
    vp.setPointerCapture(e.pointerId);
    clearInterval(reelTimer);
  });

  vp.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    deltaX = e.clientX - startX;
    const pct = (deltaX / vp.clientWidth) * 100;
    track.style.transform = `translate3d(${-reelIdx * 100 + pct}%, 0, 0)`;
  });

  const endDrag = () => {
    if (!dragging) return;
    dragging = false;
    vp.classList.remove("dragging");
    if (Math.abs(deltaX) > vp.clientWidth * 0.12) {
      goToSlide(deltaX < 0 ? reelIdx + 1 : reelIdx - 1);
    } else {
      track.style.transform = `translate3d(-${reelIdx * 100}%, 0, 0)`;
    }
    restartReelAutoplay();
  };

  vp.addEventListener("pointerup", endDrag);
  vp.addEventListener("pointercancel", endDrag);
}

/* =========================================================
   CONTINUOUS MARQUEE & CLIENTS & DAHAB RAIL
   ========================================================= */
function buildMarquee() {
  const track = document.getElementById("marqueeTrack");
  const names = CLIENTS.map((c) => `<span class="marquee-item">${c.en}</span>`).join("");
  track.innerHTML = names + names; // Duplicate for infinite seamless scroll
}

function buildClients() {
  const grid = document.getElementById("clientBadgesGrid");
  const featLabel = TRANSLATIONS[currentLang].featuredTag;
  grid.innerHTML = CLIENTS.map((c) => `
    <div class="client-badge ${c.featured ? "client-badge--hero" : ""}">
      <div style="display:flex;align-items:center;gap:12px;">
        <span class="client-badge__num">${c.num}</span>
        <span class="client-badge__name">${currentLang === "ar" ? c.ar : c.en}</span>
      </div>
      ${c.featured ? `<span style="font-family:var(--font-display);font-size:0.78rem;font-weight:700;">${featLabel}</span>` : ""}
    </div>
  `).join("");
}

function buildDahabRail() {
  const rail = document.getElementById("dahabRail");
  rail.innerHTML = DAHAB_PHOTOS.map((p) => `
    <figure class="dahab-card ${p.portrait ? "portrait" : ""} lightbox-trigger"
      data-lightbox-src="${p.src}"
      data-caption-en="Tropital Dahab Resort — ${p.en}"
      data-caption-ar="منتجع تروبيتال دهب — ${p.ar}">
      <img src="${p.src}" alt="${currentLang === "ar" ? p.ar : p.en}" loading="lazy" />
      <figcaption class="orange-glow-cap">${currentLang === "ar" ? p.ar : p.en}</figcaption>
    </figure>
  `).join("");
  bindLightboxTriggers();
}

function setupDahabDrag() {
  const rail = document.getElementById("dahabRail");
  let isDown = false, startX = 0, scrollStart = 0, moved = false;

  rail.addEventListener("pointerdown", (e) => {
    isDown = true;
    moved = false;
    startX = e.clientX;
    scrollStart = rail.scrollLeft;
    rail.classList.add("dragging");
  });
  rail.addEventListener("pointermove", (e) => {
    if (!isDown) return;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 6) moved = true;
    rail.scrollLeft = scrollStart - dx * 1.3;
  });
  const stop = () => {
    isDown = false;
    rail.classList.remove("dragging");
    setTimeout(() => { moved = false; }, 50);
  };
  rail.addEventListener("pointerup", stop);
  rail.addEventListener("pointerleave", stop);
  rail.addEventListener("click", (e) => {
    if (moved) { e.preventDefault(); e.stopPropagation(); }
  }, true);

  document.getElementById("dahabPrev").addEventListener("click", () => {
    const dir = document.documentElement.dir === "rtl" ? 1 : -1;
    rail.scrollBy({ left: dir * 360, behavior: "smooth" });
  });
  document.getElementById("dahabNext").addEventListener("click", () => {
    const dir = document.documentElement.dir === "rtl" ? -1 : 1;
    rail.scrollBy({ left: dir * 360, behavior: "smooth" });
  });
}

/* =========================================================
   SCOPE CARDS & WORKS GRID WITH SMOOTH FILTERING
   ========================================================= */
function renderScopeCards(filter) {
  currentScopeFilter = filter;
  const grid = document.getElementById("scopeCardsGrid");
  const list = filter === "all" ? SCOPE_ITEMS : SCOPE_ITEMS.filter((i) => i.cat === filter);

  grid.innerHTML = list.map((item, idx) => {
    const title = currentLang === "ar" ? item.titleAr : item.titleEn;
    const desc = currentLang === "ar" ? item.descAr : item.descEn;
    const bullets = currentLang === "ar" ? item.bulletsAr : item.bulletsEn;
    return `
      <article class="scope-card" style="animation-delay:${idx * 55}ms">
        <span class="scope-card__num">${item.num}</span>
        <div>
          <h3>${title}</h3>
          <p>${desc}</p>
          <ul class="scope-card__bullets">
            ${bullets.map((b) => `<li>${b}</li>`).join("")}
          </ul>
        </div>
        <div class="scope-card__thumb lightbox-trigger" data-lightbox-src="${item.img}" data-caption-en="${item.titleEn}" data-caption-ar="${item.titleAr}">
          <img src="${item.img}" alt="${title}" loading="lazy" ${item.img.includes('p04_img19') ? 'style="transform:scale(1.12);transform-origin:right top;"' : ''} ${item.img.includes('p06_img33') ? 'style="transform:scale(1.12);transform-origin:left top;"' : ''} />
        </div>
      </article>
    `;
  }).join("");
  bindLightboxTriggers();
}

function renderWorksGrid(filter) {
  currentWorkFilter = filter;
  const grid = document.getElementById("worksGrid");
  const list = filter === "all" ? WORKS_ITEMS : WORKS_ITEMS.filter((i) => i.cat === filter);

  grid.innerHTML = list.map((item, idx) => {
    const name = currentLang === "ar" ? item.ar : item.en;
    const bgStyle = item.bg ? `style="background:${item.bg};"` : "";
    return `
      <article class="work-card lightbox-trigger" style="animation-delay:${idx * 45}ms"
        data-lightbox-src="${item.src}" data-caption-en="${item.en}" data-caption-ar="${item.ar}">
        <div class="work-card__media work-card__media--${item.mode}" ${bgStyle}>
          <img src="${item.src}" alt="${name}" loading="lazy" />
          <span class="work-zoom-pill" aria-hidden="true">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>
          </span>
        </div>
        <div class="work-card__foot">
          <span class="work-card__name">${name}</span>
          <span class="work-card__num">${item.num}</span>
        </div>
      </article>
    `;
  }).join("");
  bindLightboxTriggers();
}

/* =========================================================
   ANIMATED SLIDING PILL TABS ENGINE
   ========================================================= */
function positionTabIndicator(groupEl) {
  const activeBtn = groupEl.querySelector(".pill-tab.active");
  const indicator = groupEl.querySelector(".pill-tabs__indicator");
  if (!activeBtn || !indicator) return;
  indicator.style.width = `${activeBtn.offsetWidth}px`;
  indicator.style.transform = `translateX(${activeBtn.offsetLeft}px)`;
}

function setupPillTabs() {
  document.querySelectorAll(".pill-tabs").forEach((group) => {
    const buttons = group.querySelectorAll(".pill-tab");
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        buttons.forEach((b) => {
          b.classList.remove("active");
          b.setAttribute("aria-selected", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-selected", "true");
        positionTabIndicator(group);

        // About / Vision / Mission Panel Switch
        if (btn.dataset.tab) {
          document.querySelectorAll("#about .tab-panel").forEach((p) => p.classList.remove("active"));
          const target = document.getElementById(btn.dataset.tab);
          if (target) target.classList.add("active");
        }
        // Scope Filter
        if (btn.dataset.scopeFilter) {
          renderScopeCards(btn.dataset.scopeFilter);
        }
        // Works Filter
        if (btn.dataset.workFilter) {
          renderWorksGrid(btn.dataset.workFilter);
        }
      });
    });

    positionTabIndicator(group);
  });

  window.addEventListener("resize", () => {
    document.querySelectorAll(".pill-tabs").forEach(positionTabIndicator);
  });
}

/* =========================================================
   FULL-SCREEN GESTURE LIGHTBOX (SWIPE, DRAG, KEYS & ZOOM)
   ========================================================= */
let lbItems = [];
let lbIndex = 0;

function bindLightboxTriggers() {
  const triggers = [...document.querySelectorAll(".lightbox-trigger")];
  lbItems = triggers.map((el) => ({
    src: el.getAttribute("data-lightbox-src"),
    en: el.getAttribute("data-caption-en") || "",
    ar: el.getAttribute("data-caption-ar") || ""
  }));

  triggers.forEach((el, idx) => {
    if (el.dataset.lbBound) return;
    el.dataset.lbBound = "1";
    el.addEventListener("click", () => {
      // Compute fresh index based on current DOM list
      const all = [...document.querySelectorAll(".lightbox-trigger")];
      lbItems = all.map((n) => ({
        src: n.getAttribute("data-lightbox-src"),
        en: n.getAttribute("data-caption-en") || "",
        ar: n.getAttribute("data-caption-ar") || ""
      }));
      openLightbox(all.indexOf(el));
    });
  });
}

function openLightbox(index) {
  if (!lbItems.length) return;
  lbIndex = (index + lbItems.length) % lbItems.length;
  const lb = document.getElementById("lightbox");
  lb.classList.add("open");
  lb.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  renderLightboxFrame();
}

function closeLightbox() {
  const lb = document.getElementById("lightbox");
  lb.classList.remove("open");
  lb.setAttribute("aria-hidden", "true");
  document.getElementById("lbImg").classList.remove("zoomed");
  document.body.style.overflow = "";
}

function renderLightboxFrame() {
  const item = lbItems[lbIndex];
  const img = document.getElementById("lbImg");
  img.classList.remove("zoomed");
  img.style.opacity = "0";
  setTimeout(() => {
    img.src = item.src;
    img.alt = currentLang === "ar" ? item.ar : item.en;
    img.style.opacity = "1";
  }, 110);
  document.getElementById("lbCaption").textContent = currentLang === "ar" ? item.ar : item.en;
  document.getElementById("lbCounter").textContent =
    `${String(lbIndex + 1).padStart(2, "0")} / ${String(lbItems.length).padStart(2, "0")}`;
}

function setupLightbox() {
  const img = document.getElementById("lbImg");
  const stage = document.getElementById("lbStage");

  document.getElementById("lbClose").addEventListener("click", closeLightbox);
  document.getElementById("lbBackdrop").addEventListener("click", closeLightbox);
  document.getElementById("lbPrev").addEventListener("click", () => {
    lbIndex = (lbIndex - 1 + lbItems.length) % lbItems.length;
    renderLightboxFrame();
  });
  document.getElementById("lbNext").addEventListener("click", () => {
    lbIndex = (lbIndex + 1) % lbItems.length;
    renderLightboxFrame();
  });

  const toggleZoom = () => img.classList.toggle("zoomed");
  document.getElementById("lbZoom").addEventListener("click", toggleZoom);
  img.addEventListener("click", toggleZoom);

  // Swipe / Drag gesture inside Lightbox
  let startX = 0, dx = 0, swiping = false;
  stage.addEventListener("pointerdown", (e) => {
    if (img.classList.contains("zoomed")) return;
    swiping = true;
    startX = e.clientX;
    dx = 0;
  });
  stage.addEventListener("pointermove", (e) => {
    if (!swiping) return;
    dx = e.clientX - startX;
    img.style.transform = `translateX(${dx * 0.45}px)`;
  });
  const endSwipe = () => {
    if (!swiping) return;
    swiping = false;
    img.style.transform = "";
    if (Math.abs(dx) > 65) {
      lbIndex = dx < 0 ? (lbIndex + 1) % lbItems.length : (lbIndex - 1 + lbItems.length) % lbItems.length;
      renderLightboxFrame();
    }
  };
  stage.addEventListener("pointerup", endSwipe);
  stage.addEventListener("pointercancel", endSwipe);

  // Keyboard navigation
  document.addEventListener("keydown", (e) => {
    if (!document.getElementById("lightbox").classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    else if (e.key === "ArrowRight") {
      lbIndex = (lbIndex + 1) % lbItems.length;
      renderLightboxFrame();
    } else if (e.key === "ArrowLeft") {
      lbIndex = (lbIndex - 1 + lbItems.length) % lbItems.length;
      renderLightboxFrame();
    }
  });
}

/* =========================================================
   NAVBAR, MOBILE DRAWER, SCROLL PROGRESS & REVEAL OBSERVER
   ========================================================= */
function setupNavbarAndScroll() {
  const navbar = document.getElementById("navbar");
  const progress = document.getElementById("scrollProgress");
  const topBtn = document.getElementById("scrollTopBtn");
  const navLinks = [...document.querySelectorAll(".nav-link")];
  const sections = navLinks.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);

  const onScroll = () => {
    const y = window.scrollY;
    navbar.classList.toggle("scrolled", y > 40);
    topBtn.classList.toggle("visible", y > 480);
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = maxScroll > 0 ? `${(y / maxScroll) * 100}%` : "0%";

    let currentId = sections[0]?.id;
    for (const sec of sections) {
      if (y >= sec.offsetTop - 160) currentId = sec.id;
    }
    navLinks.forEach((a) => {
      a.classList.toggle("active", a.getAttribute("href") === `#${currentId}`);
    });
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  topBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  // Mobile Drawer
  const drawer = document.getElementById("mobileDrawer");
  const openDrawer = () => { drawer.classList.add("open"); drawer.setAttribute("aria-hidden", "false"); };
  const closeDrawer = () => { drawer.classList.remove("open"); drawer.setAttribute("aria-hidden", "true"); };

  document.getElementById("menuToggle").addEventListener("click", openDrawer);
  document.getElementById("drawerClose").addEventListener("click", closeDrawer);
  document.getElementById("drawerBackdrop").addEventListener("click", closeDrawer);
  drawer.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeDrawer));
}

function setupRevealObserver() {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("in-view");
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((el) => obs.observe(el));
}

/* =========================================================
   COPY TO CLIPBOARD & WHATSAPP QUOTE FORM
   ========================================================= */
function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 2300);
}

function setupCopyAndForm() {
  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const val = btn.dataset.copy;
      try {
        await navigator.clipboard.writeText(val);
      } catch {
        const ta = document.createElement("textarea");
        ta.value = val;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
      }
      showToast(TRANSLATIONS[currentLang].copiedToast);
    });
  });

  document.getElementById("quoteForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("qName").value.trim();
    const type = document.getElementById("qType").value;
    const scope = document.getElementById("qScope").value;
    const msg = document.getElementById("qMsg").value.trim();

    const text = currentLang === "ar"
      ? `مرحباً شادو جروب،\nالاسم / المشروع: ${name}\nنوع المشروع: ${type}\nالتجهيزات المطلوبة: ${scope}\nالتفاصيل: ${msg || "يرجى التواصل لتحديد موعد وعرض سعر."}`
      : `Hello Shadow Group,\nName / Property: ${name}\nProject Type: ${type}\nRequired Scope: ${scope}\nDetails: ${msg || "Please contact us for a project quotation."}`;

    window.open(`https://wa.me/201556888143?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  });
}
