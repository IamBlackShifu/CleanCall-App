import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';

export const metadata: Metadata = {
  title: 'CleanCall | Operator Console Demo',
  description: 'CleanCall engineering demonstration — no real users, payments, or vetting.'
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en-GB"><body>{children}</body></html>;
}
