'use client';

import { usePathname } from 'next/navigation';
import Navbar from './Navbar';

export default function LayoutWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isLogin = pathname === '/login' || pathname === '/';

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {!isLogin && <Navbar />}
      <main className="flex-1">
        {children}
      </main>
    </div>
  );
}
