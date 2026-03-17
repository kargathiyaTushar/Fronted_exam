'use client';

import { useEffect, useState } from 'react';
import { fetchApi } from '@/lib/api';

export default function AdminDashboard() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchApi('/admin/clinic')
      .then((res) => setData(res))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div className="text-red-600">{error}</div>;

  return (
    <div>
      <h1 className="text-2xl font-bold text-[#1f7a68] mb-6">My Clinic</h1>
      
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-6 max-w-4xl">
        <h2 className="text-xl font-bold text-gray-800 mb-4">{data.name || 'Clinic Name'}</h2>
        
        <div className="flex items-center space-x-3 mb-6">
          <span className="text-gray-800 font-semibold text-sm">Clinic code:</span>
          <span className="bg-gray-200 text-gray-800 px-3 py-1 rounded font-mono text-sm border border-gray-200 shadow-inner">
            {data.code || 'CODE'}
          </span>
        </div>
        
        <p className="text-gray-500 text-sm mb-6">
          Share this code with patients, doctors, and receptionists so they can register and join your clinic.
        </p>
        
        <div className="text-sm font-medium text-gray-600">
          Users: {data.userCount || 0} &middot; Appointments: {data.appointmentCount || 0}
        </div>
      </div>
    </div>
  );
}
