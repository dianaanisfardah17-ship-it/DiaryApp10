import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { ScrollView, Text, View } from "react-native";
import { runDiary } from "../../../src/diarySlice";
import { useAppDispatch, useAppSelector } from "../../../src/store";
import {
  Btn,
  C,
  ErrorBox,
  LinedText,
  Paper,
  fmtDate,
  styles,
} from "../../../src/ui";

export default function Detail() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const dispatch = useAppDispatch();
  const { entries, busy, error } = useAppSelector(s => s.diary);
  const entry = entries.find(e => e.id === Number(id));
  const [confirm, setConfirm] = useState(false);

  useEffect(() => { dispatch(runDiary({ method: "GET" })); }, [dispatch]);

  async function remove() {
    if (!entry) return;
    try {
      await dispatch(runDiary({ method: "DELETE", id: entry.id })).unwrap();
      router.replace("/");
    } catch { /* error tampil dari Redux */ }
  }

  if (!entry) return <View style={styles.center}>
    <Text style={styles.muted}>{busy ? "Memuat..." : error || "Diary tidak ditemukan"}</Text>
    <Btn title="Kembali ke Home" variant="ghost" onPress={() => router.replace("/")} />
  </View>;

  return <ScrollView
    contentContainerStyle={{ padding: 20, paddingTop: 28, paddingBottom: 40, gap: 16 }}>
    <Paper lined>
      <View style={styles.detailTop}>
        <View style={styles.moodBubble}>
          <Text style={{ fontSize: 30 }}>{entry.mood.trim() || "📝"}</Text>
        </View>
        <View style={styles.dateChip}>
          <Ionicons name="calendar-outline" size={14} color={C.deep} />
          <Text style={styles.dateChipText}>{fmtDate(entry.diary_date)}</Text>
        </View>
      </View>
      <Text style={styles.detailTitle}>{entry.title}</Text>
      <LinedText>{entry.body}</LinedText>
    </Paper>
    <Btn title="Edit" icon="create-outline" disabled={busy}
      onPress={() => router.push({ pathname: "/edit/[id]",
        params: { id: String(entry.id) } })} />
    {confirm ? <View style={styles.confirmBox}>
      <Text style={{ fontWeight: "700", color: C.danger }}>
        Hapus catatan ini secara permanen?</Text>
      <Btn title="Ya, hapus" variant="danger" icon="trash-outline"
        disabled={busy} onPress={remove} />
      <Btn title="Batal" variant="ghost" onPress={() => setConfirm(false)} />
    </View> : <Btn title="Hapus" variant="danger" icon="trash-outline"
      disabled={busy} onPress={() => setConfirm(true)} />}
    <ErrorBox text={error} />
  </ScrollView>;
}