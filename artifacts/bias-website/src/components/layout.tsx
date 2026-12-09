import { ReactNode } from 'react';
import { Navbar } from './navbar';
import { Footer } from './footer';
import { Cursor } from './cursor';

interface LayoutProps { children: ReactNode; }

export function Layout({ children }: LayoutProps) {
  return (
    <>
      <Cursor />
      <Navbar />
      <main style={{ position: 'relative', zIndex: 1 }}>
        {children}
      </main>
      <Footer />
    </>
  );
}
