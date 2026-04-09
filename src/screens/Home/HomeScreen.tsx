import AnimatedNumber from "@/src/componetns/Animation/AnimatedNumber";
import { useTabBarVisibility } from "@/src/contexts/TabBarVisibilityContext";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Image as ExpoImage } from "expo-image";
import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import type { ImageSourcePropType } from "react-native";
import {
  Alert,
  Image,
  ImageBackground,
  Linking,
  Modal,
  Pressable,
  ScrollView,
  Switch,
  Text,
  TextInput,
  useWindowDimensions,
  Vibration,
  View,
} from "react-native";
import Carousel from "react-native-reanimated-carousel";
import { SafeAreaView } from "react-native-safe-area-context";

import { StatusBar } from "expo-status-bar";
import type { TFunction } from "i18next";
import { useTranslation } from "react-i18next";
import { getAppSettings, updateAppSettings } from "../../storage/appSettings";
import {
  getBannerTextOverrides,
  setBannerTextOverride,
} from "../../storage/homeBanners";
import { getHomeProMode, setHomeProMode } from "../../storage/homeMode";
import {
  type NotificationItem,
  getNotificationItems,
} from "../../storage/notifications";
import { styles } from "./HomeScreenStyles";

type BannerItem = {
  id: string;
  title: string;
  subtitle: string;
  background: ImageSourcePropType | null;
};

function buildDefaultBanners(translate: TFunction): BannerItem[] {
  return [
    {
      id: "1",
      title: translate("home.banner.1.title"),
      subtitle: translate("home.banner.1.subtitle"),
      background: null,
    },
    {
      id: "2",
      title: translate("home.banner.2.title"),
      subtitle: translate("home.banner.2.subtitle"),
      background: require("@/src/assets/images/ban.avif"),
    },
    {
      id: "3",
      title: translate("home.banner.3.title"),
      subtitle: translate("home.banner.3.subtitle"),
      background: require("@/src/assets/images/ban2.avif"),
    },
  ];
}

function mergeBannerItems(
  overrides: Record<string, { title: string; subtitle: string }>,
  translate: TFunction,
) {
  return buildDefaultBanners(translate).map((b) => {
    const o = overrides[b.id];
    if (!o) return b;
    return { ...b, title: o.title, subtitle: o.subtitle };
  });
}

const secondaryFeatureItems = [
  {
    id: "donate",
    labelKey: "home.features.donate",
    icon: "wallet-giftcard" as const,
  },
] as const;

