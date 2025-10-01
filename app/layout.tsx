import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'The New Market Wizards',
  description: 'The New Market Wizards - Complete Book Content',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
