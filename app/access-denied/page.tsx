export default function AccessDeniedPage() {
  return (
    <main className="auth-shell">
      <section className="auth-card">
        <div className="brand-mark auth-mark">A</div>
        <div className="eyebrow">PRIVATE WORKSPACE</div>
        <h1>Akses tidak diizinkan.</h1>
        <p className="auth-copy">Akun ini tidak terdaftar sebagai pemilik AIVORA.</p>
        <a className="primary-button auth-submit auth-link" href="/login">Kembali ke halaman masuk</a>
      </section>
    </main>
  );
}
