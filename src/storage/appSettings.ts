import AsyncStorage from "@react-native-async-storage/async-storage";

export const APP_SETTINGS_KEY = "app_settings_v1";

export type AppLanguage = "uz" | "en" | "ru";

export type AppSettings = {
  language: AppLanguage;
  soundEnabled: boolean;
  vibrationEnabled: boolean;
};

const DEFAULT_SETTINGS: AppSettings = {
  language: "en",
  soundEnabled: true,
  vibrationEnabled: false,
};

export async function getAppSettings(): Promise<AppSettings> {
  const raw = await AsyncStorage.getItem(APP_SETTINGS_KEY);
  if (!raw) return DEFAULT_SETTINGS;

  try {
    const parsed = JSON.parse(raw) as Partial<AppSettings>;
    return {
      language: parsed.language ?? DEFAULT_SETTINGS.language,
      soundEnabled: parsed.soundEnabled ?? DEFAULT_SETTINGS.soundEnabled,
      vibrationEnabled: parsed.vibrationEnabled ?? DEFAULT_SETTINGS.vibrationEnabled,
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export async function updateAppSettings(next: Partial<AppSettings>) {
  const current = await getAppSettings();
  const merged: AppSettings = { ...current, ...next };
  await AsyncStorage.setItem(APP_SETTINGS_KEY, JSON.stringify(merged));
  return merged;
}
