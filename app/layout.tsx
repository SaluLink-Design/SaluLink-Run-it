import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Authi 1.0 - Clinical Condition Analyzer',
  description: 'Identify Cardiovascular and Endocrine conditions from clinical notes',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}

