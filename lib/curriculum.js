// Sample curriculum for the Kallim demo build. Every lesson is written for this portfolio piece.
import { EXTRA_MODULES } from './curriculum-more';

const A1 = {
  id: 'a1',
  cefr: 'A1',
  name: { ar: 'البداية', en: 'Beginner' },
  tagline: { ar: 'من أول كلمة لحد أول محادثة كاملة', en: 'From your first words to a full conversation' },
  blurb: {
    ar: 'لو الإنجليزي عندك صفر أو نسيت كل حاجة، هنا تبدأ. جُمل قصيرة، نطق واضح، ومواقف من يومك.',
    en: 'If your English is at zero, or you have forgotten everything, start here. Short sentences, clear pronunciation, everyday situations.',
  },
  hours: 18,
  accent: 'amber',
  cover: 'cover-a1.webp',
  outcomes: [
    { ar: 'تعرّف نفسك وتسأل أسئلة بسيطة', en: 'Introduce yourself and ask simple questions' },
    { ar: 'تطلب أكل ومشروب وتدفع', en: 'Order food and drink and pay' },
    { ar: 'تفهم الأرقام والوقت والأسعار', en: 'Understand numbers, time and prices' },
  ],
  modules: [
    {
      id: 'a1-m1',
      title: { ar: 'التعريف بنفسك', en: 'Introducing yourself' },
      goal: { ar: 'أول ٣٠ ثانية في أي محادثة', en: 'The first thirty seconds of any conversation' },
      lessons: [
        {
          slug: 'a1-hi-im',
          title: { ar: 'أهلاً، أنا…', en: "Hi, I'm…" },
          minutes: 7,
          goal: { ar: 'تعرّف نفسك بجملة واحدة من غير تفكير.', en: 'Introduce yourself in one sentence without thinking.' },
          phrases: [
            { en: "Hi, I'm Mariam.", ar: 'أهلاً، أنا مريم.' },
            { en: 'Nice to meet you.', ar: 'فرصة سعيدة.' },
            { en: 'How are you doing?', ar: 'إزيك؟' },
          ],
          exercise: {
            type: 'mcq',
            prompt: { ar: 'حد قابلته أول مرة بيقولك "Nice to meet you". ترد بإيه؟', en: 'Someone you just met says "Nice to meet you". What do you say?' },
            options: ['Nice to meet you too.', 'Yes, I am fine.', 'Thank you very much.'],
            answer: 0,
            explain: { ar: '"Nice to meet you too" هي الرد الطبيعي. "Yes, I am fine" رد على سؤال "إزيك"، مش على تعريف.', en: '"Nice to meet you too" is the natural reply. "Yes, I am fine" answers "How are you?", not an introduction.' },
          },
        },
        {
          slug: 'a1-where-from',
          title: { ar: 'إنت منين؟', en: 'Where are you from?' },
          minutes: 6,
          goal: { ar: 'تتكلم عن بلدك ومدينتك، وتسأل الطرف التاني.', en: 'Talk about your country and city, and ask the other person.' },
          phrases: [
            { en: "I'm from Egypt.", ar: 'أنا من مصر.' },
            { en: 'I live in Cairo.', ar: 'أنا ساكن في القاهرة.' },
            { en: 'Where are you from?', ar: 'إنت منين؟' },
          ],
          exercise: {
            type: 'fill',
            prompt: { ar: 'كمّل: "I ___ from Alexandria."', en: 'Complete: "I ___ from Alexandria."' },
            answer: 'am',
            explain: { ar: 'مع "I" بنستخدم "am" دايمًا: I am / I\'m. مش "is" ولا "are".', en: 'With "I" we always use "am": I am / I\'m. Never "is" or "are".' },
          },
        },
        {
          slug: 'a1-my-job',
          title: { ar: 'بتشتغل إيه؟', en: 'What do you do?' },
          minutes: 7,
          goal: { ar: 'تقول شغلك أو دراستك في جملة.', en: 'Say your job or what you study in one sentence.' },
          phrases: [
            { en: "I'm a designer.", ar: 'أنا مصمم.' },
            { en: 'I work at a bank.', ar: 'بشتغل في بنك.' },
            { en: "I'm still studying.", ar: 'لسه بدرس.' },
          ],
          exercise: {
            type: 'mcq',
            prompt: { ar: 'إزاي تقول "بشتغل مهندس" بالإنجليزي؟', en: 'How do you say you work as an engineer?' },
            options: ["I'm an engineer.", "I'm engineer.", 'I work engineer.'],
            answer: 0,
            explain: { ar: 'الوظيفة المفرد بتحتاج "a" أو "an": an engineer / a teacher.', en: 'A singular job needs "a" or "an": an engineer / a teacher.' },
          },
        },
      ],
    },
    {
      id: 'a1-m2',
      title: { ar: 'يومك', en: 'Your day' },
      goal: { ar: 'أرقام، وقت، وروتين يومي', en: 'Numbers, time and daily routine' },
      lessons: [
        {
          slug: 'a1-time-numbers',
          title: { ar: 'الوقت والأرقام', en: 'Time and numbers' },
          minutes: 8,
          goal: { ar: 'تفهم السعر والموعد وتقولهم بنفسك.', en: 'Understand and say prices and times.' },
          phrases: [
            { en: "It's half past seven.", ar: 'الساعة سبعة ونص.' },
            { en: 'It costs forty pounds.', ar: 'بـ ٤٠ جنيه.' },
            { en: 'See you at six.', ar: 'أشوفك الساعة ستة.' },
          ],
          exercise: {
            type: 'mcq',
            prompt: { ar: 'الساعة 7:30 بالإنجليزي إيه؟', en: 'What is 7:30 in English?' },
            options: ['half past seven', 'half to seven', 'seven past half'],
            answer: 0,
            explain: { ar: 'بنقول "half past seven" يعني سبعة وعدّى نص. "Half to" مش مستخدمة في الإنجليزي.', en: 'We say "half past seven". "Half to" is not used in English.' },
          },
        },
        {
          slug: 'a1-my-day',
          title: { ar: 'يومي من الصبح', en: 'My day from the morning' },
          minutes: 8,
          goal: { ar: 'تحكي روتينك بجُمل المضارع البسيط.', en: 'Describe your routine with the present simple.' },
          phrases: [
            { en: 'I wake up at seven.', ar: 'بصحى الساعة سبعة.' },
            { en: 'I go to work by metro.', ar: 'بروح الشغل بالمترو.' },
            { en: 'I usually study at night.', ar: 'عادةً بدرس بالليل.' },
          ],
          exercise: {
            type: 'fill',
            prompt: { ar: 'كمّل: "She ___ to work by bus." (go)', en: 'Complete: "She ___ to work by bus." (go)' },
            answer: 'goes',
            explain: { ar: 'مع he/she/it بنزود "es" على الفعل: go → goes.', en: 'With he/she/it we add "es": go → goes.' },
          },
        },
        {
          slug: 'a1-cafe-order',
          title: { ar: 'اطلب في الكافيه', en: 'Ordering at a café' },
          minutes: 7,
          goal: { ar: 'تطلب مشروب وتدفع من غير توتر.', en: 'Order a drink and pay without stress.' },
          phrases: [
            { en: "I'd like a coffee, please.", ar: 'عايز قهوة لو سمحت.' },
            { en: 'How much is it?', ar: 'بكام؟' },
            { en: 'Can I have the bill?', ar: 'الحساب لو سمحت؟' },
          ],
          exercise: {
            type: 'mcq',
            prompt: { ar: 'أدب الطلب في مطعم إيه؟', en: 'Which is the polite way to order?' },
            options: ["I'd like a tea, please.", 'Give me tea.', 'I want tea now.'],
            answer: 0,
            explain: { ar: '"I\'d like … please" هي الصيغة المؤدبة. "Give me" بتبان أوامر.', en: '"I\'d like … please" is the polite form. "Give me" sounds like a command.' },
          },
        },
      ],
    },
    {
      id: 'a1-m3',
      title: { ar: 'في الشارع', en: 'Out and about' },
      goal: { ar: 'تسأل وتفهم في المواقف اليومية', en: 'Ask and understand in everyday situations' },
      lessons: [
        {
          slug: 'a1-directions',
          title: { ar: 'فين الطريق؟', en: 'Asking for directions' },
          minutes: 7,
          goal: { ar: 'تسأل عن مكان وتفهم الرد.', en: 'Ask where something is and understand the answer.' },
          phrases: [
            { en: 'Excuse me, where is the metro?', ar: 'لو سمحت، فين المترو؟' },
            { en: "It's next to the pharmacy.", ar: 'جنب الصيدلية.' },
            { en: 'Is it far?', ar: 'بعيد؟' },
          ],
          exercise: {
            type: 'mcq',
            prompt: { ar: 'حد قالك "It\'s opposite the bank". يعني فين؟', en: 'Someone says "It\'s opposite the bank." Where is it?' },
            options: ['قصاد البنك', 'جوه البنك', 'ورا البنك'],
            answer: 0,
            explain: { ar: '"Opposite" يعني قصاد بالظبط في الناحية التانية.', en: '"Opposite" means facing it on the other side.' },
          },
        },
        {
          slug: 'a1-shopping',
          title: { ar: 'أشتري حاجة', en: 'Buying something' },
          minutes: 7,
          goal: { ar: 'تسأل عن المقاس والسعر، وتدفع.', en: 'Ask about size and price, then pay.' },
          phrases: [
            { en: 'Do you have this in medium?', ar: 'عندك ده مقاس وسط؟' },
            { en: 'Can I try it on?', ar: 'أقدر أقيسه؟' },
            { en: "I'll take it.", ar: 'هاخده.' },
          ],
          exercise: {
            type: 'fill',
            prompt: { ar: 'كمّل: "How ___ is this shirt?"', en: 'Complete: "How ___ is this shirt?"' },
            answer: 'much',
            explain: { ar: 'للسعر بنقول "How much". "How many" للعدد اللي بنعده.', en: 'For price we say "How much". "How many" is for countable amounts.' },
          },
        },
        {
          slug: 'a1-family',
          title: { ar: 'أهلي وناسي', en: 'Family and people' },
          minutes: 6,
          goal: { ar: 'تتكلم عن أهلك وتقول ملكية بسيطة.', en: 'Talk about your family and use simple possessives.' },
          phrases: [
            { en: 'This is my sister.', ar: 'دي أختي.' },
            { en: 'My brother is a doctor.', ar: 'أخويا دكتور.' },
            { en: 'We live together.', ar: 'إحنا ساكنين مع بعض.' },
          ],
          exercise: {
            type: 'mcq',
            prompt: { ar: 'إيه الصح؟', en: 'Which is correct?' },
            options: ['This is my brother.', 'This is me brother.', 'This is I brother.'],
            answer: 0,
            explain: { ar: 'الملكية بـ "my" مش "me" ولا "I".', en: 'Possession uses "my", not "me" or "I".' },
          },
        },
      ],
    },
  ],
};

