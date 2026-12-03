import { useRouter } from "expo-router";
import { today } from "../../src/api";
import { runDiary } from "../../src/diarySlice";
import { useAppDispatch, useAppSelector } from "../../src/store";
import { DiaryForm } from "../../src/ui";

export default function Create() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { busy, error } = useAppSelector(s => s.diary);
  return <DiaryForm initial={{ title: "", body: "", mood: "😊" }}
    submitLabel="Simpan" busy={busy} error={error}
    onSubmit={async v => {
      try {
        await dispatch(runDiary({ method: "POST",
          data: { ...v, diary_date: today() } })).unwrap();
        router.back();
      } catch { /* error tampil dari Redux */ }
    }} />;
}