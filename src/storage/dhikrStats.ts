import AsyncStorage from "@react-native-async-storage/async-storage";

const DHIKR_STATS_KEY = "dhikr_stats_v1";
export const TASBEH_ITEMS_KEY = "tasbeh_items";
let writeQueue: Promise<void> = Promise.resolve();

type DayStats = Record<string, number>;
type DhikrStatsStore = Record<string, DayStats>;

export type StatsRow = {
  id: string;
  title: string;
  count: number;
  color: string;
};

export type StatsGroup = {
  id: string;
  dayLabel: string;
  rows: StatsRow[];
};

const COLORS = ["#2CA9FF", "#27C070", "#FF8A3D", "#A65CFF", "#F4C045", "#ED4A7A", "#00BFA6"];

export function getDateKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function getColorFromText(text: string) {
  let hash = 0;
  for (let i = 0; i < text.length; i += 1) {
    hash = (hash << 5) - hash + text.charCodeAt(i);
    hash |= 0;
  }
  return COLORS[Math.abs(hash) % COLORS.length];
}

function normalizeTitle(text: string) {
  return text.trim();
}

async function getStore(): Promise<DhikrStatsStore> {
  const raw = await AsyncStorage.getItem(DHIKR_STATS_KEY);
  if (!raw) return {};

  try {
    const parsed = JSON.parse(raw) as DhikrStatsStore;
    return parsed ?? {};
  } catch {
    return {};
  }
}

export async function addDhikrPress(text: string, amount = 1) {
  const title = normalizeTitle(text);
  if (!title || amount <= 0) return;

  writeQueue = writeQueue.then(async () => {
    const store = await getStore();
    const dateKey = getDateKey();
    const dayStats = store[dateKey] ?? {};
    dayStats[title] = (dayStats[title] ?? 0) + amount;
    store[dateKey] = dayStats;
    await AsyncStorage.setItem(DHIKR_STATS_KEY, JSON.stringify(store));
  });

  await writeQueue;
}

export async function getDhikrStatsGroups(): Promise<StatsGroup[]> {
  const store = await getStore();
  const dateKeys = Object.keys(store).sort((a, b) => b.localeCompare(a));

  return dateKeys.map((dateKey) => {
    const rows = Object.entries(store[dateKey] ?? {})
      .map(([title, count]) => ({
        id: `${dateKey}-${title}`,
        title,
        count,
        color: getColorFromText(title),
      }))
      .sort((a, b) => b.count - a.count);

    return {
      id: dateKey,
      dayLabel: formatDayLabel(dateKey),
      rows,
    };
  });
}

function formatDayLabel(dateKey: string) {
  const nowKey = getDateKey();
  const date = new Date(`${dateKey}T00:00:00`);
  const formatted = date.toLocaleDateString("en-US", {
    weekday: "long",
    month: "short",
    day: "numeric",
  });

  if (dateKey === nowKey) {
    return `Today - ${formatted}`;
  }

  return formatted;
}

export async function clearAllHistory() {
  await AsyncStorage.multiRemove([DHIKR_STATS_KEY, TASBEH_ITEMS_KEY]);
}
