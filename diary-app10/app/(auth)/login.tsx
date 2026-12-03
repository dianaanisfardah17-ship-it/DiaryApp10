import { Link } from "expo-router";
import { useState } from "react";
import type { LoginResult } from "../../src/api";
import { api } from "../../src/api";
import { signedIn } from "../../src/authSlice";
import { saveToken } from "../../src/session";
import { useAppDispatch } from "../../src/store";
import { AuthShell, Btn, ErrorBox, Field, Password, styles } from "../../src/ui";

export default function Login() {
  const dispatch = useAppDispatch();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function login() {
    setBusy(true); setError("");
    try {
      const result = await api<LoginResult>("/api/auth/login", "POST",
        { email, password });
      await saveToken(result.token); dispatch(signedIn(result));
    } catch (e) { setError((e as Error).message); }
    finally { setBusy(false); }
  }

  return <AuthShell title="My Diary" subtitle="Catatan pribadimu, aman bersamamu">
    <Field icon="mail-outline" placeholder="Email" value={email}
      onChangeText={setEmail} keyboardType="email-address" />
    <Password value={password} onChange={setPassword} />
    <ErrorBox text={error} />
    <Btn title={busy ? "Memproses..." : "Masuk"} icon="log-in-outline"
      onPress={login} disabled={busy} />
    <Link href="/register" style={styles.link}>Belum punya akun? Daftar</Link>
  </AuthShell>;
}