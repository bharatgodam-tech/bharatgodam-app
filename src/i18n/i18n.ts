import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Import your language JSON files
import en from './locales/en.json';
import gu from './locales/gu.json';
import kn from './locales/kn.json';
import ta from './locales/ta.json';
import mr from './locales/mr.json';
import te from './locales/te.json';
import hi from './locales/hi.json';
import ml from './locales/ml.json';
import pa from './locales/pa.json';
import or from './locales/or.json';
import bg from './locales/bg.json';

// Function to load language from AsyncStorage
const loadLanguage = async () => {
    const storedLanguage = await AsyncStorage.getItem('lang');
    return storedLanguage || 'en'; // Default to 'en' if no language is set
};

const initializeI18n = async () => {
    const language = await loadLanguage(); // Load stored language

    i18n
        .use(initReactI18next)
        .init({
            resources: {               
                en: { translation: en },
                gu: { translation: gu },
                kn: { translation: kn },
                ta: { translation: ta },
                mr: { translation: mr },
                te: { translation: te },
                hi : {translation : hi},
                bg : {translation : bg},
                pa : {translation : pa},
                or : {translation : or},
                ml : {translation : ml}
                
            },
            lng: language, // Set initial language
            fallbackLng: 'en', // Fallback if translation key is not found
            interpolation: {
                escapeValue: false, // React handles escaping by default
            },
        });
};

export { initializeI18n };
export default i18n;