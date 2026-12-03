import { useRouter } from "expo-router";
import { useState } from "react";
import { api } from "../../src/api";
import { AuthShell, Btn, ErrorBox, Field, Password } from "../../src/ui";

export default function Register() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function register() {
    if (!name.trim() || !email.trim() || password.length < 8 ||
        password !== confirm) {
      setError("Lengkapi data dan samakan password (minimal 8 karakter)");
      return;
    }
    setBusy(true); setError("");
    try {
      await api("/api/auth/register", "POST", { name, email, password });
      router.replace("/login");
    } catch (e) { setError((e as Error).message); }
    finally { setBusy(false); }
  }

  return <AuthShell title="Buat Akun" subtitle="Mulai tulis diary pertamamu">
    <Field icon="person-outline" placeholder="Nama" value={name}
      onChangeText={setName} autoCapitalize="words" />
    <Field icon="mail-outline" placeholder="Email" value={email}
      onChangeText={setEmail} keyboardType="email-address" />
    <Password value={password} onChange={setPassword} />
    <Password value={confirm} onChange={setConfirm} label="Ulangi password" />
    <ErrorBox text={error} />
    <Btn title={busy ? "Memproses..." : "Daftar"} icon="person-add-outline"
      onPress={register} disabled={busy} />
    <Btn title="Kembali ke Login" variant="ghost"
      onPress={() => router.replace("/login")} />
  </AuthShell>;
}