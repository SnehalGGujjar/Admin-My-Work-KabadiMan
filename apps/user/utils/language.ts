import i18n from '../i18n/translations';
import { storage, STORAGE_KEYS } from './storage';

export const languageUtils = {
    changeLanguage: async (lang: string) => {
        await i18n.changeLanguage(lang);
        await storage.set(STORAGE_KEYS.LANGUAGE, lang);
    },
    getCurrentLanguage: () => {
        return i18n.language;
    },
    initLanguage: async () => {
        const savedLang = await storage.get<string>(STORAGE_KEYS.LANGUAGE);
        if (savedLang) {
            await i18n.changeLanguage(savedLang);
        } else {
            await i18n.changeLanguage('en');
            await storage.set(STORAGE_KEYS.LANGUAGE, 'en');
        }
    },
};
