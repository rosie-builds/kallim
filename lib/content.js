// Sample marketing content for the Kallim demo. Names, quotes and prices are illustrative.

export const STATS = [
  { value: '4,800+', key: 'hero.stat1' },
  { value: '45', key: 'hero.stat2' },
  { value: '4.8/5', key: 'hero.stat3' },
];

export const TEACHERS = [
  {
    id: 'mariam',
    name: { ar: 'مريم حسن', en: 'Mariam Hassan' },
    role: { ar: 'مدرّسة محادثة · A1–B1', en: 'Conversation teacher · A1–B1' },
    image: 'teacher-1.webp',
    bio: {
      ar: 'عاشت في لندن ٦ سنين ودرّست إنجليزي لأكثر من ٧٠٠ طالب مصري. بتشرح بالمصري وبتخليك تتكلم من أول دقيقة.',
      en: 'Six years in London and 700+ Egyptian students taught. Explains in Egyptian and gets you speaking in the first minute.',
    },
    languages: { ar: 'عربي · إنجليزي', en: 'Arabic · English' },
    years: 8,
  },
  {
    id: 'adel',
    name: { ar: 'عادل شريف', en: 'Adel Sherif' },
    role: { ar: 'مدرّس شغل ومقابلات · B1–C1', en: 'Work and interviews · B1–C1' },
    image: 'teacher-2.webp',
    bio: {
      ar: 'اشتغل ٩ سنين في فرق منتجات في دبي وأمستردام. متخصص في مقابلات الشغل والإنجليزي المهني.',
      en: 'Nine years in product teams in Dubai and Amsterdam. Specialises in job interviews and professional English.',
    },
    languages: { ar: 'عربي · إنجليزي · هولندي', en: 'Arabic · English · Dutch' },
    years: 9,
  },
  {
    id: 'hala',
    name: { ar: 'هالة منصور', en: 'Hala Mansour' },
    role: { ar: 'مدرّسة كتابة وأكاديمي · B2–C1', en: 'Writing and academic · B2–C1' },
    image: 'teacher-3.webp',
    bio: {
      ar: 'دكتورة في اللغويات التطبيقية، بتراجع كتابتك سطر بسطر وبتديك نسخة مصححة بشرح.',
      en: 'PhD in applied linguistics. Reviews your writing line by line and returns an annotated version.',
    },
    languages: { ar: 'عربي · إنجليزي', en: 'Arabic · English' },
    years: 12,
  },
  {
    id: 'youssef',
    name: { ar: 'يوسف كامل', en: 'Youssef Kamel' },
    role: { ar: 'مدرّس نطق وصوت · A2–C1', en: 'Pronunciation and voice · A2–C1' },
    image: 'teacher-4.webp',
    bio: {
      ar: 'مدرب صوت وممثل صوتي. بيشتغل على النطق والإيقاع والحاجات اللي بتخلي الإنجليزي يبان طبيعي.',
      en: 'Voice coach and voice actor. Works on pronunciation, rhythm and the details that make English sound natural.',
    },
    languages: { ar: 'عربي · إنجليزي', en: 'Arabic · English' },
    years: 7,
  },
];

