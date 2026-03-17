'use client';

import { useEffect, useState } from 'react';
import { fetchApi } from '@/lib/api';
import { format } from 'date-fns';

export default function PatientReports() {
  const [reports, setReports] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchApi('/reports/my')
      .then((res) => setReports(res || []))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-4xl mx-auto mt-6">
      <h1 className="text-2xl font-bold text-[#1f7a68] mb-6">Medical Reports</h1>

      {loading ? (
        <div className="text-gray-500">Loading reports...</div>
      ) : error ? (
        <div className="text-red-500 bg-red-50 p-4 rounded-lg">{error}</div>
      ) : reports.length === 0 ? (
        <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 text-center">
          <p className="text-gray-500">You don't have any medical reports yet.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {reports.map((r) => (
            <div key={r.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="bg-indigo-50 px-6 py-4 border-b border-indigo-100 flex justify-between items-center">
                 <div>
                   <h3 className="font-bold text-indigo-800">
                     Dr. {r.doctor?.name || 'Unknown'}
                   </h3>
                   <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                     {r.appointment?.appointmentDate ? format(new Date(r.appointment.appointmentDate), 'MMM dd, yyyy') : 'Unknown Date'}
                   </span>
                 </div>
              </div>
              <div className="p-6">
                 <h4 className="text-sm font-semibold text-gray-500 mb-4 uppercase tracking-wider">Diagnosis</h4>
                 <div className="bg-gray-50 p-4 rounded-lg border border-gray-100 mb-6">
                   <p className="font-bold text-gray-800 text-lg">{r.diagnosis || 'None'}</p>
                 </div>
                 
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <div className="bg-gray-50 rounded-lg p-4 border border-gray-100">
                     <h4 className="text-sm font-semibold text-gray-800 mb-2">Tests Recommended</h4>
                     <p className="text-sm text-gray-600">{r.testRecommended || 'None'}</p>
                   </div>
                   <div className="bg-gray-50 rounded-lg p-4 border border-gray-100">
                     <h4 className="text-sm font-semibold text-gray-800 mb-2">Remarks</h4>
                     <p className="text-sm text-gray-600">{r.remarks || 'None'}</p>
                   </div>
                 </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
