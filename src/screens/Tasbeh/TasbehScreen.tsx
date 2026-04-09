// import AnimatedNumber from "@/src/componetns/Animation/AnimatedNumber";
// import { Ionicons } from "@expo/vector-icons";
// import AsyncStorage from "@react-native-async-storage/async-storage";
// import { useEffect, useRef, useState } from "react";
// import {
//   Animated,
//   Modal,
//   Pressable,
//   ScrollView,
//   Switch,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   Vibration,
//   View,
// } from "react-native";
// import { SafeAreaView } from "react-native-safe-area-context";
// import { styles } from "./styles";

// type TasbehItem = {
//   text: string;
//   count: number;
//   signalEnabled: boolean;
//   signalEvery?: number;
// };

// const STORAGE_KEY = "tasbeh_items";

// export default function TasbehScreen() {
//   const [modalVisible, setModalVisible] = useState(true);
//   const [vibrateOn, setVibrateOn] = useState(false);

//   const [text, setText] = useState("");
//   const [count, setCount] = useState("");
//   const [signalEnabled, setSignalEnabled] = useState(false);
//   const [signalEvery, setSignalEvery] = useState("");

//   const [items, setItems] = useState<TasbehItem[]>([]);
//   const [activeItem, setActiveItem] = useState<TasbehItem | null>(null);

//   const [currentCount, setCurrentCount] = useState(0);

//   const animatedValue = useRef(new Animated.Value(0)).current;

//   useEffect(() => {
//     loadItems();
//   }, []);

//   const loadItems = async () => {
//     const data = await AsyncStorage.getItem(STORAGE_KEY);
//     if (data) setItems(JSON.parse(data));
//   };

//   const saveItems = async (newItems: TasbehItem[]) => {
//     await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newItems));
//   };

//   const handleStart = async () => {
//     const newItem: TasbehItem = {
//       text,
//       count: Number(count),
//       signalEnabled,
//       signalEvery: signalEnabled ? Number(signalEvery) : undefined,
//     };

//     let updated = [newItem, ...items];
//     if (updated.length > 10) updated = updated.slice(0, 10);

//     setItems(updated);
//     await saveItems(updated);

//     setActiveItem(newItem);
//     setModalVisible(false);
//     resetForm();
//   };

//   const resetForm = () => {
//     setText("");
//     setCount("");
//     setSignalEnabled(false);
//     setSignalEvery("");
//   };

//   const handleSelectItem = (item: TasbehItem) => {
//     setActiveItem(item);
//     setModalVisible(false);
//   };

//   const animateNumber = () => {
//     animatedValue.setValue(50);
//     Animated.timing(animatedValue, {
//       toValue: 0,
//       duration: 200,
//       useNativeDriver: true,
//     }).start();
//   };

//   const handleTap = () => {
//     if (!activeItem) return;

//     setCurrentCount((prev) => {
//       const next = prev + 1;

//       animateNumber();

//       if (vibrateOn) {
//         Vibration.vibrate(50); // qisqa vibrate
//       }

//       return next;
//     });
//   };

//   const translateY = animatedValue.interpolate({
//     inputRange: [0, 50],
//     outputRange: [0, 50],
//   });

//   return (
//     <View style={styles.container}>
//       {/* MODAL */}
//       <Modal visible={modalVisible} animationType="slide">
//         <View style={styles.modalContainer}>
//           <ScrollView contentContainerStyle={styles.scroll}>
//             <Text style={styles.label}>Enter Dhikr</Text>
//             <TextInput
//               value={text}
//               onChangeText={setText}
//               style={styles.input}
//               placeholder="e.g. SubhanAllah"
//               placeholderTextColor="#888"
//             />

//             <Text style={styles.label}>Enter Count</Text>
//             <TextInput
//               value={count}
//               onChangeText={setCount}
//               style={styles.input}
//               keyboardType="numeric"
//               placeholder="e.g. 100"
//               placeholderTextColor="#888"
//             />

//             <View style={styles.switchRow}>
//               <Text style={styles.label}>Enable Signal</Text>
//               <Switch value={signalEnabled} onValueChange={setSignalEnabled} />
//             </View>

//             {signalEnabled && (
//               <>
//                 <Text style={styles.label}>Signal every (count)</Text>
//                 <TextInput
//                   value={signalEvery}
//                   onChangeText={setSignalEvery}
//                   style={styles.input}
//                   keyboardType="numeric"
//                 />
//               </>
//             )}

//             <Text style={styles.subTitle}>Last 10 entries</Text>

