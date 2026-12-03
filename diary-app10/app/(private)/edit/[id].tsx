import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect } from "react";
import { Text, View } from "react-native";
import { runDiary } from "../../../src/diarySlice";
import { useAppDispatch, useAppSelector } from "../../../src/store";
import { DiaryForm, styles } from "../../../src/ui";

export default function Edit() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const dispatch = useAppDispatch();
  const { entries, busy, error } = useAppSelector(s => s.diary);
  const entry = entries.find(e => e.id === Number(id));

  useEffect(() => { dispatch(runDiary({ method: "GET" })); }, [dispatch]);

  if (!entry) return <View style={styles.center}>
    <Text style={styles.muted}>{busy ? "Memuat..." : error || "Diary tidak ditemukan"}</Text>
  </View>;

  return <DiaryForm key={entry.id} initial={entry}
    submitLabel="Simpan Perubahan" busy={busy} error={error}
    onSubmit={async v => {
      try {
        await dispatch(runDiary({ method: "PUT", id: entry.id,
          data: { ...v, diary_date: entry.diary_date } })).unwrap();
        router.back();
      } catch { /* error tampil dari Redux */ }
    }} />;
}