import { useEffect } from "react";
import { StyleSheet, Text, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";

const DIGITS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];

type Props = {
  digit: string;
  fontSize: number;
};

export default function DigitSpinner({ digit, fontSize }: Props) {
  const translateY = useSharedValue(0);

  const height = fontSize * 1.2;

  useEffect(() => {
    const index = DIGITS.indexOf(digit);

    translateY.value = withTiming(-index * height, {
      duration: 300,
    });
  }, [digit]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  return (
    <View style={[styles.container, { height }]}>
      <Animated.View style={animatedStyle}>
        {DIGITS.map((d) => (
          <Text
            key={d}
            style={[
              styles.digit,
              {
                fontSize,
                height,
                lineHeight: height,
              },
            ]}
          >
            {d}
          </Text>
        ))}
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    overflow: "hidden",
  },
  digit: {
    textAlign: "center",
    fontWeight: "900",
    color: "#FFF",
  },
});
