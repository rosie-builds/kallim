import p1 from './part-01';
import p2 from './part-02';
import p3 from './part-03';
import p4 from './part-04';
import p5 from './part-05';
import p6 from './part-06';
import p7 from './part-07';

export const CONVERSATIONS = [...p1, ...p2, ...p3, ...p4, ...p5, ...p6, ...p7];

export const SITUATIONS = [
  { key: 'travel', ar: 'السفر والمطار', en: 'Travel and airports' },
  { key: 'hotel', ar: 'الفنادق', en: 'Hotels' },
  { key: 'restaurant', ar: 'المطاعم', en: 'Restaurants' },
  { key: 'shopping', ar: 'التسوق', en: 'Shopping' },
  { key: 'transport', ar: 'المواصلات والتاكسي', en: 'Transport and taxis' },
  { key: 'health', ar: 'الدكتور والصيدلية', en: 'Doctors and pharmacy' },
  { key: 'work', ar: 'الشغل والاجتماعات', en: 'Work and meetings' },
  { key: 'interview', ar: 'انترفيو الشغل', en: 'Job interviews' },
  { key: 'school', ar: 'المدرسة والجامعة', en: 'School and university' },
  { key: 'phone', ar: 'المكالمات', en: 'Phone calls' },
  { key: 'bank', ar: 'البنك والفلوس', en: 'Bank and money' },
  { key: 'smalltalk', ar: 'التعارف والكلام الخفيف', en: 'Small talk' },
];

export function conversation(slug) {
  return CONVERSATIONS.find((c) => c.slug === slug) || null;
}

export const TOTAL_CONVERSATIONS = CONVERSATIONS.length;
