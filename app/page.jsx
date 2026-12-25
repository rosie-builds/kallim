'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { LEVELS, TOTAL_LESSONS, ALL_LESSONS, lessonsOfLevel, getLesson } from '@/lib/curriculum';
import { STATS, TEACHERS, TESTIMONIALS } from '@/lib/content';
import { readProgress, readLevel, openSignup } from '@/lib/progress';
import Reveal from '@/components/Reveal';
import Exercise from '@/components/Exercise';
import LibraryStrip from '@/components/LibraryStrip';

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
const SAMPLE = getLesson('a2-last-weekend');

export default function HomePage() {
  const { t, pick } = useI18n();
  const [done, setDone] = useState({});
  const [level, setLevel] = useState(null);

  useEffect(() => {
    const sync = () => {
      setDone(readProgress().done);
      setLevel(readLevel());
    };
    sync();
    window.addEventListener('kallim:progress', sync);
    return () => window.removeEventListener('kallim:progress', sync);
  }, []);

  const doneSlugs = Object.keys(done);
  const lastDone = doneSlugs.length ? doneSlugs[doneSlugs.length - 1] : null;
  const lastLesson = lastDone ? getLesson(lastDone) : null;

  return (
    <>
      <section className="hero">
        <div className="shell hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">{t('hero.eyebrow')}</span>
            <h1>{t('hero.title')}</h1>
            <p className="lead">{t('hero.sub')}</p>
            <div className="hero-actions">
              <Link href="/placement/" className="btn btn-primary btn-lg">{t('cta.test')}</Link>
              <Link href="/courses/" className="btn btn-outline btn-lg">{t('cta.browse')}</Link>
            </div>
            {lastLesson && (
              <Link href={`/lessons/${lastLesson.slug}/`} className="continue-card">
                <span className="continue-dot" aria-hidden="true" />
                <span>
                  <small>{t('cta.continue')}</small>
                  <strong>{pick(lastLesson.title)}</strong>
                </span>
                <span className="continue-arrow" aria-hidden="true">→</span>
              </Link>
            )}
            <ul className="hero-facts">
              {STATS.map((s) => (
                <li key={s.key}>
                  <strong dir="ltr">{s.value}</strong>
                  <span>{t(s.key)}</span>
                </li>
              ))}
            </ul>
            <p className="tiny-note">{t('hero.note')}</p>
          </div>

          <div className="hero-art">
            <img src={`${BASE}/images/hero.webp`} alt="" width="1536" height="1024" />
            <div className="float-card">
              <span className="float-label">{t('hero.badge')}</span>
              <strong>Ordering at a café</strong>
              <span className="float-meta">{`A1 · 7 ${t('lesson.minutes')}`}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section how">
        <div className="shell">
          <Reveal>
            <span className="eyebrow">{t('how.eyebrow')}</span>
            <h2 className="section-title">{t('how.title')}</h2>
          </Reveal>
          <div className="how-grid">
            {[1, 2, 3].map((n, i) => (
              <Reveal key={n} delay={i * 0.08} className="how-card">
                <span className="step-num">{`0${n}`}</span>
                <h3>{t(`how.${n}.title`)}</h3>
                <p>{t(`how.${n}.text`)}</p>
              </Reveal>
            ))}
          </div>
          <Reveal className="how-strip">
            <img src={`${BASE}/images/how-it-works.webp`} alt="" width="1672" height="941" loading="lazy" />
          </Reveal>
        </div>
      </section>

      <section className="section levels">
        <div className="shell">
          <Reveal>
            <span className="eyebrow">{t('levels.eyebrow')}</span>
            <h2 className="section-title">{t('levels.title')}</h2>
            <p className="section-sub">{t('levels.sub')}</p>
          </Reveal>
          <div className="level-grid">
            {LEVELS.map((lvl, i) => {
              const lessons = lessonsOfLevel(lvl.id);
              const doneHere = lessons.filter((l) => done[l.slug]).length;
              const pct = Math.round((doneHere / lessons.length) * 100);
              return (
                <Reveal key={lvl.id} delay={i * 0.05}>
                  <Link href={`/courses/${lvl.id}/`} className="level-card">
                    <div className="level-cover">
                      <img src={`${BASE}/images/${lvl.cover}`} alt="" loading="lazy" />
                      <span className="level-tag">{lvl.cefr}</span>
                    </div>
                    <div className="level-body">
                      <h3>{pick(lvl.name)}</h3>
                      <p>{pick(lvl.tagline)}</p>
                      <div className="level-meta">
                        <span>{lessons.length} {t('levels.lessons')}</span>
                        <span>{lvl.modules.length} {t('levels.modules')}</span>
                        <span>{lvl.hours} {t('levels.hours')}</span>
                      </div>
                      <div className="level-progress" aria-hidden="true">
                        <span style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
          <div className="section-cta">
            <Link href="/courses/" className="btn btn-outline">{t('cta.viewAll')}</Link>
          </div>
        </div>
      </section>

      <section className="section tools-band">
        <div className="shell">
          <span className="eyebrow">{pick({ ar: 'أدوات بتشتغل', en: 'Working tools' })}</span>
          <h2 className="section-title">{pick({ ar: 'مش صفحات قراءة — أدوات بتستخدمها', en: 'Not just pages — tools you use' })}</h2>
          <p className="section-sub">
            {pick({
              ar: 'النطق بالميكروفون، المراجعة المتباعدة، امتحان لكل مستوى، وشهادة باسمك — كلها بتشتغل على جهازك وبتتحفظ من غير حساب.',
              en: 'Mic pronunciation scoring, spaced repetition, a timed exam per level and a certificate with your name — all working on your device, no account.',
            })}
          </p>
          <div className="tool-strip">
            {[
              { href: '/pronunciation/', ar: 'تدريب النطق', en: 'Pronunciation', body: { ar: 'اتكلم في المايك، وسكور كلمة بكلمة.', en: 'Speak into the mic, word-by-word score.' }, icon: 'M12 3a3 3 0 013 3v6a3 3 0 01-6 0V6a3 3 0 013-3zM5 11a7 7 0 0014 0M12 18v3' },
              { href: '/review/', ar: 'مراجعة متباعدة', en: 'Spaced review', body: { ar: 'طابور مستحق النهاردة و«بعدين».', en: 'Due today and coming-back-later queue.' }, icon: 'M4 5h16M4 12h10M4 19h7' },
              { href: '/exam/', ar: 'امتحان مستوى', en: 'Level exam', body: { ar: '١٥ دقيقة، نتيجة لكل مهارة.', en: '15 minutes, per-skill result.' }, icon: 'M5 4h14v16H5zM9 9h6M9 13h6M9 17h3' },
              { href: '/dashboard/', ar: 'لوحة تقدمي', en: 'Dashboard', body: { ar: 'ستريك، هدف يومي، وإتقان كل مهارة.', en: 'Streak, daily goal, skill mastery.' }, icon: 'M4 19V9M10 19V5M16 19v-7M22 19H2' },
            ].map((tool) => (
              <Reveal key={tool.href}>
                <Link href={tool.href} className="tool-card">
                  <span className="tool-icon" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24"><path d={tool.icon} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  </span>
                  <strong>{pick({ ar: tool.ar, en: tool.en })}</strong>
                  <span>{pick(tool.body)}</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section sample">
        <div className="shell sample-grid">
          <Reveal className="sample-copy">
            <span className="eyebrow">{t('sample.eyebrow')}</span>
            <h2 className="section-title">{t('sample.title')}</h2>
            <p className="section-sub">{t('sample.sub')}</p>
            <div className="sample-quote">
              <span className="quote-mark" aria-hidden="true">“</span>
              <p>{SAMPLE.phrases[0].en}</p>
              <span className="muted">{SAMPLE.phrases[0].ar}</span>
            </div>
            <Link href={`/lessons/${SAMPLE.slug}/`} className="btn btn-dark">{t('sample.open')}</Link>
          </Reveal>
          <Reveal delay={0.1} className="sample-card">
            <div className="sample-card-head">
              <span className="chip">{SAMPLE.cefr}</span>
              <span className="muted">{pick(SAMPLE.title)}</span>
            </div>
            <Exercise exercise={SAMPLE.exercise} />
          </Reveal>
        </div>
      </section>

      <section className="section teachers">
        <div className="shell">
          <Reveal>
            <span className="eyebrow">{t('teachers.eyebrow')}</span>
            <h2 className="section-title">{t('teachers.title')}</h2>
            <p className="section-sub">{t('teachers.sub')}</p>
          </Reveal>
          <div className="teacher-grid">
            {TEACHERS.slice(0, 4).map((person, i) => (
              <Reveal key={person.id} delay={i * 0.06} className="teacher-card">
                <div className="teacher-photo">
                  <img src={`${BASE}/images/${person.image}`} alt={pick(person.name)} loading="lazy" />
                </div>
                <h3>{pick(person.name)}</h3>
                <span className="teacher-role">{pick(person.role)}</span>
                <p>{pick(person.bio)}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section results">
        <div className="shell">
          <Reveal>
            <span className="eyebrow">{t('results.eyebrow')}</span>
            <h2 className="section-title">{t('results.title')}</h2>
            <p className="tiny-note">{t('results.demo')}</p>
          </Reveal>
          <div className="quote-grid">
            {TESTIMONIALS.map((item, i) => (
              <Reveal key={item.name.en} delay={i * 0.05} className="quote-card">
                <div className="quote-head">
                  <span className="quote-initial">{pick(item.name).slice(0, 1)}</span>
                  <span>
                    <strong>{pick(item.name)}</strong>
                    <small>{pick(item.role)}</small>
                  </span>
                </div>
                <p>{pick(item.quote)}</p>
                <div className="quote-levels">
                  <span className="chip chip-ghost">{item.from}</span>
                  <span aria-hidden="true">→</span>
                  <span className="chip">{item.to}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="shell cta-inner">
          <div>
            <h2>{level ? `${t('test.result')}: ${level.toUpperCase()}` : t('pricing.title')}</h2>
            <p>{t('pricing.sub')}</p>
          </div>
          <div className="cta-actions">
            <Link href="/pricing/" className="btn btn-primary btn-lg">{t('nav.pricing')}</Link>
            <button type="button" className="btn btn-ghost btn-lg" onClick={openSignup}>{t('cta.start')}</button>
          </div>
        </div>
      </section>
      <LibraryStrip />
    </>
  );
}
