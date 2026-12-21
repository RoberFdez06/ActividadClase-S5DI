import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { TareasProvider } from "../components/TareasContext";
import { AjustesProvider } from "../components/AjustesContext";

export default function Layout() {
  return (
    <SafeAreaProvider>
      <AjustesProvider>
        <TareasProvider>
          <StatusBar style="light" />
          <Stack screenOptions={{ headerShown: false }} />
        </TareasProvider>
      </AjustesProvider>
    </SafeAreaProvider>
  );
}
