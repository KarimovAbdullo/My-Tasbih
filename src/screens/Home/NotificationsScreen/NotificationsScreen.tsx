// import { useFocusEffect } from "@react-navigation/native";
// import { useCallback, useState } from "react";
// import {
//   FlatList,
//   Switch,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   View,
// } from "react-native";
// import {
//   type NotificationItem,
//   getNotificationItems,
//   saveNotificationItems,
// } from "../../../storage/notifications";
// import { styles } from "./styles";

// const INTERVALS = [
//   { label: "1 min", value: 1 },
//   { label: "4 min", value: 4 },
//   { label: "10 min", value: 10 },
//   { label: "30 min", value: 30 },
//   { label: "1 hour", value: 60 },
// ];

// export default function NotificationsScreen() {
//   const [text, setText] = useState("");
//   const [timeText, setTimeText] = useState("08:00");
//   const [repeat, setRepeat] = useState(false);
//   const [interval, setInterval] = useState<number | null>(null);

//   const [items, setItems] = useState<NotificationItem[]>([]);

//   useFocusEffect(
//     useCallback(() => {
//       const load = async () => {
//         const stored = await getNotificationItems();
//         setItems(stored);
//       };
//       load();
//     }, []),
//   );

//   const normalizeTime = (raw: string) => {
//     const cleaned = raw.replace(/[^\d:]/g, "");
//     const [hRaw = "", mRaw = ""] = cleaned.split(":");
//     const h = Math.min(23, Math.max(0, Number(hRaw || "0")));
//     const m = Math.min(59, Math.max(0, Number(mRaw || "0")));
//     return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
//   };

//   const addItem = () => {
//     if (!text) return;

//     const normalizedTime = normalizeTime(timeText);
//     const now = new Date();
//     const [hours, minutes] = normalizedTime.split(":").map((n) => Number(n));
//     now.setHours(hours, minutes, 0, 0);

//     const newItem: NotificationItem = {
//       id: Date.now().toString(),
//       text,
//       timeISO: now.toISOString(),
//       repeat,
//       interval: repeat ? interval || 1 : undefined,
//       enabled: true,
//     };

//     setItems((prev) => {
//       const updated = [newItem, ...prev];
//       saveNotificationItems(updated).catch(() => undefined);
//       return updated;
//     });
//     setText("");
//     setRepeat(false);
//     setInterval(null);
//   };

//   const toggleItem = (id: string) => {
//     setItems((prev) =>
//       {
//         const updated = prev.map((i) =>
//           i.id === id ? { ...i, enabled: !i.enabled } : i,
//         );
//         saveNotificationItems(updated).catch(() => undefined);
//         return updated;
//       },
//     );
//   };

//   const deleteItem = (id: string) => {
//     setItems((prev) => {
//       const updated = prev.filter((i) => i.id !== id);
//       saveNotificationItems(updated).catch(() => undefined);
//       return updated;
//     });
//   };

//   const isLimit = items.length >= 10;

//   return (
//     <View style={styles.container}>
//       {/* INPUT ROW */}
//       <View style={styles.row}>
//         <TextInput
//           placeholder="Enter dhikr"
//           placeholderTextColor="#888"
//           value={text}
//           onChangeText={setText}
//           style={styles.input}
//           editable={!isLimit}
//         />
//         <TextInput
//           placeholder="HH:MM"
//           placeholderTextColor="#888"
//           value={timeText}
//           onChangeText={setTimeText}
//           style={styles.timeInput}
//           editable={!isLimit}
//         />
//       </View>

//       {/* REPEAT SWITCH */}
//       <View style={styles.switchRow}>
//         <Text style={styles.label}>Repeat</Text>
//         <Switch value={repeat} onValueChange={setRepeat} />
//       </View>

//       {/* INTERVALS */}
//       {repeat && (
//         <View style={styles.intervalRow}>
//           {INTERVALS.map((i) => (
//             <TouchableOpacity
//               key={i.value}
//               style={[
//                 styles.intervalBtn,
//                 interval === i.value && styles.activeInterval,
//               ]}
//               onPress={() => setInterval(i.value)}
//             >
//               <Text style={styles.intervalText}>{i.label}</Text>
//             </TouchableOpacity>
//           ))}
//         </View>
//       )}