const A2 = {
  id: 'a2',
  cefr: 'A2',
  name: { ar: 'التعامل', en: 'Elementary' },
  tagline: { ar: 'تتعامل وتتحرك وتتكلم عن اللي حصل', en: 'Get things done and talk about what happened' },
  blurb: {
    ar: 'بتفهم كتير بس بتتلخبط لما تتكلم؟ هنا بنربط الجُمل ببعض ونحكي حكايات قصيرة ونطلب اللي إحنا عايزينه.',
    en: 'You understand a lot but freeze when you speak? Here you link sentences, tell short stories and ask for what you need.',
  },
  hours: 22,
  accent: 'coral',
  cover: 'cover-a2.webp',
  outcomes: [
    { ar: 'تحكي عن حاجة حصلت الأسبوع اللي فات', en: 'Talk about something that happened last week' },
    { ar: 'تخلص إجراءات في المطار والفندق', en: 'Handle airport and hotel procedures' },
    { ar: 'تكتب إيميل قصير واضح', en: 'Write a short, clear email' },
  ],
  modules: [
    {
      id: 'a2-m1',
      title: { ar: 'الماضي والحكاية', en: 'The past and stories' },
      goal: { ar: 'تحكي اللي حصل بترتيب', en: 'Tell what happened, in order' },
      lessons: [
        {
          slug: 'a2-last-weekend',
          title: { ar: 'آخر ويك إند', en: 'Last weekend' },
          minutes: 8,
          goal: { ar: 'تحكي عن يوم حصل وخلص بجُمل الماضي.', en: 'Talk about a finished day with the past simple.' },
          phrases: [
            { en: 'I visited my grandmother.', ar: 'زرت جدتي.' },
            { en: 'We watched a film.', ar: 'اتفرجنا على فيلم.' },
            { en: "It didn't rain.", ar: 'مطرتش.' },
          ],
          exercise: {
            type: 'fill',
            prompt: { ar: 'كمّل: "Yesterday I ___ (walk) to the office."', en: 'Complete: "Yesterday I ___ (walk) to the office."' },
            answer: 'walked',
            explain: { ar: 'الأفعال المنتظمة بنزود "ed" في الماضي: walk → walked.', en: 'Regular verbs add "ed" in the past: walk → walked.' },
          },
        },
        {
          slug: 'a2-irregular',
          title: { ar: 'أفعال شاذة مهمة', en: 'Irregular verbs you need' },
          minutes: 9,
          goal: { ar: 'تحفظ ٨ أفعال شاذة بتتكرر كل يوم.', en: 'Learn eight irregular verbs you use daily.' },
          phrases: [
            { en: 'I went to the market.', ar: 'رحت السوق.' },
            { en: 'She bought a new phone.', ar: 'اشترت تليفون جديد.' },
            { en: 'We had lunch together.', ar: 'اتغدينا مع بعض.' },
          ],
          exercise: {
            type: 'mcq',
            prompt: { ar: 'الماضي من "buy" إيه؟', en: 'What is the past of "buy"?' },
            options: ['bought', 'buyed', 'buys'],
            answer: 0,
            explain: { ar: '"buy → bought" فعل شاذ، مش بيتاخد فيه "ed".', en: '"buy → bought" is irregular; it does not take "ed".' },
          },
        },
        {
          slug: 'a2-story-linkers',
          title: { ar: 'اربط الحكاية', en: 'Link your story' },
          minutes: 8,
          goal: { ar: 'تستخدم "and, but, so, because" عشان كلامك يمشي.', en: 'Use "and, but, so, because" so your story flows.' },
          phrases: [
            { en: 'I was tired, so I went home.', ar: 'كنت تعبان، فروحت البيت.' },
            { en: 'It was far, but cheap.', ar: 'كان بعيد، بس رخيص.' },
            { en: "I didn't go because I was busy.", ar: 'مرحتش عشان كنت مشغول.' },
          ],
          exercise: {
            type: 'mcq',
            prompt: { ar: 'اختار الرابط الصح: "I forgot my key, ___ I waited outside."', en: 'Pick the right linker: "I forgot my key, ___ I waited outside."' },
            options: ['so', 'because', 'but'],
            answer: 0,
            explain: { ar: '"so" بتربط النتيجة: نسيت المفتاح فالنتيجة إني استنيت.', en: '"so" introduces the result: I forgot the key, so I waited.' },
          },
        },
      ],
    },
    {
      id: 'a2-m2',
      title: { ar: 'السفر', en: 'Travel' },
      goal: { ar: 'المطار والفندق والمشاكل', en: 'Airport, hotel and problems' },
      lessons: [
        {
          slug: 'a2-airport',
          title: { ar: 'في المطار', en: 'At the airport' },
          minutes: 8,
          goal: { ar: 'تعمل check-in وتسأل عن الجيت.', en: 'Check in and ask about your gate.' },
          phrases: [
            { en: "I'm checking in for the flight to Rome.", ar: 'بعمل check-in لطيرانة روما.' },
            { en: 'Which gate is it?', ar: 'البوابة رقم كام؟' },
            { en: 'Just one bag, please.', ar: 'شنطة واحدة بس.' },
          ],
          exercise: {
            type: 'fill',
            prompt: { ar: 'كمّل: "Which gate ___ the flight?"', en: 'Complete: "Which gate ___ the flight?"' },
            answer: 'is',
            explain: { ar: 'السؤال عن المفرد "the flight" بياخد "is".', en: 'A question about the singular "the flight" takes "is".' },
          },
        },
        {
          slug: 'a2-hotel',
          title: { ar: 'في الفندق', en: 'At the hotel' },
          minutes: 7,
          goal: { ar: 'تحجز وتسأل عن الإفطار والواي فاي.', en: 'Check in and ask about breakfast and Wi-Fi.' },
          phrases: [
            { en: 'I have a reservation under Adel.', ar: 'عندي حجز باسم عادل.' },
            { en: 'Is breakfast included?', ar: 'الفطار شامل؟' },
            { en: "What's the Wi-Fi password?", ar: 'باسورد الواي فاي إيه؟' },
          ],
          exercise: {
            type: 'mcq',
            prompt: { ar: '"Is breakfast included?" معناها إيه؟', en: 'What does "Is breakfast included?" mean?' },
            options: ['الفطار داخل في السعر؟', 'الفطار الساعة كام؟', 'عايز فطار؟'],
            answer: 0,
            explain: { ar: '"Included" يعني مشمول في السعر.', en: '"Included" means it is part of the price.' },
          },
        },
        {
          slug: 'a2-problems',
          title: { ar: 'لما حاجة تغلط', en: 'When something goes wrong' },
          minutes: 8,
          goal: { ar: 'تشكي وتطلب حل بلطف.', en: 'Complain and ask for a fix, politely.' },
          phrases: [
            { en: "The air conditioning isn't working.", ar: 'التكييف مش شغال.' },
            { en: 'Could you send someone to fix it?', ar: 'ممكن تبعتوا حد يصلحه؟' },
            { en: 'Could I have another room?', ar: 'ممكن أوضة تانية؟' },
          ],
          exercise: {
            type: 'mcq',
            prompt: { ar: 'أدب الشكوى إيه؟', en: 'Which complaint is the most polite?' },
            options: ["I'm sorry, but the air conditioning isn't working.", 'Your hotel is bad.', 'Fix the AC now.'],
            answer: 0,
            explain: { ar: 'البدء بـ "I\'m sorry, but…" بيلطف الشكوى جدًا.', en: 'Starting with "I\'m sorry, but…" softens the complaint a lot.' },
          },
        },
      ],
    },
    {
      id: 'a2-m3',
      title: { ar: 'الشغل والمكالمات', en: 'Work and calls' },
      goal: { ar: 'مكالمة وإيميل وميتنج قصير', en: 'A call, an email, a short meeting' },
      lessons: [
        {
          slug: 'a2-phone',
          title: { ar: 'مكالمة شغل', en: 'A work call' },
          minutes: 8,
          goal: { ar: 'تفتح مكالمة وتسأل عن حد وتقفلها.', en: 'Open a call, ask for someone and close it.' },
          phrases: [
            { en: 'Hello, this is Adel speaking.', ar: 'أهلاً، أنا عادل.' },
            { en: 'Could I speak to Sara, please?', ar: 'ممكن أكلم سارة؟' },
            { en: "I'll call you back.", ar: 'هكلمك تاني.' },
          ],
          exercise: {
            type: 'fill',
            prompt: { ar: 'كمّل: "This ___ Adel speaking."', en: 'Complete: "This ___ Adel speaking."' },
            answer: 'is',
            explain: { ar: 'في التليفون بنقول "This is Adel" مش "I am Adel".', en: 'On the phone we say "This is Adel", not "I am Adel".' },
          },
        },
        {
          slug: 'a2-email',
          title: { ar: 'إيميل قصير', en: 'A short email' },
          minutes: 9,
          goal: { ar: 'تكتب إيميل شغل في ٤ سطور.', en: 'Write a work email in four lines.' },
          phrases: [
            { en: 'I hope you are well.', ar: 'أتمنى تكون بخير.' },
            { en: 'I am writing about the invoice.', ar: 'بكتب بخصوص الفاتورة.' },
            { en: 'Best regards,', ar: 'تحياتي،' },
          ],
          exercise: {
            type: 'mcq',
            prompt: { ar: 'إزاي تبدأ إيميل شغل رسمي؟', en: 'How do you open a formal work email?' },
            options: ['Dear Sara,', 'Hey Sara!!', 'Sara, listen,'],
            answer: 0,
            explain: { ar: '"Dear + الاسم" هي الفتحة الرسمية المعتادة.', en: '"Dear + name" is the standard formal opening.' },
          },
        },
        {
          slug: 'a2-meeting-open',
          title: { ar: 'افتتاح ميتنج', en: 'Opening a meeting' },
          minutes: 7,
          goal: { ar: 'تفتح ميتنج وتقول السبب في دقيقة.', en: 'Open a meeting and state the reason in a minute.' },
          phrases: [
            { en: "Thanks for joining. Let's start.", ar: 'شكرًا على الحضور. نبدأ.' },
            { en: 'The goal today is to decide the budget.', ar: 'هدف النهارده نحدد الميزانية.' },
            { en: 'Any questions before we begin?', ar: 'فيه أسئلة قبل ما نبدأ؟' },
          ],
          exercise: {
            type: 'mcq',
            prompt: { ar: 'إيه أنسب جملة تفتح بيها ميتنج؟', en: 'Which sentence best opens a meeting?' },
            options: ["Thanks for joining. Let's start.", 'You are late.', 'I am busy.'],
            answer: 0,
            explain: { ar: 'الافتتاح المهني بيرحّب ويحدد البداية.', en: 'A professional opening welcomes people and marks the start.' },
          },
        },
      ],
    },
  ],
};

