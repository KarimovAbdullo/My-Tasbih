import AsyncStorage from "@react-native-async-storage/async-storage";

const HOME_BANNERS_KEY = "home_banner_texts_v1";

export type BannerTextOverride = {
  title: string;
  subtitle: string;
};

type BannerOverridesStore = Record<string, BannerTextOverride>;

export async function getBannerTextOverrides(): Promise<BannerOverridesStore> {
  const raw = await AsyncStorage.getItem(HOME_BANNERS_KEY);
  if (!raw) return {};

  try {
    const parsed = JSON.parse(raw) as BannerOverridesStore;
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

export async function setBannerTextOverride(
  id: string,
  title: string,
  subtitle: string,
) {
  const current = await getBannerTextOverrides();
  const next: BannerOverridesStore = {
    ...current,
    [id]: { title, subtitle },
  };
  await AsyncStorage.setItem(HOME_BANNERS_KEY, JSON.stringify(next));
  return next;
}
