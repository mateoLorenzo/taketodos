import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  View,
  ViewStyle,
} from "react-native";

interface InputProps extends TextInputProps {
  label: string;
  error?: string;
  containerStyle?: ViewStyle;
  isPassword?: boolean;
}

export const Input = ({
  label,
  error,
  containerStyle,
  isPassword = false,
  secureTextEntry,
  ...textInputProps
}: InputProps) => {
  const [isFocused, setIsFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const actualSecureTextEntry = isPassword ? !showPassword : secureTextEntry;

  const eyeButton = (
    <Pressable
      onPress={() => setShowPassword(!showPassword)}
      hitSlop={8}
      accessibilityLabel={showPassword ? "Hide password" : "Show password"}
    >
      <Ionicons
        name={showPassword ? "eye-outline" : "eye-off-outline"}
        size={22}
        color="#666"
      />
    </Pressable>
  );

  return (
    <View style={[styles.container, containerStyle]}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.inputContainer}>
        <TextInput
          style={[
            styles.input,
            isFocused && styles.inputFocused,
            error && styles.inputError,
            isPassword ? styles.inputWithRightElement : null,
          ]}
          placeholderTextColor="#999"
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          secureTextEntry={actualSecureTextEntry}
          {...textInputProps}
        />
        {isPassword && (
          <View style={styles.rightElementContainer}>{eyeButton}</View>
        )}
      </View>
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },
  label: {
    fontSize: 17,
    fontWeight: "400",
    color: "#000",
    marginBottom: 8,
  },
  inputContainer: {
    position: "relative",
  },
  input: {
    height: 56,
    borderRadius: 16,
    backgroundColor: "#f5f5f5",
    paddingHorizontal: 20,
    fontSize: 16,
    color: "#000",
    borderWidth: 1,
    borderColor: "#C8C8C8",
  },
  inputWithRightElement: {
    paddingRight: 52,
  },
  inputFocused: {
    borderColor: "#000",
  },
  inputError: {
    borderColor: "#ff3b30",
  },
  rightElementContainer: {
    position: "absolute",
    right: 0,
    paddingRight: 16,
    top: 0,
    height: 56,
    justifyContent: "center",
    alignItems: "center",
  },
  errorText: {
    fontSize: 14,
    color: "#ff3b30",
    marginTop: 6,
    marginLeft: 4,
  },
});
