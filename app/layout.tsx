import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Posthawk × Next.js starter',
  description: 'Transactional email from a Next.js App Router project, sent through Posthawk.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
