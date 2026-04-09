import { StyleSheet, Text, View } from "react-native";
import DigitSpinner from "../DigitSpinner";

type Props = {
  value: number;
  fontSize?: number;
};

const format = (num: number) =>
  num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");

export default function AnimatedNumber({ value, fontSize = 48 }: Props) {
  const formatted = format(value);

  return (
    <View style={styles.row}>
      {formatted.split("").map((char, index) => {
        if (char === " ") {
          return (
            <Text key={index} style={[styles.space, { fontSize }]}>
              {" "}
            </Text>
          );
        }

        return <DigitSpinner key={index} digit={char} fontSize={fontSize} />;
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  space: {
    fontWeight: "900",
  },
});
