import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect } from "@react-navigation/native";
import { StatusBar } from "expo-status-bar";
import { useCallback, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Alert,
  ImageBackground,
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from "react-native";
import i18n from "@/src/i18n";
import { showInterstitialAd } from "@/src/services/interstitialAds";
import {
  type AppLanguage,
  getAppSettings,
  updateAppSettings,
} from "../../storage/appSettings";
import { clearAllHistory } from "../../storage/dhikrStats";

const LANG_CODES: { code: AppLanguage; labelKey: string }[] = [
  { code: "uz", labelKey: "profile.langUz" },
  { code: "en", labelKey: "profile.langEn" },
  { code: "ru", labelKey: "profile.langRu" },
];

export default function ProfileScreen() {
  const { t } = useTranslation();
  const [language, setLanguage] = useState<AppLanguage>("en");
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [vibrationEnabled, setVibrationEnabled] = useState(false);

  useFocusEffect(
    useCallback(() => {
      const load = async () => {
        const settings = await getAppSettings();
        setLanguage(settings.language);
        setSoundEnabled(settings.soundEnabled);
        setVibrationEnabled(settings.vibrationEnabled);
        await i18n.changeLanguage(settings.language);
      };
      load();
    }, []),
  );

  const changeLanguage = async (next: AppLanguage) => {
    setLanguage(next);
    await updateAppSettings({ language: next });
    await i18n.changeLanguage(next);
  };

  const onToggleSound = async (value: boolean) => {
    setSoundEnabled(value);
    await updateAppSettings({ soundEnabled: value });
  };

  const onToggleVibration = async (value: boolean) => {
    setVibrationEnabled(value);
    await updateAppSettings({ vibrationEnabled: value });
  };

  const handleDonate = async () => {
    const url = "https://wa.me/998936510206";
    const supported = await Linking.canOpenURL(url);
    if (supported) {
      await Linking.openURL(url);
    }
  };

  const handleClearHistory = () => {
    Alert.alert(t("profile.clearHistoryTitle"), t("profile.clearHistoryMessage"), [
      { text: t("common.cancel"), style: "cancel" },
      {
        text: t("common.clear"),
        style: "destructive",
        onPress: async () => {
          await clearAllHistory();
          await showInterstitialAd().catch(() => undefined);
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <ImageBackground
        source={require("@/src/assets/images/background.png")}
        style={styles.backgroundImage}
      >
        <StatusBar style="light" />
        <View style={styles.overlay}>
          <ScrollView contentContainerStyle={styles.content}>
            <Text style={styles.header}>{t("profile.header")}</Text>

            <View style={styles.card}>
              <Text style={styles.cardTitle}>{t("profile.language")}</Text>
              <View style={styles.languageRow}>
                {LANG_CODES.map(({ code, labelKey }) => {
                  const active = language === code;
                  return (
                    <Pressable
                      key={code}
                      onPress={() => changeLanguage(code)}
                      style={[styles.langButton, active && styles.langButtonActive]}
                    >
                      <Text style={[styles.langText, active && styles.langTextActive]}>
                        {t(labelKey)}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>

            <View style={styles.card}>
              <View style={styles.row}>
                <Text style={styles.rowText}>{t("profile.sound")}</Text>
                <Switch value={soundEnabled} onValueChange={onToggleSound} />
              </View>
              <View style={styles.row}>
                <Text style={styles.rowText}>{t("profile.vibration")}</Text>
                <Switch value={vibrationEnabled} onValueChange={onToggleVibration} />
              </View>
            </View>

            <View style={styles.card}>
              <Text style={styles.cardTitle}>{t("profile.supportTitle")}</Text>
              <Text style={styles.supportText}>{t("profile.supportMessage")}</Text>
              <Pressable style={styles.primaryBtn} onPress={handleDonate}>
                <Ionicons name="logo-whatsapp" size={18} color="#00162D" />
                <Text style={styles.primaryBtnText}>{t("profile.goDonate")}</Text>
              </Pressable>
            </View>

            <Pressable style={styles.dangerBtn} onPress={handleClearHistory}>
              <Text style={styles.dangerBtnText}>{t("profile.clearHistory")}</Text>
            </Pressable>
          </ScrollView>
        </View>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#020B22" },
  backgroundImage: { flex: 1 },
  overlay: { flex: 1, backgroundColor: "rgba(1, 9, 30, 0.58)" },
  content: { paddingTop: 64, paddingHorizontal: 16, paddingBottom: 120, gap: 14 },
  header: { color: "#FFFFFF", fontSize: 28, fontWeight: "700", textAlign: "center" },
  card: {
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.2)",
    backgroundColor: "rgba(9, 23, 58, 0.62)",
    padding: 14,
    gap: 12,
  },
  cardTitle: { color: "#FFFFFF", fontSize: 20, fontWeight: "700" },
  languageRow: { flexDirection: "row", gap: 10 },
  langButton: {
    flex: 1,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.25)",
    paddingVertical: 10,
    alignItems: "center",
  },
  langButtonActive: { backgroundColor: "#00BFA6", borderColor: "#00BFA6" },
  langText: { color: "#FFFFFF", fontWeight: "600" },
  langTextActive: { color: "#032238" },
  row: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  rowText: { color: "#FFFFFF", fontSize: 17, fontWeight: "600" },
  supportText: { color: "rgba(255,255,255,0.82)", fontSize: 14, lineHeight: 20 },
  primaryBtn: {
    marginTop: 2,
    flexDirection: "row",
    gap: 8,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#00BFA6",
    borderRadius: 10,
    paddingVertical: 12,
  },
  primaryBtnText: { color: "#032238", fontSize: 16, fontWeight: "700" },
  dangerBtn: {
    borderRadius: 12,
    backgroundColor: "#8E1C2D",
    paddingVertical: 13,
    alignItems: "center",
    marginTop: 4,
  },
  dangerBtnText: { color: "#FFFFFF", fontSize: 16, fontWeight: "700" },
});
