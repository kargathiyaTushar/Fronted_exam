'use client';

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Cookies from 'js-cookie';

export default function AuthGuard({ children, allowedRoles }: { children: React.ReactNode, allowedRoles?: string[] }) {
  const router = useRouter();
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    const token = Cookies.get('token');
    const userStr = Cookies.get('user');

    if (!token || !userStr) {
      router.push('/login');
      return;
    }

    try {
      const user = JSON.parse(userStr);
      const userRoleLower = (user.role || '').toLowerCase();
      
      if (allowedRoles && !allowedRoles.some(r => r.toLowerCase() === userRoleLower)) {
        // Redirection based on role if unauthorized
        switch (userRoleLower) {
          case 'admin': router.push('/admin'); break;
          case 'patient': router.push('/patient'); break;
          case 'doctor': router.push('/doctor'); break;
          case 'receptionist': router.push('/receptionist'); break;
          default: router.push('/login');
        }
        return;
      }
      setAuthorized(true);
    } catch {
      router.push('/login');
    }
  }, [router, allowedRoles]);

  if (!authorized) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-700"></div>
      </div>
    );
  }

  return <>{children}</>;
}
