import AsyncStorage from "@react-native-async-storage/async-storage";

const HOME_MODE_KEY = "home_display_mode_v1";

/** `true` = Pro (switch ON), `false` = Classic (switch OFF) */
export async function getHomeProMode(): Promise<boolean> {
  const raw = await AsyncStorage.getItem(HOME_MODE_KEY);
  if (raw === null) return true;
  try {
    const parsed = JSON.parse(raw) as { isPro?: boolean };
    return parsed.isPro !== false;
  } catch {
    return true;
  }
}

export async function setHomeProMode(isPro: boolean) {
  await AsyncStorage.setItem(HOME_MODE_KEY, JSON.stringify({ isPro }));
}
