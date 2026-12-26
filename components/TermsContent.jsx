'use client';
import Link from 'next/link';
import { useI18n } from '@/lib/i18n';

const SECTIONS = [
  {
    h: { ar: 'النسخة دي تجريبية', en: 'This is a demo build' },
    body: {
      ar: 'كلّم مشروع تعليمي للعرض، مش خدمة تجارية. الأرقام والأسعار والآراء وأسماء المدرسين كلها توضيحية ومكتوبة للمشروع، ومفيش أي دفع حقيقي ولا اشتراك ولا تجربة مجانية بتتحول لمدفوع.',
      en: 'Kallim is an educational showcase project, not a commercial service. Every figure, price, testimonial and teacher name is illustrative and written for the project. Nothing is charged, there are no subscriptions, and no trial converts to a paid plan.',
    },
  },
  {
    h: { ar: 'المحتوى تعليمي ومش معتمد', en: 'Educational content, not accredited' },
    body: {
      ar: 'الدروس والقواعد والمفردات والامتحانات مكتوبة لتعلّم الإنجليزي وبتتقدم كما هي. شهادة الإتمام داخلية للمنصة، مش معتمدة من أي جهة، ومش بديل عن امتحان رسمي زي IELTS أو TOEFL. استخدم المحتوى كمساعد للدراسة، وراجع مع مدرس أو مصدر رسمي قبل أي قرار مهم.',
      en: 'Lessons, grammar, vocabulary and exams are written to help you learn English and are provided as they are. The completion certificate is internal to this platform, is not accredited by any body, and is not a substitute for an official exam such as IELTS or TOEFL. Use the content as a study aid and check with a teacher or an official source before anything consequential.',
    },
  },
  {
    h: { ar: 'الاستخدام المقبول', en: 'Acceptable use' },
    body: {
      ar: 'الاستخدام شخصي. ممنوع تحاول تعطّل الموقع أو تخترق أجزاءه، أو تعيد نشر المحتوى كمنتج مدفوع أو تحت اسم تاني، أو تستخدم اسم كلّم وشعاره في حاجة بتوحي باعتماد رسمي.',
      en: 'Use is personal. Do not attempt to break, overload or probe the site, do not republish the content as a paid product or under another name, and do not use the Kallim name or logo in a way that implies official accreditation.',
    },
  },
  {
    h: { ar: 'الملكية', en: 'Ownership' },
    body: {
      ar: 'النصوص والتمارين والتصميم في الموقع مكتوبة ومصممة للمشروع ده. أسماء العلامات أو المنتجات اللي ممكن تتذكر في أمثلة تخص أصحابها.',
      en: 'The texts, exercises and design here were written and designed for this project. Any brand or product name that appears in an example belongs to its owner.',
    },
  },
  {
    h: { ar: 'تقدمك ومسؤوليتك', en: 'Your progress is your responsibility' },
    body: {
      ar: 'التقدم والمراجعة والنتايج بتتخزن في متصفحك بس. لو مسحت بيانات المتصفح أو فتحت من جهاز تاني، التقدم هيبدأ من الأول ومش بنقدر نرجّعه لأننا مش بنخزنه عندنا. متعتمدش على الموقع كسجل وحيد لأي حاجة مهمة.',
      en: 'Progress, review scheduling and results live only in your browser. If you clear site data or open the site on another device, progress starts over and we cannot restore it because we never store it. Do not treat the site as the only record of anything that matters.',
    },
  },
  {
    h: { ar: 'مفيش ضمانات', en: 'No warranties' },
    body: {
      ar: 'الموقع بيتم تقديمه «كما هو». مش بنضمن إنه هيشتغل من غير أخطاء أو إنه متاح دايمًا أو إن المحتوى خالي من أي غلطة. بنصحح الأخطاء اللي بنلاقيها، وممكن المحتوى يتغير أو الصفحة تتوقف في أي وقت.',
      en: 'The site is provided “as is”. We do not promise it is error-free, always available, or free of mistakes in the content. We fix what we find, and content may change or the site may stop at any time.',
    },
  },
  {
    h: { ar: 'تغييرات على الصفحة دي', en: 'Changes to these terms' },
    body: {
      ar: 'الشروط دي ممكن تتحدث مع تطور المشروع، والتاريخ تحت بيتغير معاها. استمرارك في الاستخدام بعد التحديث معناه إنك ماشي على النسخة الأحدث.',
      en: 'These terms may change as the project evolves, and the date below changes with them. Continuing to use the site means you are on the latest version.',
    },
  },
];

export default function TermsContent() {
  const { pick } = useI18n();
  return (
    <section className="section">
      <div className="shell">
        <div className="legal">
          <span className="eyebrow">{pick({ ar: 'قانوني', en: 'Legal' })}</span>
          <h1>{pick({ ar: 'الشروط', en: 'Terms' })}</h1>
          <p className="lead">
            {pick({
              ar: 'باختصار: ده مشروع تعليمي للعرض. المحتوى لمساعدتك في الدراسة، والشهادة داخلية مش معتمدة، وتقدمك محفوظ على جهازك إنت.',
              en: 'In short: this is an educational showcase. The content is a study aid, the certificate is internal and unaccredited, and your progress lives on your own device.',
            })}
          </p>

          {SECTIONS.map((s) => (
            <div key={s.h.en}>
              <h2>{pick(s.h)}</h2>
              <p>{pick(s.body)}</p>
            </div>
          ))}

          <p className="tiny-note">
            {pick({ ar: 'آخر تحديث: ديسمبر ٢٠٢٦.', en: 'Last updated: December 2026.' })}
          </p>

          <div className="legal-foot">
            <Link className="btn btn-outline" href="/privacy/">{pick({ ar: 'الخصوصية', en: 'Privacy' })}</Link>
            <Link className="btn btn-ghost" href="/contact/">{pick({ ar: 'اتكلم معانا', en: 'Contact' })}</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
