// وحدات إضافية على المنهج — المستويات الخمسة، نفس بنية lib/curriculum.js
// كل درس: هدف واحد، تلات جمل، وتمرين واحد بشرح عربي.

export const EXTRA_MODULES = {
  a1: [
    {
      id: 'a1-m4',
      title: { ar: 'تحيات ومواقف', en: 'Greetings and small moments' },
      goal: { ar: 'تفتح وتقفل أي كلام في يومك', en: 'Open and close any everyday exchange' },
      lessons: [
        {
          slug: 'a1-hello-goodbye',
          title: { ar: 'صباح الخير… سلام', en: 'Hello… bye' },
          minutes: 6,
          goal: { ar: 'تسلّم وتودّع في أي وقت من اليوم من غير تفكير.', en: 'Greet and say goodbye at any time of day without thinking.' },
          phrases: [
            { en: 'Good morning! How are you?', ar: 'صباح الخير! إزيك؟' },
            { en: "I'm fine, thanks. And you?", ar: 'أنا كويس، شكرًا. وإنت؟' },
            { en: 'See you tomorrow. Take care!', ar: 'أشوفك بكرة. خلي بالك من نفسك!' },
          ],
          exercise: {
            type: 'mcq',
            prompt: { ar: 'حد بيمشي الساعة ٩ بالليل، تقوله إيه؟', en: 'Someone is leaving at 9 pm. What do you say?' },
            options: ['Good morning.', 'Good night.', 'Good afternoon.'],
            answer: 1,
            explain: { ar: '"Good night" للوداع بالليل أو قبل النوم. "Good evening" تحية لما تقابل حد بعد المغرب، لكن مش وداع.', en: '"Good night" is for leaving or sleeping at night. "Good evening" is a greeting when you meet someone after sunset, not a goodbye.' },
          },
        },
        {
          slug: 'a1-colours-sizes',
          title: { ar: 'لون ومقاس', en: 'Colour and size' },
          minutes: 6,
          goal: { ar: 'توصف حاجة بلونها ومقاسها، وتطلب البديل.', en: 'Describe something by colour and size, and ask for another one.' },
          phrases: [
            { en: 'Do you have this in blue?', ar: 'عندك ده بالأزرق؟' },
            { en: 'It is too small. Do you have a bigger size?', ar: 'ده صغير أوي. عندك مقاس أكبر؟' },
            { en: "I'll take the black one.", ar: 'هاخد الأسود.' },
          ],
          exercise: {
            type: 'fill',
            prompt: { ar: 'كمّل: "Do you have this ___ green?" (عايز نفس الحاجة باللون الأخضر)', en: 'Complete: "Do you have this ___ green?"' },
            answer: 'in',
            explain: { ar: 'اللون بييجي بعد "in": in green / in blue. متقولش "with green" ولا "by green".', en: 'Colour follows "in": in green, in blue. Not "with green".' },
          },
        },
        {
          slug: 'a1-can-cant',
          title: { ar: 'أقدر / مش أقدر', en: 'Can and can’t' },
          minutes: 7,
          goal: { ar: 'تطلب إذن وتقول اللي تعرف واللي متعرفش تعمله.', en: 'Ask permission and say what you can and cannot do.' },
          phrases: [
            { en: 'Can I sit here?', ar: 'أقدر أقعد هنا؟' },
            { en: "I can't come tonight, sorry.", ar: 'مش هقدر أجي النهاردة، آسف.' },
            { en: 'She can swim very well.', ar: 'هي بتعرف تعوم كويس جدًا.' },
          ],
          exercise: {
            type: 'mcq',
            prompt: { ar: 'إزاي تسأل لو تقدر تفتح الشباك؟', en: 'How do you ask to open the window?' },
            options: ['Can I open the window?', 'I open the window?', 'Can I to open the window?'],
            answer: 0,
            explain: { ar: 'بعد "can" الفعل بييجي مجرد من غير "to": can open، مش can to open. والسؤال بـ "Can I…?" بيطلب إذن.', en: 'After "can" the verb has no "to": can open. "Can I…?" asks permission.' },
          },
        },
      ],
    },
  ],

  a2: [
    {
      id: 'a2-m4',
      title: { ar: 'ماضي وأسئلة', en: 'Past, questions and comparisons' },
      goal: { ar: 'تحكي عن حاجة حصلت وتسأل عنها وتقارن', en: 'Tell what happened, ask about it, and compare' },
      lessons: [
        {
          slug: 'a2-past-questions',
          title: { ar: 'سألت ومردتش', en: 'Did you…?' },
          minutes: 7,
          goal: { ar: 'تسأل عن حاجة حصلت في الماضي وتنفيها من غير ما تلخبط الفعل.', en: 'Ask about the past and say what did not happen without mixing the verb up.' },
          phrases: [
            { en: 'Did you see the match last night?', ar: 'شفت الماتش امبارح؟' },
            { en: "No, I didn't. I was too tired.", ar: 'لأ، ماشفتهوش. كنت تعبان أوي.' },
            { en: 'Where did they go after dinner?', ar: 'راحوا فين بعد العشا؟' },
          ],
          exercise: {
            type: 'fill',
            prompt: { ar: 'كمّل: "___ you call your mother yesterday?"', en: 'Complete: "___ you call your mother yesterday?"' },
            answer: 'did',
            explain: { ar: 'في السؤال بـ did الفعل بيرجع للمصدر: Did you call، مش Did you called. الـ did هي اللي شايلة الماضي.', en: 'With "did" the main verb stays in the base form: Did you call, not Did you called. "Did" carries the past.' },
          },
        },
        {
          slug: 'a2-compare',
          title: { ar: 'أرخص وأحسن', en: 'Cheaper and the best' },
          minutes: 7,
          goal: { ar: 'تقارن بين حاجتين وتختار الأفضل.', en: 'Compare two things and pick the best.' },
          phrases: [
            { en: 'This one is cheaper than that one.', ar: 'ده أرخص من ده.' },
            { en: 'Cairo is much bigger than Alexandria.', ar: 'القاهرة أكبر بكتير من إسكندرية.' },
            { en: "It's the best restaurant in the city.", ar: 'ده أحسن مطعم في البلد.' },
          ],
          exercise: {
            type: 'mcq',
            prompt: { ar: 'إيه الجملة الصح؟', en: 'Which sentence is correct?' },
            options: ['She is more tall than me.', 'She is taller than me.', 'She is tallest than me.'],
            answer: 1,
            explain: { ar: 'الصفة القصيرة بتاخد -er: tall → taller. "more tall" غلط، و"tallest" للمقارنة بين أكتر من اتنين من غير than.', en: 'Short adjectives take -er: taller. "more tall" is wrong, and "tallest" is for comparing more than two, without "than".' },
          },
        },
        {
          slug: 'a2-doctor',
          title: { ar: 'عند الدكتور', en: 'At the doctor' },
          minutes: 8,
          goal: { ar: 'تشرح عيانك من إمتى وإيه اللي بيزيد.', en: 'Explain your symptoms and how long you have had them.' },
          phrases: [
            { en: "I've had a headache since Monday.", ar: 'عندي صداع من الاتنين.' },
            { en: 'It hurts when I walk.', ar: 'بيوجعني لما أمشي.' },
            { en: 'Do I need to take anything before food?', ar: 'لازم آخد حاجة قبل الأكل؟' },
          ],
          exercise: {
            type: 'mcq',
            prompt: { ar: 'إزاي تقول إن الوجع بدأ يوم الاتنين ولسه موجود؟', en: 'How do you say the pain started Monday and is still there?' },
            options: ['I have a headache since Monday.', 'I’ve had a headache since Monday.', 'I had a headache since Monday.'],
            answer: 1,
            explain: { ar: 'حاجة بدأت في الماضي ولسه مستمرة بتاخد "have + التالت": I have had / I\'ve had. "since" بيحدد نقطة البداية.', en: 'Something that started in the past and continues takes have + past participle: I have had. "since" marks the starting point.' },
          },
        },
      ],
    },
  ],

  b1: [
    {
      id: 'b1-m4',
      title: { ar: 'نصيحة وتفاوض', en: 'Advice and negotiating' },
      goal: { ar: 'تدي نصيحة وتفاوض على سعر أو موعد', en: 'Give advice and negotiate a price or a time' },
      lessons: [
        {
          slug: 'b1-advice',
          title: { ar: 'لو مكانك', en: 'If I were you' },
          minutes: 8,
          goal: { ar: 'تدي نصيحة بأدب من غير ما تبان بتأمر.', en: 'Give advice politely without sounding like an order.' },
          phrases: [
            { en: 'If I were you, I would ask for a second opinion.', ar: 'لو مكانك، كنت هطلب رأي تاني.' },
            { en: 'You should probably talk to her first.', ar: 'الأحسن تتكلم معاها الأول.' },
            { en: "Have you thought about taking the train instead?", ar: 'فكرت تاخد القطر بدل كده؟' },
          ],
          exercise: {
            type: 'mcq',
            prompt: { ar: 'أنعم طريقة تدي بيها نصيحة في الشغل؟', en: 'Which is the softest way to give advice at work?' },
            options: ['You must change the plan.', 'Have you considered changing the plan?', 'Change the plan.'],
            answer: 1,
            explain: { ar: '"Have you considered…?" بتفتح الموضوع كاقتراح. "must" و الأمر المباشر بيقفلوا الكلام وبيبانوا فرض رأي.', en: '"Have you considered…?" opens it as a suggestion. "must" and the imperative sound like an order.' },
          },
        },
        {
          slug: 'b1-negotiate',
          title: { ar: 'نتفق على سعر', en: 'Agreeing a price' },
          minutes: 9,
          goal: { ar: 'تفاوض على سعر أو موعد وتوصل لاتفاق من غير ما تخسر العلاقة.', en: 'Negotiate a price or a time and land on a deal without souring the relationship.' },
          phrases: [
            { en: 'Would you be able to do it for 900?', ar: 'تقدر تعملها بـ ٩٠٠؟' },
            { en: 'That is a bit more than I had in mind.', ar: 'ده أكتر شوية من اللي كنت بفكر فيه.' },
            { en: 'If we pay in advance, can you take ten percent off?', ar: 'لو دفعنا مقدمًا، تقدر تنزّل عشرة في المية؟' },
          ],
          exercise: {
            type: 'mcq',
            prompt: { ar: 'إزاي ترفض عرض بأدب وتفضل الباب مفتوح؟', en: 'How do you turn an offer down politely and keep the door open?' },
            options: ["That's too expensive.", "I'm afraid that's above our budget — is there any flexibility?", 'No.'],
            answer: 1,
            explain: { ar: '"I\'m afraid" بتلطّف الرفض، والسؤال عن المرونة بيسيب مجال للتفاوض. "That\'s too expensive" مباشرة أوي، و"No" بتقفل كل حاجة.', en: '"I\'m afraid" softens it, and asking about flexibility keeps the negotiation open. "Too expensive" is blunt; "No" ends it.' },
          },
        },
      ],
    },
    {
      id: 'b1-m5',
      title: { ar: 'وصف وشكوى', en: 'Describing and complaining' },
      goal: { ar: 'توصف حد أو حاجة، وتشتكي من غير مشاكل', en: 'Describe someone or something, and complain without a fight' },
      lessons: [
        {
          slug: 'b1-relative-clauses',
          title: { ar: 'اللي… اللي…', en: 'The one who…' },
          minutes: 8,
          goal: { ar: 'توصف حد أو حاجة في جملة واحدة طويلة من غير ما تقطع الكلام.', en: 'Describe a person or thing inside one longer sentence without breaking it up.' },
          phrases: [
            { en: 'The man who called you is my manager.', ar: 'الراجل اللي كلمك ده مديري.' },
            { en: 'This is the app that helped me with grammar.', ar: 'ده التطبيق اللي ساعدني في القواعد.' },
            { en: 'The flat, which I found online, is near the metro.', ar: 'الشقة، اللي لقيتها على النت، قريبة من المترو.' },
          ],
          exercise: {
            type: 'mcq',
            prompt: { ar: 'كمّل: "The woman ___ works here speaks four languages."', en: 'Complete: "The woman ___ works here speaks four languages."' },
            options: ['which', 'who', 'whose'],
            answer: 1,
            explain: { ar: 'للعاقل بنستخدم who. "which" لغير العاقل، و"whose" للملكية (اللي بتاعه).', en: 'For people we use "who". "which" is for things; "whose" shows possession.' },
          },
        },
        {
          slug: 'b1-polite-complaint',
          title: { ar: 'في مشكلة في الأوضة', en: 'There is a problem' },
          minutes: 8,
          goal: { ar: 'تشتكي من خدمة أو حاجة بايظة وتطلب حل، بأدب ووضوح.', en: 'Complain about a service or a faulty thing and ask for a fix, politely and clearly.' },
          phrases: [
            { en: "I'm afraid the air conditioning isn't working.", ar: 'الأسف التكييف مش شغال.' },
            { en: 'Would it be possible to change rooms?', ar: 'ينفع أغيّر الأوضة؟' },
            { en: 'I asked for this two days ago and nothing has happened yet.', ar: 'طلبت ده من يومين ومفيش أي حاجة حصلت لسه.' },
          ],
          exercise: {
            type: 'fill',
            prompt: { ar: 'كمّل: "Would it be ___ to move me to another room?"', en: 'Complete: "Would it be ___ to move me to another room?"' },
            answer: 'possible',
            explain: { ar: '"Would it be possible to…?" هي الصيغة الهادية للطلب في موقف رسمي. بديلها: "Is there any chance you could…?"', en: '"Would it be possible to…?" is the calm formal request pattern. An alternative: "Is there any chance you could…?"' },
          },
        },
      ],
    },
  ],

  b2: [
    {
      id: 'b2-m4',
      title: { ar: 'مبني للمجهول وأفعال متسلسلة', en: 'Passive and verb patterns' },
      goal: { ar: 'تتكلم عن اللي حصل من غير ما تقول مين عمله', en: 'Talk about what happened without naming who did it' },
      lessons: [
        {
          slug: 'b2-passive',
          title: { ar: 'اتعمل إمتى؟', en: 'When was it done?' },
          minutes: 9,
          goal: { ar: 'تستخدم المبني للمجهول في التقارير والكلام الرسمي.', en: 'Use the passive in reports and formal speech.' },
          phrases: [
            { en: 'The report was sent on Monday.', ar: 'التقرير اتبعت يوم الاتنين.' },
            { en: 'Two of the tests have been completed.', ar: 'اتنين من الاختبارات خلصوا.' },
            { en: 'The system will be updated next week.', ar: 'النظام هيتحدث الأسبوع الجاي.' },
          ],
          exercise: {
            type: 'mcq',
            prompt: { ar: 'إيه الصيغة الصح للمبني للمجهول في الماضي؟', en: 'Which is the correct past passive?' },
            options: ['The email was send yesterday.', 'The email was sent yesterday.', 'The email is sent yesterday.'],
            answer: 1,
            explain: { ar: 'المبني للمجهول = be + التالت (past participle): was sent. "was send" غلط، و"is sent" مضارع مش ماضي.', en: 'Passive = be + past participle: was sent. "was send" is wrong; "is sent" is present, not past.' },
          },
        },
        {
          slug: 'b2-verb-patterns',
          title: { ar: 'بحب أقرا / قررت أروح', en: 'I enjoy reading' },
          minutes: 9,
          goal: { ar: 'تعرف الفعل اللي بعده ing والفعل اللي بعده to، من غير حفظ عشوائي.', en: 'Know which verbs take -ing and which take to, without blind memorising.' },
          phrases: [
            { en: 'I enjoy working with this team.', ar: 'بستمتع بالشغل مع الفريق ده.' },
            { en: 'We decided to postpone the launch.', ar: 'قررنا نأجل الإطلاق.' },
            { en: 'She suggested moving the meeting to Thursday.', ar: 'اقترحت ننقل الاجتماع للخميس.' },
          ],
          exercise: {
            type: 'mcq',
            prompt: { ar: 'كمّل: "They suggested ___ the deadline."', en: 'Complete: "They suggested ___ the deadline."' },
            options: ['to extend', 'extending', 'extend'],
            answer: 1,
            explain: { ar: 'suggest بياخد ing: suggest doing. أفعال زي enjoy / avoid / finish / mind / suggest كلها ing، وأفعال زي decide / want / plan / manage بتاخد to.', en: '"Suggest" takes -ing: suggest doing. Enjoy, avoid, finish, mind, suggest take -ing; decide, want, plan, manage take to.' },
          },
        },
      ],
    },
    {
      id: 'b2-m5',
      title: { ar: 'إيميل وتأكيد', en: 'Email and emphasis' },
      goal: { ar: 'تكتب إيميل شغل واضح وتأكد على النقطة المهمة', en: 'Write a clear work email and put weight on the key point' },
      lessons: [
        {
          slug: 'b2-followup-email',
          title: { ar: 'إيميل متابعة', en: 'Following up' },
          minutes: 9,
          goal: { ar: 'تكتب إيميل متابعة قصير يوصّل الطلب من غير ما يبان إلحاح.', en: 'Write a short follow-up email that lands the request without nagging.' },
          phrases: [
            { en: 'Just following up on my email from Tuesday.', ar: 'بتابع إيميلي بتاع الثلاثاء.' },
            { en: 'Could you confirm whether the invoice has been approved?', ar: 'تقدر تأكد لو الفاتورة اتعتمدت؟' },
            { en: 'Happy to jump on a call if that is easier.', ar: 'ممكن نتكلم في مكالمة لو ده أسهل.' },
          ],
          exercise: {
            type: 'mcq',
            prompt: { ar: 'أحسن افتتاحية لإيميل متابعة محترم؟', en: 'Best opening for a polite follow-up?' },
            options: ['Why haven’t you replied?', 'Just following up on my note from Tuesday — no rush, but I wanted to check.', 'I am still waiting.'],
            answer: 1,
            explain: { ar: 'المتابعة المحترمة بتفترض إن الطرف التاني مشغول مش مهمل. "no rush" بتقلل الضغط، والطلب بيبقى واضح.', en: 'A professional follow-up assumes the other person is busy, not ignoring you. "No rush" lowers pressure while the request stays clear.' },
          },
        },
        {
          slug: 'b2-cleft',
          title: { ar: 'اللي محتاجه هو…', en: 'What I need is…' },
          minutes: 8,
          goal: { ar: 'تأكد على الجزء المهم في جملتك بدل ما تعيد الجملة كلها.', en: 'Emphasise the important part of your sentence instead of repeating it all.' },
          phrases: [
            { en: 'What we need is a decision by Friday.', ar: 'اللي محتاجينه هو قرار قبل الجمعة.' },
            { en: 'It was the price that changed, not the plan.', ar: 'السعر هو اللي اتغير، مش الخطة.' },
            { en: 'The thing that worries me is the timeline.', ar: 'اللي قلقني هو الجدول الزمني.' },
          ],
          exercise: {
            type: 'fill',
            prompt: { ar: 'كمّل: "___ I want is a straight answer."', en: 'Complete: "___ I want is a straight answer."' },
            answer: 'what',
            explain: { ar: 'صيغة التأكيد بتبدأ بـ What: "What I want is…". وبنستخدم is حتى لو اللي بعدها جمع، لأن الفاعل هو What.', en: 'The cleft pattern starts with What: "What I want is…". We keep "is" because the subject is "What".' },
          },
        },
      ],
    },
  ],

  c1: [
    {
      id: 'c1-m4',
      title: { ar: 'تنازل ودقة', en: 'Concession and precision' },
      goal: { ar: 'تعترف بنقطة الخصم وتدقّق كلامك', en: 'Concede a point and sharpen your wording' },
      lessons: [
        {
          slug: 'c1-concession',
          title: { ar: 'معاك حق، بس…', en: 'Fair point, but…' },
          minutes: 10,
          goal: { ar: 'تعترف بجزء من رأي الطرف التاني قبل ما تعترض، وتبان واثق مش متحفز.', en: 'Concede part of the other side before you disagree, sounding confident rather than defensive.' },
          phrases: [
            { en: 'Admittedly, the first version was slow — that said, the new one is faster than anything we tested.', ar: 'معاك حق إن أول نسخة كانت بطيئة — بس مع كده، الجديدة أسرع من أي حاجة جربناها.' },
            { en: 'While I take your point about cost, the delay is the bigger risk.', ar: 'فاهم نقتطك عن التكلفة، بس التأخير هو الخطر الأكبر.' },
            { en: 'There is something in what you say, though the data points the other way.', ar: 'كلامك فيه حاجة، بس البيانات بتقول العكس.' },
          ],
          exercise: {
            type: 'mcq',
            prompt: { ar: 'أنضج رد على "الفكرة دي غالية"؟', en: 'Which reply handles "this idea is expensive" best?' },
            options: ['It is not expensive.', 'You are right that it costs more upfront — the question is whether it saves us more over two years.', 'That is not the point.'],
            answer: 1,
            explain: { ar: 'الرد الناضج بيعترف بالحقيقة (أغلى في الأول) ويعيد توجيه النقاش للمعيار الأهم (التكلفة على سنتين). الرفض المباشر أو "مش دي النقطة" بيقفلوا الحوار.', en: 'The mature reply grants the fact (higher upfront) and moves the discussion to the standard that matters (two-year cost). Flat denial closes the conversation.' },
          },
        },
        {
          slug: 'c1-intensifiers',
          title: { ar: 'بالكاد / تمامًا / خالص', en: 'Barely, utterly, entirely' },
          minutes: 9,
          goal: { ar: 'تستخدم ظروف بتغير قوة المعنى بدل "very" كل مرة.', en: 'Use adverbs that change the strength of a claim instead of reaching for "very".' },
          phrases: [
            { en: 'I barely had time to read it.', ar: 'بالعافية كان عندي وقت أقراه.' },
            { en: 'The plan is entirely dependent on one supplier.', ar: 'الخطة معتمدة بالكامل على مورد واحد.' },
            { en: 'He was utterly unconvinced.', ar: 'مكنش مقتنع خالص.' },
          ],
          exercise: {
            type: 'mcq',
            prompt: { ar: 'إيه اللي بيأكد إن الحاجة "بالعافية" حصلت؟', en: 'Which word says something only just happened?' },
            options: ['hardly', 'barely', 'rarely'],
            answer: 1,
            explain: { ar: '"barely" و"hardly" قريبين جدًا ومعناهم "بالعافية/تقريبًا لأ"، لكن "rarely" معناها "نادرًا" وبتتكلم عن التكرار. الفرق إن barely بتوصف الكمية والجهد.', en: '"Barely" and "hardly" both mean only just; "rarely" is about frequency. "Barely" describes how little of something there was.' },
          },
        },
      ],
    },
    {
      id: 'c1-m5',
      title: { ar: 'كتابة رسمية وتعبير دقيق', en: 'Formal writing and exact idiom' },
      goal: { ar: 'تكتب بلغة رسمية محترمة وتستخدم تعبيرات طبيعية بدقة', en: 'Write in a formal register and use idioms precisely' },
      lessons: [
        {
          slug: 'c1-formal-register',
          title: { ar: 'رسمي مش متكلف', en: 'Formal, not stiff' },
          minutes: 10,
          goal: { ar: 'تحوّل كلام عامي لتقرير رسمي من غير ما يبقى تقيل.', en: 'Turn casual wording into a formal report without making it heavy.' },
          phrases: [
            { en: 'The figures suggest a slowdown rather than a collapse.', ar: 'الأرقام بتشير لتباطؤ مش انهيار.' },
            { en: 'We would recommend a phased rollout.', ar: 'بنوصي بإطلاق على مراحل.' },
            { en: 'This has yet to be confirmed.', ar: 'ده لسه ما اتأكدش.' },
          ],
          exercise: {
            type: 'mcq',
            prompt: { ar: 'إيه أنسب صياغة لتقرير؟', en: 'Which wording belongs in a report?' },
            options: ['The numbers are kind of bad.', 'The numbers point to a modest decline.', 'The numbers are really bad, honestly.'],
            answer: 1,
            explain: { ar: 'التقرير بيوصف بدقة من غير مبالغة: "point to a modest decline". "kind of" و"honestly" لغة كلام مش تقرير.', en: 'A report states it precisely without drama: "point to a modest decline". "Kind of" and "honestly" are conversational.' },
          },
        },
        {
          slug: 'c1-idiom-precision',
          title: { ar: 'تعبيرات بتوصل المعنى', en: 'Idioms that carry weight' },
          minutes: 9,
          goal: { ar: 'تستخدم تعبيرات إنجليزي طبيعية في مكانها الصح بدل الترجمة الحرفية.', en: 'Use natural English idioms in the right place instead of literal translation.' },
          phrases: [
            { en: "Let's not cut corners on testing.", ar: 'خلينا مانختصرش في الاختبارات.' },
            { en: 'That is beside the point.', ar: 'ده بره الموضوع.' },
            { en: 'We need to get everyone on the same page first.', ar: 'لازم الأول نوحّد الكلام بين الكل.' },
          ],
          exercise: {
            type: 'mcq',
            prompt: { ar: 'إيه معنى "cut corners"؟', en: 'What does "cut corners" mean?' },
            options: ['توفير وقت أو فلوس على حساب الجودة', 'تغيير الخطة', 'تشطيب الشغل بسرعة وبإتقان'],
            answer: 0,
            explain: { ar: '"cut corners" يعني تعمل الحاجة أرخص أو أسرع وتضحي بالجودة. مالهاش علاقة بالإتقان — دي عكسها.', en: '"Cut corners" means doing something cheaper or faster at the cost of quality. It is the opposite of doing it properly.' },
          },
        },
      ],
    },
  ],
};
