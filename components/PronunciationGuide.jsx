'use client';
import { useI18n } from '@/lib/i18n';
import { SOUNDS, STRESS, DRILL_LINES } from '@/lib/pronunciation';
import Speak from './Speak';
import SayIt from './SayIt';

export default function PronunciationGuide() {
  const { pick } = useI18n();
  return (
    <div className="topic-body">
      {SOUNDS.map((s) => (
        <div className="sound-card" key={s.id}>
          <div className="sound-head">
            <span className="sound-sym" dir="ltr">{s.sound}</span>
            <strong>{pick(s.ar && { ar: s.ar, en: s.ar })}</strong>
          </div>
          <p className="small" style={{ marginBottom: '0.5rem' }}><strong>{pick({ ar: 'المشكلة: ', en: 'Problem: ' })}</strong>{pick(s.problem)}</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '0.6rem' }}>
            {s.words.map((w) => (
              <span className="pair" key={w.en}><span dir="ltr">{w.en}</span><span className="muted">{w.ar}</span><Speak text={w.en} label="" /></span>
            ))}
          </div>
          <div style={{ marginBottom: '0.5rem' }}>
            {s.pairs.map((p) => (
              <span className="pair" key={p.a + p.b} dir="ltr">{p.a} / {p.b}</span>
            ))}
          </div>
          <p className="small muted"><strong>{pick({ ar: 'إزاي تنطقها: ', en: 'How: ' })}</strong>{pick(s.tip)}</p>
        </div>
      ))}
      <h2 style={{ marginTop: '2rem' }}>{pick({ ar: 'النبرة والربط', en: 'Stress and linking' })}</h2>
      <ul className="rule-list" style={{ marginTop: '0.8rem' }}>
        {STRESS.map((s, i) => <li key={i}>{pick(s)}</li>)}
      </ul>
      <h2 style={{ marginTop: '2rem' }}>{pick({ ar: 'جمل للتدريب', en: 'Practice lines' })}</h2>
      <div className="ex-list" style={{ marginTop: '0.8rem' }}>
        {DRILL_LINES.map((d) => (
          <div className="ex-row" key={d.en}>
            <span className="en" dir="ltr">{d.en}</span>
            <span className="ar">{d.ar}</span>
            <Speak text={d.en} label={pick({ ar: 'اسمع', en: 'Listen' })} />
            <SayIt text={d.en} label={pick({ ar: 'قولها', en: 'Say it' })} />
          </div>
        ))}
      </div>
    </div>
  );
}
