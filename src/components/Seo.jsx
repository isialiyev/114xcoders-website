import { useLocation } from 'react-router-dom';
import { LANGUAGES } from '../config.js';

const SITE_URL = 'https://114xcoders.com';

// React 19 moves <title>, <meta> and <link> into <head> automatically.
export default function Seo({ title, description }) {
  const { pathname } = useLocation();
  const rest = pathname.split('/').slice(2).join('/'); // path without /az or /en
  const fullTitle = title ? `${title} | 114xcoders` : '114xcoders';

  return (
    <>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <link rel="canonical" href={`${SITE_URL}${pathname}`} />
      {LANGUAGES.map((l) => (
        <link key={l} rel="alternate" hrefLang={l} href={`${SITE_URL}/${l}/${rest}`} />
      ))}
    </>
  );
}
