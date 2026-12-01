import { useEffect } from 'react';
import { Outlet, Navigate, useParams, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import { LANGUAGES, DEFAULT_LANGUAGE } from '../config.js';

export default function Layout() {
  const { lng } = useParams();
  const { pathname, hash } = useLocation();
  const { i18n } = useTranslation();
  const isValid = LANGUAGES.includes(lng);

  // Keep i18next and <html lang> in sync with the URL.
  useEffect(() => {
    if (!isValid) return;
    if (i18n.language !== lng) i18n.changeLanguage(lng);
    document.documentElement.lang = lng;
  }, [lng, isValid, i18n]);

  // New page: jump to #section if the link has one, otherwise to the top.
  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView({ behavior: 'smooth' });
    else window.scrollTo(0, 0);
  }, [pathname, hash]);

  // Unknown first segment, e.g. /services -> /az/services
  if (!isValid) return <Navigate to={`/${DEFAULT_LANGUAGE}${pathname}`} replace />;

  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