//             {items.map((item, index) => (
//               <TouchableOpacity
//                 key={index}
//                 style={styles.item}
//                 onPress={() => handleSelectItem(item)}
//               >
//                 <Text style={styles.itemText}>
//                   {item.text} ({item.count}) {item.signalEnabled ? "🔔" : ""}
//                 </Text>
//               </TouchableOpacity>
//             ))}

//             <TouchableOpacity style={styles.button} onPress={handleStart}>
//               <Text style={styles.buttonText}>Start</Text>
//             </TouchableOpacity>
//           </ScrollView>
//         </View>
//       </Modal>

//       {activeItem && (
//         <SafeAreaView style={{ flex: 1 }}>
//           {/* TOP BAR */}
//           <View style={styles.topBar}>
//             <TouchableOpacity style={styles.editBtn}>
//               <Ionicons name="pencil" size={16} color="#FFFFFF" />
//               <Text style={styles.clearText}>Confirm</Text>
//             </TouchableOpacity>

//             <TouchableOpacity
//               onPress={() => setVibrateOn((prev) => !prev)}
//               style={styles.vibrateBtn}
//             >
//               <Ionicons
//                 name={vibrateOn ? "phone-portrait" : "phone-portrait-outline"}
//                 size={18}
//                 color={vibrateOn ? "#00BFA6" : "#FFFFFF"}
//               />
//             </TouchableOpacity>

//             <TouchableOpacity
//               onPress={() => setCurrentCount(0)}
//               style={styles.clearBtn}
//             >
//               <Text style={styles.clearText}>Clear</Text>
//             </TouchableOpacity>
//           </View>

//           {/* COUNTER AREA */}
//           <Pressable style={styles.main} onPress={handleTap}>
//             <Text style={styles.title}>{activeItem.text}</Text>

//             <AnimatedNumber value={currentCount} fontSize={120} />

//             <Text style={styles.target}>/ {activeItem.count}</Text>
//           </Pressable>
//         </SafeAreaView>
//       )}
//     </View>
//   );
// }

import AnimatedNumber from "@/src/componetns/Animation/AnimatedNumber";
import { useTabBarVisibility } from "@/src/contexts/TabBarVisibilityContext";
import { showInterstitialAd } from "@/src/services/interstitialAds";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect } from "@react-navigation/native";
import { useTranslation } from "react-i18next";
import { Audio } from "expo-av";
import * as Haptics from "expo-haptics";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  Animated,
  Modal,
  Pressable,
  ScrollView,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  Vibration,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { getAppSettings } from "../../storage/appSettings";
import { addDhikrPress } from "../../storage/dhikrStats";
import { styles } from "./styles";

type TasbehItem = {
  text: string;
  count: number;
};

const STORAGE_KEY = "tasbeh_items";

