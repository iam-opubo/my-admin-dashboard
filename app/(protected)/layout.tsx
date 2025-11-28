'use client';

import { SessionProvider } from 'next-auth/react';
import { ReactNode } from 'react';
import Sidebar from '@/components/Sidebar';
import Navbar from '@/components/Navbar';
import ProtectedRoute from '@/components/ProtectedRoute';

export default function ProtectedLayout({ children }: { children: ReactNode }) {
  return (
    <SessionProvider>
      <ProtectedRoute>
        <div className="flex">
          <Sidebar />
          <div className="flex-1 ml-64">
            <Navbar />
            <main className="pt-16 p-8">{children}</main>
          </div>
        </div>
      </ProtectedRoute>
    </SessionProvider>
  );
}
