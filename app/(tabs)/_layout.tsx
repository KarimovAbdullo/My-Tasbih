import {
  TabBarVisibilityProvider,
  useTabBarVisibility,
} from "@/src/contexts/TabBarVisibilityContext";
import { Ionicons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";
import type { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import { Tabs } from "expo-router";
import { useEffect } from "react";
import {
  Dimensions,
  StyleSheet,
  type StyleProp,
  Text,
  TouchableOpacity,
  View,
  type ViewStyle,
} from "react-native";
import Animated, {
  Extrapolation,
  interpolate,
  useAnimatedProps,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";
import Svg, { Path } from "react-native-svg";

const AnimatedPath = Animated.createAnimatedComponent(Path);
const { width: SCREEN_WIDTH } = Dimensions.get("window");

const TAB_BAR_HEIGHT = 74;
const CIRCLE_SIZE = 50;
const WAVE_HEIGHT = 22;
const TAB_BAR_PADDING = 10;

const TAB_CONFIG = [
  {
    route: "index",
    labelKey: "tabs.home",
    icon: "home-outline",
    activeIcon: "home",
  },
  {
    route: "tasbeh",
    labelKey: "tabs.tasbeh",
    icon: "sync-outline",
    activeIcon: "sync",
  },
  {
    route: "stats",
    labelKey: "tabs.stats",
    icon: "stats-chart-outline",
    activeIcon: "stats-chart",
  },
  {
    route: "profile",
    labelKey: "tabs.profile",
    icon: "person-outline",
    activeIcon: "person",
  },
] as const;

function CustomTabBar({ state, descriptors, navigation }: BottomTabBarProps) {
  const { t } = useTranslation();
  const { tabBarHidden } = useTabBarVisibility();

  const focusedRouteKey = state.routes[state.index]?.key;
  const focusedOptions = focusedRouteKey
    ? descriptors[focusedRouteKey]?.options
    : undefined;
  const tabBarStyle = StyleSheet.flatten(
    focusedOptions?.tabBarStyle as StyleProp<ViewStyle>,
  );
  const shouldHideTabBar = tabBarStyle?.display === "none";

  const visibleRoutes = state.routes;
  const translateX = useSharedValue(0);
  const activeIndex = Math.max(
    0,
    visibleRoutes.findIndex(
      (route) => route.key === state.routes[state.index]?.key,
    ),
  );
  const tabCount = Math.max(visibleRoutes.length, 1);
  const circleRadius = CIRCLE_SIZE / 2;

  useEffect(() => {
    const tabBarContentWidth = SCREEN_WIDTH - TAB_BAR_PADDING * 2;
    const tabWidth = tabBarContentWidth / tabCount;
    const tabCenterX = TAB_BAR_PADDING + activeIndex * tabWidth + tabWidth / 2;
    const targetX = tabCenterX - circleRadius;

    const minX = 0;
    const maxX = SCREEN_WIDTH - CIRCLE_SIZE;
    translateX.value = withSpring(Math.max(minX, Math.min(maxX, targetX)), {
      damping: 20,
      stiffness: 150,
    });
  }, [activeIndex, circleRadius, tabCount, translateX]);

  const pathProps = useAnimatedProps(() => {
    const centerX = translateX.value + circleRadius;
    const radius = circleRadius + 6;
    const leftStart = Math.max(0, centerX - radius - 24);
    const rightEnd = Math.min(SCREEN_WIDTH, centerX + radius + 24);
    const leftCurveStart = centerX - radius - 12;
    const leftCurveEnd = centerX - radius;
    const rightCurveStart = centerX + radius;
    const rightCurveEnd = centerX + radius + 12;

    return {
      d: `
        M 0 ${WAVE_HEIGHT}
        L ${leftStart} ${WAVE_HEIGHT}
        Q ${leftCurveStart} ${WAVE_HEIGHT} ${leftCurveEnd} ${WAVE_HEIGHT + 16}
        Q ${centerX} ${WAVE_HEIGHT + 40} ${rightCurveStart} ${WAVE_HEIGHT + 16}
        Q ${rightCurveEnd} ${WAVE_HEIGHT} ${rightEnd} ${WAVE_HEIGHT}
        L ${SCREEN_WIDTH} ${WAVE_HEIGHT}
        L ${SCREEN_WIDTH} ${TAB_BAR_HEIGHT + WAVE_HEIGHT}
        L 0 ${TAB_BAR_HEIGHT + WAVE_HEIGHT}
        Z
      `,
    };
  });

  const circleStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  if (tabBarHidden || shouldHideTabBar) {
    return null;
  }

  return (
    <View style={styles.container}>
      <View style={styles.waveContainer}>
        <Svg
          width={SCREEN_WIDTH}
          height={TAB_BAR_HEIGHT + WAVE_HEIGHT}
          style={styles.svg}
        >
          <AnimatedPath animatedProps={pathProps} fill="black" />
        </Svg>
      </View>
      <View style={styles.tabBar}>
        <Animated.View style={[styles.circle, circleStyle]}>
          <Ionicons
            name={
              (TAB_CONFIG[activeIndex]?.activeIcon ??
                "ellipse") as keyof typeof Ionicons.glyphMap
            }
            size={20}
            color="#FFFFFF"
          />
        </Animated.View>
        {visibleRoutes.map((route, index) => {
          const isFocused = activeIndex === index;
          const tab =
            TAB_CONFIG.find((item) => item.route === route.name) ??
            TAB_CONFIG[index]!;
          const iconName = isFocused ? tab?.activeIcon : tab?.icon;
          const distance = Math.abs(activeIndex - index);
          const iconOpacity = interpolate(
            distance,
            [0, 1, 2],
            [0, 0.65, 1],
            Extrapolation.CLAMP,
          );
          const iconScale = interpolate(
            distance,
            [0, 1, 2],
            [0.7, 0.85, 1],
            Extrapolation.CLAMP,
          );

          const onPress = () => {
            const event = navigation.emit({
              type: "tabPress",
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name, route.params);
            }
          };

          return (
            <TouchableOpacity
              key={route.key}
              onPress={onPress}
              style={styles.tabItem}
              activeOpacity={0.85}
            >
              {!isFocused ? (
                <Animated.View
                  style={{
                    opacity: iconOpacity,
                    transform: [{ scale: iconScale }],
                  }}
                >
                  <Ionicons
                    name={
                      (iconName ??
                        "ellipse-outline") as keyof typeof Ionicons.glyphMap
                    }
                    size={20}
                    color="#9AA0A8"
                  />
                </Animated.View>
              ) : (
                <View style={styles.iconPlaceholder} />
              )}
              {!isFocused ? (
                <Text style={styles.tabLabel}>{t(tab.labelKey)}</Text>
              ) : null}
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

export default function TabLayout() {
  return (
    <TabBarVisibilityProvider>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarShowLabel: false,
        }}
        tabBar={(props) => <CustomTabBar {...props} />}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: "Home",
          }}
        />
        <Tabs.Screen
          name="tasbeh"
          options={{
            title: "Tasbeh",
          }}
        />
        <Tabs.Screen
          name="stats"
          options={{
            title: "Stats",
          }}
        />
        <Tabs.Screen
          name="profile"
          options={{
            title: "Profile",
          }}
        />
      </Tabs>
    </TabBarVisibilityProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "transparent",
  },
  waveContainer: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    height: TAB_BAR_HEIGHT + WAVE_HEIGHT,
  },
  svg: {
    position: "absolute",
  },
  tabBar: {
    flexDirection: "row",
    height: TAB_BAR_HEIGHT,
    alignItems: "center",
    justifyContent: "space-around",
    paddingHorizontal: TAB_BAR_PADDING,
    paddingTop: 12,
    paddingBottom: 20,
    marginTop: WAVE_HEIGHT,
    overflow: "visible",
  },
  tabItem: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 4,
  },
  circle: {
    position: "absolute",
    width: CIRCLE_SIZE,
    height: CIRCLE_SIZE,
    borderRadius: CIRCLE_SIZE / 2,
    top: -CIRCLE_SIZE / 4 - WAVE_HEIGHT + 12,
    left: 0,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#00BFA6",
    shadowColor: "#8462E1",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
    elevation: 8,
    zIndex: 10,
  },
  iconPlaceholder: {
    width: CIRCLE_SIZE,
    height: CIRCLE_SIZE,
  },
  tabLabel: {
    fontSize: 12,
    color: "#999999",
    fontWeight: "500",
  },
  tabLabelActive: {
    color: "#FFFFFF",
    fontWeight: "600",
  },
});