const B1 = {
  id: 'b1',
  cefr: 'B1',
  name: { ar: 'الثقة', en: 'Intermediate' },
  tagline: { ar: 'تقول رأيك وتشتغل بالإنجليزي', en: 'Say what you think and work in English' },
  blurb: {
    ar: 'المستوى اللي بيوقف الناس: فاهم كل حاجة بس خايف تغلط. هنا بنتدرب على الرأي والاعتراض والمقابلة الشخصية.',
    en: 'The level where people stall: you understand everything but fear mistakes. Here you practise opinions, disagreement and interviews.',
  },
  hours: 26,
  accent: 'teal',
  cover: 'cover-b1.webp',
  outcomes: [
    { ar: 'تدي رأيك وتختلف بأدب', en: 'Give an opinion and disagree politely' },
    { ar: 'تعدّي مقابلة شغل بالإنجليزي', en: 'Handle a job interview in English' },
    { ar: 'تخطط مع أصحابك وتعتذر صح', en: 'Make plans with friends and apologise properly' },
  ],
  modules: [
    {
      id: 'b1-m1',
      title: { ar: 'الرأي والنقاش', en: 'Opinion and discussion' },
      goal: { ar: 'تقول رأيك من غير ما تبان عدواني', en: 'State a view without sounding hostile' },
      lessons: [
        {
          slug: 'b1-opinion',
          title: { ar: 'رأيي إن…', en: 'In my opinion' },
          minutes: 8,
          goal: { ar: 'تقدم رأي مع سبب واضح.', en: 'Present an opinion with a clear reason.' },
          phrases: [
            { en: 'In my opinion, remote work is better for focus.', ar: 'من رأيي، الشغل من البيت أحسن للتركيز.' },
            { en: "I think it's worth trying.", ar: 'أنا شايف إنه يستاهل التجربة.' },
            { en: "That's a fair point, but…", ar: 'كلامك منطقي، بس…' },
          ],
          exercise: {
            type: 'mcq',
            prompt: { ar: 'إيه أضعف طريقة تقول بيها رأي في ميتنج؟', en: 'Which is the weakest way to give an opinion in a meeting?' },
            options: ['Maybe we could consider…', 'I think…', 'That is completely wrong.'],
            answer: 2,
            explain: { ar: 'الحكم القاطع "completely wrong" بيقفل النقاش. التعبيرات المهنية بتفتحه.', en: 'A flat "completely wrong" shuts the discussion down. Professional phrases keep it open.' },
          },
        },
        {
          slug: 'b1-disagree',
          title: { ar: 'أختلف معاك', en: 'Disagreeing politely' },
          minutes: 9,
          goal: { ar: 'تعترض من غير ما تخسر العلاقة.', en: 'Push back without losing the relationship.' },
          phrases: [
            { en: 'I see it differently, because…', ar: 'أنا شايفها غير كده، عشان…' },
            { en: "I'm not sure that would work here.", ar: 'مش متأكد إن ده هينفع هنا.' },
            { en: 'Can we look at the numbers again?', ar: 'نراجع الأرقام تاني؟' },
          ],
          exercise: {
            type: 'fill',
            prompt: { ar: 'كمّل: "I see your ___, but the timeline is tight."', en: 'Complete: "I see your ___, but the timeline is tight."' },
            answer: 'point',
            explain: { ar: '"I see your point" بتعترف برأي الطرف التاني قبل الاعتراض.', en: '"I see your point" acknowledges the other view before you push back.' },
          },
        },
        {
          slug: 'b1-followups',
          title: { ar: 'أسئلة المتابعة', en: 'Follow-up questions' },
          minutes: 7,
          goal: { ar: 'تسأل أسئلة تخلي النقاش أعمق.', en: 'Ask questions that deepen the conversation.' },
          phrases: [
            { en: 'What makes you say that?', ar: 'إيه اللي خلاك تقول كده؟' },
            { en: 'Could you give me an example?', ar: 'ممكن تديني مثال؟' },
            { en: 'How would that work in practice?', ar: 'ده هيمشي إزاي على الأرض؟' },
          ],
          exercise: {
            type: 'mcq',
            prompt: { ar: 'أنسب سؤال متابعة بعد فكرة غامضة؟', en: 'Best follow-up after a vague idea?' },
            options: ['Could you give me an example?', 'Okay.', 'I do not understand anything.'],
            answer: 0,
            explain: { ar: 'طلب مثال بيفتح التفاصيل من غير إحراج.', en: 'Asking for an example opens the detail without embarrassment.' },
          },
        },
      ],
    },
    {
      id: 'b1-m2',
      title: { ar: 'الشغل', en: 'Work' },
      goal: { ar: 'مقابلة، خبرة، وتفاوض على وقت', en: 'Interview, experience, deadlines' },
      lessons: [
        {
          slug: 'b1-interview',
          title: { ar: 'حدثني عن نفسك', en: 'Tell me about yourself' },
          minutes: 10,
          goal: { ar: 'تجاوب على أشهر سؤال في المقابلات في ٦٠ ثانية.', en: 'Answer the most common interview question in 60 seconds.' },
          phrases: [
            { en: "I've spent the last three years building mobile apps.", ar: 'قضيت آخر ٣ سنين ببني تطبيقات موبايل.' },
            { en: "I'm looking for a role where I can grow.", ar: 'بدور على دور أقدر أتطور فيه.' },
            { en: 'My strength is shipping under pressure.', ar: 'قوتي إني بسلّم شغل تحت الضغط.' },
          ],
          exercise: {
            type: 'mcq',
            prompt: { ar: 'أحسن بداية لإجابة "Tell me about yourself"؟', en: 'Best opening for "Tell me about yourself"?' },
            options: ['I have five years of experience in product design.', 'I was born in 1998.', 'My name is Ahmed and I am 25.'],
            answer: 0,
            explain: { ar: 'ابدأ بالخبرة المرتبطة بالوظيفة، مش ببياناتك الشخصية.', en: 'Start with experience relevant to the role, not personal data.' },
          },
        },
        {
          slug: 'b1-experience',
          title: { ar: 'خبرتي', en: 'Describing experience' },
          minutes: 9,
          goal: { ar: 'تستخدم المضارع التام صح في الكلام عن خبرتك.', en: 'Use the present perfect correctly about your experience.' },
          phrases: [
            { en: "I've worked with three startups.", ar: 'اشتغلت مع ٣ شركات ناشئة.' },
            { en: 'I have led a team of six.', ar: 'قدت فريق من ٦ أفراد.' },
            { en: "I haven't managed a budget before.", ar: 'مدرتش ميزانية قبل كده.' },
          ],
          exercise: {
            type: 'fill',
            prompt: { ar: 'كمّل: "I ___ worked in fintech for four years."', en: 'Complete: "I ___ worked in fintech for four years."' },
            answer: 'have',
            explain: { ar: 'الخبرة اللي مستمرة أو من غير وقت محدد بتاخد "have + past participle".', en: 'Experience without a fixed past time takes "have + past participle".' },
          },
        },
        {
          slug: 'b1-deadline',
          title: { ar: 'تفاوض على ميعاد', en: 'Negotiating a deadline' },
          minutes: 8,
          goal: { ar: 'تطلب وقت إضافي باحتراف.', en: 'Ask for more time professionally.' },
          phrases: [
            { en: 'We can deliver by Thursday if we cut one feature.', ar: 'نقدر نسلم الخميس لو شلنا ميزة واحدة.' },
            { en: 'Would Friday work for you?', ar: 'الجمعة تناسبك؟' },
            { en: 'I need one more day to test it properly.', ar: 'محتاج يوم كمان أختبره صح.' },
          ],
          exercise: {
            type: 'mcq',
            prompt: { ar: 'أحسن طريقة تطلب تمديد؟', en: 'Best way to ask for an extension?' },
            options: ['Would Friday work for you? I want to test it properly.', 'I cannot finish.', 'It is impossible.'],
            answer: 0,
            explain: { ar: 'قدّم بديل وسبب. "مش هقدر" من غير حل بيسيب المشكلة عند الطرف التاني.', en: 'Offer an alternative and a reason. A bare "I cannot" leaves the problem with them.' },
          },
        },
      ],
    },
    {
      id: 'b1-m3',
      title: { ar: 'الحياة الاجتماعية', en: 'Social life' },
      goal: { ar: 'خطط، كلام خفيف، واعتذار', en: 'Plans, small talk, apologies' },
      lessons: [
        {
          slug: 'b1-plans',
          title: { ar: 'نطلع فين؟', en: 'Making plans' },
          minutes: 7,
          goal: { ar: 'تقترح خروجة وتتفق على ميعاد.', en: 'Suggest an outing and settle on a time.' },
          phrases: [
            { en: 'Do you fancy grabbing a coffee later?', ar: 'تحب نشرب قهوة بعدين؟' },
            { en: "I'm free after eight.", ar: 'أنا فاضي بعد ٨.' },
            { en: "Let's say nine at the corner café.", ar: 'خلينا نقول ٩ في الكافيه اللي على الناصية.' },
          ],
          exercise: {
            type: 'mcq',
            prompt: { ar: '"Do you fancy…" معناها إيه؟', en: 'What does "Do you fancy…" mean?' },
            options: ['تحب / عندك رغبة في…', 'إنت فاخر؟', 'إنت فاهم؟'],
            answer: 0,
            explain: { ar: 'تعبير بريطاني شائع للاقتراح بلطف.', en: 'A common British way to make a friendly suggestion.' },
          },
        },
        {
          slug: 'b1-smalltalk',
          title: { ar: 'كلام خفيف', en: 'Small talk that works' },
          minutes: 8,
          goal: { ar: 'تفتح كلام في مصعد أو مناسبة من غير توتر.', en: 'Start a conversation in a lift or at an event without stress.' },
          phrases: [
            { en: 'How do you know the host?', ar: 'تعرف المضيف إزاي؟' },
            { en: 'Have you been to one of these before?', ar: 'حضرت حاجة زي دي قبل كده؟' },
            { en: 'How was your weekend?', ar: 'الويك إند كان إيه؟' },
          ],
          exercise: {
            type: 'fill',
            prompt: { ar: 'كمّل: "How do you ___ the host?"', en: 'Complete: "How do you ___ the host?"' },
            answer: 'know',
            explain: { ar: '"How do you know…" هي الفتحة الطبيعية في المناسبات.', en: '"How do you know…" is the natural opener at events.' },
          },
        },
        {
          slug: 'b1-apology',
          title: { ar: 'اعتذار وتصليح', en: 'Apologising and fixing' },
          minutes: 8,
          goal: { ar: 'تعتذر وتصلّح الغلط بخطوة عملية.', en: 'Apologise and fix the mistake with a concrete step.' },
          phrases: [
            { en: 'I got the date wrong — I am really sorry.', ar: 'أنا غلطت في التاريخ، أنا آسف جدًا.' },
            { en: "It's on me. I'll resend it now.", ar: 'الغلطة غلطتي. هبعتها تاني حالًا.' },
            { en: 'Thanks for being patient with me.', ar: 'شكرًا على صبرك عليّا.' },
          ],
          exercise: {
            type: 'mcq',
            prompt: { ar: 'اعتذار شغل كامل بيتكون من إيه؟', en: 'What makes a complete work apology?' },
            options: ['اعتراف + أثر + حل', 'كلمة آسف بس', 'تبرير طويل'],
            answer: 0,
            explain: { ar: 'الاعتذار المقنع بيعترف بالغلط ويقول أثره ويقدم حل.', en: 'A convincing apology names the mistake, its impact and a fix.' },
          },
        },
      ],
    },
  ],
};

