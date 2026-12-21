import type { ReactNode, SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const Icon = ({ children, ...props }: IconProps & { children: ReactNode }) => (
  <svg
    aria-hidden="true"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    {children}
  </svg>
);

const NoteIcon = (props: IconProps) => (
  <Icon {...props}>
    <path d="M7 3.5h7l4 4V19a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 6 19V5a1.5 1.5 0 0 1 1.5-1.5Z" />
    <path d="M14 3.5V8h4M9 12h6M9 15.5h4" />
  </Icon>
);

const BookIcon = (props: IconProps) => (
  <Icon {...props}>
    <path d="M4.5 5.5A2.5 2.5 0 0 1 7 3h4v16H7a2.5 2.5 0 0 0-2.5 2V5.5ZM19.5 5.5A2.5 2.5 0 0 0 17 3h-4v16h4a2.5 2.5 0 0 1 2.5 2V5.5Z" />
  </Icon>
);

const WalletIcon = (props: IconProps) => (
  <Icon {...props}>
    <path d="M4 7.5h14.5a1.5 1.5 0 0 1 1.5 1.5v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h11" />
    <path d="M15 12h5v4h-5a2 2 0 0 1 0-4Z" />
  </Icon>
);

const TestIcon = (props: IconProps) => (
  <Icon {...props}>
    <circle cx="12" cy="12" r="9" />
    <path d="m8.5 12 2.2 2.2 4.8-5" />
  </Icon>
);

const GameIcon = (props: IconProps) => (
  <Icon {...props}>
    <path d="M8.5 8h7a5.5 5.5 0 0 1 5.2 7.3l-.7 2.2a2.2 2.2 0 0 1-3.7.8l-1.8-1.8h-5l-1.8 1.8a2.2 2.2 0 0 1-3.7-.8l-.7-2.2A5.5 5.5 0 0 1 8.5 8Z" />
    <path d="M7 12v3M5.5 13.5h3M16 12.5h.01M18 14.5h.01" />
  </Icon>
);

const CodeIcon = (props: IconProps) => (
  <Icon {...props}>
    <path d="m8.5 8-4 4 4 4M15.5 8l4 4-4 4M13.5 5l-3 14" />
  </Icon>
);

const SparkIcon = (props: IconProps) => (
  <Icon {...props}>
    <path d="M12 3l1.3 4.2a5 5 0 0 0 3.5 3.5L21 12l-4.2 1.3a5 5 0 0 0-3.5 3.5L12 21l-1.3-4.2a5 5 0 0 0-3.5-3.5L3 12l4.2-1.3a5 5 0 0 0 3.5-3.5L12 3Z" />
  </Icon>
);

const BuildingIcon = (props: IconProps) => (
  <Icon {...props}>
    <path d="M4 20h16M6 20V6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v14" />
    <path d="M10 9h.01M14 9h.01M10 13h.01M14 13h.01M10 20v-3a2 2 0 0 1 4 0v3" />
  </Icon>
);

const Arrow = () => <span aria-hidden="true">↗</span>;

function Button({
  children,
  href,
  variant = "primary",
  disabled,
  external,
}: {
  children: ReactNode;
  href?: string;
  variant?: "primary" | "secondary" | "dark" | "light" | "outline-light";
  disabled?: boolean;
  external?: boolean;
}) {
  if (disabled) {
    return (
      <span className={`button button-${variant}`} style={{ opacity: 0.5, cursor: "not-allowed" }}>
        {children}
      </span>
    );
  }
  return (
    <a
      className={`button button-${variant}`}
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}

const apps = [
  {
    name: "GoNotes",
    description:
      "Atur daftar tugas, bangun kebiasaan harian, tulis jurnal, dan kerja fokus dengan timer Pomodoro tanpa distraksi.",
    icon: NoteIcon,
    tone: "blue",
    size: "wide",
    detail: "Gratis coba 7 hari",
    price: "Mulai Rp 5.000/bln",
    priceNote: "atau Rp 50.000/tahun",
    cta: "Coba Gratis 7 Hari",
    href: "https://notes.goghotech.my.id/",
  },
  {
    name: "GoLib",
    description:
      "Baca koleksi buku digital langsung dari HP atau laptop. Halaman terakhir tersimpan otomatis dan bisa request buku baru.",
    icon: BookIcon,
    tone: "violet",
    size: "standard",
    detail: "Gratis coba 7 hari",
    price: "Mulai Rp 5.000/bln",
    priceNote: "atau Rp 50.000/tahun",
    cta: "Mulai Baca Gratis",
    href: "https://lib.goghotech.my.id/",
  },
  {
    name: "GoFin",
    description:
      "Catat pengeluaran, pemasukan, target anggaran bulanan, sampai patungan pasangan — tinggal unduh laporan Excel kapan saja.",
    icon: WalletIcon,
    tone: "mint",
    size: "standard",
    detail: "Gratis coba 14 hari",
    price: "Mulai Rp 5.000/bln",
    priceNote: "atau Rp 50.000/tahun",
    cta: "Coba Gratis 14 Hari",
    href: "https://fin.goghotech.my.id/",
  },
  {
    name: "GoTest",
    description:
      "Latihan Test Koran (Kraepelin & Pauli) gratis dengan grafik stamina kerja, plus paket simulasi CAT SKD CPNS.",
    icon: TestIcon,
    tone: "amber",
    size: "standard",
    detail: "Gratis · Paket VIP tersedia",
    price: "Gratis / VIP Rp 49.000",
    priceNote: "sekali bayar untuk paket VIP",
    cta: "Mulai Latihan",
    href: "https://test.goghotech.my.id/",
  },
  {
    name: "GoGames",
    description:
      "5 mini games asah memori, hitung cepat bersuara, dan kartu ngobrol pasangan untuk rehat sejenak di sela aktivitas.",
    icon: GameIcon,
    tone: "rose",
    size: "wide",
    detail: "Langsung main di browser",
    price: "Gratis dimainkan",
    priceNote: "tanpa perlu install",
    cta: "Main Sekarang",
    href: "https://games.goghotech.my.id/",
  },
];

const services = [
  {
    label: "01 / WEBSITE",
    name: "GoWeb",
    subtitle: "Pembuatan Website Kustom",
    description:
      "Website profil usaha, toko online, hingga dashboard web kustom yang cepat dibuka di HP maupun laptop.",
    icon: CodeIcon,
    href: "https://goweb-sigma.vercel.app/",
  },
  {
    label: "02 / UNDANGAN",
    name: "GoVite",
    subtitle: "Undangan Pernikahan Digital",
    description:
      "Undangan web elegan yang mudah dibagikan lewat WhatsApp, lengkap dengan nama tamu, peta lokasi, dan RSVP.",
    icon: SparkIcon,
    href: "https://inv.goghotech.my.id/",
  },
  {
    label: "03 / PROPERTI",
    name: "GoKost",
    subtitle: "Aplikasi Manajemen Kost",
    description:
      "Catat kamar kosong, tagihan bulanan, dan data penghuni kost dalam satu layar tanpa pembukuan kertas.",
    icon: BuildingIcon,
    href: null,
  },
];

function AppCard({ app }: { app: (typeof apps)[number] }) {
  const AppIcon = app.icon;
  return (
    <article className={`app-card app-${app.tone} ${app.size === "wide" ? "app-wide" : ""}`}>
      <div className="app-top">
        <div className="app-icon"><AppIcon /></div>
        <span className="app-price-pill">{app.price}</span>
      </div>
      <div className={`app-preview preview-${app.name.toLowerCase()}`} aria-hidden="true">
        {app.name === "GoNotes" && <>
          <div className="preview-note"><i /><span /><span /><b /></div>
          <div className="preview-note back"><i /><span /><span /></div>
        </>}
        {app.name === "GoLib" && <div className="book-stack"><i /><i /><i /><i /></div>}
        {app.name === "GoFin" && <>
          <div className="fin-ring"><span>68%</span></div>
          <div className="fin-line"><i /><i /><i /><i /><i /></div>
        </>}
        {app.name === "GoTest" && <div className="test-score"><span>9/10</span><i>Akurat</i></div>}
        {app.name === "GoGames" && <>
          <div className="game-board">{[0,1,2,3,4,5,6,7,8].map((cell) => <i key={cell} />)}</div>
          <div className="game-score">SKOR<br/><b>12.480</b></div>
        </>}
      </div>
      <div className="app-content">
        <span className="eyebrow">{app.detail} · {app.priceNote}</span>
        <h3>{app.name}</h3>
        <p>{app.description}</p>
        <a
          className="text-link"
          href={app.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          {app.cta} <Arrow />
        </a>
      </div>
    </article>
  );
}

export default function App() {
  const waStudent =
    "https://wa.me/6282233447474?text=" +
    encodeURIComponent("Halo Goghotech, saya ingin daftar les privat GoEdukasi untuk siswa.");
  const waTutor =
    "https://wa.me/6282233447474?text=" +
    encodeURIComponent("Halo Goghotech, saya tertarik bergabung sebagai pengajar di GoEdukasi.");

  return (
    <div className="site-shell">
      <header className="nav-wrap">
        <nav className="nav container" aria-label="Navigasi utama">
          <a className="logo" href="#top">
            <img src="/logo.png" alt="" width={32} height={32} />
            <span>Goghotech</span>
          </a>
          <div className="nav-links">
            <a href="#apps">Aplikasi</a>
            <a href="#services">Layanan</a>
            <a href="#education">GoEdukasi</a>
          </div>
          <Button href="#contact" variant="dark">Hubungi Kami <Arrow /></Button>
        </nav>
      </header>

      <main>
        <section className="hero container" id="top">
          <div className="hero-glow" aria-hidden="true" />
          <div className="hero-layout">
            <div className="hero-copy-wrap">
              <h1>Aplikasi harian praktis,<br />mulai <span>Rp 5.000/bulan.</span></h1>
              <p className="hero-copy">
                Dari catat keuangan, baca buku digital, atur jadwal &amp; kebiasaan, sampai
                latihan psikotes. Langsung bisa dicoba gratis pakai akun Google — ringan
                dibuka di HP maupun laptop.
              </p>
              <div className="hero-actions">
                <Button href="#apps">Lihat Semua Aplikasi <Arrow /></Button>
                <Button href="#services" variant="secondary">Jasa Website &amp; Undangan</Button>
              </div>
              <div className="hero-proof">
                <div><strong>Rp 5rb</strong><span>Mulai<br />per bulan</span></div>
                <div><strong>5</strong><span>Aplikasi<br />siap pakai</span></div>
                <div><strong>Gratis</strong><span>Coba dulu<br />via Google</span></div>
              </div>
            </div>
            <div className="hero-stage" aria-label="Pratinjau aplikasi Goghotech">
              <div className="stage-grid" />
              <div className="stage-word">GO</div>
              <div className="stage-label label-one">RINGAN &amp; CEPAT<br /><b>DI HP ATAU LAPTOP</b></div>
              <div className="stage-label label-two">MULAI RP 5.000/BLN<br /><b>ATAU RP 50.000/THN</b></div>
              <div className="product-window window-notes">
                <div className="window-bar"><span>GoNotes</span><i /><i /></div>
                <small>FOKUS HARI INI</small>
                <strong>Bereskan target<br />lebih tenang.</strong>
                <div className="window-lines"><i /><i /><i /></div>
              </div>
              <div className="product-window window-fin">
                <div className="window-bar"><span>GoFin</span><i /></div>
                <span className="balance-label">SISA ANGGARAN</span>
                <strong>+18,4%</strong>
                <div className="stage-chart">{[38,52,45,70,62,86,74,96].map((height, index) => <i key={index} style={{ height: `${height}%` }} />)}</div>
              </div>
              <div className="stage-orb">
                <span>G</span>
                <i />
              </div>
              <div className="stage-ticker">
                <span>CATAT</span><i /> <span>BACA</span><i /> <span>LATIHAN</span>
              </div>
              <div className="stage-status">
                <i /><span>Langsung jalan<br /><b>tanpa ribet install</b></span>
              </div>
            </div>
          </div>
          <div className="hero-marquee" aria-hidden="true">
            <div>
              <span>GONOTES · RP 5.000/BLN</span><i /> <span>GOLIB · RP 5.000/BLN</span><i />
              <span>GOFIN · RP 5.000/BLN</span><i /> <span>GOTEST · SIMULASI CPNS</span><i />
              <span>GOGAMES · GRATIS</span><i /> <span>GONOTES · RP 5.000/BLN</span><i />
              <span>GOLIB · RP 5.000/BLN</span><i /> <span>GOFIN · RP 5.000/BLN</span><i />
            </div>
          </div>
        </section>

        <section className="section apps-section" id="apps">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="kicker">01 / APLIKASI SIAP PAKAI</span>
                <h2>Pilih yang kamu butuh,<br /><em>coba gratis dulu.</em></h2>
              </div>
              <p>
                GoNotes, GoLib, dan GoFin cukup <strong>Rp 5.000/bulan</strong> atau hemat{" "}
                <strong>Rp 50.000/tahun</strong>. Bayar praktis lewat DANA, ShopeePay, atau QRIS.
              </p>
            </div>
            <div className="bento-grid">
              {apps.map((app) => <AppCard key={app.name} app={app} />)}
            </div>
          </div>
        </section>

        <section className="services-section" id="services">
          <div className="service-glow" aria-hidden="true" />
          <div className="container">
            <div className="section-heading inverse">
              <div>
                <span className="kicker">02 / LAYANAN BISNIS</span>
                <h2>Butuh website atau<br /><em>sistem khusus?</em></h2>
              </div>
              <p>
                Kami bantu wujudkan website usaha, undangan pernikahan digital, hingga sistem
                kelola kost yang rapi dan siap langsung dipakai.
              </p>
            </div>
            <div className="service-grid">
              {services.map((service, index) => {
                const ServiceIcon = service.icon;
                return (
                  <article className="service-card" key={service.name}>
                    <div className={`service-visual service-visual-${index + 1}`}>
                      {index === 0 && <div className="mini-browser">
                        <div><i /><i /><i /></div>
                        <span /><span /><span />
                        <b>↗</b>
                      </div>}
                      {index === 1 && <div className="mini-invite">
                        <i className="invite-orbit" />
                        <span>G</span><small>UNDANGAN DIGITAL</small>
                      </div>}
                      {index === 2 && <div className="mini-kost">
                        <div className="kost-head">
                          <span>KAMAR</span>
                          <b>92%</b>
                        </div>
                        <div className="kost-rooms">
                          <i className="occupied" /><i className="occupied" /><i className="occupied" />
                          <i className="occupied" /><i className="occupied" /><i />
                        </div>
                        <div className="kost-foot"><i /><span>TAGIHAN RAPI</span></div>
                      </div>}
                      <div className="service-icon"><ServiceIcon /></div>
                    </div>
                    <span className="service-label">{service.label}</span>
                    <h3>{service.name}</h3>
                    <h4>{service.subtitle}</h4>
                    <p>{service.description}</p>
                    {service.href ? (
                      <a
                        className="button button-light"
                        href={service.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Lihat Detail <Arrow />
                      </a>
                    ) : (
                      <Button variant="light" disabled>Segera Hadir</Button>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="education-section" id="education">
          <div className="container education-grid">
            <div className="education-copy">
              <span className="kicker">03 / GOEDUKASI</span>
              <h2>Les privat yang<br />pas dengan <span>ritmemu.</span></h2>
              <p>
                Temukan pengajar privat untuk belajar online maupun tatap muka. Jadwal bisa
                diatur sesuai kesibukan dan materi mengikuti kebutuhan siswa.
              </p>
              <ul>
                <li><span>✓</span> Pengajar berpengalaman dan terseleksi</li>
                <li><span>✓</span> Bisa belajar online atau tatap muka</li>
                <li><span>✓</span> Materi dan jadwal fleksibel sesuai kebutuhan</li>
              </ul>
              <div className="education-actions">
                <Button href={waStudent} external>Daftar Siswa <Arrow /></Button>
                <Button href={waTutor} variant="secondary" external>Gabung Pengajar</Button>
              </div>
            </div>
            <div className="education-art" aria-label="Ilustrasi les privat GoEdukasi">
              <div className="art-grid" />
              <div className="orbit orbit-one" />
              <div className="orbit orbit-two" />
              <div className="cap">
                <div className="cap-top" />
                <div className="cap-base" />
                <div className="cap-tassel" />
              </div>
              <div className="float-card card-student"><span>Progres belajar</span><strong>+24%</strong></div>
              <div className="float-card card-session"><i /><span>Sesi selesai</span></div>
              <div className="art-pill">BELAJAR • PAHAM • BERKEMBANG</div>
            </div>
          </div>
        </section>
      </main>

      <footer id="contact">
        <div className="container footer-grid">
          <div className="footer-brand">
            <a className="logo logo-light" href="#top">
              <img src="/logo.png" alt="" width={32} height={32} />
              <span>Goghotech</span>
            </a>
            <p>
              Aplikasi harian terjangkau dan layanan web praktis untuk membantu aktivitas
              kerja, belajar, dan usahamu.
            </p>
          </div>
          <div>
            <h3>Aplikasi</h3>
            <a href="https://notes.goghotech.my.id/" target="_blank" rel="noopener noreferrer">GoNotes (Rp 5.000/bln)</a>
            <a href="https://lib.goghotech.my.id/" target="_blank" rel="noopener noreferrer">GoLib (Rp 5.000/bln)</a>
            <a href="https://fin.goghotech.my.id/" target="_blank" rel="noopener noreferrer">GoFin (Rp 5.000/bln)</a>
            <a href="https://test.goghotech.my.id/" target="_blank" rel="noopener noreferrer">GoTest</a>
            <a href="https://games.goghotech.my.id/" target="_blank" rel="noopener noreferrer">GoGames</a>
          </div>
          <div>
            <h3>Layanan</h3>
            <a href="https://goweb-sigma.vercel.app/" target="_blank" rel="noopener noreferrer">GoWeb</a>
            <a href="https://inv.goghotech.my.id/" target="_blank" rel="noopener noreferrer">GoVite</a>
            <a href="#services">GoKost</a>
            <a href="#education">GoEdukasi</a>
          </div>
          <div>
            <h3>Kontak</h3>
            <p style={{ margin: "0 0 8px", fontSize: "0.9rem", lineHeight: 1.5, opacity: 0.8 }}>
              Jl. Mayjen Widodo Wangkal Gading Probolinggo
            </p>
            <a href="tel:082233447474">No. Telepon: 082233447474</a>
            <a href="mailto:goghotech123@gmail.com">goghotech123@gmail.com</a>
            <a href="https://wa.me/6282233447474" target="_blank" rel="noopener noreferrer">WhatsApp</a>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© 2026 Goghotech.</span>
          <div><a href="#apps">Aplikasi</a><a href="#services">Layanan</a></div>
        </div>
      </footer>
    </div>
  );
}
