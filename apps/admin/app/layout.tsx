import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';
import localFont from 'next/font/local';
const nunito = localFont({ src: './fonts/Nunito-Bold.ttf', weight: '700', style: 'normal', display: 'swap', variable: '--font-heading' });

export const metadata: Metadata = {
  title: 'CleanCall | Operator Console Demo',
  description: 'CleanCall engineering demonstration — no real users, payments, or vetting.'
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en-GB" className={nunito.variable}><body>{children}</body></html>;
}