const B2 = {
  id: 'b2',
  cefr: 'B2',
  name: { ar: 'الطلاقة', en: 'Upper intermediate' },
  tagline: { ar: 'تشرح وتقنع وتتعامل مع الأسئلة الصعبة', en: 'Explain, persuade, handle hard questions' },
  blurb: {
    ar: 'هنا الإنجليزي بيتحول لأداة شغل: عرض تقديمي، تفاوض، ولغة أكاديمية ومهنية دقيقة.',
    en: 'Here English becomes a work tool: presentations, negotiation, and precise academic and professional language.',
  },
  hours: 30,
  accent: 'ink',
  cover: 'cover-b2.webp',
  outcomes: [
    { ar: 'تعمل عرض تقديمي وتجاوب على أسئلة الجمهور', en: 'Present an idea and handle audience questions' },
    { ar: 'تتفاوض وتخفف حدة الكلام', en: 'Negotiate and soften strong claims' },
    { ar: 'تتنقل بين الرسمي والعام بثقة', en: 'Move between formal and informal registers' },
  ],
  modules: [
    {
      id: 'b2-m1',
      title: { ar: 'الإقناع', en: 'Persuasion' },
      goal: { ar: 'تقديم فكرة ودفاع عنها', en: 'Pitch an idea and defend it' },
      lessons: [
        {
          slug: 'b2-present',
          title: { ar: 'اعرض فكرتك', en: 'Pitch your idea' },
          minutes: 10,
          goal: { ar: 'تبني عرض في ٣ أجزاء: مشكلة، حل، أثر.', en: 'Structure a pitch in three parts: problem, solution, impact.' },
          phrases: [
            { en: 'The problem we keep hitting is retention.', ar: 'المشكلة اللي بنخبط فيها دايمًا هي استمرار المستخدمين.' },
            { en: 'Here is what we propose.', ar: 'ده اللي بنقترحه.' },
            { en: 'That would cut churn by a third.', ar: 'ده هيقلل فقدان العملاء بالثلث.' },
          ],
          exercise: {
            type: 'mcq',
            prompt: { ar: 'ترتيب العرض المقنع إيه؟', en: 'What order makes a persuasive pitch?' },
            options: ['مشكلة ← حل ← أثر', 'أثر ← مشكلة ← حل', 'حل ← أثر ← مشكلة'],
            answer: 0,
            explain: { ar: 'ابدأ بالمشكلة عشان الجمهور يحس بالألم قبل الحل.', en: 'Start with the problem so the audience feels the pain before the fix.' },
          },
        },
        {
          slug: 'b2-qa',
          title: { ar: 'أسئلة الجمهور', en: 'Handling questions' },
          minutes: 9,
          goal: { ar: 'تجاوب على سؤال صعب من غير ما تتلخبط.', en: 'Answer a tough question without losing your thread.' },
          phrases: [
            { en: "That's a great question — let me take it in two parts.", ar: 'سؤال مهم، خليني أجاوب في جزئين.' },
            { en: 'I don\'t have that number here; I\'ll follow up today.', ar: 'الرقم ده مش معايا، هبعته النهارده.' },
            { en: 'If I understood you correctly, you are asking about cost.', ar: 'لو فهمتك صح، بتسأل عن التكلفة.' },
          ],
          exercise: {
            type: 'fill',
            prompt: { ar: 'كمّل: "If I understood you ___, you are asking about cost."', en: 'Complete: "If I understood you ___, you are asking about cost."' },
            answer: 'correctly',
            explain: { ar: 'الجملة دي بتأكد الفهم قبل الإجابة، وبتكسب وقت.', en: 'That phrase checks understanding before answering, and buys time.' },
          },
        },
        {
          slug: 'b2-hedging',
          title: { ar: 'تلطيف الكلام', en: 'Softening claims' },
          minutes: 8,
          goal: { ar: 'تتكلم بحذر مهني من غير ما تضلل.', en: 'Speak with professional caution without misleading.' },
          phrases: [
            { en: 'This tends to work better with smaller teams.', ar: 'ده عادةً بيشتغل أحسن مع فرق صغيرة.' },
            { en: 'It may take longer than we expect.', ar: 'ممكن ياخد وقت أطول من المتوقع.' },
            { en: 'The data suggests a link, not a cause.', ar: 'البيانات بتشير لعلاقة، مش سبب مباشر.' },
          ],
          exercise: {
            type: 'mcq',
            prompt: { ar: 'إيه الجملة الأدق علميًا؟', en: 'Which claim is the most scientifically careful?' },
            options: ['The data suggests a link.', 'The data proves it.', 'Everybody knows it.'],
            answer: 0,
            explain: { ar: '"Suggests" بتسيب مجال للشك العلمي، عكس "proves".', en: '"Suggests" leaves room for uncertainty, unlike "proves".' },
          },
        },
      ],
    },
    {
      id: 'b2-m2',
      title: { ar: 'لغة الشغل', en: 'Professional language' },
      goal: { ar: 'شرط، نقل كلام، وتسجيل اللغة', en: 'Conditionals, reported speech, register' },
      lessons: [
        {
          slug: 'b2-conditionals',
          title: { ar: 'لو حصل كذا', en: 'Conditionals in negotiation' },
          minutes: 9,
          goal: { ar: 'تستخدم الشرط للتفاوض على المقابل.', en: 'Use conditionals to trade concessions.' },
          phrases: [
            { en: 'If you can move the date, we can add the extra report.', ar: 'لو قدرت تأجل التاريخ، نقدر نزود التقرير.' },
            { en: 'We would need a bigger budget to hit that.', ar: 'هنحتاج ميزانية أكبر عشان نوصل لكده.' },
            { en: 'Unless the scope changes, the timeline stands.', ar: 'إلا لو النطاق اتغير، الجدول ثابت.' },
          ],
          exercise: {
            type: 'fill',
            prompt: { ar: 'كمّل: "If you ___ (agree) today, we can start Monday."', en: 'Complete: "If you ___ (agree) today, we can start Monday."' },
            answer: 'agree',
            explain: { ar: 'الشرط الأول بياخد مضارع بسيط في جملة الشرط.', en: 'The first conditional uses the present simple in the if-clause.' },
          },
        },
        {
          slug: 'b2-reported',
          title: { ar: 'نقل الكلام', en: 'Reported speech' },
          minutes: 8,
          goal: { ar: 'تنقل كلام حد في ميتنج بدقة.', en: 'Report what someone said in a meeting accurately.' },
          phrases: [
            { en: 'Sara said the client wanted a shorter demo.', ar: 'سارة قالت إن العميل عايز ديمو أقصر.' },
            { en: 'They asked whether we could deliver in May.', ar: 'سألوا إذا كنا نقدر نسلم في مايو.' },
            { en: 'He explained that the budget was frozen.', ar: 'شرح إن الميزانية متجمدة.' },
          ],
          exercise: {
            type: 'mcq',
            prompt: { ar: 'حوّل: "I need more time" → He said he ___ more time.', en: 'Convert: "I need more time" → He said he ___ more time.' },
            options: ['needed', 'needs', 'need'],
            answer: 0,
            explain: { ar: 'في النقل بنرجع الفعل خطوة للوراء: need → needed.', en: 'In reported speech the verb usually steps back: need → needed.' },
          },
        },
        {
          slug: 'b2-register',
          title: { ar: 'رسمي ولا عامي', en: 'Formal or informal' },
          minutes: 8,
          goal: { ar: 'تختار اللغة المناسبة للموقف.', en: 'Choose the right register for the situation.' },
          phrases: [
            { en: 'I would appreciate your feedback by Thursday.', ar: 'أكون ممتن لملاحظاتك قبل الخميس.' },
            { en: 'Could you clarify what you mean by scope?', ar: 'ممكن توضح قصدك بكلمة النطاق؟' },
            { en: 'Just checking in on this — any updates?', ar: 'بتابع الموضوع، فيه جديد؟' },
          ],
          exercise: {
            type: 'mcq',
            prompt: { ar: 'إيميل لعميل جديد: أي صيغة أنسب؟', en: 'Email to a new client: which form is right?' },
            options: ['I would appreciate your feedback by Thursday.', 'Gimme your feedback by Thursday.', 'Feedback ASAP.'],
            answer: 0,
            explain: { ar: 'مع عميل جديد، الصيغة الكاملة المؤدبة هي الافتراضي.', en: 'With a new client, the full polite form is the default.' },
          },
        },
      ],
    },
    {
      id: 'b2-m3',
      title: { ar: 'الميديا والثقافة', en: 'Media and culture' },
      goal: { ar: 'تفهم الكلام السريع والتعبيرات', en: 'Understand fast speech and idioms' },
      lessons: [
        {
          slug: 'b2-films',
          title: { ar: 'فيلم وكتاب', en: 'Films and books' },
          minutes: 8,
          goal: { ar: 'تحكي عن حاجة اتفرجت عليها وتقيّمها.', en: 'Talk about something you watched and evaluate it.' },
          phrases: [
            { en: 'The pacing was slow, but the acting carried it.', ar: 'الإيقاع كان بطيء، بس التمثيل شاله.' },
            { en: 'It is worth watching for the ending alone.', ar: 'يستاهل المشاهدة عشان النهاية لوحدها.' },
            { en: "It didn't live up to the hype.", ar: 'مطلعش على قد الضجة.' },
          ],
          exercise: {
            type: 'mcq',
            prompt: { ar: '"It didn\'t live up to the hype" معناها؟', en: 'What does "It didn\'t live up to the hype" mean?' },
            options: ['مطلعش على قد التوقعات', 'كان أحسن من المتوقع', 'محدش اتكلم عنه'],
            answer: 0,
            explain: { ar: 'التعبير معناه إن التوقعات كانت أعلى من الواقع.', en: 'It means expectations were higher than the reality.' },
          },
        },
        {
          slug: 'b2-fast-speech',
          title: { ar: 'الكلام السريع', en: 'Understanding fast speech' },
          minutes: 9,
          goal: { ar: 'تفهم اللي بيتاكل من الكلام في الأفلام.', en: 'Catch what gets swallowed in fast speech.' },
          phrases: [
            { en: 'What do you want to do? → Whaddaya wanna do?', ar: 'بتتقال مدغمة كده.' },
            { en: 'I am going to call you → I\'m gonna call you.', ar: 'اختصار شائع.' },
            { en: 'Did you eat? → Jeet?', ar: 'في الكلام السريع جدًا.' },
          ],
          exercise: {
            type: 'mcq',
            prompt: { ar: '"gonna" أصلها إيه؟', en: 'What is "gonna" short for?' },
            options: ['going to', 'got to', 'want to'],
            answer: 0,
            explain: { ar: '"gonna" = going to، و"gotta" = got to، و"wanna" = want to.', en: '"gonna" = going to, "gotta" = got to, "wanna" = want to.' },
          },
        },
        {
          slug: 'b2-idioms',
          title: { ar: 'تعبيرات بتسمعها', en: 'Idioms you actually hear' },
          minutes: 8,
          goal: { ar: 'تفهم ٥ تعبيرات شائعة في الشغل.', en: 'Understand five idioms common at work.' },
          phrases: [
            { en: "Let's touch base tomorrow.", ar: 'نتكلم بسرعة بكرة.' },
            { en: "That's a lot on your plate.", ar: 'ده حمل كبير عليك.' },
            { en: 'We are on the same page.', ar: 'إحنا فاهمين نفس الحاجة.' },
          ],
          exercise: {
            type: 'fill',
            prompt: { ar: 'كمّل: "Let\'s touch ___ next week."', en: 'Complete: "Let\'s touch ___ next week."' },
            answer: 'base',
            explain: { ar: '"Touch base" يعني تواصل قصير للتحديث.', en: '"Touch base" means a short catch-up.' },
          },
        },
      ],
    },
  ],
};

