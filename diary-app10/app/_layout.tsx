import { Stack } from "expo-router";
import { useEffect } from "react";
import { ActivityIndicator } from "react-native";
import { Provider } from "react-redux";
import type { User } from "../src/api";
import { api } from "../src/api";
import { signedIn, signedOut } from "../src/authSlice";
import { clearToken, loadToken } from "../src/session";
import { store, useAppDispatch, useAppSelector } from "../src/store";

function Navigation() {
  const dispatch = useAppDispatch();
  const { ready, token } = useAppSelector(s => s.auth);

  useEffect(() => {
    let active = true;
    async function restore() {
      try {
        const saved = await loadToken();
        if (!saved) { if (active) dispatch(signedOut()); return; }
        const user = await api<User>("/api/auth/me", "GET", undefined, saved);
        if (active) dispatch(signedIn({ token: saved, user }));
      } catch {
        try { await clearToken(); } finally {
          if (active) dispatch(signedOut());
        }
      }
    }
    void restore().catch(console.warn);
    return () => { active = false; };
  }, [dispatch]);

  if (!ready) return <ActivityIndicator size="large" style={{ flex: 1 }} />;

  return <Stack screenOptions={{ headerShown: false }}>
    <Stack.Protected guard={!token}>
      <Stack.Screen name="(auth)" />
    </Stack.Protected>
    <Stack.Protected guard={!!token}>
      <Stack.Screen name="(private)" />
    </Stack.Protected>
  </Stack>;
}

export default function RootLayout() {
  return <Provider store={store}><Navigation /></Provider>;
}