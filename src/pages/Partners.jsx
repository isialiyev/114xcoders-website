import { useTranslation } from 'react-i18next';
import Seo from '../components/Seo.jsx';
import { PARTNERS } from '../config.js';

const initials = (name) =>
  name.split(' ').filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase();

export default function Partners() {
  const { t } = useTranslation();

  return (
    <>
      <Seo title={t('partners.title')} description={t('partners.lead')} />
      <section className="page-head">
        <div className="container">
          <h1>{t('partners.title')}</h1>
          <p className="lead">{t('partners.lead')}</p>
        </div>
      </section>

      <section className="section">
        <div className="container grid">
          {PARTNERS.map((p) => {
            const content = (
              <>
                <span className="partner-badge">{initials(p.name)}</span>
                <h3>{p.name}</h3>
              </>
            );
            return p.url ? (
              <a key={p.name} href={p.url} target="_blank" rel="noopener noreferrer" className="card partner card-link">
                {content}
              </a>
            ) : (
              <div key={p.name} className="card partner">{content}</div>
            );
          })}
        </div>
        <p className="container muted">{t('partners.andOthers')}</p>
      </section>
    </>
  );
}
