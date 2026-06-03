import React from 'react';
import type { Metadata } from 'next';
import { AuthProvider } from '../context/AuthContext';
import { CartProvider } from '../context/CartContext';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { CartDrawer } from '../components/CartDrawer';
import '../styles/globals.css';

export const metadata: Metadata = {
  title: 'The Cap Store | Premium Streetwear Headwear',
  description: 'The ultimate vault for premium streetwear caps. Discover curated pieces from Supreme, BAPE, Off-White, Stüssy, and more.',
  keywords: 'caps, hats, streetwear, supreme, bape, off-white, stussy, snapbacks, dad caps, trucker hats',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" style={{ '--font-sans': 'system-ui, -apple-system, sans-serif', '--font-heading': 'system-ui, -apple-system, sans-serif' } as React.CSSProperties}>
      <body style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', paddingTop: 'var(--header-height)' }}>
        <AuthProvider>
          <CartProvider>
            <React.Suspense fallback={<header style={{ height: 'var(--header-height)' }}></header>}>
              <Header />
            </React.Suspense>
            <main style={{ flex: '1 0 auto' }}>{children}</main>
            <CartDrawer />
            <Footer />
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
