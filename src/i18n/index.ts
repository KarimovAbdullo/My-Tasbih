import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import en from "../locales/en.json";
import ru from "../locales/ru.json";
import uz from "../locales/uz.json";
import { getAppSettings } from "../storage/appSettings";

void i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    ru: { translation: ru },
    uz: { translation: uz },
  },
  lng: "en",
  fallbackLng: "en",
  interpolation: { escapeValue: false },
  compatibilityJSON: "v4",
});

export async function syncI18nWithStoredLanguage() {
  const settings = await getAppSettings();
  await i18n.changeLanguage(settings.language);
}

export default i18n;
