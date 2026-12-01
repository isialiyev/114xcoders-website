import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Seo from '../components/Seo.jsx';

export default function About() {
  const { t } = useTranslation();
  const { lng } = useParams();
  const values = t('about.values.items', { returnObjects: true });

  return (
    <>
      <Seo title={t('about.title')} description={t('about.intro')} />
      <section className="page-head">
        <div className="container">
          <h1>{t('about.title')}</h1>
          <p className="lead">{t('about.intro')}</p>
        </div>
      </section>

      <section className="section">
        <div className="container narrow">
          <h2>{t('about.mission.title')}</h2>
          <p>{t('about.mission.text')}</p>
          <h2>{t('about.approach.title')}</h2>
          <p>{t('about.approach.text')}</p>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <h2>{t('about.values.title')}</h2>
          <div className="grid">
            {values.map((v) => (
              <div key={v.title} className="card">
                <h3>{v.title}</h3>
                <p>{v.text}</p>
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
