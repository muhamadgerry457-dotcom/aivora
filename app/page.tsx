"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { signOut } from "@/app/actions";
import { createClient as createBrowserClient } from "@/lib/supabase/client";

const navigation = [
  { label: "Dashboard", icon: "⌂" },
  { label: "Projects", icon: "▦" },
  { label: "AI Team", icon: "✳" },
  { label: "AI Council", icon: "◎" },
  { label: "Workspace", icon: "⌘" },
  { label: "Activity Center", icon: "◷" },
  { label: "Approval Center", icon: "✓" },
  { label: "Usage & Billing", icon: "▤" },
  { label: "Settings", icon: "⚙" },
];

const stats = [
  { label: "Total Projects", value: "0", note: "Belum ada proyek dibuat", icon: "▦" },
  { label: "AI Providers", value: "0 / 3", note: "Belum ada API yang terhubung", icon: "✳" },
  { label: "Tasks Completed", value: "0", note: "Menunggu tugas pertama", icon: "✓" },
  { label: "Workspace Health", value: "Ready", note: "Fondasi antarmuka tersedia", icon: "⌁" },
];

const team = [
  { initials: "GPT", name: "ChatGPT", role: "Project Manager & Orchestrator", color: "rgba(92,225,230,.14)", text: "#8be4e4" },
  { initials: "G", name: "Gemini", role: "Analysis & Innovation", color: "rgba(109,140,255,.16)", text: "#a9bbff" },
  { initials: "C", name: "Claude", role: "Engineering & Code Review", color: "rgba(167,139,250,.16)", text: "#c5aaff" },
];

