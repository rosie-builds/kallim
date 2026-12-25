// النطق — أصوات بيغلط فيها المتكلم العربي
export const SOUNDS = [
  { id: 'p', sound: '/p/', ar: 'الـ p اللي مش موجودة في العربي', problem: { ar: 'المصري بينطق p زي b، فـ "park" تبقى "bark".', en: 'Arabic has no /p/, so park becomes bark.' },
    words: [ { en: 'park', ar: 'حديقة' }, { en: 'happy', ar: 'سعيد' }, { en: 'people', ar: 'ناس' }, { en: 'apple', ar: 'تفاحة' } ],
    pairs: [ { a: 'pen', b: 'Ben' }, { a: 'pack', b: 'back' }, { a: 'pear', b: 'bear' } ],
    tip: { ar: 'اقفل شفتيك ضغط خفيف وطلّع هوا. جرّب تحط إيدك قدام بقك وتحس بالهوا.', en: 'Press your lips and release a puff of air.' } },
  { id: 'v', sound: '/v/', ar: 'الـ v', problem: { ar: 'بتتحول لـ f، فـ "very" تبقى "ferry".', en: 'Becomes /f/, so very sounds like ferry.' },
    words: [ { en: 'very', ar: 'جدًا' }, { en: 'video', ar: 'فيديو' }, { en: 'leave', ar: 'يغادر' }, { en: 'save', ar: 'يوفر' } ],
    pairs: [ { a: 'very', b: 'ferry' }, { a: 'vote', b: 'float' }, { a: 'vine', b: 'fine' } ],
    tip: { ar: 'حط سنانك العلوية على شفتك السفلية وطلّع صوت مبحوح. الـ f نفس الوضع بس من غير صوت.', en: 'Top teeth on lower lip, with voice.' } },
  { id: 'th', sound: '/θ/ /ð/', ar: 'الـ th', problem: { ar: 'بتتحول لـ s أو z أو ت، فـ "think" تبقى "sink".', en: 'Becomes /s/ or /z/: think becomes sink.' },
    words: [ { en: 'think', ar: 'يفكر' }, { en: 'three', ar: 'تلاتة' }, { en: 'this', ar: 'ده' }, { en: 'weather', ar: 'جو' } ],
    pairs: [ { a: 'think', b: 'sink' }, { a: 'three', b: 'tree' }, { a: 'they', b: 'day' } ],
    tip: { ar: 'حط طرف لسانك بين سنانك. مش لازم تعضه، بس لازم يبان.', en: 'Put the tip of your tongue between your teeth.' } },
  { id: 'vowels', sound: '/ɪ/ vs /iː/', ar: 'الفرق بين sit و seat', problem: { ar: 'العربي ميفرقش بين القصير والطويل، فـ "ship" و"sheep" بيبقوا نفس الكلمة.', en: 'Arabic does not distinguish the short and long vowel.' },
    words: [ { en: 'ship', ar: 'سفينة' }, { en: 'sheep', ar: 'خروف' }, { en: 'sit', ar: 'يقعد' }, { en: 'seat', ar: 'كرسي' } ],
    pairs: [ { a: 'ship', b: 'sheep' }, { a: 'live', b: 'leave' }, { a: 'fill', b: 'feel' } ],
    tip: { ar: 'القصير بيبقى مفتوح ومسترخي، والطويل بيشد الشفايف شوية.', en: 'The short vowel is relaxed; the long one is tenser.' } },
  { id: 'r', sound: '/r/', ar: 'الر الإنجليزي', problem: { ar: 'الر العربي متكررة ومشغولة، والإنجليزي أهدى ولسانه مش بيلمس سقف الحلق.', en: 'English /r/ is softer and the tongue never taps.' },
    words: [ { en: 'red', ar: 'أحمر' }, { en: 'sorry', ar: 'آسف' }, { en: 'right', ar: 'صح' }, { en: 'car', ar: 'عربية' } ],
    pairs: [ { a: 'right', b: 'light' }, { a: 'road', b: 'load' } ],
    tip: { ar: 'لسانك بيتقوس لورا من غير ما يلمس سقف الحلق.', en: 'Curl the tongue back without touching the roof.' } },
  { id: 'clusters', sound: 'consonant clusters', ar: 'الحروف الساكنة المتلزقة', problem: { ar: 'العربي بيدخل حرف متحرك بين الساكنين: "street" تبقى "istreet".', en: 'Arabic inserts a vowel: street becomes istreet.' },
    words: [ { en: 'street', ar: 'شارع' }, { en: 'sports', ar: 'رياضة' }, { en: 'asked', ar: 'سأل' }, { en: 'texts', ar: 'رسايل' } ],
    pairs: [ { a: 'street', b: 'sit-reet (wrong)' } ],
    tip: { ar: 'ابدأ بالساكن الأول بهدوء من غير ما تضيف ألف قبلها.', en: 'Start with the first consonant, no extra vowel.' } },
];

