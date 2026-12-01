import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Seo from '../components/Seo.jsx';
import { SERVICE_KEYS } from '../config.js';

export default function Services() {
  const { t } = useTranslation();
  const { lng } = useParams();

  return (
    <>
      <Seo title={t('services.title')} description={t('services.lead')} />
      <section className="page-head">
        <div className="container">
          <h1>{t('services.title')}</h1>
          <p className="lead">{t('services.lead')}</p>
        </div>
      </section>

      <section className="section">
        <div className="container service-list">
          {SERVICE_KEYS.map((key) => (
            <article key={key} id={key} className="card service">
              <h2>{t(`services.items.${key}.title`)}</h2>
              <p>{t(`services.items.${key}.text`)}</p>
              <ul>
                {t(`services.items.${key}.points`, { returnObjects: true }).map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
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
