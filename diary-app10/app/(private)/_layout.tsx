import { Stack } from "expo-router";
import { C } from "../../src/ui";

export default function Layout() {
  return <Stack screenOptions={{
    headerStyle: { backgroundColor: C.primary },
    headerTintColor: "#fff",
    headerTitleStyle: { fontWeight: "700" },
    headerShadowVisible: false,
    headerBackTitle: "Kembali",
    contentStyle: { backgroundColor: C.bg },
  }}>
    <Stack.Screen name="index" options={{ headerShown: false }} />
    <Stack.Screen name="create" options={{ title: "Tulis Diary" }} />
    <Stack.Screen name="detail/[id]" options={{ title: "Halaman Diary" }} />
    <Stack.Screen name="edit/[id]" options={{ title: "Edit Diary" }} />
  </Stack>;
}