export default function TasbehScreen() {
  const { t } = useTranslation();
  const [modalVisible, setModalVisible] = useState(true);
  const [vibrateOn, setVibrateOn] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const [hideMode, setHideMode] = useState(false);
  const [soundConfigVisible, setSoundConfigVisible] = useState(false);
  const [signalModeSetCount, setSignalModeSetCount] = useState(false);
  const [signalSetCount, setSignalSetCount] = useState("");

  const [text, setText] = useState("");
  const [count, setCount] = useState("");

  const [items, setItems] = useState<TasbehItem[]>([]);
  const [activeItem, setActiveItem] = useState<TasbehItem | null>(null);

  const [currentCount, setCurrentCount] = useState(0);

  const animatedValue = useRef(new Animated.Value(0)).current;
  const tapSoundRef = useRef<Audio.Sound | null>(null);
  const signalSoundRef = useRef<Audio.Sound | null>(null);

  useEffect(() => {
    loadItems();
    loadSound();
  }, []);

  useFocusEffect(
    useCallback(() => {
      const syncSettings = async () => {
        const settings = await getAppSettings();
        setVibrateOn(settings.vibrationEnabled);
      };

      syncSettings();
    }, []),
  );

  const loadSound = async () => {
    const { sound: tapSound } = await Audio.Sound.createAsync(
      require("../../../assets/short1.mp3"),
    );
    const { sound: signalSound } = await Audio.Sound.createAsync(
      require("../../../assets/short1.mp3"),
    );
    tapSoundRef.current = tapSound;
    signalSoundRef.current = signalSound;
  };

  const playTapSound = async () => {
    if (!soundOn) return;
    await tapSoundRef.current?.replayAsync();
  };

  const triggerSignal = async () => {
    await signalSoundRef.current?.replayAsync();

    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  };

  useEffect(() => {
    return () => {
      tapSoundRef.current?.unloadAsync().catch(() => undefined);
      signalSoundRef.current?.unloadAsync().catch(() => undefined);
    };
  }, []);

  const loadItems = async () => {
    const data = await AsyncStorage.getItem(STORAGE_KEY);
    if (data) setItems(JSON.parse(data));
  };

  const saveItems = async (newItems: TasbehItem[]) => {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newItems));
  };

  const parsedCount = Number(count);
  const parsedSignalSetCount = Number(signalSetCount);
  const isStartDisabled = useMemo(() => {
    const textValid = text.trim().length > 0;
    const countValid = Number.isFinite(parsedCount) && parsedCount > 0;

    return !(textValid && countValid);
  }, [parsedCount, text]);

  const handleStart = async () => {
    if (isStartDisabled) return;

    const newItem: TasbehItem = {
      text: text.trim(),
      count: parsedCount,
    };

    let updated = [newItem, ...items];
    if (updated.length > 10) updated = updated.slice(0, 10);

    setItems(updated);
    await saveItems(updated);

    setActiveItem(newItem);
    setCurrentCount(0);
    setModalVisible(false);
    resetForm();
  };

  const resetForm = () => {
    setText("");
    setCount("");
  };

  const handleSelectItem = (item: TasbehItem) => {
    setActiveItem(item);
    setCurrentCount(0);
    setModalVisible(false);
  };

  const handleRemoveItem = async (indexToRemove: number) => {
    const updated = items.filter((_, index) => index !== indexToRemove);
    setItems(updated);
    await saveItems(updated);
  };

  const animateNumber = () => {
    animatedValue.setValue(50);
    Animated.timing(animatedValue, {
      toValue: 0,
      duration: 200,
      useNativeDriver: true,
    }).start();
  };

  const handleTap = () => {
    if (!activeItem) return;

    setCurrentCount((prev) => {
      const next = prev + 1;

      animateNumber();

      // 🔹 normal vibrate
      if (vibrateOn) {
        Vibration.vibrate(50);
      }

      if (soundOn) {
        if (!signalModeSetCount) {
          playTapSound().catch(() => undefined);
        } else if (
          Number.isFinite(parsedSignalSetCount) &&
          parsedSignalSetCount > 0 &&
          next % parsedSignalSetCount === 0
        ) {
          triggerSignal();
        }
      }

      addDhikrPress(activeItem.text).catch(() => undefined);

      return next;
    });
  };

  const handleConfirm = () => {
    setModalVisible(true);
  };

  const handleClose = () => {
    setModalVisible(false);
  };

  const handleClearCount = () => {
    setCurrentCount(0);
    showInterstitialAd().catch(() => undefined);
  };
  const { setTasbehTabHidden } = useTabBarVisibility();

  useEffect(() => {
    setTasbehTabHidden(hideMode);
    return () => {
      setTasbehTabHidden(false);
    };
  }, [hideMode, setTasbehTabHidden]);

  return (
    <View style={styles.container}>
      {/* MODAL */}
      <Modal visible={modalVisible} animationType="slide">
        <View style={styles.modalContainer}>
          {activeItem?.text ? (
            <TouchableOpacity style={styles.closeBtn} onPress={handleClose}>
              <Ionicons name="close" size={24} color="#FFFFFF" />
            </TouchableOpacity>
          ) : null}
          <ScrollView
            contentContainerStyle={styles.scroll}
            showsVerticalScrollIndicator={false}
          >
            <Text style={styles.label}>{t("tasbeh.enterDhikr")}</Text>
            <TextInput
              value={text}
              onChangeText={setText}
              style={styles.input}
              placeholder={t("tasbeh.dhikrPlaceholder")}
              placeholderTextColor="#888"
            />

            <Text style={styles.label}>{t("tasbeh.enterCount")}</Text>
            <TextInput
              value={count}
              onChangeText={setCount}
              style={styles.input}
              keyboardType="numeric"
              placeholder={t("tasbeh.countPlaceholder")}
              placeholderTextColor="#888"
            />

            <Text style={styles.subTitle}>{t("tasbeh.last10")}</Text>

            {items.map((item, index) => (
              <View key={index} style={styles.itemRow}>
                <TouchableOpacity
                  style={styles.itemSelectBtn}
                  onPress={() => handleSelectItem(item)}
                >
                  <Text style={styles.itemText}>
                    {item.text} ({item.count})
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.itemRemoveBtn}
                  onPress={() => handleRemoveItem(index)}
                >
                  <Ionicons name="trash-outline" size={18} color="#FF7B7B" />
                </TouchableOpacity>
              </View>
            ))}

            <TouchableOpacity
              style={[styles.button, isStartDisabled && styles.buttonDisabled]}
              onPress={handleStart}
              disabled={isStartDisabled}
            >
              <Text style={styles.buttonText}>{t("tasbeh.start")}</Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
      </Modal>

      {/* MAIN */}
      {activeItem && (
        <SafeAreaView style={{ flex: 1 }}>
          <View style={styles.topBar}>
            {hideMode ? null : (
              <TouchableOpacity style={styles.editBtn} onPress={handleConfirm}>
                <Ionicons name="pencil" size={16} color="#FFFFFF" />
                <Text style={styles.clearText}>{t("tasbeh.confirm")}</Text>
              </TouchableOpacity>
            )}
            {hideMode ? null : (
              <TouchableOpacity
                onPress={() => setVibrateOn((prev) => !prev)}
                style={styles.vibrateBtn}
              >
                <Ionicons
                  name={vibrateOn ? "phone-portrait" : "phone-portrait-outline"}
                  size={18}
                  color={vibrateOn ? "#00BFA6" : "#FFFFFF"}
                />
                <Text style={styles.clearText}>{t("tasbeh.vibrate")}</Text>
              </TouchableOpacity>
            )}
            {hideMode ? null : (
              <TouchableOpacity
                onPress={() => setSoundConfigVisible(true)}
                style={styles.vibrateBtn}
              >
                <Ionicons
                  name={soundOn ? "volume-high" : "volume-mute"}
                  size={18}
                  color={soundOn ? "#00BFA6" : "#FFFFFF"}
                />
                <Text style={styles.clearText}>{t("tasbeh.sound")}</Text>
              </TouchableOpacity>
            )}

            <TouchableOpacity
              onPress={() => setHideMode((prev) => !prev)}
              style={styles.vibrateBtn}
            >
              <Ionicons
                name={hideMode ? "eye-off" : "eye"}
                size={18}
                color={hideMode ? "#00BFA6" : "#FFFFFF"}
              />
            </TouchableOpacity>

            {hideMode ? null : (
              <TouchableOpacity
                onPress={handleClearCount}
                style={styles.clearBtn}
              >
                <Text style={styles.clearText}>{t("tasbeh.clear")}</Text>
              </TouchableOpacity>
            )}
          </View>

          <Pressable style={styles.main} onPress={handleTap}>
            <Text style={styles.title}>{activeItem.text}</Text>

            <AnimatedNumber value={currentCount} fontSize={120} />

            <Text style={styles.target}>/ {activeItem.count}</Text>
          </Pressable>

          {hideMode && (
            <Pressable
              style={styles.hideOverlay}
              onPress={handleTap} // 🔥 counter ishlaydi
            />
          )}
        </SafeAreaView>
      )}
      <Modal
        visible={soundConfigVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setSoundConfigVisible(false)}
      >
        <View style={styles.centerModalBackdrop}>
          <View style={styles.centerModalCard}>
            <Text style={styles.centerModalTitle}>{t("tasbeh.sound")}</Text>
            <View style={styles.switchRow}>
              <Text style={styles.label}>Sound ON</Text>
              <Switch
                value={soundOn}
                onValueChange={(value) => {
                  setSoundOn(value);
                  setSignalModeSetCount(false);
                  setSignalSetCount("");
                }}
              />
            </View>
            {soundOn ? (
              <>
                <View style={styles.switchRow}>
                  <Text style={styles.label}>
                    {signalModeSetCount ? "Set count" : "Any count"}
                  </Text>
                  <Switch
                    value={signalModeSetCount}
                    onValueChange={(value) => {
                      setSignalModeSetCount(value);
                      if (!value) {
                        setSignalSetCount("");
                      }
                    }}
                  />
                </View>
                {signalModeSetCount ? (
                  <TextInput
                    value={signalSetCount}
                    onChangeText={setSignalSetCount}
                    style={[styles.input, styles.signalCountInput]}
                    keyboardType="numeric"
                    placeholder="10"
                    placeholderTextColor="#888"
                  />
                ) : null}
              </>
            ) : null}
            <TouchableOpacity
              style={styles.button}
              onPress={() => setSoundConfigVisible(false)}
            >
              <Text style={styles.buttonText}>{t("common.ok")}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}
