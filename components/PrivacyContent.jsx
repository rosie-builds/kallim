'use client';
import Link from 'next/link';
import { useI18n } from '@/lib/i18n';

const STORED = [
  { key: 'kallim:profile', ar: 'الاسم اللي بتكتبه للشهادة والهدف اليومي', en: 'The name you type for the certificate, plus your daily goal' },
  { key: 'kallim:progress', ar: 'الدروس اللي خلّصتها ونتيجة كل درس', en: 'Lessons you completed and each lesson score' },
  { key: 'kallim:level', ar: 'المستوى اللي اتحدد لك', en: 'The level set for you' },
  { key: 'kallim:placement', ar: 'نتيجة اختبار تحديد المستوى', en: 'Your placement test result' },
  { key: 'kallim:plan', ar: 'خطة الدراسة والايام اللي علّمت عليها', en: 'Your study plan and the days you ticked' },
  { key: 'kallim:library', ar: 'المواضيع والمحادثات والقطع اللي خلّصتها', en: 'Grammar topics, conversations and readings you finished' },
  { key: 'kallim:srs2', ar: 'جدول مراجعة المفردات (موعد كل بطاقة ومستوى سهولتها)', en: 'Vocabulary review schedule: each card’s due date and ease' },
  { key: 'kallim:study', ar: 'دقايق الدراسة والستريك وإجاباتك في كل مهارة', en: 'Minutes studied, streak, and your answers per skill' },
  { key: 'kallim:exams', ar: 'نتايج الامتحانات التجريبية', en: 'Mock exam results' },
  { key: 'kallim:lang', ar: 'اللغة اللي اخترتها (عربي / إنجليزي)', en: 'Your chosen language (Arabic / English)' },
  { key: 'kallim:theme', ar: 'الوضع الفاتح أو الغامق', en: 'Light or dark mode' },
];

