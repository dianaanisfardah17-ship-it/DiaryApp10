import { Ionicons } from "@expo/vector-icons";
import type { ComponentProps, ReactNode } from "react";
import { useState } from "react";
import {
  KeyboardAvoidingView, Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type IconName = ComponentProps<typeof Ionicons>["name"];

export const C = {
  primary: "#8B6FD1",    // ungu sampul, tombol
  deep: "#4B3A78",       // ungu tua, teks
  text: "#4B3A78",
  muted: "#8E80AE",
  lilac: "#EFE7FF",
  bg: "#F4EEFF",
  pink: "#F8B8D8",
  pinkSoft: "#FFE3F1",
  yellow: "#FFD95A",
  yellowSoft: "#FFF1B8",
  paper: "#FFFBEF",      // kertas krem
  line: "#F1DDF0",       // garis buku
  border: "#EADFFB",
  danger: "#C2410C",
  dangerBg: "#FFF1EC",
};
export const MOODS = ["😊", "😍", "😢", "😡", "😴", "🤔"];
const BULAN = ["Jan","Feb","Mar","Apr","Mei","Jun","Jul","Agu","Sep","Okt","Nov","Des"];

export function fmtDate(s: string) {
  const [y, m, d] = s.split("-");
  return `${Number(d)} ${BULAN[Number(m) - 1]} ${y}`;
}
export function dayOf(s: string) { return String(Number(s.split("-")[2])); }
export function monthOf(s: string) { return BULAN[Number(s.split("-")[1]) - 1]; }

/** Cincin spiral di tepi atas halaman. */
export function Spiral({ count = 8 }: { count?: number }) {
  return <View pointerEvents="none" style={styles.spiral}>
    {Array.from({ length: count }).map((_, i) =>
      <View key={i} style={styles.ring} />)}
  </View>;
}

/** Halaman kertas. lined=true menambah garis margin pink di kiri. */
export function Paper({ children, lined = false }: {
  children: ReactNode; lined?: boolean;
}) {
  return <View style={[styles.paper, lined && { paddingLeft: 38 }]}>
    <Spiral />
    {lined && <View pointerEvents="none" style={styles.margin} />}
    {children}
  </View>;
}

const LH = 28;

/** Teks dengan garis buku di belakangnya (tinggi garis mengikuti isi). */
export function LinedText({ children }: { children: string }) {
  const [h, setH] = useState(LH * 6);
  const lines = Math.max(6, Math.ceil(h / LH));
  return <View>
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      {Array.from({ length: lines }).map((_, i) => <View key={i}
        style={{ height: LH, borderBottomWidth: 1, borderBottomColor: C.line }} />)}
    </View>
    <Text onLayout={e => setH(e.nativeEvent.layout.height)}
      style={{ fontSize: 16, lineHeight: LH, color: C.text, minHeight: LH * 6 }}>
      {children}
    </Text>
  </View>;
}

/** Kolom isi diary dengan garis buku di belakangnya. */
function LinedInput(props: TextInputProps) {
  const [h, setH] = useState(LH * 8);
  const lines = Math.max(8, Math.ceil(h / LH));
  return <View>
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      {Array.from({ length: lines }).map((_, i) => <View key={i}
        style={{ height: LH, borderBottomWidth: 1, borderBottomColor: C.line }} />)}
    </View>
    <TextInput multiline textAlignVertical="top"
      placeholderTextColor="#B5A8CE"
      onContentSizeChange={e => setH(e.nativeEvent.contentSize.height)}
      style={{ fontSize: 16, lineHeight: LH, color: C.text,
        minHeight: LH * 8, padding: 0 }} {...props} />
  </View>;
}

export function Field({ icon, ...props }: TextInputProps & { icon: IconName }) {
  return <View style={styles.field}>
    <Ionicons name={icon} size={20} color={C.muted} />
    <TextInput style={styles.fieldInput} placeholderTextColor="#B5A8CE"
      autoCapitalize="none" {...props} />
  </View>;
}

export function Password({ value, onChange, label = "Password" }: {
  value: string; onChange: (s: string) => void; label?: string;
}) {
  const [visible, setVisible] = useState(false);
  return <View style={styles.field}>
    <Ionicons name="lock-closed-outline" size={20} color={C.muted} />
    <TextInput style={styles.fieldInput} value={value} onChangeText={onChange}
      placeholder={label} placeholderTextColor="#B5A8CE"
      autoCapitalize="none" secureTextEntry={!visible} />
    <Pressable accessibilityRole="button"
      accessibilityLabel={visible ? "Sembunyikan password" : "Lihat password"}
      onPress={() => setVisible(!visible)}>
      <Ionicons name={visible ? "eye-off-outline" : "eye-outline"}
        size={22} color={C.muted} />
    </Pressable>
  </View>;
}

export function Btn({ title, onPress, disabled, variant = "primary", icon }: {
  title: string; onPress: () => void; disabled?: boolean;
  variant?: "primary" | "danger" | "ghost"; icon?: IconName;
}) {
  const bg = variant === "primary" ? C.primary
    : variant === "danger" ? C.danger : "transparent";
  const color = variant === "ghost" ? C.primary : "#fff";
  return <Pressable onPress={onPress} disabled={disabled}
    style={({ pressed }) => [styles.btn, { backgroundColor: bg,
      opacity: disabled ? 0.5 : pressed ? 0.85 : 1 },
      variant === "ghost" && { borderWidth: 1.5, borderColor: C.primary }]}>
    {icon && <Ionicons name={icon} size={18} color={color} />}
    <Text style={[styles.btnText, { color }]}>{title}</Text>
  </Pressable>;
}

export function ErrorBox({ text }: { text?: string }) {
  if (!text) return null;
  return <View style={styles.errorBox}>
    <Ionicons name="alert-circle" size={18} color={C.danger} />
    <Text style={styles.errorText}>{text}</Text>
  </View>;
}

export function AuthShell({ title, subtitle, children }: {
  title: string; subtitle: string; children: ReactNode;
}) {
  const insets = useSafeAreaInsets();
  return <KeyboardAvoidingView style={{ flex: 1, backgroundColor: C.primary }}
    behavior={Platform.OS === "ios" ? "padding" : undefined}>
    <ScrollView keyboardShouldPersistTaps="handled"
      contentContainerStyle={{ flexGrow: 1, paddingBottom: 40 }}>
      <View style={[styles.cover, { paddingTop: insets.top + 40 }]}>
        <View style={styles.coverLabel}>
          <Ionicons name="book" size={22} color={C.deep} />
          <Text style={styles.coverTitle}>{title}</Text>
        </View>
        <Text style={styles.coverSub}>{subtitle}</Text>
      </View>
      <View style={{ marginHorizontal: 20, marginTop: 30 }}>
        <Paper>
          <View style={{ gap: 14 }}>{children}</View>
        </Paper>
      </View>
    </ScrollView>
  </KeyboardAvoidingView>;
}

type Form = { title: string; body: string; mood: string };

export function DiaryForm({ initial, submitLabel, busy, error, onSubmit }: {
  initial: Form; submitLabel: string; busy: boolean; error: string;
  onSubmit: (v: Form) => void;
}) {
  const [title, setTitle] = useState(initial.title);
  const [body, setBody] = useState(initial.body);
  const [mood, setMood] = useState(initial.mood);
  return <KeyboardAvoidingView style={{ flex: 1 }}
    behavior={Platform.OS === "ios" ? "padding" : undefined}>
    <ScrollView keyboardShouldPersistTaps="handled"
      contentContainerStyle={{ padding: 20, paddingTop: 28, paddingBottom: 40 }}>
      <Paper lined>
        <View style={{ gap: 14 }}>
          <Text style={styles.label}>Mood hari ini</Text>
          <View style={styles.moodRow}>
            {MOODS.map(m => <Pressable key={m} onPress={() => setMood(m)}
              style={[styles.moodChip, mood === m && styles.moodActive]}>
              <Text style={{ fontSize: 24 }}>{m}</Text>
            </Pressable>)}
          </View>
          <TextInput style={styles.titleInput} value={title}
            onChangeText={setTitle} placeholder="Judul hari ini"
            placeholderTextColor="#B5A8CE" maxLength={150} />
          <LinedInput value={body} onChangeText={setBody}
            placeholder="Dear diary..." />
          <ErrorBox text={error} />
          <Btn title={busy ? "Menyimpan..." : submitLabel}
            icon="checkmark-circle-outline"
            disabled={busy || !title.trim() || !body.trim()}
            onPress={() => onSubmit({ title, body, mood })} />
        </View>
      </Paper>
    </ScrollView>
  </KeyboardAvoidingView>;
}

export const styles = StyleSheet.create({
  // sampul
  cover: { alignItems: "center", paddingHorizontal: 24 },
  coverLabel: { flexDirection: "row", alignItems: "center", gap: 10,
    backgroundColor: C.yellow, paddingVertical: 14, paddingHorizontal: 26,
    borderRadius: 14, borderWidth: 3, borderColor: C.pink,
    transform: [{ rotate: "-3deg" }] },
  coverTitle: { fontSize: 26, fontWeight: "800", color: C.deep },
  coverSub: { color: "#fff", marginTop: 16, fontSize: 15, opacity: 0.95,
    textAlign: "center" },

  // kertas
  spiral: { position: "absolute", top: -11, left: 18, right: 18,
    flexDirection: "row", justifyContent: "space-between", zIndex: 2 },
  ring: { width: 10, height: 24, borderRadius: 5,
    backgroundColor: C.deep, borderWidth: 2, borderColor: C.pink },
  paper: { backgroundColor: C.paper, borderRadius: 18, padding: 22,
    paddingTop: 32, borderWidth: 1, borderColor: "#F3E2B3",
    shadowColor: C.deep, shadowOpacity: 0.18, shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 }, elevation: 5 },
  margin: { position: "absolute", left: 28, top: 0, bottom: 0, width: 2,
    backgroundColor: C.pink },

  // form
  field: { flexDirection: "row", alignItems: "center", gap: 10,
    borderWidth: 1, borderColor: C.border, borderRadius: 12,
    paddingHorizontal: 14, backgroundColor: "#fff" },
  fieldInput: { flex: 1, paddingVertical: 13, fontSize: 15, color: C.text },
  btn: { flexDirection: "row", gap: 8, alignItems: "center",
    justifyContent: "center", paddingVertical: 14, borderRadius: 12 },
  btnText: { fontWeight: "700", fontSize: 16 },
  errorBox: { flexDirection: "row", gap: 8, alignItems: "center",
    backgroundColor: C.dangerBg, padding: 12, borderRadius: 10 },
  errorText: { color: C.danger, flex: 1 },
  link: { color: C.primary, textAlign: "center", fontWeight: "700" },
  label: { fontWeight: "700", color: C.text },
  titleInput: { fontSize: 20, fontWeight: "700", color: C.text,
    paddingVertical: 8, borderBottomWidth: 2, borderBottomColor: C.pink },
  moodRow: { flexDirection: "row", gap: 8, flexWrap: "wrap" },
  moodChip: { width: 48, height: 48, borderRadius: 24, backgroundColor: "#fff",
    alignItems: "center", justifyContent: "center",
    borderWidth: 2, borderColor: C.border },
  moodActive: { borderColor: C.primary, backgroundColor: C.yellowSoft },

  // home
  header: { backgroundColor: C.primary, paddingHorizontal: 20,
    paddingBottom: 22, borderBottomLeftRadius: 28, borderBottomRightRadius: 28 },
  headerRow: { flexDirection: "row", alignItems: "center", gap: 12 },
  headerChip: { flexDirection: "row", alignItems: "center", gap: 6,
    alignSelf: "flex-start", backgroundColor: C.yellow, borderRadius: 999,
    paddingVertical: 4, paddingHorizontal: 12, marginBottom: 10 },
  headerChipText: { color: C.deep, fontWeight: "700", fontSize: 12 },
  headerSmall: { color: "#E6DBFF" },
  headerTitle: { color: "#fff", fontSize: 26, fontWeight: "800" },
  headerCount: { color: C.pink, marginTop: 2, fontWeight: "600" },
  iconBtn: { width: 44, height: 44, borderRadius: 22,
    backgroundColor: C.yellow, alignItems: "center", justifyContent: "center" },

  entry: { flexDirection: "row", alignItems: "flex-start", gap: 12,
    backgroundColor: C.paper, padding: 14, paddingTop: 18, borderRadius: 14,
    marginBottom: 18, borderWidth: 1, borderColor: "#F3E2B3",
    shadowColor: C.deep, shadowOpacity: 0.1, shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 }, elevation: 2 },
  tape: { position: "absolute", top: -8, left: 28, width: 54, height: 16,
    backgroundColor: C.pink, opacity: 0.85, borderRadius: 3,
    transform: [{ rotate: "-4deg" }] },
  dayTab: { width: 56, paddingVertical: 8, borderRadius: 12,
    backgroundColor: C.yellow, alignItems: "center" },
  dayNum: { fontSize: 22, fontWeight: "800", color: C.deep },
  dayMon: { fontSize: 12, fontWeight: "700", color: C.deep },
  cardTitle: { fontWeight: "700", fontSize: 16, color: C.text },
  muted: { color: C.muted, fontSize: 13 },
  empty: { alignItems: "center", marginTop: 70, gap: 10 },
  emptyIcon: { width: 96, height: 96, borderRadius: 48,
    backgroundColor: C.yellowSoft, borderWidth: 3, borderColor: C.pink,
    alignItems: "center", justifyContent: "center" },
  fab: { position: "absolute", right: 20, bottom: 28, width: 62, height: 62,
    borderRadius: 31, backgroundColor: C.yellow, alignItems: "center",
    justifyContent: "center", borderWidth: 3, borderColor: C.pink,
    shadowColor: C.deep, shadowOpacity: 0.3, shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 }, elevation: 6 },

  // detail
  detailTop: { flexDirection: "row", alignItems: "center",
    justifyContent: "space-between" },
  moodBubble: { width: 56, height: 56, borderRadius: 28,
    backgroundColor: C.yellowSoft, borderWidth: 2, borderColor: C.pink,
    alignItems: "center", justifyContent: "center" },
  dateChip: { flexDirection: "row", alignItems: "center", gap: 6,
    backgroundColor: C.yellow, borderRadius: 999,
    paddingVertical: 6, paddingHorizontal: 12 },
  dateChipText: { color: C.deep, fontWeight: "700" },
  detailTitle: { fontSize: 22, fontWeight: "800", color: C.text,
    marginTop: 14, marginBottom: 10 },
  confirmBox: { backgroundColor: C.dangerBg, padding: 14, borderRadius: 14,
    gap: 10 },
  center: { flex: 1, alignItems: "center", justifyContent: "center", gap: 12 },
});