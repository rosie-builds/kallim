'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useI18n } from '@/lib/i18n';
import { LEVELS, lessonsOfLevel } from '@/lib/curriculum';
import { readProgress } from '@/lib/progress';
import { readExams, readProfile, saveName } from '@/lib/study';

const MONTHS_AR = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];

function code(name, level, date) {
  const base = `${name}|${level}|${date}`;
  let h = 0;
  for (let i = 0; i < base.length; i += 1) h = (h * 31 + base.charCodeAt(i)) % 100000000;
  return `KLM-${String(h).padStart(8, '0').slice(0, 4)}-${String(h).slice(-4)}`;
}

export default function Certificate({ initialLevel, initialName }) {
  const { lang, pick } = useI18n();
  const [name, setName] = useState('');
  const [level, setLevel] = useState(initialLevel || 'a1');
  const [ready, setReady] = useState(false);
  const [exams, setExams] = useState([]);
  const [done, setDone] = useState({});
  const certRef = useRef(null);
  const [date] = useState(() => new Date());

  useEffect(() => {
    const p = readProfile();
    const list = readExams();
    const prog = readProgress().done;
    setName(initialName || p.name || '');
    setExams(list);
    setDone(prog);
    // لو مفيش مستوى محدد، نفتح على أعلى مستوى متاح (نجح فيه أو خلّص دروسه)
    if (!initialLevel) {
      const passedLevels = LEVELS.filter((l) => list.some((e) => e.level === l.id && e.passed));
      const finishedLevels = LEVELS.filter((l) => {
        const lessons = lessonsOfLevel(l.id);
        return lessons.length > 0 && lessons.every((x) => prog[x.slug]);
      });
      const pickFrom = passedLevels.length ? passedLevels : finishedLevels;
      if (pickFrom.length) setLevel(pickFrom[pickFrom.length - 1].id);
    }
    setReady(true);
  }, [initialLevel]);

  const eligible = useMemo(() => {
    return LEVELS.map((l) => {
      const pass = exams.find((e) => e.level === l.id && e.passed);
      const lessons = lessonsOfLevel(l.id);
      const finished = lessons.filter((x) => done[x.slug]).length;
      const allDone = lessons.length > 0 && finished === lessons.length;
      return { level: l, pass, finished, total: lessons.length, eligible: Boolean(pass) || allDone };
    });
  }, [exams, done]);

  const anyEligible = eligible.some((e) => e.eligible);
  const current = eligible.find((e) => e.level.id === level) || eligible[0];
  const displayName = name.trim() || pick({ ar: 'اسمك هنا', en: 'Your name here' });
  const dateAr = `${date.getDate()} ${MONTHS_AR[date.getMonth()]} ${date.getFullYear()}`;
  const certCode = code(displayName, level, `${date.getFullYear()}-${date.getMonth() + 1}`);

  const persistName = (v) => {
    setName(v);
    saveName(v);
  };

  const print = () => window.print();

  const downloadPng = async () => {
    const canvas = document.createElement('canvas');
    const W = 1600;
    const H = 1120;
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    const paper = '#FFFDF8';
    const ink = '#0B2B2A';
    const teal = '#0E3B3A';
    const amber = '#C9821F';

    ctx.fillStyle = paper;
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = teal;
    ctx.lineWidth = 6;
    ctx.strokeRect(40, 40, W - 80, H - 80);
    ctx.strokeStyle = 'rgba(11,43,42,0.25)';
    ctx.lineWidth = 2;
    ctx.strokeRect(66, 66, W - 132, H - 132);

    ctx.fillStyle = amber;
    ctx.fillRect(40, 40, W - 80, 10);

    if (document.fonts && document.fonts.ready) await document.fonts.ready;

    ctx.textAlign = 'center';
    ctx.direction = 'rtl';
    ctx.fillStyle = teal;
    ctx.font = "700 44px 'El Messiri', 'Manrope', serif";
    ctx.fillText('كلّم', W / 2, 190);
    ctx.font = "600 22px 'Manrope', sans-serif";
    ctx.fillStyle = 'rgba(11,43,42,0.65)';
    ctx.fillText('KALLIM · ENGLISH YOU SPEAK', W / 2, 232);

    ctx.fillStyle = ink;
    ctx.font = "600 40px 'El Messiri', serif";
    ctx.fillText('شهادة إتمام مستوى', W / 2, 340);
    ctx.font = "500 24px 'Manrope', sans-serif";
    ctx.fillStyle = 'rgba(11,43,42,0.6)';
    ctx.fillText('CERTIFICATE OF COMPLETION', W / 2, 380);

    ctx.fillStyle = ink;
    ctx.font = "700 76px 'El Messiri', serif";
    ctx.fillText(displayName, W / 2, 520);

    ctx.strokeStyle = 'rgba(201,130,31,0.55)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(W / 2 - 320, 560);
    ctx.lineTo(W / 2 + 320, 560);
    ctx.stroke();

    ctx.fillStyle = 'rgba(11,43,42,0.78)';
    ctx.font = "500 30px 'El Messiri', serif";
    ctx.fillText('أكمل مسار اللغة الإنجليزية', W / 2, 630);

    ctx.fillStyle = teal;
    ctx.font = "700 64px 'Manrope', sans-serif";
    ctx.fillText(current ? current.level.cefr : 'A1', W / 2, 720);
    ctx.font = "600 28px 'El Messiri', serif";
    ctx.fillStyle = 'rgba(11,43,42,0.75)';
    ctx.fillText(current ? pick(current.level.name) : '', W / 2, 762);

    ctx.font = "500 24px 'El Messiri', serif";
    ctx.fillStyle = 'rgba(11,43,42,0.6)';
    ctx.fillText(dateAr, W / 2, 850);
    ctx.font = "500 20px 'Manrope', sans-serif";
    ctx.fillText(`Certificate no. ${certCode}`, W / 2, 890);

    ctx.font = "500 18px 'El Messiri', serif";
    ctx.fillStyle = 'rgba(11,43,42,0.45)';
    ctx.fillText('كلّم — منصة إنجليزي للمصريين · kallim.vercel.app', W / 2, 1010);

    const url = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = url;
    a.download = `kallim-certificate-${(current ? current.level.cefr : 'a1').toLowerCase()}.png`;
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  if (!ready) return null;

  return (
    <div className="cert-wrap">
      <div className="cert-form no-print">
        <label className="field">
          <span>{pick({ ar: 'الاسم على الشهادة', en: 'Name on the certificate' })}</span>
          <input value={name} onChange={(e) => persistName(e.target.value)} placeholder={pick({ ar: 'اكتب اسمك', en: 'Type your name' })} maxLength={60} />
        </label>
        <div className="field">
          <span>{pick({ ar: 'المستوى', en: 'Level' })}</span>
          <div className="level-pills">
            {eligible.map((e) => (
              <button
                key={e.level.id}
                type="button"
                className={`level-pill${level === e.level.id ? ' is-on' : ''}${e.eligible ? ' is-eligible' : ''}`}
                onClick={() => setLevel(e.level.id)}
                title={e.eligible ? pick({ ar: 'متاح', en: 'available' }) : pick({ ar: 'لسه مش مكتمل', en: 'not completed yet' })}
              >
                {e.level.cefr}
                {e.eligible ? ' ✓' : ''}
              </button>
            ))}
          </div>
        </div>

        {!current?.eligible && (
          <p className="cert-hint">
            {pick({
              ar: 'الشهادة بتتفتح لما تخلّص كل دروس المستوى، أو تنجح في امتحانه (٧٠٪ أو أكتر).',
              en: 'A certificate unlocks when you finish every lesson in the level, or pass its exam (70%+).',
            })}{' '}
            <Link href={`/exam/${current ? current.level.id : 'a1'}/`}>{pick({ ar: 'امتحن دلوقتي', en: 'Take the exam' })}</Link>
          </p>
        )}
        {current && (
          <p className="tiny-note">
            {pick({ ar: 'دروس المستوى', en: 'Lessons in this level' })}: {current.finished}/{current.total}
            {current.pass ? ` · ${pick({ ar: 'أحسن نتيجة', en: 'best score' })} ${current.pass.pct}%` : ''}
          </p>
        )}

        <div className="quiz-foot">
          <button type="button" className="btn btn-primary" onClick={print} disabled={!anyEligible && !name.trim()}>
            {pick({ ar: 'طباعة / حفظ PDF', en: 'Print / save PDF' })}
          </button>
          <button type="button" className="btn btn-outline" onClick={downloadPng} disabled={!anyEligible && !name.trim()}>
            {pick({ ar: 'تحميل صورة PNG', en: 'Download PNG' })}
          </button>
        </div>
      </div>

      <div className="certificate" ref={certRef} dir="rtl">
        <div className="cert-inner">
          <div className="cert-brand">
            <strong>كلّم</strong>
            <span>KALLIM · ENGLISH YOU SPEAK</span>
          </div>
          <p className="cert-kicker">شهادة إتمام مستوى</p>
          <p className="cert-kicker-en">CERTIFICATE OF COMPLETION</p>
          <p className="cert-name">{displayName}</p>
          <p className="cert-line">أكمل مسار اللغة الإنجليزية</p>
          <p className="cert-level">{current ? current.level.cefr : 'A1'}</p>
          <p className="cert-level-name">{current ? pick(current.level.name) : ''}</p>
          <p className="cert-date">{dateAr}</p>
          <p className="cert-code">Certificate no. {certCode}</p>
          <p className="cert-foot">كلّم — منصة إنجليزي للمصريين · kallim.vercel.app</p>
        </div>
      </div>
    </div>
  );
}
