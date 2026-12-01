import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { COMPANY } from '../config.js';

export default function Footer() {
  const { t } = useTranslation();
  const { lng } = useParams();

  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <p className="footer-brand">
            114x<span>coders</span>
          </p>
          <p>{t('footer.tagline')}</p>
        </div>
        <div>
          <h4>{t('nav.services')}</h4>
          {['software', 'websites', 'mobile', 'erp', 'bots'].map((key) => (
            <Link key={key} to={`/${lng}/services#${key}`}>
              {t(`services.items.${key}.title`)}
            </Link>
          ))}
        </div>
        <div>
          <h4>{t('nav.contact')}</h4>
          <a href={`tel:${COMPANY.phone}`}>{COMPANY.phoneDisplay}</a>
          <a href={COMPANY.whatsappUrl} target="_blank" rel="noopener noreferrer">WhatsApp</a>
          <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
        </div>
      </div>
      <div className="container footer-bottom">
        {t('footer.rights', { year: new Date().getFullYear() })}
      </div>
    </footer>
  );
}
