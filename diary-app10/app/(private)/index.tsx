import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { FlatList, Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { signedOut } from "../../src/authSlice";
import { runDiary } from "../../src/diarySlice";
import { clearToken } from "../../src/session";
import { useAppDispatch, useAppSelector } from "../../src/store";
import { C, ErrorBox, dayOf, monthOf, styles } from "../../src/ui";

export default function Home() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const dispatch = useAppDispatch();
  const user = useAppSelector(s => s.auth.user);
  const { entries, busy, error } = useAppSelector(s => s.diary);
  const [logoutError, setLogoutError] = useState("");
  const [leaving, setLeaving] = useState(false);

  useEffect(() => { dispatch(runDiary({ method: "GET" })); }, [dispatch]);

  async function logout() {
    setLeaving(true);
    try { await clearToken(); dispatch(signedOut()); }
    catch { setLogoutError("Gagal menghapus sesi, coba lagi"); }
    finally { setLeaving(false); }
  }

  return <View style={{ flex: 1, backgroundColor: C.bg }}>
    <View style={[styles.header, { paddingTop: insets.top + 14 }]}>
      <View style={styles.headerChip}>
        <Ionicons name="book" size={14} color={C.deep} />
        <Text style={styles.headerChipText}>Buku Harian</Text>
      </View>
      <View style={styles.headerRow}>
        <View style={{ flex: 1 }}>
          <Text style={styles.headerSmall}>Halo,</Text>
          <Text style={styles.headerTitle} numberOfLines={1}>{user?.name}</Text>
          <Text style={styles.headerCount}>{entries.length} catatan tersimpan</Text>
        </View>
        <Pressable style={styles.iconBtn} onPress={logout}
          disabled={busy || leaving} accessibilityLabel="Logout">
          <Ionicons name="log-out-outline" size={22} color={C.deep} />
        </Pressable>
      </View>
    </View>
    <FlatList data={entries} keyExtractor={item => String(item.id)}
      contentContainerStyle={{ padding: 16, paddingTop: 26, paddingBottom: 120 }}
      refreshing={busy}
      onRefresh={() => dispatch(runDiary({ method: "GET" }))}
      ListHeaderComponent={<ErrorBox text={logoutError || error} />}
      ListEmptyComponent={<View style={styles.empty}>
        <View style={styles.emptyIcon}>
          <Ionicons name="book" size={40} color={C.primary} />
        </View>
        <Text style={styles.cardTitle}>{busy ? "Memuat..." : "Belum ada diary"}</Text>
        {!busy && <Text style={styles.muted}>Ketuk pensil untuk menulis halaman pertamamu</Text>}
      </View>}
      renderItem={({ item }) => <Pressable style={styles.entry}
        disabled={busy || leaving}
        onPress={() => router.push({ pathname: "/detail/[id]",
          params: { id: String(item.id) } })}>
        <View pointerEvents="none" style={styles.tape} />
        <View style={styles.dayTab}>
          <Text style={styles.dayNum}>{dayOf(item.diary_date)}</Text>
          <Text style={styles.dayMon}>{monthOf(item.diary_date)}</Text>
        </View>
        <View style={{ flex: 1, gap: 2 }}>
          <Text style={styles.cardTitle} numberOfLines={1}>{item.title}</Text>
          <Text numberOfLines={2} style={{ color: C.text }}>{item.body}</Text>
        </View>
        <Text style={{ fontSize: 22 }}>{item.mood.trim() || "📝"}</Text>
      </Pressable>} />
    <Pressable style={styles.fab} disabled={busy || leaving}
      onPress={() => router.push("/create")} accessibilityLabel="Tulis diary baru">
      <Ionicons name="pencil" size={26} color={C.deep} />
    </Pressable>
  </View>;
}