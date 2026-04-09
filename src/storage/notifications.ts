import AsyncStorage from "@react-native-async-storage/async-storage";

const NOTIFICATIONS_KEY = "notifications_items_v1";

export type NotificationItem = {
  id: string;
  text: string;
  time: string; // "HH:MM"
  repeat: boolean;
  interval?: number;
  enabled: boolean;
  notificationId?: string;
};

export async function getNotificationItems(): Promise<NotificationItem[]> {
  const raw = await AsyncStorage.getItem(NOTIFICATIONS_KEY);
  if (!raw) return [];

  try {
    const parsed = JSON.parse(raw) as NotificationItem[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function saveNotificationItems(items: NotificationItem[]) {
  await AsyncStorage.setItem(NOTIFICATIONS_KEY, JSON.stringify(items));
}
