export default function SetupRequiredPage() {
  return (
    <main className="auth-shell">
      <section className="auth-card">
        <div className="brand-mark auth-mark">A</div>
        <div className="eyebrow">AIVORA SETUP</div>
        <h1>Konfigurasi diperlukan.</h1>
        <p className="auth-copy">AIVORA belum dibuka karena konfigurasi Supabase atau email pemilik belum dipasang.</p>
        <p className="auth-footnote">Halaman kerja tetap terkunci sampai pengaturan server selesai. Jangan masukkan API key rahasia ke kode frontend atau repository GitHub.</p>
      </section>
    </main>
  );
}
