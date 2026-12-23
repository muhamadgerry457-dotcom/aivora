import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

const providers = [
  { id: "openai", name: "ChatGPT", role: "Project Manager & Orchestrator", env: "OPENAI_API_KEY", detail: "Memimpin perencanaan, membagi tugas, dan menyatukan hasil kerja." },
  { id: "gemini", name: "Gemini", role: "Analysis & Innovation", env: "GOOGLE_GENERATIVE_AI_API_KEY", detail: "Menganalisis kebutuhan, mengeksplorasi ide, dan memberi tinjauan alternatif." },
  { id: "anthropic", name: "Claude", role: "Engineering & Code Review", env: "ANTHROPIC_API_KEY", detail: "Membantu implementasi kode, pemeriksaan teknis, dan perbaikan." },
];

export default async function AITeamPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    return <main className="projects-page"><section className="projects-panel"><h1>Sesi login perlu diperbarui</h1><Link className="projects-button" href="/login">Masuk kembali</Link></section></main>;
  }

  const configured = {
    openai: Boolean(process.env.OPENAI_API_KEY),
    gemini: Boolean(process.env.GOOGLE_GENERATIVE_AI_API_KEY),
    anthropic: Boolean(process.env.ANTHROPIC_API_KEY),
  };

  const connectedCount = Object.values(configured).filter(Boolean).length;

  return (
    <main className="projects-page">
      <header className="projects-header">
        <div>
          <Link className="projects-back" href="/">← Dashboard</Link>
          <p className="eyebrow">AIVORA INTELLIGENCE LAYER</p>
          <h1>AI Team</h1>
          <p className="projects-muted">Tiga spesialis AI dengan tugas berbeda, bekerja sebagai satu tim.</p>
        </div>
        <span className="projects-private"><span /> Private workspace</span>
      </header>

      <section className="ai-team-summary">
        <div><p className="eyebrow">PROVIDER STATUS</p><h2>{connectedCount} dari 3 provider siap</h2><p className="projects-muted">Status ini hanya memeriksa keberadaan konfigurasi server. Belum mengirim permintaan uji ke penyedia AI.</p></div>
        <span className="projects-count">{connectedCount}/3</span>
      </section>

      <section className="ai-team-grid">
        {providers.map((provider) => {
          const isConfigured = configured[provider.id as keyof typeof configured];
          return (
            <article className="projects-panel ai-provider-card" key={provider.id}>
              <div className="ai-provider-top">
                <div className="projects-item-icon">{provider.name === "ChatGPT" ? "GPT" : provider.name === "Gemini" ? "G" : "C"}</div>
                <span className={isConfigured ? "ai-status configured" : "ai-status"}>{isConfigured ? "Configured" : "Not connected"}</span>
              </div>
              <h2>{provider.name}</h2>
              <p className="ai-provider-role">{provider.role}</p>
              <p className="projects-muted">{provider.detail}</p>
              <div className="ai-env-name">Server environment: <code>{provider.env}</code></div>
            </article>
          );
        })}
      </section>

      <section className="projects-panel ai-security-note">
        <h2>Keamanan koneksi</h2>
        <ul>
          <li>API key hanya dibaca di server dan tidak pernah ditampilkan di halaman.</li>
          <li>Jangan masukkan API key ke chat, GitHub, atau variabel yang diawali NEXT_PUBLIC_.</li>
          <li>Setelah konfigurasi ditambahkan di Vercel, deployment baru diperlukan agar status diperbarui.</li>
        </ul>
        <p className="projects-hint">Integrasi pemanggilan model, pembagian tugas, dan AI Council belum aktif. Halaman ini adalah pemeriksaan konfigurasi awal, bukan bukti bahwa model sudah bisa menjawab.</p>
      </section>
    </main>
  );
}
