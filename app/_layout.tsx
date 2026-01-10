import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";

SplashScreen.preventAutoHideAsync();
export default function RootLayout() {
  const userIsLogged = false;

  const [fontsLoaded] = useFonts({
    OpenSauceOneRegular: require("@/assets/fonts/OpenSauceOne-Regular.ttf"),
    OpenSauceOneMedium: require("@/assets/fonts/OpenSauceOne-Medium.ttf"),
    OpenSauceOneSemiBold: require("@/assets/fonts/OpenSauceOne-SemiBold.ttf"),
    OpenSauceOneBold: require("@/assets/fonts/OpenSauceOne-Bold.ttf"),
  });

  useEffect(() => {
    if (fontsLoaded) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) {
    return null;
  }

  return (
    <Stack>
      {/* <Stack.Protected guard={userIsLogged}> */}
      <Stack.Screen name="(app)" options={{ headerShown: false }} />
      {/* </Stack.Protected> */}
      <Stack.Protected guard={!userIsLogged}>
        <Stack.Screen name="(auth)" options={{ headerShown: false }} />
      </Stack.Protected>
    </Stack>
  );
}
