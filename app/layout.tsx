import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '3D Parkour Game',
  description: 'A 3D parkour game built with Next.js, React Three Fiber, and Rapier physics',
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