export const STRESS = [
  { ar: 'في الكلمات الطويلة، النبرة بتقع غالبًا على المقطع قبل الأخير في الأفعال: beGIN, reLAX, exPLAIN.', en: 'Long verbs often stress the second syllable from the end.' },
  { ar: 'الأسماء اللي من نفس الفعل بتغير النبرة: REcord (اسم) / reCORD (فعل)، PREsent / preSENT.', en: 'Noun/verb pairs shift stress: REcord vs reCORD.' },
  { ar: 'في الجملة، الكلمات المهمة بتاخد نبرة: I NEED to BUY a TICKET. الباقي بيتنطق أسرع.', en: 'In sentences, content words are stressed and grammar words are reduced.' },
  { ar: 'الربط: المقطع اللي بينتهي بصوت ساكن بيمسك اللي بعده: "turn it off" بتتنطق "tur-ni-toff".', en: 'Linking: a final consonant joins the next vowel sound.' },
];

export const DRILL_LINES = [
  { en: 'Could you repeat that, please?', ar: 'ممكن تعيد تاني لو سمحت؟' },
  { en: 'I would like a window seat.', ar: 'عايز كرسي عند الشباك.' },
  { en: 'Three thin brothers think about the weather.', ar: 'تلات إخوات نحاف بيفكروا في الجو.' },
  { en: 'She sells seashells by the sea shore.', ar: 'بتشتري وتبيع أصداف على شط البحر.' },
  { en: 'Very well, thank you. And you?', ar: 'كويس جدًا، شكرًا. وإنت؟' },
  { en: 'The bus leaves at half past seven.', ar: 'الأتوبيس بيقوم الساعة سبعة ونص.' },
];

// جمل تدريب النطق — مرتبة بالمستوى، وكل جملة فيها الأصوات الصعبة
export const PRACTICE = [
  { level: 'A1', en: 'I park my car near the pharmacy.', ar: 'بركن عربيتي جنب الصيدلية.' },
  { level: 'A1', en: 'Three pens and three books, please.', ar: 'تلات أقلام وتلات كتب لو سمحت.' },
  { level: 'A1', en: 'My father is very happy today.', ar: 'والدي مبسوط جدًا النهاردة.' },
  { level: 'A1', en: 'This is my brother, Peter.', ar: 'ده أخويا بيتر.' },
  { level: 'A2', en: 'I think this weather is perfect for a walk.', ar: 'أنا شايف إن الجو ده مثالي للمشي.' },
  { level: 'A2', en: 'Could you give me a better price?', ar: 'تقدر تديني سعر أحسن؟' },
  { level: 'A2', en: 'The bus leaves at seven thirty.', ar: 'الأتوبيس بيقوم الساعة سبعة ونص.' },
  { level: 'A2', en: 'She visits her parents every Thursday.', ar: 'هي بتزور والديها كل خميس.' },
  { level: 'B1', en: 'I would like to travel by train this summer.', ar: 'عايز أسافر بالقطر الصيف ده.' },
  { level: 'B1', en: 'The meeting will start after the presentation.', ar: 'الاجتماع هيبدأ بعد العرض.' },
  { level: 'B1', en: 'Please pass the salt and the pepper.', ar: 'ممكن تبعت الملح والفلفل.' },
  { level: 'B1', en: 'We need a few more volunteers for the project.', ar: 'محتاجين شوية متطوعين كمان للمشروع.' },
  { level: 'B2', en: 'I have been thinking about the third option.', ar: 'كنت بفكر في الاختيار التالت.' },
  { level: 'B2', en: 'The presentation was thorough and very clear.', ar: 'العرض كان معمول بدقة وواضح جدًا.' },
  { level: 'B2', en: 'Thank you for the feedback, I appreciate it.', ar: 'شكرًا على الملاحظات، أنا مقدرها.' },
  { level: 'C1', en: 'Rather than revise the whole thing, let us patch the weakest part.', ar: 'بدل ما نراجع كل حاجة، خلينا نصلح أضعف جزء.' },
  { level: 'C1', en: 'The committee will consider the proposal in the autumn session.', ar: 'اللجنة هتنظر في المقترح في جلسة الخريف.' },
  { level: 'C1', en: 'Neither the vendor nor the client accepts the current terms.', ar: 'لا المورد ولا العميل بيقبلوا الشروط الحالية.' },
];
