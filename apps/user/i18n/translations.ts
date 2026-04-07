import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { en } from './en';
import { kn } from './kn';
import { hi } from './hi';
import { mr } from './mr';

const resources = {
    en: { translation: en },
    kn: { translation: kn },
    hi: { translation: hi },
    mr: { translation: mr },
};

i18n
    .use(initReactI18next)
    .init({
        compatibilityJSON: 'v3' as any,
        resources,
        lng: 'en',
        fallbackLng: 'en',
        interpolation: {
            escapeValue: false,
        },
    });

export default i18n;