const C1 = {
  id: 'c1',
  cefr: 'C1',
  name: { ar: 'الإتقان', en: 'Advanced' },
  tagline: { ar: 'دقة اللغة والظهور والقيادة', en: 'Precision, presence and leading' },
  blurb: {
    ar: 'للمحترفين اللي الإنجليزي جزء من شغلهم: كتابة دقيقة، إدارة اجتماعات، وكلام قدام جمهور.',
    en: 'For professionals whose work runs in English: precise writing, running meetings, speaking to a room.',
  },
  hours: 34,
  accent: 'amber',
  cover: 'cover-c1.webp',
  outcomes: [
    { ar: 'تختار الكلمة الدقيقة وتفرق بين الدرجات', en: 'Choose the precise word and hear the difference in nuance' },
    { ar: 'تدير ميتنج وتدي ملاحظات بتوصل', en: 'Run a meeting and give feedback that lands' },
    { ar: 'تتكلم قدام جمهور بإيقاع محسوب', en: 'Speak to an audience with deliberate rhythm' },
  ],
  modules: [
    {
      id: 'c1-m1',
      title: { ar: 'الدقة', en: 'Precision' },
      goal: { ar: 'كلمة أدق، جملة أوضح', en: 'A sharper word, a clearer sentence' },
      lessons: [
        {
          slug: 'c1-nuance',
          title: { ar: 'فرق المعنى', en: 'Nuance' },
          minutes: 9,
          goal: { ar: 'تفرق بين كلمات قريبة في المعنى.', en: 'Tell apart words that look similar.' },
          phrases: [
            { en: 'We need to reduce cost, not just cut it.', ar: 'محتاجين نقلل التكلفة، مش نقطعها وخلاص.' },
            { en: 'The plan is ambitious but feasible.', ar: 'الخطة طموحة بس قابلة للتنفيذ.' },
            { en: 'He implied it; he did not say it.', ar: 'هو لمّح، مقالش.' },
          ],
          exercise: {
            type: 'mcq',
            prompt: { ar: 'إيه الفرق بين "imply" و"infer"؟', en: 'What is the difference between "imply" and "infer"?' },
            options: ['المتكلم بيلمّح، والسامع بيستنتج', 'الاتنين نفس الحاجة', 'الاتنين معناهم يتكلم'],
            answer: 0,
            explain: { ar: 'المتكلم imply (بيلمّح)، والسامع infer (بيستنتج).', en: 'The speaker implies; the listener infers.' },
          },
        },
        {
          slug: 'c1-inversion',
          title: { ar: 'التوكيد', en: 'Emphasis and inversion' },
          minutes: 9,
          goal: { ar: 'تستخدم التراكيب المؤكدة في الكتابة الرسمية.', en: 'Use emphatic structures in formal writing.' },
          phrases: [
            { en: 'Not only did we miss the deadline, we also lost the client.', ar: 'مش بس فوتنا الميعاد، كمان خسرنا العميل.' },
            { en: 'Rarely have I seen such a clear brief.', ar: 'نادرًا ما شفت بريف واضح كده.' },
            { en: 'It was the pricing that killed the deal.', ar: 'السعر هو اللي قتل الاتفاق.' },
          ],
          exercise: {
            type: 'mcq',
            prompt: { ar: 'إيه الصح بعد "Not only"?', en: 'Which is correct after "Not only"?' },
            options: ['Not only did we miss the deadline…', 'Not only we missed the deadline…', 'Not only we did miss the deadline…'],
            answer: 0,
            explain: { ar: 'بعد "Not only" في بداية الجملة بنقلب ترتيب الفعل المساعد.', en: 'After a fronted "Not only" the auxiliary comes before the subject.' },
          },
        },
        {
          slug: 'c1-cohesion',
          title: { ar: 'تماسك النص', en: 'Cohesion in writing' },
          minutes: 8,
          goal: { ar: 'تكتب فقرة مترابطة من غير تكرار.', en: 'Write a paragraph that holds together without repetition.' },
          phrases: [
            { en: 'This raises a further question.', ar: 'ده بيثير سؤال تاني.' },
            { en: 'By contrast, the second cohort improved.', ar: 'في المقابل، المجموعة التانية اتحسنت.' },
            { en: 'Taken together, the evidence points one way.', ar: 'بشكل عام، الأدلة بتشير لاتجاه واحد.' },
          ],
          exercise: {
            type: 'fill',
            prompt: { ar: 'كمّل: "___ contrast, the second cohort improved."', en: 'Complete: "___ contrast, the second cohort improved."' },
            answer: 'By',
            explain: { ar: 'التعبير الثابت "by contrast" بيستخدم للمقارنة.', en: 'The fixed phrase is "by contrast".' },
          },
        },
      ],
    },
    {
      id: 'c1-m2',
      title: { ar: 'القيادة', en: 'Leading' },
      goal: { ar: 'ميتنج، ملاحظات، محادثة صعبة', en: 'Meetings, feedback, hard talks' },
      lessons: [
        {
          slug: 'c1-run-meeting',
          title: { ar: 'إدارة ميتنج', en: 'Running a meeting' },
          minutes: 9,
          goal: { ar: 'تمسك الميتنج في الوقت وتطلع بقرار.', en: 'Keep the meeting on time and leave with a decision.' },
          phrases: [
            { en: 'We have twenty minutes; let us take the budget first.', ar: 'عندنا ٢٠ دقيقة، نبدأ بالميزانية.' },
            { en: 'Let us park that and come back to it.', ar: 'نأجل النقطة دي ونرجع لها.' },
            { en: 'To sum up: three actions, two owners.', ar: 'الخلاصة: ٣ خطوات وتنفيذ على اتنين.' },
          ],
          exercise: {
            type: 'mcq',
            prompt: { ar: '"Let us park that" في ميتنج معناها؟', en: 'What does "Let us park that" mean in a meeting?' },
            options: ['نأجلها لوقت تاني', 'نلغيها', 'نوافق عليها'],
            answer: 0,
            explain: { ar: 'Parking موضوع يعني تأجيله بوعي عشان الميتنج يكمل.', en: 'Parking a topic means deliberately deferring it so the meeting continues.' },
          },
        },
        {
          slug: 'c1-feedback',
          title: { ar: 'ملاحظات بتوصل', en: 'Feedback that lands' },
          minutes: 9,
          goal: { ar: 'تدي ملاحظة محددة وقابلة للتنفيذ.', en: 'Give feedback that is specific and actionable.' },
          phrases: [
            { en: 'The report was strong; the summary buried the point.', ar: 'التقرير كان قوي، بس الملخص خبى النقطة.' },
            { en: 'Next time, lead with the recommendation.', ar: 'المرة الجاية ابدأ بالتوصية.' },
            { en: 'What support do you need to get there?', ar: 'محتاج إيه عشان توصل لكده؟' },
          ],
          exercise: {
            type: 'mcq',
            prompt: { ar: 'أحسن ملاحظة؟', en: 'Which feedback is best?' },
            options: ['The summary buried the point — lead with the recommendation next time.', 'Your report is bad.', 'Good job, I guess.'],
            answer: 0,
            explain: { ar: 'الملاحظة المفيدة بتحدد السلوك والبديل.', en: 'Useful feedback names the behaviour and the alternative.' },
          },
        },
        {
          slug: 'c1-hard-talks',
          title: { ar: 'محادثة صعبة', en: 'Difficult conversations' },
          minutes: 10,
          goal: { ar: 'توصل قرار صعب من غير صراع.', en: 'Reach a hard decision without conflict.' },
          phrases: [
            { en: 'I want to be direct with you, and I want to be fair.', ar: 'عايز أكون صريح معاك، وعايز أكون عادل.' },
            { en: 'Help me understand what happened.', ar: 'ساعدني أفهم اللي حصل.' },
            { en: 'Here is what changes from Monday.', ar: 'ده اللي هيتغير من يوم الاتنين.' },
          ],
          exercise: {
            type: 'fill',
            prompt: { ar: 'كمّل: "Help me ___ what happened."', en: 'Complete: "Help me ___ what happened."' },
            answer: 'understand',
            explain: { ar: '"Help me understand" بتفتح الحوار بدل الاتهام.', en: '"Help me understand" opens dialogue instead of accusing.' },
          },
        },
      ],
    },
    {
      id: 'c1-m3',
      title: { ar: 'الظهور', en: 'Presence' },
      goal: { ar: 'جمهور، انترفيو، وحكاية', en: 'Audience, interviews, storytelling' },
      lessons: [
        {
          slug: 'c1-public-speaking',
          title: { ar: 'قدام جمهور', en: 'Public speaking' },
          minutes: 9,
          goal: { ar: 'تتحكم في الإيقاع والوقفات.', en: 'Control rhythm and pauses.' },
          phrases: [
            { en: 'Let that number land for a second.', ar: 'سيب الرقم ده يستقر لحظة.' },
            { en: 'Three things matter here. First…', ar: 'تلات حاجات مهمة هنا. أولًا…' },
            { en: 'If you remember one thing, make it this.', ar: 'لو هتفتكر حاجة واحدة، خليها دي.' },
          ],
          exercise: {
            type: 'mcq',
            prompt: { ar: 'أقوى افتتاحية لعرض؟', en: 'Which opening is strongest for a talk?' },
            options: ['A number or a question that frames the stakes.', 'My name is Ahmed and I work in marketing.', 'Today I will talk about many things.'],
            answer: 0,
            explain: { ar: 'الافتتاحية القوية بتحط الرهان قدام الجمهور فورًا.', en: 'A strong opening puts the stakes in front of the room immediately.' },
          },
        },
        {
          slug: 'c1-panels',
          title: { ar: 'انترفيو ولجان', en: 'Interviews and panels' },
          minutes: 9,
          goal: { ar: 'تجاوب على سؤال مركب بهدوء.', en: 'Answer a compound question calmly.' },
          phrases: [
            { en: 'There are two parts to that; let me take the second first.', ar: 'السؤال فيه جزئين، خليني أبدأ بالتاني.' },
            { en: 'My view has changed on that, and here is why.', ar: 'رأيي اتغير في النقطة دي، والسبب…' },
            { en: 'I would want more data before committing.', ar: 'كنت عايز بيانات أكتر قبل ما ألتزم.' },
          ],
          exercise: {
            type: 'fill',
            prompt: { ar: 'كمّل: "There are two ___ to that question."', en: 'Complete: "There are two ___ to that question."' },
            answer: 'parts',
            explain: { ar: 'تقسيم السؤال المركب لـ "parts" بيديك تحكم في الإجابة.', en: 'Splitting a compound question into "parts" gives you control of the answer.' },
          },
        },
        {
          slug: 'c1-storytelling',
          title: { ar: 'احكي حكاية', en: 'Storytelling with structure' },
          minutes: 8,
          goal: { ar: 'تحكي قصة شغل ببناء واضح.', en: 'Tell a work story with clear structure.' },
          phrases: [
            { en: 'We had six weeks and no budget.', ar: 'كان عندنا ٦ أسابيع ومفيش ميزانية.' },
            { en: 'Then the client changed the brief.', ar: 'وبعدين العميل غير البريف.' },
            { en: 'We shipped on time, and it held.', ar: 'سلمنا في الوقت، والشغل صمد.' },
          ],
          exercise: {
            type: 'mcq',
            prompt: { ar: 'بناء الحكاية الشغالة؟', en: 'What structure makes a work story land?' },
            options: ['موقف ← عقبة ← نتيجة', 'نتيجة ← موقف ← عقبة', 'عقبة ← عقبة ← عقبة'],
            answer: 0,
            explain: { ar: 'الموقف بيبني التوقع، العقبة بتخلق التوتر، النتيجة بتحل.', en: 'Situation sets expectation, the obstacle creates tension, the result resolves it.' },
          },
        },
      ],
    },
  ],
};