export default function HomeScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const { setHomeClassicHidden } = useTabBarVisibility();
  const openNotifications = () => {
    router.push("/notifications");
  };

  const { width } = useWindowDimensions();
  const [currentBanner, setCurrentBanner] = useState(0);
  const [donateModalVisible, setDonateModalVisible] = useState(false);
  const [banners, setBanners] = useState<BannerItem[]>(() =>
    mergeBannerItems({}, t),
  );
  const [bannerEditVisible, setBannerEditVisible] = useState(false);
  const [editingBannerId, setEditingBannerId] = useState<string | null>(null);
  const [editBannerTitle, setEditBannerTitle] = useState("");
  const [editBannerSubtitle, setEditBannerSubtitle] = useState("");
  const [notificationItems, setNotificationItems] = useState<
    NotificationItem[]
  >([]);
  const [isProMode, setIsProMode] = useState(true);
  const [classicCount, setClassicCount] = useState(0);
  const [classicVibrateOn, setClassicVibrateOn] = useState(false);

  const handleFeaturePress = (id: string) => {
    if (id === "donate") {
      setDonateModalVisible(true);
    }
  };

  useFocusEffect(
    useCallback(() => {
      const loadNotifications = async () => {
        const items = await getNotificationItems();
        setNotificationItems(items);
      };
      const loadBanners = async () => {
        const overrides = await getBannerTextOverrides();
        setBanners(mergeBannerItems(overrides, t));
      };
      const loadMode = async () => {
        const pro = await getHomeProMode();
        setIsProMode(pro);
      };
      const loadVibrationSetting = async () => {
        const settings = await getAppSettings();
        setClassicVibrateOn(settings.vibrationEnabled);
      };
      loadNotifications();
      loadBanners();
      loadMode();
      loadVibrationSetting();
    }, [t]),
  );

  const handleClassicVibrateChange = async (value: boolean) => {
    setClassicVibrateOn(value);
    await updateAppSettings({ vibrationEnabled: value });
  };

  useEffect(() => {
    setHomeClassicHidden(!isProMode);
    return () => {
      setHomeClassicHidden(false);
    };
  }, [isProMode, setHomeClassicHidden]);

  const handleProModeChange = async (value: boolean) => {
    setIsProMode(value);
    await setHomeProMode(value);
  };

  const renderChangeModeBlock = (inClassicBar?: boolean) => (
    <View style={inClassicBar ? styles.classicModeCard : styles.featureCard}>
      <MaterialCommunityIcons
        name="theme-light-dark"
        size={26}
        color="#9EDCFF"
      />
      <Text style={inClassicBar ? styles.classicModeTitle : styles.featureText}>
        {t("home.changeMode")}
      </Text>
      <View style={styles.modeSwitchRow}>
        <Text
          style={[
            styles.modeSideLabel,
            styles.modeSideLabelLeft,
            !isProMode && styles.modeSideLabelActive,
          ]}
        >
          {t("home.classic")}
        </Text>
        <Switch
          value={isProMode}
          onValueChange={handleProModeChange}
          trackColor={{ false: "#3A4454", true: "#00BFA6" }}
          thumbColor="#FFFFFF"
        />
        <Text
          style={[
            styles.modeSideLabel,
            styles.modeSideLabelRight,
            isProMode && styles.modeSideLabelActive,
          ]}
        >
          {t("home.pro")}
        </Text>
      </View>
    </View>
  );

  const openBannerEdit = (item: BannerItem) => {
    setEditingBannerId(item.id);
    setEditBannerTitle(item.title);
    setEditBannerSubtitle(item.subtitle);
    setBannerEditVisible(true);
  };

  const closeBannerEdit = () => {
    setBannerEditVisible(false);
    setEditingBannerId(null);
  };

  const saveBannerEdit = async () => {
    if (!editingBannerId) return;
    const title = editBannerTitle.trim();
    const subtitle = editBannerSubtitle.trim();
    if (!title || !subtitle) {
      Alert.alert(t("home.emptyFields"), t("home.emptyFieldsMessage"));
      return;
    }
    await setBannerTextOverride(editingBannerId, title, subtitle);
    const overrides = await getBannerTextOverrides();
    setBanners(mergeBannerItems(overrides, t));
    closeBannerEdit();
  };

  const goForDonate = async () => {
    const appUrl = "whatsapp://send?phone=998936510206";
    const webUrl = "https://wa.me/998936510206";

    try {
      const canOpenApp = await Linking.canOpenURL(appUrl);
      if (canOpenApp) {
        await Linking.openURL(appUrl);
      } else {
        await Linking.openURL(webUrl);
      }
      setDonateModalVisible(false);
    } catch {
      Alert.alert("", t("errors.whatsapp"));
    }
  };

  return (
    <View style={styles.container}>
      {!isProMode ? (
        <>
          <StatusBar style="light" translucent={true} />
          <SafeAreaView style={styles.classicRoot} edges={["top", "bottom"]}>
            <View style={styles.classicModeBar}>
              {renderChangeModeBlock(true)}
            </View>
            <View style={styles.classicVibrateRow}>
              <View style={styles.classicVibrateLeft}>
                <MaterialCommunityIcons
                  name={classicVibrateOn ? "vibrate" : "vibrate-off"}
                  size={22}
                  color={
                    classicVibrateOn ? "#00BFA6" : "rgba(255,255,255,0.55)"
                  }
                />
                <Text style={styles.classicVibrateLabel}>
                  {t("common.vibration")}
                </Text>
              </View>
              <Switch
                value={classicVibrateOn}
                onValueChange={handleClassicVibrateChange}
                trackColor={{ false: "#3A4454", true: "#00BFA6" }}
                thumbColor="#FFFFFF"
              />
            </View>
            <Pressable
              style={styles.classicTapArea}
              onPress={() => {
                setClassicCount((c) => c + 1);
                if (classicVibrateOn) {
                  Vibration.vibrate(50);
                }
              }}
            >
              <AnimatedNumber value={classicCount} fontSize={120} />
            </Pressable>
            <Pressable
              style={styles.classicClearBtn}
              onPress={() => setClassicCount(0)}
            >
              <Text style={styles.classicClearText}>{t("common.clear")}</Text>
            </Pressable>
          </SafeAreaView>
        </>
      ) : (
        <ImageBackground
          source={require("@/src/assets/images/background.png")}
          style={styles.backgroundImage}
        >
          <StatusBar style="light" translucent={true} />
          <View style={styles.overlay}>
            <ScrollView
              contentContainerStyle={styles.content}
              showsVerticalScrollIndicator={false}
              bounces={false}
            >
              <View style={styles.carouselContainer}>
                <Carousel
                  loop
                  width={width} // full ekran kengligi
                  height={150}
                  // autoPlay
                  autoPlayInterval={5500}
                  data={banners}
                  onSnapToItem={setCurrentBanner}
                  renderItem={({ item }) => (
                    <View style={[styles.bannerCard, { marginHorizontal: 18 }]}>
                      <Pressable
                        style={styles.bannerEditBtn}
                        onPress={() => openBannerEdit(item)}
                        hitSlop={8}
                      >
                        <MaterialCommunityIcons
                          name="pencil"
                          size={16}
                          color="#FFFFFF"
                        />
                      </Pressable>
                      {item.background ? (
                        <ExpoImage
                          source={item.background}
                          style={styles.bannerBackgroundImage}
                          contentFit="cover"
                        />
                      ) : null}
                      {item.background ? (
                        <View style={styles.bannerBackgroundOverlay} />
                      ) : null}
                      <View style={styles.bannerTextSide}>
                        <Text style={styles.bannerTitle}>{item.title}</Text>
                        <Text style={styles.bannerSubtitle}>
                          {item.subtitle}
                        </Text>
                      </View>
                      {item.id === "1" ? (
                        <Image
                          source={require("@/src/assets/images/moon.png")}
                          style={styles.bannerMoon}
                        />
                      ) : null}
                    </View>
                  )}
                />
              </View>
              <View style={styles.dots}>
                {banners.map((item, index) => {
                  const isActive = currentBanner === index;
                  return (
                    <View
                      key={item.id}
                      style={[styles.dot, isActive && styles.dotActive]}
                    />
                  );
                })}
              </View>

              <View style={styles.featureRow}>
                {renderChangeModeBlock(false)}
                {secondaryFeatureItems.map((feature) => (
                  <Pressable
                    key={feature.id}
                    style={styles.featureCard}
                    onPress={() => handleFeaturePress(feature.id)}
                  >
                    {feature.id === "donate" ? (
                      <Image
                        source={require("@/src/assets/images/don.png")}
                        style={{ width: 64, height: 64 }}
                      />
                    ) : (
                      <MaterialCommunityIcons
                        name="wallet-giftcard"
                        size={24}
                        color="#FFFFFF"
                      />
                    )}
                    <Text style={styles.featureText}>
                      {t(feature.labelKey)}
                    </Text>
                  </Pressable>
                ))}
              </View>

              <Text style={styles.notificationsTitle}>
                {t("home.notifications")}
              </Text>

              <Pressable
                style={styles.notificationsCard}
                onPress={openNotifications}
              >
                {notificationItems.length === 0 ? (
                  <Text style={styles.notificationsEmpty}>
                    {t("home.noNotificationItems")}
                  </Text>
                ) : (
                  <View style={styles.notificationsList}>
                    {notificationItems.slice(0, 4).map((item) => (
                      <View key={item.id} style={styles.notificationsRow}>
                        <Text
                          style={styles.notificationsSubject}
                          numberOfLines={1}
                        >
                          {item.text}
                        </Text>
                        <Text style={styles.notificationsTime}>
                          {item.repeat
                            ? t("notifications.everyMin", {
                                count: item.interval ?? 1,
                              })
                            : item.time}
                        </Text>
                      </View>
                    ))}
                  </View>
                )}
                <Text style={styles.notificationsSubTitle}>
                  {t("home.tapToAddNotification")}
                </Text>
              </Pressable>
            </ScrollView>
          </View>
        </ImageBackground>
      )}
      <Modal
        visible={bannerEditVisible}
        transparent
        animationType="fade"
        onRequestClose={closeBannerEdit}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.bannerEditModalCard}>
            <Text style={styles.modalTitle}>{t("home.editBanner")}</Text>
            <View>
              <Text style={styles.bannerEditLabel}>{t("common.title")}</Text>
              <TextInput
                value={editBannerTitle}
                onChangeText={setEditBannerTitle}
                style={[
                  styles.bannerEditInput,
                  styles.bannerEditInputMultiline,
                ]}
                placeholder={t("home.bannerTitlePlaceholder")}
                placeholderTextColor="#888"
                multiline
              />
            </View>
            <View>
              <Text style={styles.bannerEditLabel}>{t("common.subtitle")}</Text>
              <TextInput
                value={editBannerSubtitle}
                onChangeText={setEditBannerSubtitle}
                style={[
                  styles.bannerEditInput,
                  styles.bannerEditInputMultiline,
                ]}
                placeholder={t("home.bannerSubtitlePlaceholder")}
                placeholderTextColor="#888"
                multiline
              />
            </View>
            <View style={styles.modalActions}>
              <Pressable
                style={styles.modalPrimaryBtn}
                onPress={saveBannerEdit}
              >
                <Text style={styles.modalPrimaryText}>{t("common.ok")}</Text>
              </Pressable>
              <Pressable
                style={styles.modalCancelBtn}
                onPress={closeBannerEdit}
              >
                <Text style={styles.modalCancelText}>{t("common.cancel")}</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
      <Modal
        visible={donateModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setDonateModalVisible(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>{t("home.donateTitle")}</Text>
            <Text style={styles.modalText}>{t("home.donateMessage")}</Text>
            <View style={styles.modalActions}>
              <Pressable style={styles.modalPrimaryBtn} onPress={goForDonate}>
                <Text style={styles.modalPrimaryText}>
                  {t("home.goForDonate")}
                </Text>
              </Pressable>
              <Pressable
                style={styles.modalCancelBtn}
                onPress={() => setDonateModalVisible(false)}
              >
                <Text style={styles.modalCancelText}>{t("common.cancel")}</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
      {isProMode ? (
        <View
          style={{
            backgroundColor: "black",
            height: 50,
            width: "100%",
            position: "absolute",
            bottom: 0,
          }}
        />
      ) : null}
    </View>
  );
}
