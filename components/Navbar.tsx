'use client';

import { usePathname, useRouter } from 'next/navigation';
import Cookies from 'js-cookie';
import { LogOut } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const u = Cookies.get('user');
    if (u) {
      try {
        setUser(JSON.parse(u));
      } catch (e) { }
    }
  }, []);

  const handleLogout = () => {
    Cookies.remove('token');
    Cookies.remove('user');
    router.push('/login');
  };

  if (!user) return null; // Don't show generic navbar if not logged in (handled by layout if needed)

  return (
    <nav className="bg-[#1f7a68] text-white">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-2">
            <span className="font-extrabold text-xl tracking-tight">Clinic Queue</span>
            {user.clinicName && (
              <span className="text-gray-200 text-sm ml-2 font-medium">{user.clinicName}</span>
            )}
            <span className="bg-white/20 text-white text-xs px-2 py-0.5 rounded-full font-medium ml-2 relative top-[1px]">
              {user.role}
            </span>
          </div>

          <div className="flex items-center space-x-8 text-sm font-medium">
            {/* Dynamic links based on role */}
            {user.role === 'admin' && (
              <>
                <a href="/admin" className={`hover:text-gray-200 transition-colors ${pathname === '/admin' ? '' : 'opacity-80'}`}>My Clinic</a>
                <a href="/admin/users" className={`hover:text-gray-200 transition-colors ${pathname === '/admin/users' ? '' : 'opacity-80'}`}>Users</a>
              </>
            )}
            {user.role === 'patient' && (
               <>
                 <a href="/patient" className="hover:text-gray-200 transition-colors opacity-80">Dashboard</a>
                 <a href="/patient/book" className="hover:text-gray-200 transition-colors opacity-80">Book Appointment</a>
                 <a href="/patient" className="hover:text-gray-200 transition-colors opacity-80">My Appointments</a>
                 <a href="/patient/prescriptions" className="hover:text-gray-200 transition-colors opacity-80">My Prescriptions</a>
                 <a href="/patient/reports" className="hover:text-gray-200 transition-colors opacity-80">My Reports</a>
               </>
            )}
            {user.role === 'receptionist' && (
              <>
                <a href="/receptionist" className="hover:text-gray-200 transition-colors opacity-80">Queue (manage)</a>
                <a href="/receptionist" className="hover:text-gray-200 transition-colors opacity-80">TV display</a>
              </>
            )}
            {user.role === 'doctor' && (
              <>
                <a href="/doctor" className="hover:text-gray-200 transition-colors opacity-80">Today's Queue</a>
                <a href="/doctor/patients" className="hover:text-gray-200 transition-colors opacity-80">My Patients</a>
              </>
            )}

            <button
              onClick={handleLogout}
              className="bg-white/20 hover:bg-white/30 text-white px-4 py-1.5 rounded text-sm transition-colors font-medium border border-transparent hover:border-white/10"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
