import type { Metadata } from 'next';
import '../index.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://goghotech.my.id'),
  title: 'Goghotech — Ekosistem Aplikasi Digital & Studio Web',
  description: 'Ekosistem aplikasi produktivitas, edukasi, dan layanan digital Indonesia.',
  icons: {
    icon: '/logo.png',
    apple: '/logo.png',
  },
  openGraph: {
    title: 'Goghotech',
    description: 'Ekosistem aplikasi produktivitas, edukasi, dan layanan digital Indonesia.',
    url: 'https://goghotech.my.id',
    siteName: 'Goghotech',
    locale: 'id_ID',
    type: 'website',
    images: [{ url: '/logo.png' }],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
