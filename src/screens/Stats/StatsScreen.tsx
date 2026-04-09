import { formatStatsDayLabel } from "@/src/i18n/formatStatsDay";
import { showInterstitialAd } from "@/src/services/interstitialAds";
import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect } from "@react-navigation/native";
import { StatusBar } from "expo-status-bar";
import { useCallback, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import {
  getDhikrStatsGroups,
  type StatsGroup,
  type StatsRow,
} from "../../storage/dhikrStats";

function StatsItem({ item }: { item: StatsRow }) {
  return (
    <View style={styles.itemCard}>
      <View style={styles.itemLeft}>
        <View style={[styles.iconBubble, { backgroundColor: item.color }]}>
          <Ionicons name="moon" size={8} color="#FFFFFF" />
        </View>
        <Text style={styles.itemTitle}>{item.title}</Text>
      </View>
      <View style={styles.itemRight}>
        <Text style={styles.itemCount}>{item.count}</Text>
      </View>
    </View>
  );
}

export default function StatsScreen() {
  const { t, i18n } = useTranslation();
  const [statsData, setStatsData] = useState<StatsGroup[]>([]);

  useFocusEffect(
    useCallback(() => {
      let mounted = true;

      const loadStats = async () => {
        const groups = await getDhikrStatsGroups();
        if (mounted) {
          setStatsData(groups);
        }
      };

      loadStats();
      showInterstitialAd().catch(() => undefined);

      return () => {
        mounted = false;
      };
    }, []),
  );

  return (
    <View style={styles.container}>
      <ImageBackground
        source={require("@/src/assets/images/background.png")}
        style={styles.backgroundImage}
      >
        <StatusBar style="light" />
        <View style={styles.overlay}>
          <ScrollView
            contentContainerStyle={styles.content}
            showsVerticalScrollIndicator={false}
          >
            <Text style={styles.header}>{t("stats.header")}</Text>
            {statsData.length === 0 ? (
              <View style={styles.emptyWrap}>
                <Text style={styles.emptyText}>{t("stats.empty1")}</Text>
                <Text style={styles.emptyText}>{t("stats.empty2")}</Text>
              </View>
            ) : (
              statsData.map((group) => (
                <View key={group.id} style={styles.groupWrap}>
                  <Text style={styles.groupTitle}>
                    {formatStatsDayLabel(group.id, i18n.language, t("stats.today"))}
                  </Text>
                  <View style={styles.groupList}>
                    {group.rows.map((row) => (
                      <StatsItem key={row.id} item={row} />
                    ))}
                  </View>
                </View>
              ))
            )}
          </ScrollView>
        </View>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#030C24",
  },
  backgroundImage: {
    flex: 1,
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(1, 9, 30, 0.58)",
  },
  content: {
    paddingTop: 64,
    paddingHorizontal: 18,
    paddingBottom: 160,
    gap: 18,
  },
  header: {
    color: "#FFFFFF",
    fontSize: 30,
    fontWeight: "700",
    textAlign: "center",
  },
  groupWrap: {
    gap: 10,
  },
  groupTitle: {
    color: "#FFFFFF",
    fontSize: 28,
    fontWeight: "700",
  },
  groupList: {
    gap: 8,
  },
  emptyWrap: {
    paddingVertical: 20,
    alignItems: "center",
    gap: 8,
  },
  emptyText: {
    color: "rgba(255,255,255,0.8)",
    fontSize: 16,
    textAlign: "center",
  },
  itemCard: {
    minHeight: 28,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.2)",
    backgroundColor: "rgba(9, 23, 58, 0.62)",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 12,
  },
  itemLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    flexShrink: 1,
  },
  iconBubble: {
    width: 18,
    height: 18,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.38)",
  },
  itemTitle: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "600",
  },
  itemRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  itemCount: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
  },
});