export default function Home() {
  const [active, setActive] = useState("Dashboard");
  const [notice, setNotice] = useState("AIVORA masih dalam tahap fondasi. Hubungkan penyedia AI dan buat proyek setelah konfigurasi backend siap.");
  const [projectCount, setProjectCount] = useState<number | null>(null);

  useEffect(() => {
    const loadProjectCount = async () => {
      const supabase = createBrowserClient();
      const { count, error } = await supabase.from("projects").select("id", { count: "exact", head: true });
      if (!error) setProjectCount(count ?? 0);
    };
    void loadProjectCount();
  }, []);

  const selectPage = (label: string) => {
    setActive(label);
    if (label !== "Dashboard") {
      setNotice(`${label} sudah masuk dalam struktur navigasi. Modul ini akan diaktifkan pada tahap pengembangan berikutnya.`);
    } else {
      setNotice("AIVORA masih dalam tahap fondasi. Hubungkan penyedia AI dan buat proyek setelah konfigurasi backend siap.");
    }
  };

  return (
    <div className="shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">A</div>
          <div><div className="brand-name">AIVORA</div><div className="brand-caption">AI WORKSPACE</div></div>
        </div>
        <div>
          <div className="nav-label">WORKSPACE MENU</div>
          <nav className="nav-list" aria-label="Navigasi utama">
            {navigation.map((item) => (
              item.label === "Projects" || item.label === "AI Team" ? (
                <Link key={item.label} href={item.label === "Projects" ? "/projects" : "/ai-team"} className="nav-item">
                  <span className="nav-icon" aria-hidden="true">{item.icon}</span>{item.label}
                </Link>
              ) : (
                <button key={item.label} className={`nav-item ${active === item.label ? "active" : ""}`} onClick={() => selectPage(item.label)}>
                  <span className="nav-icon" aria-hidden="true">{item.icon}</span>{item.label}
                </button>
              )
            ))}
          </nav>
        </div>
        <div className="sidebar-bottom">
          <div className="profile-mini">
            <div className="avatar">A</div>
            <div className="profile-details"><div className="profile-name">Workspace Owner</div><div className="profile-role">Private workspace</div></div><form action={signOut}><button className="logout-button" type="submit">Keluar</button></form>
          </div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div><div className="eyebrow">AIVORA AI WORKSPACE</div><h1>{active === "Dashboard" ? "Your command center." : active}</h1><p className="subtitle">Satu ruang kerja untuk mengubah ide menjadi produk digital bersama AI.</p></div>
          <div className="top-actions"><div className="status-pill"><span className="status-dot" /> Foundation online</div><button className="icon-button" aria-label="Notifikasi" title="Notifikasi">♧</button></div>
        </header>

        {active === "Dashboard" ? (
          <>
            <section className="hero">
              <div className="hero-content">
                <div className="eyebrow">INTELLIGENCE. COLLABORATION. CREATION.</div>
                <h2>Build something extraordinary.</h2>
                <p>Rencanakan, bangun, dan tingkatkan website maupun aplikasi Android dengan tim AI yang saling berkolaborasi, menguji, dan meninjau hasil kerja.</p>
                <Link className="primary-button" href="/projects">Jelajahi ruang proyek <span aria-hidden="true">→</span></Link>
              </div>
            </section>

            <div className="section-heading"><h2>Workspace overview</h2><span>Ringkasan fondasi AIVORA</span></div>
            <section className="stats-grid" aria-label="Ringkasan workspace">
              {stats.map((stat) => (
                <article className="stat-card" key={stat.label}>
                  <div className="stat-top"><span>{stat.label}</span><span className="stat-icon">{stat.icon}</span></div>
                  <div className="stat-value">{stat.label === "Total Projects" ? (projectCount === null ? "—" : projectCount) : stat.value}</div><div className="stat-note">{stat.label === "Total Projects" && projectCount !== null ? (projectCount === 1 ? "1 proyek tersimpan" : `${projectCount} proyek tersimpan`) : stat.note}</div>
                </article>
              ))}
            </section>

            <div className="section-heading"><h2>Development workspace</h2><span>Area kerja utama</span></div>
            <section className="content-grid">
              <div className="panel">
                <h3 className="panel-title">Recent projects</h3><p className="panel-subtitle">Proyek yang sedang kamu kerjakan akan muncul di sini.</p>
                <div className="project-list">
                  <div className="project-card"><div className="project-symbol">✧</div><div className="project-info"><div className="project-name">Belum ada proyek</div><div className="project-desc">Mulai dari ide pertamamu di AIVORA.</div></div><span className="project-state">Waiting</span></div>
                </div>
                <div className="notice" role="status">{notice}</div>
              </div>
              <div className="panel">
                <h3 className="panel-title">Your AI team</h3><p className="panel-subtitle">Tiga perspektif, satu tujuan.</p>
                <div className="team-list">
                  {team.map((member) => (
                    <div className="team-member" key={member.name}>
                      <div className="team-orb" style={{ background: member.color, color: member.text }}>{member.initials}</div>
                      <div><div className="team-name">{member.name}</div><div className="team-role">{member.role}</div></div>
                      <span className="team-state">Not connected</span>
                    </div>
                  ))}
                </div>
                <div className="notice">Koneksi model menggunakan API resmi. API key akan disimpan di server, bukan di browser.</div>
              </div>
            </section>
            <p className="footer-note">AIVORA · Private workspace · Early foundation build</p>
          </>
        ) : (
          <section className="panel">
            <div className="eyebrow">MODULE PREVIEW</div>
            <h2 style={{ marginTop: 10 }}>{active}</h2>
            <p className="subtitle">{notice}</p>
            <div className="notice">Menu ini sudah disiapkan dalam navigasi. Fitur dan penyimpanan datanya akan dibangun setelah fondasi aplikasi dan backend diverifikasi.</div>
            <button className="primary-button" style={{ marginTop: 18 }} onClick={() => selectPage("Dashboard")}>Kembali ke Dashboard</button>
          </section>
        )}
      </main>

      <nav className="mobile-nav" aria-label="Navigasi mobile">
        {navigation.slice(0, 5).map((item) => (
          item.label === "Projects" || item.label === "AI Team" ? (
            <Link key={item.label} href={item.label === "Projects" ? "/projects" : "/ai-team"} className="mobile-nav-link">
              <span aria-hidden="true">{item.icon}</span><span>{item.label}</span>
            </Link>
          ) : (
            <button key={item.label} className={active === item.label ? "active" : ""} onClick={() => selectPage(item.label)}>
              <span aria-hidden="true">{item.icon}</span><span>{item.label === "Dashboard" ? "Home" : item.label === "AI Team" ? "AI Team" : item.label === "AI Council" ? "Council" : "Workspace"}</span>
            </button>
          )
        ))}
      </nav>
    </div>
  );
}