export default function PrivacyContent() {
  const { pick } = useI18n();
  return (
    <section className="section">
      <div className="shell">
        <div className="legal">
          <span className="eyebrow">{pick({ ar: 'قانوني', en: 'Legal' })}</span>
          <h1>{pick({ ar: 'الخصوصية', en: 'Privacy' })}</h1>
          <p className="lead">
            {pick({
              ar: 'كلّم نسخة تجريبية بتشتغل في المتصفح. مفيش سيرفر بيستقبل بياناتك، ومفيش حساب حقيقي، ومفيش أي حاجة بتتبعت لأي حد.',
              en: 'Kallim is a demo build that runs in your browser. There is no server receiving your data, no real account, and nothing is sent to anyone.',
            })}
          </p>

          <h2>{pick({ ar: 'اللي بيتخزن فعلاً', en: 'What is actually stored' })}</h2>
          <p>
            {pick({
              ar: 'كل حاجة بتتخزن في localStorage بتاع المتصفح ده — مساحة صغيرة خاصة بالموقع على جهازك. دي المفاتيح اللي بنستخدمها:',
              en: 'Everything is stored in this browser’s localStorage — a small, site-specific space on your device. These are the keys we use:',
            })}
          </p>
          <div className="legal-table">
            <table>
              <thead>
                <tr>
                  <th>{pick({ ar: 'المفتاح', en: 'Key' })}</th>
                  <th>{pick({ ar: 'بيحتوي على', en: 'What it holds' })}</th>
                </tr>
              </thead>
              <tbody>
                {STORED.map((row) => (
                  <tr key={row.key}>
                    <td><code dir="ltr">{row.key}</code></td>
                    <td>{pick({ ar: row.ar, en: row.en })}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2>{pick({ ar: 'مفيش رفع ولا حساب', en: 'No upload, no account' })}</h2>
          <ul>
            <li>{pick({ ar: 'مفيش أي طلب بيروح لسيرفر بخدمة تخصك. الموقع كله ملفات ثابتة (HTML وJS وCSS) بتتحمل من الاستضافة وخلاص.', en: 'No request carries your activity anywhere. The whole site is static files (HTML, JS, CSS) downloaded from hosting.' })}</li>
            <li>{pick({ ar: 'نموذج «اعمل حساب» توضيحي: مفيش إيميل بيتبعت ولا بيتم تخزينه، وبيظهر لك رقم مرجعي على الشاشة وخلاص. مفيش تسجيل دخول ولا كلمة سر.', en: 'The “create account” form is illustrative: no email is sent or stored, and it only shows a reference number on screen. There is no sign-in and no password.' })}</li>
            <li>{pick({ ar: 'مفيش كوكيز تتبع، ولا تحليلات، ولا إعلانات، ولا سكربتات من طرف تالت. الخطوط والأيقونات والصور كلها مستضافة مع الموقع نفسه.', en: 'No tracking cookies, no analytics, no ads, no third-party scripts. Fonts, icons and images are hosted with the site itself.' })}</li>
          </ul>

          <h2>{pick({ ar: 'المايك في صفحة النطق', en: 'The microphone on the pronunciation page' })}</h2>
          <p>
            {pick({
              ar: 'لما تدوس «اتكلم»، المتصفح بيطلب إذن المايك. الصوت بيروح لمحرك التعرّف على الكلام بتاع المتصفح نفسه (في Chrome بيكون خدمة جوجل، وممكن يختلف حسب المتصفح)، وإحنا بنستقبل نص مكتوب بس. إحنا مش بنسجّل صوت، ومش بنخزّنه، ومش بنبعته لأي مكان. النتيجة (السكور) بتتخزن عندك كأرقام في kallim:study.',
              en: 'When you press “Speak”, the browser asks for microphone permission. Audio goes to the browser’s own speech-recognition engine (in Chrome that is a Google service; it varies by browser), and we only receive text. We do not record audio, store it, or send it anywhere. Only the numeric score is kept, inside kallim:study.',
            })}
          </p>
          <p className="tiny-note">
            {pick({
              ar: 'لو مش عايز تستخدم المايك، فيه بديل: تسمع الجملة وتكتب اللي قلته، والمقارنة بتحصل على جهازك.',
              en: 'If you would rather not use the mic, there is a fallback: listen, then type what you said, and the comparison happens on your device.',
            })}
          </p>

          <h2>{pick({ ar: 'الشهادة والاسم', en: 'The certificate and your name' })}</h2>
          <p>
            {pick({
              ar: 'الاسم اللي بتكتبه للشهادة بيتخزن على جهازك بس، وبيتحط في صورة الشهادة اللي بتحمّلها أو تطبعها. لما تشارك الصورة، اللي بتشاركها معاه بيشوف الاسم والمستوى — فخد بالك قبل ما تنشرها.',
              en: 'The name you enter for the certificate is stored only on your device, and it appears in the certificate image you download or print. If you share that image, whoever receives it sees the name and level — so think before you post it.',
            })}
          </p>

          <h2>{pick({ ar: 'إزاي تمسح كل حاجة', en: 'How to delete everything' })}</h2>
          <ul>
            <li>{pick({ ar: 'من إعدادات المتصفح: امسح «بيانات المواقع» أو «Cookies and site data» الخاصة بالموقع ده.', en: 'In your browser settings: clear “site data” / “cookies and site data” for this site.' })}</li>
            <li>{pick({ ar: 'أو افتح الموقع في نافذة خاصة (Incognito) — كل حاجة بتتمسح لما تقفلها.', en: 'Or use a private/incognito window — everything is cleared when you close it.' })}</li>
            <li>{pick({ ar: 'لو ثبّت الموقع كتطبيق (PWA)، مسح بيانات المتصفح بيمسحها كمان.', en: 'If you installed the site as an app (PWA), clearing browser data clears it too.' })}</li>
          </ul>
          <p className="tiny-note">
            {pick({ ar: 'آخر تحديث للصفحة دي: ديسمبر ٢٠٢٦.', en: 'Last updated: December 2026.' })}
          </p>

          <div className="legal-foot">
            <Link className="btn btn-outline" href="/terms/">{pick({ ar: 'الشروط', en: 'Terms' })}</Link>
            <Link className="btn btn-ghost" href="/contact/">{pick({ ar: 'اتكلم معانا', en: 'Contact' })}</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
