// اختبار المستوى — بنك أسئلة متدرج + اختيار تكيفي + حساب النتيجة
// d: 1 = A1/A2, 2 = B1, 3 = B2/C1
export const BANK = {
  grammar: [
    { d: 1, q: 'My sister ___ a nurse.', opts: ['am', 'is', 'are', 'be'], a: 1, why: 'الفاعل مفرد غائب → is.' },
    { d: 1, q: 'She ___ to work by bus every day.', opts: ['go', 'goes', 'going', 'is go'], a: 1, why: 'روتين + she → goes.' },
    { d: 1, q: 'I need ___ pen, please.', opts: ['a', 'an', 'the', '—'], a: 0, why: 'اسم مفرد معدود أول ذكر → a.' },
    { d: 1, q: 'There ___ two banks on this street.', opts: ['is', 'are', 'am', 'be'], a: 1, why: 'جمع → are.' },
    { d: 2, q: 'I ___ my keys, so I cannot open the door.', opts: ['lose', 'lost', 'have lost', 'am losing'], a: 2, why: 'النتيجة موجودة دلوقتي والوقت مش محدد → مضارع تام.' },
    { d: 2, q: 'If it ___ tomorrow, we will cancel the trip.', opts: ['will rain', 'rains', 'rained', 'is rain'], a: 1, why: 'بعد if مضارع بسيط.' },
    { d: 2, q: 'She has lived here ___ 2019.', opts: ['for', 'since', 'from', 'during'], a: 1, why: 'since + نقطة بداية.' },
    { d: 2, q: 'The letter ___ by Ali yesterday.', opts: ['wrote', 'was written', 'is written', 'has written'], a: 1, why: 'ماضي مجهول: was + تصريف تالت.' },
    { d: 3, q: 'If I ___ known, I would have helped.', opts: ['have', 'had', 'would have', 'was'], a: 1, why: 'شرط تالت: if + had + تصريف تالت.' },
    { d: 3, q: 'Never ___ I seen such a view.', opts: ['have', 'has', 'did', 'do'], a: 0, why: 'بعد Never بنقلب المساعد: have I seen.' },
    { d: 3, q: 'She is the woman ___ car was stolen.', opts: ['who', 'which', 'whose', 'where'], a: 2, why: 'ملكية → whose.' },
    { d: 3, q: 'He must ___ the news — he looks shocked.', opts: ['hear', 'have heard', 'heard', 'be hearing'], a: 1, why: 'استنتاج في الماضي: must have + تصريف تالت.' },
  ],
  vocab: [
    { d: 1, q: 'I need to buy some bread. Where is the ___?', opts: ['bakery', 'pharmacy', 'library', 'garage'], a: 0, why: 'العيش بيتجاب من المخبز.' },
    { d: 1, q: 'My head hurts. I have a ___ .', opts: ['headache', 'fever', 'cough', 'cold'], a: 0, why: 'وجع الراس = headache.' },
    { d: 1, q: 'Opposite of "expensive" is ___ .', opts: ['cheap', 'big', 'slow', 'early'], a: 0, why: 'cheap = رخيص.' },
    { d: 1, q: 'We arrived ___ the airport at six.', opts: ['at', 'on', 'in', 'to'], a: 0, why: 'at للمكان المحدد: at the airport.' },
    { d: 2, q: 'The meeting was ___ until next week.', opts: ['postponed', 'cancelled', 'attended', 'invited'], a: 0, why: 'postponed = اتأجل.' },
    { d: 2, q: 'She was ___ after working all night.', opts: ['exhausted', 'excited', 'confident', 'curious'], a: 0, why: 'exhausted = مرهق جدًا.' },
    { d: 2, q: 'Please ___ the form and sign it.', opts: ['fill in', 'fill up', 'fill out of', 'fill'], a: 0, why: 'fill in a form = يملأ فورم.' },
    { d: 2, q: 'The train was ___ , so we waited 40 minutes.', opts: ['delayed', 'cancelled', 'crowded', 'empty'], a: 0, why: 'delayed = متأخر.' },
    { d: 3, q: 'The company decided to ___ the project because of the cost.', opts: ['abandon', 'adopt', 'approve', 'assume'], a: 0, why: 'abandon = يتخلى عن.' },
    { d: 3, q: 'His argument was ___ ; it convinced everyone.', opts: ['compelling', 'compulsory', 'complicated', 'confusing'], a: 0, why: 'compelling = مقنع بقوة.' },
    { d: 3, q: 'The new rules will ___ all employees.', opts: ['apply to', 'apply for', 'apply with', 'apply on'], a: 0, why: 'apply to = ينطبق على.' },
    { d: 3, q: 'She ___ her success to hard work.', opts: ['attributes', 'contributes', 'distributes', 'submits'], a: 0, why: 'attribute X to Y = ينسب.' },
  ],
  reading: [
    { d: 1, q: '"Ahmed wakes up at 6 and goes to work at 7." What time does he go to work?', opts: ['6', '7', '8', '9'], a: 1, why: 'النص بيقول at 7.' },
    { d: 1, q: '"The shop is closed on Fridays." Can you buy bread on Friday?', opts: ['Yes', 'No', 'Only in the morning', 'Only online'], a: 1, why: 'المحل مقفول يوم الجمعة.' },
    { d: 1, q: '"She is tired but happy." How does she feel?', opts: ['Only tired', 'Only happy', 'Tired and happy', 'Angry'], a: 2, why: 'but بتربط الاتنين.' },
    { d: 1, q: '"Please do not smoke here." What does the sign mean?', opts: ['Smoking is allowed', 'Smoking is not allowed', 'No food', 'No entry'], a: 1, why: 'do not smoke = ممنوع التدخين.' },
    { d: 2, q: '"Although the hotel was cheap, it was clean." Was the hotel clean?', opts: ['Yes', 'No', 'Not mentioned', 'Only the rooms'], a: 0, why: 'although للتناقض، والخبر إنه كان نضيف.' },
    { d: 2, q: '"The meeting has been moved to Thursday." When is the meeting?', opts: ['Thursday', 'Tuesday', 'It is cancelled', 'Unknown'], a: 0, why: 'moved to Thursday.' },
    { d: 2, q: '"He apologised, but she was not convinced." How did she feel?', opts: ['Satisfied', 'Still unsure', 'Angry', 'Happy'], a: 1, why: 'not convinced = لسه مش مقتنعة.' },
    { d: 2, q: '"Tickets cost 50 pounds, or 30 for students." A student pays ___ .', opts: ['50', '30', '80', 'Nothing'], a: 1, why: 'الطلبة بـ ٣٠.' },
    { d: 3, q: '"The policy was criticised as short-sighted." What is the criticism?', opts: ['It lacks long-term thinking', 'It is too expensive', 'It is unclear', 'It is too long'], a: 0, why: 'short-sighted = قصير النظر، يعني مفيش تفكير بعيد.' },
    { d: 3, q: '"Sales rose slightly, though analysts expected a sharp increase." What happened?', opts: ['Sales rose less than expected', 'Sales fell', 'Sales rose a lot', 'Sales stayed flat'], a: 0, why: 'rose slightly = زيادة بسيطة، عكس المتوقع.' },
    { d: 3, q: '"The scheme is voluntary, but strongly encouraged." Must employees join?', opts: ['Yes', 'No, but it is recommended', 'Only managers', 'Not mentioned'], a: 1, why: 'voluntary = اختياري.' },
    { d: 3, q: '"Fewer than half of the students passed, a decline on last year." What does this suggest?', opts: ['Results got worse', 'Results improved', 'No change', 'Everyone passed'], a: 0, why: 'decline = انخفاض.' },
  ],
};