//       {/* LIMIT TEXT */}
//       {isLimit && <Text style={styles.limitText}>Maximum 10 items added</Text>}

//       {/* ADD BUTTON */}
//       <TouchableOpacity
//         style={[styles.addBtn, isLimit && { opacity: 0.5 }]}
//         disabled={isLimit}
//         onPress={addItem}
//       >
//         <Text style={styles.addText}>OK</Text>
//       </TouchableOpacity>

//       {/* LIST */}
//       <FlatList
//         data={items}
//         keyExtractor={(item) => item.id}
//         renderItem={({ item }) => (
//           <View style={styles.item}>
//             <View style={{ flex: 1 }}>
//               <Text style={styles.itemText}>{item.text}</Text>
//               <Text style={styles.itemSub}>
//                 {item.repeat
//                   ? `Every ${item.interval} min`
//                   : new Date(item.timeISO).toLocaleTimeString()}
//               </Text>
//             </View>

//             <Switch
//               value={item.enabled}
//               onValueChange={() => toggleItem(item.id)}
//             />

//             <TouchableOpacity onPress={() => deleteItem(item.id)}>
//               <Text style={styles.delete}>✕</Text>
//             </TouchableOpacity>
//           </View>
//         )}
//       />
//     </View>
//   );
// }

import i18n from "@/src/i18n";
import { useFocusEffect } from "@react-navigation/native";
import * as Notifications from "expo-notifications";
import { useCallback, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  FlatList,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import {
  type NotificationItem,
  getNotificationItems,
  saveNotificationItems,
} from "../../../storage/notifications";

import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "expo-router";
import { styles } from "./styles";

const INTERVAL_META = [
  { value: 1, labelKey: "notifications.interval1" as const },
  { value: 4, labelKey: "notifications.interval4" as const },
  { value: 10, labelKey: "notifications.interval10" as const },
  { value: 30, labelKey: "notifications.interval30" as const },
  { value: 60, labelKey: "notifications.interval60" as const },
];

// ⏰ TIME → seconds
const getSecondsUntilTime = (hours: number, minutes: number) => {
  const now = new Date();

  const target = new Date();
  target.setHours(hours, minutes, 0, 0);

  if (target <= now) {
    target.setDate(target.getDate() + 1);
  }

  return Math.floor((target.getTime() - now.getTime()) / 1000);
};

export default function NotificationsScreen() {
  const { t } = useTranslation();
  const intervals = useMemo(
    () =>
      INTERVAL_META.map((row) => ({
        value: row.value,
        label: t(row.labelKey),
      })),
    [t],
  );
  const [text, setText] = useState("");
  const [timeText, setTimeText] = useState("08:00");
  const [repeat, setRepeat] = useState(false);
  const [interval, setInterval] = useState<number | null>(null);

  const [items, setItems] = useState<NotificationItem[]>([]);

  useFocusEffect(
    useCallback(() => {
      getNotificationItems().then(setItems);
    }, []),
  );

  // 🧠 TIME MASK
  const handleTimeChange = (val: string) => {
    let cleaned = val.replace(/[^\d]/g, "");

    if (cleaned.length >= 3) {
      cleaned = cleaned.slice(0, 2) + ":" + cleaned.slice(2, 4);
    }

    setTimeText(cleaned);
  };

  const normalizeTime = (raw: string) => {
    const cleaned = raw.replace(/[^\d:]/g, "");
    const [hRaw = "", mRaw = ""] = cleaned.split(":");

    const h = Math.min(23, Math.max(0, Number(hRaw || "0")));
    const m = Math.min(59, Math.max(0, Number(mRaw || "0")));

    return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
  };

  // ➕ ADD ITEM
  const addItem = async () => {
    if (!text.trim()) return;

    try {
      const normalizedTime = normalizeTime(timeText);

      if (!normalizedTime.includes(":")) return;

      const [hours, minutes] = normalizedTime.split(":").map(Number);

      let notificationId: string | undefined;

      if (repeat) {
        // 🔁 repeat interval
        notificationId = await Notifications.scheduleNotificationAsync({
          content: {
            title: `${i18n.t("notifications.reminderTitle")} 🤲`,
            body: text,
            sound: true,
          },
          trigger: {
            type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
            seconds: (interval || 1) * 60,
            repeats: true,
          },
        });
      } else {
        // ⏰ one time (ANDROID FIX)
        const seconds = getSecondsUntilTime(hours, minutes);

        notificationId = await Notifications.scheduleNotificationAsync({
          content: {
            title: `${i18n.t("notifications.reminderTitle")} 🤲`,
            body: text,
            sound: true,
          },
          trigger: {
            type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
            seconds,
            repeats: false,
          },
        });
      }

      const newItem: NotificationItem = {
        id: Date.now().toString(),
        text,
        time: normalizedTime,
        repeat,
        interval: repeat ? interval || 1 : undefined,
        enabled: true,
        notificationId,
      };

      const updated = [newItem, ...items].slice(0, 10);

      setItems(updated);
      await saveNotificationItems(updated);

      // reset
      setText("");
      setRepeat(false);
      setInterval(null);
    } catch (e) {
      console.log("ERROR:", e);
    }
  };

  // 🔁 TOGGLE
  const toggleItem = async (id: string) => {
    const updated = items.map((i) => {
      if (i.id === id) {
        if (i.enabled && i.notificationId) {
          Notifications.cancelScheduledNotificationAsync(i.notificationId);
        }
        return { ...i, enabled: !i.enabled };
      }
      return i;
    });

    setItems(updated);
    await saveNotificationItems(updated);
  };

  // ❌ DELETE
  const deleteItem = async (id: string) => {
    const item = items.find((i) => i.id === id);

    if (item?.notificationId) {
      await Notifications.cancelScheduledNotificationAsync(item.notificationId);
    }

    const updated = items.filter((i) => i.id !== id);

    setItems(updated);
    await saveNotificationItems(updated);
  };

  const isLimit = items.length >= 10;
  const navigation = useNavigation();
  return (
    <View style={styles.container}>
      {/* INPUT */}
      <TouchableOpacity
        onPress={() => navigation.goBack()}
        style={styles.backButton}
      >
        <Ionicons name="arrow-back" size={24} color="white" />
      </TouchableOpacity>
      <View style={styles.row}>
        <TextInput
          placeholder={t("notifications.enterDhikr")}
          placeholderTextColor="#888"
          value={text}
          onChangeText={setText}
          style={styles.input}
          editable={!isLimit}
        />

        <TextInput
          placeholder={t("notifications.timePlaceholder")}
          placeholderTextColor="#888"
          value={timeText}
          onChangeText={handleTimeChange}
          style={styles.timeInput}
          keyboardType="numeric"
          editable={!isLimit}
        />
      </View>

      {/* REPEAT */}
      <View style={styles.switchRow}>
        <Text style={styles.label}>{t("notifications.repeat")}</Text>
        <Switch value={repeat} onValueChange={setRepeat} />
      </View>

      {/* INTERVAL */}
      {repeat && (
        <View style={styles.intervalRow}>
          {intervals.map((i) => (
            <TouchableOpacity
              key={i.value}
              style={[
                styles.intervalBtn,
                interval === i.value && styles.activeInterval,
              ]}
              onPress={() => setInterval(i.value)}
            >
              <Text style={styles.intervalText}>{i.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}

      {isLimit && <Text style={styles.limitText}>{t("notifications.maxItems")}</Text>}

      {/* ADD BUTTON */}
      <TouchableOpacity
        style={[styles.addBtn, isLimit && { opacity: 0.5 }]}
        disabled={isLimit}
        onPress={addItem}
      >
        <Text style={styles.addText}>{t("common.ok")}</Text>
      </TouchableOpacity>

      {/* LIST */}
      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <View style={{ flex: 1 }}>
              <Text style={styles.itemText}>{item.text}</Text>
              <Text style={styles.itemSub}>
                {item.repeat
                  ? t("notifications.everyMin", { count: item.interval ?? 1 })
                  : item.time}
              </Text>
            </View>

            <Switch
              value={item.enabled}
              onValueChange={() => toggleItem(item.id)}
            />

            <TouchableOpacity onPress={() => deleteItem(item.id)}>
              <Text style={styles.delete}>✕</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}