export const TESTIMONIALS = [
  {
    name: { ar: 'نور ع.', en: 'Nour A.' },
    role: { ar: 'محاسبة · القاهرة', en: 'Accountant · Cairo' },
    quote: {
      ar: 'كنت بفهم كل حاجة وبسكت في الميتنج. بعد شهرين بقيت بقول رأيي من غير ما أجهز الجملة في دماغي.',
      en: 'I understood everything but went silent in meetings. Two months in, I give my opinion without rehearsing it in my head.',
    },
    from: 'A2',
    to: 'B1',
  },
  {
    name: { ar: 'كريم س.', en: 'Karim S.' },
    role: { ar: 'مطوّر · الإسكندرية', en: 'Developer · Alexandria' },
    quote: {
      ar: 'أحسن حاجة إن الدرس ٧ دقايق. مش بفتح فيديو ساعة وبنسى. بذاكر في المترو وبكمل.',
      en: 'The seven-minute lesson is the point. I am not opening a one-hour video and forgetting it. I study on the metro and keep going.',
    },
    from: 'B1',
    to: 'B2',
  },
  {
    name: { ar: 'مي عبد الله', en: 'Mai Abdullah' },
    role: { ar: 'مصممة · المنصورة', en: 'Designer · Mansoura' },
    quote: {
      ar: 'التمارين بتصحح وتشرح ليه. أول مرة أفهم الفرق بين present perfect والماضي العادي.',
      en: 'The exercises check the answer and explain why. First time I actually understood present perfect versus past simple.',
    },
    from: 'A2',
    to: 'B1',
  },
  {
    name: { ar: 'أحمد ر.', en: 'Ahmed R.' },
    role: { ar: 'مبيعات · دبي', en: 'Sales · Dubai' },
    quote: {
      ar: 'عرضت على عميل أجنبي لأول مرة بعد C1. العرض كان بالإنجليزي وكان محترم.',
      en: 'I pitched a foreign client for the first time after C1. The whole pitch was in English and it went well.',
    },
    from: 'B2',
    to: 'C1',
  },
];

export const PLANS = [
  {
    id: 'free',
    name: { ar: 'مجاني', en: 'Free' },
    tagline: { ar: 'للبداية', en: 'To start' },
    monthly: 0,
    yearly: 0,
    features: [
      { ar: '٣ دروس مجانية كل أسبوع', en: 'Three free lessons a week' },
      { ar: 'اختبار تحديد المستوى', en: 'Placement test' },
      { ar: 'تقدّم محفوظ على جهازك', en: 'Progress saved on your device' },
    ],
    cta: 'cta.start',
  },
  {
    id: 'plus',
    name: { ar: 'بلس', en: 'Plus' },
    tagline: { ar: 'للي بيدرس كل يوم', en: 'For daily learners' },
    monthly: 349,
    yearly: 3490,
    popular: true,
    features: [
      { ar: 'كل الـ ٤٥ درس والمستويات', en: 'All 45 lessons and every level' },
      { ar: 'تصحيح التمارين بشرح مفصّل', en: 'Exercises checked with full explanations' },
      { ar: 'جلسة محادثة جماعية أسبوعية', en: 'A weekly group speaking session' },
      { ar: 'تقارير تقدم شهرية', en: 'Monthly progress reports' },
    ],
    cta: 'cta.signup',
  },
  {
    id: 'pro',
    name: { ar: 'برو', en: 'Pro' },
    tagline: { ar: 'مع مدرس شخصي', en: 'With a personal teacher' },
    monthly: 699,
    yearly: 6990,
    features: [
      { ar: 'كل حاجة في بلس', en: 'Everything in Plus' },
      { ar: 'جلستين فردية شهريًا', en: 'Two one-to-one sessions a month' },
      { ar: 'مراجعة كتابتك بالإنجليزي', en: 'Written work reviewed by a teacher' },
      { ar: 'خطة شخصية للمقابلة أو السفر', en: 'A personal plan for interviews or travel' },
    ],
    cta: 'cta.signup',
  },
];

