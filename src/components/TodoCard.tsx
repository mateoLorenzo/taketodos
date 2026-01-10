import colors from "@/src/theme/colors";
import { Text } from "@/src/ui";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Pressable, StyleSheet } from "react-native";

interface TodoCardProps {
  title: string;
  isCompleted?: boolean;
  onPress?: () => void;
  onToggleComplete?: () => void;
}

export const TodoCard = ({
  title,
  isCompleted = false,
  onPress,
  onToggleComplete,
}: TodoCardProps) => {
  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
      onPress={onPress}
    >
      <Pressable
        style={[styles.checkbox, isCompleted && styles.checkboxCompleted]}
        onPress={onToggleComplete}
        hitSlop={8}
      >
        {isCompleted && (
          <Ionicons name="checkmark" size={16} color={colors.checkbox.check} />
        )}
      </Pressable>

      <Text style={[styles.title, isCompleted && styles.titleCompleted]}>
        {title}
      </Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.background.main,
    borderRadius: 10,
    padding: 20,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: colors.input.unfocusBorder,
  },
  cardPressed: {
    opacity: 0.7,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.checkbox.border,
    justifyContent: "center",
    alignItems: "center",
  },
  checkboxCompleted: {
    borderColor: colors.checkbox.background,
    backgroundColor: colors.checkbox.background,
  },
  checkboxInner: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.checkbox.check,
  },
  title: {
    flex: 1,
    fontSize: 14,
    color: colors.text.primary,
  },
  titleCompleted: {
    textDecorationLine: "line-through",
    color: colors.text.secondary,
  },
});
