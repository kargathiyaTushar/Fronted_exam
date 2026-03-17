'use client';

import { useEffect, useState } from 'react';
import { fetchApi } from '@/lib/api';
import { format } from 'date-fns';

export default function PatientPrescriptions() {
  const [prescriptions, setPrescriptions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchApi('/prescriptions/my')
      .then((res) => setPrescriptions(res || []))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-4xl mx-auto mt-6">
      <h1 className="text-2xl font-bold text-[#1f7a68] mb-6">My Prescriptions</h1>

      {loading ? (
        <div className="text-gray-500">Loading prescriptions...</div>
      ) : error ? (
        <div className="text-red-500 bg-red-50 p-4 rounded-lg">{error}</div>
      ) : prescriptions.length === 0 ? (
        <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 text-center">
          <p className="text-gray-500">You don't have any prescriptions yet.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {prescriptions.map((p) => (
            <div key={p.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="bg-[#1f7a68]/5 px-6 py-4 border-b border-[#1f7a68]/10 flex justify-between items-center">
                 <div>
                   <h3 className="font-bold text-[#1f7a68]">
                     Dr. {p.doctor?.name || 'Unknown'}
                   </h3>
                   <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                     {p.appointment?.appointmentDate ? format(new Date(p.appointment.appointmentDate), 'MMM dd, yyyy') : 'Unknown Date'}
                   </span>
                 </div>
              </div>
              <div className="p-6">
                 <h4 className="text-sm font-semibold text-gray-500 mb-4 uppercase tracking-wider">Medicines</h4>
                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                   {Array.isArray(p.medicines) && p.medicines.map((m: any, idx: number) => (
                     <div key={idx} className="bg-gray-50 p-4 rounded-lg border border-gray-100">
                       <p className="font-bold text-gray-800 text-lg mb-1">{m.name}</p>
                       <p className="text-sm text-gray-600 font-medium">{m.dosage}</p>
                       <p className="text-sm text-gray-500">{m.duration}</p>
                     </div>
                   ))}
                   {!Array.isArray(p.medicines) && (
                     <div className="bg-gray-50 p-4 rounded-lg border border-gray-100 col-span-full">
                       {p.medicines || 'No medicines listed.'}
                     </div>
                   )}
                 </div>
                 
                 {p.notes && (
                   <div className="bg-amber-50 rounded-lg p-4 border border-amber-100">
                     <h4 className="text-sm font-semibold text-amber-800 mb-1">Doctor's Notes</h4>
                     <p className="text-sm text-amber-900">{p.notes}</p>
                   </div>
                 )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
