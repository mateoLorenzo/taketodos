import { Stack } from "expo-router";

export default function RootLayout() {
  const userIsLogged = false;
  return (
    <Stack>
      <Stack.Protected guard={userIsLogged}>
        <Stack.Screen name="(app)" options={{ headerShown: false }} />
      </Stack.Protected>
      <Stack.Protected guard={!userIsLogged}>
        <Stack.Screen name="(auth)" options={{ headerShown: false }} />
      </Stack.Protected>
    </Stack>
  );
}
