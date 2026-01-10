import { TodoCard } from "@/src/components/TodoCard";
import colors from "@/src/theme/colors";
import { Button, Text } from "@/src/ui";
import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import { FlatList, Pressable, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// TODO: Remove mock data in future
const MOCK_TODOS = [
  { id: "1", title: "Title 1", isCompleted: false },
  { id: "2", title: "Title 2", isCompleted: false },
  { id: "3", title: "Title 3", isCompleted: false },
  { id: "4", title: "Title 4", isCompleted: false },
  { id: "5", title: "Title 5", isCompleted: false },
  { id: "6", title: "Title 6", isCompleted: false },
  { id: "7", title: "Title 7", isCompleted: false },
  { id: "8", title: "Title 8", isCompleted: false },
  { id: "9", title: "Title 9", isCompleted: false },
  { id: "10", title: "Title 10", isCompleted: false },
];

export default function Home() {
  const [todos, setTodos] = useState(MOCK_TODOS);

  const handleToggleComplete = (id: string) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, isCompleted: !todo.isCompleted } : todo
      )
    );
  };

  const handleNewTask = () => {
    console.log("New task");
  };

  const handleLogout = () => {
    console.log("Logout");
  };

  const handleFilters = () => {
    console.log("Filters");
  };

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <View style={styles.header}>
        <View style={styles.headerText}>
          <Text variant="title" style={styles.greeting}>
            Hello, TakitoDev1
          </Text>
          <Text variant="subtitle" style={styles.subtitle}>
            Let&apos;s get things done!
          </Text>
        </View>

        <Pressable
          onPress={handleLogout}
          style={({ pressed }) => [
            styles.logoutButton,
            pressed && styles.logoutButtonPressed,
          ]}
          hitSlop={8}
        >
          <Ionicons
            name="log-out-outline"
            size={24}
            color={colors.button.danger}
          />
        </Pressable>
      </View>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Your tasks:</Text>
        <Pressable
          onPress={handleFilters}
          hitSlop={8}
          style={({ pressed }) => [pressed && styles.filtersPressed]}
        >
          <Text style={styles.filtersText}>Filters</Text>
        </Pressable>
      </View>

      <FlatList
        data={todos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TodoCard
            title={item.title}
            isCompleted={item.isCompleted}
            onToggleComplete={() => handleToggleComplete(item.id)}
            onPress={() => console.log("Edit todo:", item.id)}
          />
        )}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />

      {/* New Task Button */}
      <View style={styles.buttonContainer}>
        <Button title="New task" onPress={handleNewTask} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.main,
    paddingHorizontal: 20,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 16,
    paddingBottom: 20,
    borderBottomWidth: 0.5,
    borderBottomColor: colors.input.unfocusBorder,
  },
  headerText: {
    flex: 1,
  },
  greeting: {
    fontSize: 24,
    color: colors.text.primary,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
  },
  logoutButton: {
    padding: 8,
    transform: [{ rotate: "180deg" }],
    borderRadius: 100,
    backgroundColor: colors.background.main,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  logoutButtonPressed: {
    opacity: 0.6,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
    paddingTop: 20,
  },
  sectionTitle: {
    fontSize: 16,
  },
  filtersText: {
    fontSize: 14,
    textDecorationLine: "underline",
    fontStyle: "italic",
    fontFamily: "OpenSauceOneMedium",
    color: colors.text.secondary,
  },
  filtersPressed: {
    opacity: 0.6,
  },
  listContent: {
    paddingBottom: 100,
  },
  buttonContainer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 20,
    paddingBottom: 25,
    paddingTop: 10,
    backgroundColor: colors.background.main,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: -4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 8,
  },
});
