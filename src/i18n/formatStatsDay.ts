import { getDateKey } from "../storage/dhikrStats";

function localeTag(lng: string): string {
  if (lng === "ru") return "ru-RU";
  if (lng === "uz") return "uz-UZ";
  return "en-US";
}

export function formatStatsDayLabel(
  dateKey: string,
  lng: string,
  todayLabel: string,
): string {
  const nowKey = getDateKey();
  const date = new Date(`${dateKey}T12:00:00`);
  const formatted = date.toLocaleDateString(localeTag(lng), {
    weekday: "long",
    month: "short",
    day: "numeric",
  });
  return dateKey === nowKey ? `${todayLabel} — ${formatted}` : formatted;
}
