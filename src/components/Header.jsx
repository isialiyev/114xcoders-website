import { useState } from 'react';
import { Link, NavLink, useLocation, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import logo from '../assets/logo.png';
import { LANGUAGES } from '../config.js';

const NAV = ['', 'services', 'partners', 'about', 'contact'];
const NAV_KEYS = { '': 'home', services: 'services', partners: 'partners', about: 'about', contact: 'contact' };

export default function Header() {
  const { t } = useTranslation();
  const { lng } = useParams();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

  // Same page in the other language: /az/about -> /en/about
  const switchTo = (l) => `/${l}/${pathname.split('/').slice(2).join('/')}`;

  return (
    <header className="header">
      <div className="container header-inner">
        <Link to={`/${lng}`} className="logo" onClick={() => setOpen(false)}>
          <img src={logo} alt="114xcoders" />
        </Link>

        <button
          className="menu-toggle"
          aria-label={t('nav.menu')}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <span /><span /><span />
        </button>

        <nav className={open ? 'nav open' : 'nav'}>
          {NAV.map((path) => (
            <NavLink
              key={path}
              to={`/${lng}${path ? `/${path}` : ''}`}
              end={path === ''}
              onClick={() => setOpen(false)}
            >
              {t(`nav.${NAV_KEYS[path]}`)}
            </NavLink>
          ))}
          <div className="lang-switch">
            {LANGUAGES.map((l) => (
              <Link
                key={l}
                to={switchTo(l)}
                className={l === lng ? 'active' : ''}
                hrefLang={l}
                onClick={() => setOpen(false)}
              >
                {l.toUpperCase()}
              </Link>
            ))}
          </div>
        </nav>
      </div>
    </header>
  );
}
