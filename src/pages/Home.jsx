import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Seo from '../components/Seo.jsx';
import { COMPANY, SERVICE_KEYS } from '../config.js';
 
export default function Home() {
  const { t } = useTranslation();
  const { lng } = useParams();
  const why = t('home.why.items', { returnObjects: true });
  const steps = t('home.process.steps', { returnObjects: true });
 
  return (
    <>
      <Seo title={t('home.seoTitle')} description={t('home.seoDescription')} />
 
      <section className="hero">
        <div className="container">
          <p className="eyebrow">{t('home.eyebrow')}</p>
          <h1>{t('home.title')}</h1>
          <p className="lead">{t('home.subtitle')}</p>
          <div className="actions">
            <Link to={`/${lng}/contact`} className="btn btn-primary">{t('cta.discuss')}</Link>
            <a href={COMPANY.whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
              {t('cta.whatsapp')}
            </a>
          </div>
        </div>
      </section>
 
      <section className="section">
        <div className="container">
          <h2>{t('services.title')}</h2>
          <p className="section-lead">{t('services.lead')}</p>
          <div className="grid">
            {SERVICE_KEYS.map((key) => (
              <Link key={key} to={`/${lng}/services#${key}`} className="card card-link">
                <h3>{t(`services.items.${key}.title`)}</h3>
                <p>{t(`services.items.${key}.text`)}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
 
      <section className="section section-alt">
        <div className="container">
          <h2>{t('home.why.title')}</h2>
          <div className="grid">
            {why.map((item) => (
              <div key={item.title} className="card">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
 
      <section className="section">
        <div className="container">
          <h2>{t('home.process.title')}</h2>
          <ol className="steps">
            {steps.map((step, i) => (
              <li key={step.title}>
                <span className="step-number">{String(i + 1).padStart(2, '0')}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
 
      <section className="section section-alt">
        <div className="container">
          <h2>{t('partners.advantagesTitle')}</h2>
          <div className="trust-grid">
            {['certified', 'nda', 'support'].map((k) => (
              <div className="trust-card" key={k}>
                <h3>{t(`partners.trust.${k}.title`)}</h3>
                <p>{t(`partners.trust.${k}.text`)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
 
      <section className="cta-band">
        <div className="container">
          <h2>{t('cta.title')}</h2>
          <Link to={`/${lng}/contact`} className="btn btn-primary">{t('cta.discuss')}</Link>
        </div>
      </section>
    </>
  );
}
 