import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import Seo from '../components/Seo.jsx';
import { COMPANY, FORMSPREE_ID, SERVICE_KEYS } from '../config.js';

export default function Contact() {
  const { t } = useTranslation();
  const [status, setStatus] = useState('idle'); // idle | sending | success | error

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus('sending');
    try {
      const response = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });
      if (!response.ok) throw new Error('Formspree error');
      form.reset();
      setStatus('success');
    } catch {
      setStatus('error');
    }
  }

  return (
    <>
      <Seo title={t('contact.title')} description={t('contact.lead')} />
      <section className="page-head">
        <div className="container">
          <h1>{t('contact.title')}</h1>
          <p className="lead">{t('contact.lead')}</p>
        </div>
      </section>

      <section className="section">
        <div className="container contact-grid">
          <div className="contact-info">
            <div className="card">
              <h3>{t('contact.phone')}</h3>
              <a href={`tel:${COMPANY.phone}`}>{COMPANY.phoneDisplay}</a>
            </div>
            <div className="card">
              <h3>WhatsApp</h3>
              <a href={COMPANY.whatsappUrl} target="_blank" rel="noopener noreferrer">
                {t('cta.whatsapp')}
              </a>
            </div>
            <div className="card">
              <h3>{t('contact.email')}</h3>
              <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
            </div>
          </div>

          <form className="card contact-form" onSubmit={handleSubmit}>
            <label>
              {t('contact.form.name')}
              <input name="name" required autoComplete="name" />
            </label>
            <label>
              {t('contact.form.email')}
              <input name="email" type="email" required autoComplete="email" />
            </label>
            <label>
              {t('contact.form.phone')}
              <input name="phone" type="tel" autoComplete="tel" />
            </label>
            <label>
              {t('contact.form.service')}
              <select name="service" defaultValue="">
                <option value="" disabled>{t('contact.form.choose')}</option>
                {SERVICE_KEYS.map((key) => (
                  <option key={key} value={t(`services.items.${key}.title`)}>
                    {t(`services.items.${key}.title`)}
                  </option>
                ))}
              </select>
            </label>
            <label>
              {t('contact.form.message')}
              <textarea name="message" rows="5" required />
            </label>
            {/* Hidden field: Formspree uses it as the email subject */}
            <input type="hidden" name="_subject" value="New request from 114xcoders.com" />

            <button className="btn btn-primary" type="submit" disabled={status === 'sending'}>
              {status === 'sending' ? t('contact.form.sending') : t('contact.form.send')}
            </button>
            {status === 'success' && <p className="form-success">{t('contact.form.success')}</p>}
            {status === 'error' && <p className="form-error">{t('contact.form.error')}</p>}
          </form>
        </div>
      </section>
    </>
  );
}
