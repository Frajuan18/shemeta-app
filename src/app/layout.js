// app/layout.js
"use client";

import { Inter } from 'next/font/google';
import { usePathname } from 'next/navigation';
import './globals.css';
import { AuthProvider } from './contexts/AuthContext';
import Navbar from './components/Navbar';

const inter = Inter({ subsets: ['latin'] });

export default function RootLayout({ children }) {
  const pathname = usePathname();
  const isAuthPage = pathname === '/login' || pathname === '/signup';
  
  return (
    <html lang="en">
      <body className={inter.className}>
        <AuthProvider>
          {!isAuthPage && <Navbar />}
          <main className={!isAuthPage ? 'pt-16' : ''}>
            {children}
          </main>
        </AuthProvider>
      </body>
    </html>
  );
}