const BASE_LEVELS = [A1, A2, B1, B2, C1];

// الوحدات الإضافية من lib/curriculum-more.js بتتضاف لكل مستوى
export const LEVELS = BASE_LEVELS.map((level) =>
  EXTRA_MODULES[level.id] ? { ...level, modules: [...level.modules, ...EXTRA_MODULES[level.id]] } : level
);

export const ALL_LESSONS = LEVELS.flatMap((level) =>
  level.modules.flatMap((mod) =>
    mod.lessons.map((lesson) => ({
      ...lesson,
      levelId: level.id,
      cefr: level.cefr,
      moduleId: mod.id,
      moduleTitle: mod.title,
      levelName: level.name,
      cover: level.cover,
      accent: level.accent,
    }))
  )
);

export const TOTAL_LESSONS = ALL_LESSONS.length;

export function getLevel(id) {
  return LEVELS.find((l) => l.id === id);
}

export function getLesson(slug) {
  return ALL_LESSONS.find((l) => l.slug === slug);
}

export function getNextLesson(slug) {
  const i = ALL_LESSONS.findIndex((l) => l.slug === slug);
  return i >= 0 && i < ALL_LESSONS.length - 1 ? ALL_LESSONS[i + 1] : null;
}

export function lessonsOfLevel(id) {
  return ALL_LESSONS.filter((l) => l.levelId === id);
}