export const PLACEMENT = [
  {
    id: 'q1',
    prompt: { ar: 'أكمل: "She ___ from Egypt."', en: 'Complete: "She ___ from Egypt."' },
    options: ['is', 'are', 'am', 'be'],
    answer: 0,
  },
  {
    id: 'q2',
    prompt: { ar: 'إزاي تطلب قهوة بلطف؟', en: 'Which is the polite way to order a coffee?' },
    options: ["I'd like a coffee, please.", 'Give me coffee.', 'I want coffee now.', 'Coffee!'],
    answer: 0,
  },
  {
    id: 'q3',
    prompt: { ar: 'أكمل: "Yesterday I ___ to the market."', en: 'Complete: "Yesterday I ___ to the market."' },
    options: ['went', 'go', 'have gone', 'going'],
    answer: 0,
  },
  {
    id: 'q4',
    prompt: { ar: 'أكمل: "I have ___ in Cairo since 2019."', en: 'Complete: "I have ___ in Cairo since 2019."' },
    options: ['lived', 'live', 'living', 'lives'],
    answer: 0,
  },
  {
    id: 'q5',
    prompt: { ar: 'إيه الجملة الأصح؟', en: 'Which sentence is correct?' },
    options: [
      'If I had more time, I would learn guitar.',
      'If I would have more time, I will learn guitar.',
      'If I have more time, I would learned guitar.',
      'If I had more time, I will learned guitar.',
    ],
    answer: 0,
  },
  {
    id: 'q6',
    prompt: { ar: 'في ميتنج، "That\'s a fair point, but…" بتستخدم عشان إيه؟', en: 'In a meeting, what does "That\'s a fair point, but…" do?' },
    options: [
      'تعترف برأي الطرف التاني قبل ما تعترض',
      'توافق وتقفل النقاش',
      'تعتذر عن غلط',
      'تطلب توضيح',
    ],
    answer: 0,
  },
  {
    id: 'q7',
    prompt: { ar: 'أكمل: "By next June, we ___ the migration."', en: 'Complete: "By next June, we ___ the migration."' },
    options: ['will have finished', 'will finish', 'finish', 'have finished'],
    answer: 0,
  },
  {
    id: 'q8',
    prompt: { ar: 'إيه الجملة الأدق في تقرير علمي؟', en: 'Which claim is the most careful in a research report?' },
    options: [
      'The data suggests a correlation between the two.',
      'The data proves the two are connected.',
      'Everybody knows the two are connected.',
      'The two are obviously connected.',
    ],
    answer: 0,
  },
  {
    id: 'q9',
    prompt: { ar: 'أكمل: "Not only ___ we miss the deadline, we lost the client."', en: 'Complete: "Not only ___ we miss the deadline, we lost the client."' },
    options: ['did', 'do', 'have', 'were'],
    answer: 0,
  },
  {
    id: 'q10',
    prompt: { ar: 'الفرق بين "imply" و"infer" إيه؟', en: 'What is the difference between "imply" and "infer"?' },
    options: [
      'المتكلم بيلمّح والسامع بيستنتج',
      'الاتنين نفس المعنى',
      'الاتنين معناهم يكتب',
      'واحدة رسمية وواحدة عامية',
    ],
    answer: 0,
  },
];

export const PLACEMENT_BANDS = [
  { max: 2, level: 'a1' },
  { max: 4, level: 'a2' },
  { max: 6, level: 'b1' },
  { max: 8, level: 'b2' },
  { max: 10, level: 'c1' },
];

export const FAQ = [
  {
    q: { ar: 'المنهج ده بيأهل لامتحان IELTS؟', en: 'Does this prepare me for IELTS?' },
    a: {
      ar: 'المنهج بيبني الكلام والاستماع والكتابة، وده أساس أي امتحان. لكنه مش منهج تحضير لامتحان بعينه.',
      en: 'It builds speaking, listening and writing, which underpin any exam, but it is not a dedicated exam-prep course.',
    },
  },
  {
    q: { ar: 'أقدر أدرس من الموبايل؟', en: 'Can I study on my phone?' },
    a: {
      ar: 'أيوه. المنصة PWA — تقدر تضيفها لشاشة الهوم وتفتح الدروس اللي زرتها من غير نت.',
      en: 'Yes. The site is a PWA: add it to your home screen and lessons you have opened work offline.',
    },
  },
  {
    q: { ar: 'التقدم بيتحفظ فين؟', en: 'Where is my progress saved?' },
    a: {
      ar: 'على جهازك (localStorage) في النسخة دي. مفيش حساب حقيقي ولا سيرفر.',
      en: 'On your device, in localStorage, in this build. There is no real account and no server.',
    },
  },
  {
    q: { ar: 'الأسعار حقيقية؟', en: 'Are the prices real?' },
    a: {
      ar: 'لأ. كل الأسعار والخطط تجريبية للعرض، ومفيش أي دفع بيتم.',
      en: 'No. Every price and plan is sample content for the demo, and nothing is charged.',
    },
  },
];
