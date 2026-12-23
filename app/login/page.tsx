"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);
    const supabase = createClient();
    const { error: signInError } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    setLoading(false);
    if (signInError) {
      setError("Email atau kata sandi tidak cocok. Periksa kembali lalu coba lagi.");
      return;
    }
    router.replace("/");
    router.refresh();
  }

  return (
    <main className="auth-shell">
      <section className="auth-card">
        <div className="brand-mark auth-mark">A</div>
        <div className="eyebrow">PRIVATE AI WORKSPACE</div>
        <h1>Welcome back.</h1>
        <p className="auth-copy">Masuk ke ruang kerja pribadi AIVORA.</p>
        <form className="auth-form" onSubmit={handleSubmit}>
          <label htmlFor="email">Email pemilik</label>
          <input id="email" type="email" autoComplete="username" value={email} onChange={(event) => setEmail(event.target.value)} required />
          <label htmlFor="password">Kata sandi</label>
          <input id="password" type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} required />
          {error && <p className="auth-error" role="alert">{error}</p>}
          <button className="primary-button auth-submit" type="submit" disabled={loading}>{loading ? "Memeriksa..." : "Masuk ke AIVORA"}</button>
        </form>
        <p className="auth-footnote">Akses hanya untuk akun pemilik yang diizinkan. Pendaftaran publik tidak tersedia.</p>
      </section>
    </main>
  );
}