export const SKILLS = [
  { key: 'grammar', ar: 'القواعد', en: 'Grammar', count: 7 },
  { key: 'vocab', ar: 'المفردات', en: 'Vocabulary', count: 7 },
  { key: 'reading', ar: 'القراءة', en: 'Reading', count: 6 },
];

export const LEVELS_ORDER = ['a1', 'a2', 'b1', 'b2', 'c1'];
const POINTS = { 1: 1.5, 2: 3, 3: 4.5 };

export function levelForPercent(pct) {
  if (pct < 30) return 'a1';
  if (pct < 50) return 'a2';
  if (pct < 70) return 'b1';
  if (pct < 88) return 'b2';
  return 'c1';
}

// items: [{skill, d, a, chosen}] — بيرجع نسبة لكل مهارة ومستوى لكل مهارة ومستوى عام
export function scoreTest(answers) {
  const per = {};
  let got = 0;
  let possible = 0;
  for (const s of SKILLS) {
    const items = answers.filter((x) => x.skill === s.key);
    let g = 0;
    let p = 0;
    for (const it of items) {
      const pts = POINTS[it.d] || 1;
      p += pts;
      if (it.chosen === it.a) g += pts;
    }
    const pct = p ? Math.round((g / p) * 100) : 0;
    per[s.key] = { pct, level: levelForPercent(pct), correct: items.filter((x) => x.chosen === x.a).length, total: items.length };
    got += g;
    possible += p;
  }
  const overallPct = possible ? Math.round((got / possible) * 100) : 0;
  return { per, overallPct, level: levelForPercent(overallPct) };
}

export function nextItem(skill, asked, d) {
  const pool = BANK[skill];
  const used = new Set(asked);
  const exact = pool.filter((q) => q.d === d && !used.has(q.q));
  if (exact.length) return exact[0];
  for (const dd of [d - 1, d + 1, 1, 2, 3]) {
    const alt = pool.filter((q) => q.d === dd && !used.has(q.q));
    if (alt.length) return alt[0];
  }
  return null;
}
