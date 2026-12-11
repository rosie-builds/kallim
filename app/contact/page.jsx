'use client';
import { useState } from 'react';
import { useI18n } from '@/lib/i18n';
import Reveal from '@/components/Reveal';

export default function ContactPage() {
  const { t, pick } = useI18n();
  const [form, setForm] = useState({ name: '', email: '', topic: 'about', message: '' });
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    if (form.name.trim().length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) || form.message.trim().length < 5) {
      setError(t('contact.required'));
      return;
    }
    setError('');
    setSent(true);
  };

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  return (
    <section className="section contact">
      <div className="shell contact-grid">
        <div>
          <span className="eyebrow">{t('nav.contact')}</span>
          <h1>{t('contact.title')}</h1>
          <p className="lead">{t('contact.sub')}</p>
          <div className="contact-cards">
            <div className="contact-card">
              <h3>{t('contact.info')}</h3>
              <a href="mailto:hello@kallim.example" dir="ltr">hello@kallim.example</a>
              <a href="tel:+20221234567" dir="ltr">+20 2 2123 4567</a>
            </div>
            <div className="contact-card">
              <h3>{t('contact.hours')}</h3>
              <p className="muted">Cairo · GMT+2</p>
            </div>
          </div>
        </div>

        <Reveal className="contact-form-card">
          {sent ? (
            <div className="contact-sent">
              <span className="done-mark" aria-hidden="true">✔</span>
              <h2>{t('contact.sent')}</h2>
              <button type="button" className="btn btn-ghost" onClick={() => { setSent(false); setForm({ name: '', email: '', topic: 'about', message: '' }); }}>
                {t('contact.message')}
              </button>
            </div>
          ) : (
            <form className="contact-form" onSubmit={submit} noValidate>
              <div className="two-col">
                <label>
                  <span>{t('contact.name')}</span>
                  <input value={form.name} onChange={set('name')} required autoComplete="name" />
                </label>
                <label>
                  <span>{t('contact.email')}</span>
                  <input type="email" value={form.email} onChange={set('email')} required autoComplete="email" dir="ltr" />
                </label>
              </div>
              <label>
                <span>{t('contact.topic')}</span>
                <select value={form.topic} onChange={set('topic')}>
                  <option value="about">{t('contact.topic1')}</option>
                  <option value="billing">{t('contact.topic2')}</option>
                  <option value="teams">{t('contact.topic3')}</option>
                  <option value="other">{t('contact.topic4')}</option>
                </select>
              </label>
              <label>
                <span>{t('contact.message')}</span>
                <textarea rows="5" value={form.message} onChange={set('message')} required />
              </label>
              {error && <p className="form-error" role="alert">{error}</p>}
              <button type="submit" className="btn btn-primary btn-block">{t('cta.send')}</button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
