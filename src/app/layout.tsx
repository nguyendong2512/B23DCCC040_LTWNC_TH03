import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Providers } from './providers';
import { Header } from '@/components/Header';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'PTIT Found',
    template: '%s | PTIT Found',
  },
  description: 'Tìm đồ thất lạc trong trường PTIT',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="vi">
      <body>
        <Providers>
          <Header />
          <main className="main-content">{children}</main>
          <footer className="footer">
            PTIT Found – Hệ thống tìm kiếm đồ thất lạc dành cho sinh viên PTIT
          </footer>
        </Providers>
      </body>
    </html>
  );
}
