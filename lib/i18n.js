'use client';
import { createContext, useContext, useEffect, useState } from 'react';

export const DICT = {
  brand: { ar: 'كلّم', en: 'Kallim' },
  'brand.tag': { ar: 'إنجليزي تتكلمه', en: 'English you speak' },
  'nav.home': { ar: 'الرئيسية', en: 'Home' },
  'nav.courses': { ar: 'المسارات', en: 'Courses' },
  'nav.placement': { ar: 'اختبار المستوى', en: 'Level test' },
  'nav.grammar': { ar: 'القواعد', en: 'Grammar' },
  'nav.conversations': { ar: 'المحادثات', en: 'Conversations' },
  'nav.reading': { ar: 'القراءة', en: 'Reading' },
  'nav.library': { ar: 'المكتبة', en: 'Library' },
  'nav.plan': { ar: 'خطتي', en: 'My plan' },
  'nav.travel': { ar: 'لما تسافر', en: 'Travel' },
  'nav.vocab': { ar: 'المفردات', en: 'Vocabulary' },
  'nav.pron': { ar: 'النطق', en: 'Pronunciation' },
  'nav.drill': { ar: 'تدريب اليوم', en: 'Daily drill' },
  'nav.review': { ar: 'المراجعة', en: 'Review' },
  'nav.exam': { ar: 'الامتحان', en: 'Exam' },
  'nav.dashboard': { ar: 'لوحتي', en: 'Dashboard' },
  'nav.certificate': { ar: 'الشهادة', en: 'Certificate' },
  'nav.search': { ar: 'بحث', en: 'Search' },
  'nav.pricing': { ar: 'الأسعار', en: 'Pricing' },
  'nav.about': { ar: 'عن كلّم', en: 'About' },
  'nav.contact': { ar: 'اتكلم معانا', en: 'Contact' },
  'cta.start': { ar: 'ابدأ مجانًا', en: 'Start free' },
  'cta.startLong': { ar: 'اعمل حساب مجاني', en: 'Create a free account' },
  'cta.browse': { ar: 'شوف المسارات', en: 'Browse courses' },
  'cta.test': { ar: 'حدد مستواك في ٣ دقايق', en: 'Find your level in 3 minutes' },
  'cta.lesson': { ar: 'افتح الدرس', en: 'Open lesson' },
  'cta.continue': { ar: 'كمّل من حيث وقفت', en: 'Continue where you left off' },
  'cta.viewAll': { ar: 'شوف كل المسارات', en: 'See all courses' },
  'cta.signup': { ar: 'سجّل', en: 'Sign up' },
  'cta.send': { ar: 'ابعت الرسالة', en: 'Send message' },
  'lang.switch': { ar: 'English', en: 'العربية' },
  'lang.label': { ar: 'غيّر اللغة', en: 'Switch language' },
  'menu.open': { ar: 'القائمة', en: 'Menu' },
  'menu.close': { ar: 'اقفل', en: 'Close' },

  'hero.eyebrow': { ar: 'منصة إنجليزي للمصريين', en: 'English for Arabic speakers' },
  'hero.title': { ar: 'اتكلم إنجليزي بثقة، مش تحفظه وخلاص', en: 'Speak English with confidence, not just memorise it' },
  'hero.sub': {
    ar: 'دروس قصيرة كل يوم، تدريب على الكلام من أول درس، ومسار واضح من A1 لـ C1 — مصمم لللي بيتكلم عربي وبيفكر بالمصري.',
    en: 'Short daily lessons, speaking practice from the first lesson, and a clear path from A1 to C1 — built for Arabic speakers who think in Egyptian.',
  },
  'hero.badge': { ar: 'الدرس النهارده · ٧ دقايق', en: "Today's lesson · 7 min" },
  'hero.stat1': { ar: 'متعلّم على المسار', en: 'learners on the path' },
  'hero.stat2': { ar: 'درس صوتي وكلام', en: 'speaking lessons' },
  'hero.stat3': { ar: 'تقييم المتعلمين', en: 'learner rating' },
  'hero.note': { ar: 'أرقام تجريبية للعرض', en: 'Sample figures for this demo' },

  'how.eyebrow': { ar: 'إزاي بتشتغل', en: 'How it works' },
  'how.title': { ar: 'تلات خطوات، ومفيش حشو', en: 'Three steps, no filler' },
  'how.1.title': { ar: 'حدد مستواك', en: 'Find your level' },
  'how.1.text': { ar: 'اختبار قصير من ١٠ أسئلة بيقولك مستواك الحقيقي (A1 لـ C1) وبيختارلك أول درس.', en: 'A ten-question test gives your real level, A1 to C1, and picks your first lesson.' },
  'how.2.title': { ar: 'اتعلم كل يوم', en: 'Learn daily' },
  'how.2.text': { ar: 'درس قصير: تعبير، كلمات، وجملة تتكلمها بصوتك. التقدم بيتحفظ على جهازك.', en: 'One short lesson: a phrase, vocabulary, and a sentence you say out loud. Progress saves on your device.' },
  'how.3.title': { ar: 'اتكلم واتقيّم', en: 'Speak and get checked' },
  'how.3.text': { ar: 'تمارين فورية وتصحيح بالشرح، ومدرس بيديك ملاحظات على تسجيلك.', en: 'Instant exercises with explanations, and a teacher reviews your recording.' },

  'levels.eyebrow': { ar: 'المسارات', en: 'The path' },
  'levels.title': { ar: 'خمسة مستويات، مسار واحد واضح', en: 'Five levels, one clear path' },
  'levels.sub': { ar: 'كل مستوى مبني على اللي قبله، وبيخلص بامتحان قصير قبل ما تعدّي.', en: 'Each level builds on the last and ends with a short check before you move on.' },
  'levels.lessons': { ar: 'دروس', en: 'lessons' },
  'levels.modules': { ar: 'وحدات', en: 'modules' },
  'levels.hours': { ar: 'ساعة تدريب', en: 'hours of practice' },
  'levels.start': { ar: 'ابدأ من هنا', en: 'Start here' },

  'sample.eyebrow': { ar: 'جرّب درس', en: 'Try a lesson' },
  'sample.title': { ar: 'درس حقيقي من المسار', en: 'A real lesson from the path' },
  'sample.sub': { ar: 'السؤال ده من أول درس في A2 — جرّبه من غير حساب.', en: 'This question is from the first A2 lesson. Try it without an account.' },
  'sample.open': { ar: 'افتح الدرس كامل', en: 'Open the full lesson' },

  'teachers.eyebrow': { ar: 'المدرسين', en: 'Teachers' },
  'teachers.title': { ar: 'ناس بتدرّس بنفسها', en: 'People who actually teach' },
  'teachers.sub': { ar: 'مدرسين مصريين عاشوا في بلد بيتكلم إنجليزي، وبيدرّسوا بالمصري.', en: 'Egyptian teachers who have lived in English-speaking countries, and explain in Egyptian.' },

  'results.eyebrow': { ar: 'نتايج', en: 'Results' },
  'results.title': { ar: 'بيقولوا إيه بعد شهرين', en: 'What they say after two months' },
  'results.demo': { ar: 'شهادات تجريبية مكتوبة للعرض', en: 'Sample testimonials written for this demo' },

  'pricing.eyebrow': { ar: 'الأسعار', en: 'Pricing' },
  'pricing.title': { ar: 'اشترك اللي يناسبك', en: 'Pick what fits you' },
  'pricing.sub': { ar: 'الأسعار بالجنيه المصري. تقدر تلغي في أي وقت.', en: 'Prices in Egyptian pounds. Cancel any time.' },
  'pricing.monthly': { ar: 'شهري', en: 'Monthly' },
  'pricing.yearly': { ar: 'سنوي', en: 'Yearly' },
  'pricing.save': { ar: 'وفّر شهرين', en: '2 months free' },
  'pricing.mo': { ar: 'جنيه/شهر', en: 'EGP/month' },
  'pricing.yr': { ar: 'جنيه/سنة', en: 'EGP/year' },
  'pricing.billed': { ar: 'يتحسب', en: 'Billed' },
  'pricing.popular': { ar: 'الأكثر اختيارًا', en: 'Most chosen' },
  'pricing.demo': { ar: 'أسعار تجريبية — مفيش دفع حقيقي في النسخة دي.', en: 'Sample prices — nothing is charged in this demo.' },
  'pricing.free': { ar: 'مجاني', en: 'Free' },

  'test.eyebrow': { ar: 'اختبار تحديد المستوى', en: 'Placement test' },
  'test.title': { ar: 'اعرف مستواك الحقيقي', en: 'Find your real level' },
  'test.sub': { ar: '١٠ أسئلة، من غير وقت محدد، والنتيجة بتطلع فورًا مع أول درس ليك.', en: 'Ten questions, no timer, and a result with your first lesson straight away.' },
  'test.q': { ar: 'سؤال', en: 'Question' },
  'test.qCount': { ar: '١٠ أسئلة قصيرة', en: '10 short questions' },
  'courses.view': { ar: 'شوف المستوى', en: 'View level' },
  'about.years': { ar: 'سنة خبرة', en: 'years' },
  'test.of': { ar: 'من', en: 'of' },
  'test.next': { ar: 'التالي', en: 'Next' },
  'test.prev': { ar: 'السابق', en: 'Back' },
  'test.finish': { ar: 'شوف نتيجتي', en: 'See my result' },
  'test.answerAll': { ar: 'جاوب السؤال ده الأول', en: 'Answer this question first' },
  'test.result': { ar: 'مستواك', en: 'Your level' },
  'test.correct': { ar: 'إجابات صح', en: 'correct' },
  'test.recommend': { ar: 'ننصحك تبدأ من', en: 'We recommend starting at' },
  'test.retake': { ar: 'أعد الاختبار', en: 'Retake the test' },
  'test.saved': { ar: 'حفظنا مستواك على الجهاز', en: 'Your level is saved on this device' },

  'lesson.goal': { ar: 'هدف الدرس', en: 'Lesson goal' },
  'lesson.phrases': { ar: 'جمل الدرس', en: 'Key phrases' },
  'lesson.listen': { ar: 'اسمع', en: 'Listen' },
  'lesson.exercise': { ar: 'تمرين', en: 'Exercise' },
  'lesson.check': { ar: 'صحّح', en: 'Check answer' },
  'lesson.correct': { ar: 'صح ✔', en: 'Correct ✔' },
  'lesson.wrong': { ar: 'مش صح — شوف الشرح', en: 'Not quite — read the explanation' },
  'lesson.explain': { ar: 'ليه؟', en: 'Why?' },
  'lesson.complete': { ar: 'خلّص الدرس', en: 'Complete lesson' },
  'lesson.done': { ar: 'الدرس خلص ✔', en: 'Lesson completed ✔' },
  'lesson.next': { ar: 'الدرس اللي بعده', en: 'Next lesson' },
  'lesson.answerPlaceholder': { ar: 'اكتب الإجابة', en: 'Type your answer' },
  'lesson.retry': { ar: 'جرّب تاني', en: 'Try again' },
  'lesson.progress': { ar: 'تقدمك', en: 'Your progress' },
  'lesson.minutes': { ar: 'دقايق', en: 'min' },

  'courses.title': { ar: 'المسارات والمستويات', en: 'Courses and levels' },
  'courses.sub': { ar: 'من أول كلمة لحد المناقشات المعقدة. اختار المستوى اللي يناسبك، أو اعمل الاختبار.', en: 'From your first word to complex discussion. Pick a level, or take the test.' },
  'courses.all': { ar: 'كل المستويات', en: 'All levels' },
  'courses.modules': { ar: 'الوحدات', en: 'Modules' },
  'courses.outcomes': { ar: 'بعد المستوى ده هتقدر', en: 'By the end you can' },
  'courses.curriculum': { ar: 'المنهج', en: 'Curriculum' },
  'courses.demo': { ar: 'كل المناهج هنا تجريبية ومكتوبة للعرض.', en: 'All curricula here are sample content written for this demo.' },

  'about.title': { ar: 'عن كلّم', en: 'About Kallim' },
  'about.lead': {
    ar: 'كلّم بدأت من مشكلة بسيطة: ناس بتدرس إنجليزي سنين، وبعدها بتخاف تتكلم. المنهج هنا مبني على الكلام من أول أسبوع، وبلغة بتفهمها.',
    en: 'Kallim started from a simple problem: people study English for years and still freeze when they speak. This curriculum is built around speaking from week one, explained in language you understand.',
  },
  'about.method': { ar: 'طريقتنا', en: 'Our method' },
  'about.method1': { ar: '٧ دقايق كل يوم', en: '7 minutes a day' },
  'about.method1t': { ar: 'درس واحد قصير أحسن من ساعتين مرة في الشهر. كل درس له هدف واحد.', en: 'One short lesson beats two hours once a month. Every lesson has a single goal.' },
  'about.method2': { ar: 'كلام قبل قواعد', en: 'Speaking before grammar' },
  'about.method2t': { ar: 'بنتعلم الجملة الأول، وبعدين نفهم ليه بتتقال كده.', en: 'You learn the sentence first, then why it works that way.' },
  'about.method3': { ar: 'عربي مصري للشرح', en: 'Egyptian Arabic for explanations' },
  'about.method3t': { ar: 'الشرح بمصري بسيط، والإنجليزي هو اللي بنتدرب عليه.', en: 'Explanations in plain Egyptian; English is what you practise.' },
  'about.demo': { ar: 'كل أسماء المدرسين والقصص هنا تجريبية.', en: 'All teacher names and stories here are sample content.' },

  'contact.title': { ar: 'اتكلم معانا', en: 'Talk to us' },
  'contact.sub': { ar: 'سؤال عن المسار، الدفع، أو الشركات؟ اكتبلنا وهنرد في يوم عمل.', en: 'A question about the path, billing, or teams? Write to us and we reply within a working day.' },
  'contact.name': { ar: 'الاسم', en: 'Name' },
  'contact.email': { ar: 'الإيميل', en: 'Email' },
  'contact.topic': { ar: 'الموضوع', en: 'Topic' },
  'contact.topic1': { ar: 'سؤال عن المسار', en: 'About the path' },
  'contact.topic2': { ar: 'الدفع والاشتراك', en: 'Billing' },
  'contact.topic3': { ar: 'شركات وفِرق', en: 'Teams' },
  'contact.topic4': { ar: 'حاجة تانية', en: 'Something else' },
  'contact.message': { ar: 'رسالتك', en: 'Message' },
  'contact.sent': { ar: 'وصلتنا رسالتك ✔ (تجريبي — مفيش إرسال حقيقي)', en: 'Message received ✔ (demo — nothing was sent)' },
  'contact.required': { ar: 'املأ الحقول المطلوبة', en: 'Please fill the required fields' },
  'contact.info': { ar: 'بيانات التواصل', en: 'Contact details' },
  'contact.hours': { ar: 'الحد لخميس، ١٠ص–٦م (القاهرة)', en: 'Sun–Thu, 10am–6pm (Cairo)' },

  'signup.title': { ar: 'اعمل حسابك المجاني', en: 'Create your free account' },
  'signup.sub': { ar: 'النسخة دي تجريبية — مفيش إيميلات بتتبعت ولا دفع.', en: 'This is a demo — no emails are sent and nothing is charged.' },
  'signup.name': { ar: 'اسمك', en: 'Your name' },
  'signup.email': { ar: 'الإيميل', en: 'Email' },
  'signup.level': { ar: 'مستواك', en: 'Your level' },
  'signup.levelUnknown': { ar: 'مش عارف — خد الاختبار', en: "I don't know — take the test" },
  'signup.submit': { ar: 'اعمل الحساب', en: 'Create account' },
  'signup.done': { ar: 'تم! ده رقمك التجريبي', en: 'Done! Here is your demo reference' },
  'signup.doneText': { ar: 'احتفظ بالرقم ده للعرض. مفيش بيانات اتبعتت لأي سيرفر.', en: 'Keep this reference for the demo. Nothing was sent to any server.' },
  'signup.close': { ar: 'اقفل', en: 'Close' },
  'signup.invalid': { ar: 'اكتب اسم وإيميل صحيح', en: 'Enter a name and a valid email' },

  'footer.about': { ar: 'منصة إنجليزي للمصريين، من A1 لـ C1.', en: 'English for Arabic speakers, A1 to C1.' },
  'footer.learn': { ar: 'اتعلم', en: 'Learn' },
  'footer.company': { ar: 'المنصة', en: 'Platform' },
  'footer.legal': { ar: 'قانوني', en: 'Legal' },
  'footer.demo': { ar: 'نسخة تجريبية للعرض — كل الأرقام والآراء والأسعار والصور توضيحية.', en: 'Demo build — all figures, testimonials, prices and images are illustrative.' },
  'footer.rights': { ar: 'كل الحقوق محفوظة', en: 'All rights reserved' },
  'footer.privacy': { ar: 'الخصوصية', en: 'Privacy' },
  'footer.terms': { ar: 'الشروط', en: 'Terms' },

  'notfound.title': { ar: 'الصفحة مش موجودة', en: 'Page not found' },
  'notfound.text': { ar: 'يمكن اللينك قديم أو مكتوب غلط. تعالى نرجع من الأول.', en: 'The link may be old or mistyped. Let us get you back.' },
  'notfound.home': { ar: 'الرئيسية', en: 'Home' },
  'offline.title': { ar: 'إنت أوفلاين', en: "You're offline" },
  'offline.text': { ar: 'الصفحة دي محتاجة نت. الدروس اللي فتحتها قبل كده شغالة من غير نت.', en: 'This page needs a connection. Lessons you already opened work offline.' },
  'offline.retry': { ar: 'جرّب تاني', en: 'Try again' },
  'demo.badge': { ar: 'نسخة تجريبية', en: 'Demo build' },
  'common.level': { ar: 'المستوى', en: 'Level' },
  'common.min': { ar: 'دقيقة', en: 'min' },
  'common.lessons': { ar: 'درس', en: 'lessons' },
  'common.free': { ar: 'مجاني', en: 'Free' },
};

const Ctx = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState('ar');
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let saved = null;
    try { saved = localStorage.getItem('kallim:lang'); } catch (e) {}
    if (saved === 'en' || saved === 'ar') setLang(saved);
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    try { localStorage.setItem('kallim:lang', lang); } catch (e) {}
  }, [lang, ready]);

  const t = (key) => {
    const entry = DICT[key];
    if (!entry) return key;
    return entry[lang] ?? entry.ar ?? key;
  };
  const pick = (obj) => (obj && (obj[lang] ?? obj.ar)) || '';

  return <Ctx.Provider value={{ lang, setLang, t, pick, dir: lang === 'ar' ? 'rtl' : 'ltr' }}>{children}</Ctx.Provider>;
}

export function useI18n() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useI18n outside provider');
  return ctx;
}
