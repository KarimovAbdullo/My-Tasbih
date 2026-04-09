import { syncI18nWithStoredLanguage } from "@/src/i18n";
import { preloadInterstitialAd } from "@/src/services/interstitialAds";
import { useColorScheme } from "@/hooks/use-color-scheme";
import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import * as Notifications from "expo-notifications";
import mobileAds from "react-native-google-mobile-ads";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";
import { Platform } from "react-native";
import { hideNavigationBar } from "react-native-navigation-bar-color";
import "react-native-reanimated";

export const unstable_settings = {
  anchor: "(tabs)",
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

  useEffect(() => {
    hideNavigationBar();
  }, []);

  useEffect(() => {
    void syncI18nWithStoredLanguage();
  }, []);

  useEffect(() => {
    mobileAds()
      .initialize()
      .then(() => {
        preloadInterstitialAd();
      })
      .catch(() => undefined);
  }, []);

  useEffect(() => {
    Notifications.setNotificationHandler({
      handleNotification: async () => ({
        shouldShowBanner: true, // 🔥 YANGI
        shouldShowList: true, // 🔥 YANGI
        shouldPlaySound: true,
        shouldSetBadge: false,
      }),
    });

    if (Platform.OS === "android") {
      Notifications.setNotificationChannelAsync("default", {
        name: "default",
        importance: Notifications.AndroidImportance.MAX,
      });
    }

    Notifications.requestPermissionsAsync();
  }, []);

  return (
    <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="notifications"
          options={{ title: "Notifications", headerShown: false }}
        />
        <Stack.Screen
          name="modal"
          options={{ presentation: "modal", title: "Modal" }}
        />
      </Stack>
      <StatusBar style="light" translucent={true} />
    </ThemeProvider>
  );
}
