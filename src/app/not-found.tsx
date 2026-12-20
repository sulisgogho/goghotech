import Link from 'next/link';

export default function NotFound() {
  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px',
        textAlign: 'center',
      }}
    >
      <div style={{ maxWidth: '420px' }}>
        <p style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '0.12em', opacity: 0.6 }}>
          404
        </p>
        <h1 style={{ fontSize: '28px', fontWeight: 800, margin: '8px 0 12px' }}>
          Halaman tidak ditemukan
        </h1>
        <p style={{ fontSize: '15px', opacity: 0.75, marginBottom: '24px' }}>
          Tautan yang Anda buka tidak tersedia di Goghotech.
        </p>
        <Link href="/" className="button button-dark">
          Kembali ke Beranda
        </Link>
      </div>
    </main>
  );
}
