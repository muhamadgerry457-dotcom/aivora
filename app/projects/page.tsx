import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { createProject } from "./actions";

export const dynamic = "force-dynamic";

const typeLabels: Record<string, string> = {
  website: "Website",
  android: "Android",
  both: "Website + Android",
};

const statusLabels: Record<string, string> = {
  planning: "Planning",
  ready: "Ready",
  in_progress: "In Progress",
  reviewing: "Reviewing",
  needs_approval: "Needs Approval",
  testing: "Testing",
  completed: "Completed",
  failed: "Failed",
  paused: "Paused",
};

export default async function ProjectsPage({
  searchParams,
}: {
  searchParams: Promise<{ created?: string; error?: string }>;
}) {
  const params = await searchParams;
  const supabase = await createClient();
  const { data: { user }, error: authError } = await supabase.auth.getUser();

  if (authError || !user) {
    return (
      <main className="projects-page">
        <section className="projects-panel">
          <p className="eyebrow">PRIVATE WORKSPACE</p>
          <h1>Sesi login perlu diperbarui</h1>
          <p className="projects-muted">Silakan masuk kembali untuk membuka proyek.</p>
          <Link className="projects-button" href="/login">Ke halaman login</Link>
        </section>
      </main>
    );
  }

  const { data: projects, error } = await supabase
    .from("projects")
    .select("id, name, description, project_type, status, created_at, updated_at")
    .eq("owner_id", user.id)
    .order("updated_at", { ascending: false });

  return (
    <main className="projects-page">
      <header className="projects-header">
        <div>
          <Link className="projects-back" href="/">← Dashboard</Link>
          <p className="eyebrow">AIVORA DEVELOPMENT STUDIO</p>
          <h1>Projects</h1>
          <p className="projects-muted">Semua ide dan produk digitalmu tersimpan dalam satu ruang kerja.</p>
        </div>
        <span className="projects-private"><span /> Private workspace</span>
      </header>

      {params.created === "1" && <p className="projects-alert success" role="status">Proyek berhasil dibuat dan disimpan.</p>}
      {params.error && <p className="projects-alert" role="alert">{decodeURIComponent(params.error)}</p>}
      {error && <p className="projects-alert" role="alert">Proyek belum dapat dimuat. Coba muat ulang halaman.</p>}

      <section className="projects-layout">
        <div className="projects-panel">
          <div className="projects-panel-heading">
            <div><h2>Buat proyek baru</h2><p>Mulai dengan nama dan tujuan proyek.</p></div>
            <span className="projects-plus">＋</span>
          </div>
          <form action={createProject} className="projects-form">
            <label htmlFor="project-name">Nama proyek</label>
            <input id="project-name" name="name" type="text" minLength={2} maxLength={70} placeholder="Contoh: Website portofolio" required />
            <label htmlFor="project-description">Deskripsi singkat</label>
            <textarea id="project-description" name="description" maxLength={500} rows={4} placeholder="Apa yang ingin kamu bangun?"></textarea>
            <label htmlFor="project-type">Jenis proyek</label>
            <select id="project-type" name="project_type" defaultValue="website">
              <option value="website">Website</option>
              <option value="android">Aplikasi Android</option>
              <option value="both">Website + Android</option>
            </select>
            <button className="projects-button" type="submit">Buat proyek <span>→</span></button>
            <p className="projects-hint">Proyek akan tersimpan di akun pribadimu. Fitur AI dan workspace akan disambungkan pada tahap berikutnya.</p>
          </form>
        </div>

        <div className="projects-panel projects-list-panel">
          <div className="projects-panel-heading">
            <div><h2>Semua proyek</h2><p>{projects?.length ?? 0} proyek tersimpan</p></div>
            <span className="projects-count">{projects?.length ?? 0}</span>
          </div>
          {!projects?.length ? (
            <div className="projects-empty">
              <div className="projects-empty-icon">✧</div>
              <h3>Belum ada proyek</h3>
              <p>Proyek pertamamu akan muncul di sini setelah dibuat.</p>
            </div>
          ) : (
            <div className="projects-items">
              {projects.map((project) => (
                <article className="projects-item" key={project.id}>
                  <div className="projects-item-icon">✧</div>
                  <div className="projects-item-main">
                    <h3>{project.name}</h3>
                    <p>{project.description || "Belum ada deskripsi."}</p>
                    <div className="projects-item-meta">
                      <span>{typeLabels[project.project_type] ?? project.project_type}</span>
                      <span>{statusLabels[project.status] ?? project.status}</span>
                    </div>
                  </div>
                  <span className="projects-item-arrow" aria-hidden="true">↗</span>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
      <p className="projects-footnote">AIVORA · Project data is private and protected by database access policies.</p>
    </main>
  );
}
