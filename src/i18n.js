import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import az from './locales/az.js';
import en from './locales/en.js';
import { LANGUAGES, DEFAULT_LANGUAGE } from './config.js';

const fromUrl = window.location.pathname.split('/')[1];
const initialLanguage = LANGUAGES.includes(fromUrl) ? fromUrl : DEFAULT_LANGUAGE;

i18n.use(initReactI18next).init({
  resources: { az: { translation: az }, en: { translation: en } },
  lng: initialLanguage,
  fallbackLng: DEFAULT_LANGUAGE,
  interpolation: { escapeValue: false },
});

export default i18n;