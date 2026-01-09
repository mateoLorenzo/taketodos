import colors from "@/src/theme/colors";
import { TextVariants } from "@/src/types";
import { StyleSheet, Text, TextProps } from "react-native";

interface Props extends TextProps {
  variant?: TextVariants;
}

export function AppText({ variant = "body", style, ...props }: Props) {
  return <Text style={[styles[variant], style]} {...props} />;
}

const styles = StyleSheet.create({
  title: {
    fontFamily: "OpenSauceOneRegular",
    fontSize: 20,
    color: colors.text.primary,
  },
  subtitle: {
    fontFamily: "OpenSauceOneRegular",
    fontSize: 16,
    color: colors.text.secondary,
  },
  button: {
    fontFamily: "OpenSauceOneMedium",
    fontSize: 14,
    color: colors.button.primaryText,
  },
  label: {
    fontFamily: "OpenSauceOneRegular",
    fontSize: 14,
    color: colors.input.label,
  },
  body: {
    fontFamily: "OpenSauceOneRegular",
    fontSize: 12,
    color: colors.text.primary,
  },
});
