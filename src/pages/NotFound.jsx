import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Seo from '../components/Seo.jsx';

export default function NotFound() {
  const { t } = useTranslation();
  const { lng } = useParams();

  return (
    <section className="page-head">
      <Seo title={t('notFound.title')} description={t('notFound.title')} />
      <div className="container">
        <h1>404</h1>
        <p className="lead">{t('notFound.title')}</p>
        <Link to={`/${lng}`} className="btn btn-primary">{t('notFound.back')}</Link>
      </div>
    </section>
  );
}
