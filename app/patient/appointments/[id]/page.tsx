'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { fetchApi } from '@/lib/api';
import { format } from 'date-fns';

export default function AppointmentDetails() {
  const { id } = useParams();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchApi(`/appointments/${id}`)
      .then((res) => setData(res))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div>Loading details...</div>;
  if (error) return <div className="text-red-500">{error}</div>;
  if (!data) return <div>No data found.</div>;

  return (
    <div className="max-w-4xl mx-auto py-6">
      <h1 className="text-2xl font-bold text-[#1f7a68] mb-6 border-b pb-4">
        Appointment Details
      </h1>

      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8 flex flex-col md:flex-row justify-between gap-4">
        <div>
          <h2 className="text-sm font-semibold text-gray-500 mb-1">Date & Time</h2>
          <p className="text-lg font-bold text-gray-800">
            {data.appointmentDate ? format(new Date(data.appointmentDate), 'MMMM dd, yyyy') : 'Unknown Date'} | {data.timeSlot}
          </p>
        </div>
        
        <div>
          <h2 className="text-sm font-semibold text-gray-500 mb-1">Status</h2>
          <span className={`px-3 py-1 text-sm rounded-full font-medium inline-block
            ${data.status === 'done' ? 'bg-green-100 text-green-800' :
              (data.status === 'in_progress' || data.status === 'in-progress') ? 'bg-blue-100 text-blue-800' :
              data.status === 'skipped' ? 'bg-red-100 text-red-800' :
              'bg-yellow-100 text-yellow-800'
            }`}>
            {data.status.toUpperCase()}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Prescription */}
        <div className="bg-teal-50 p-6 rounded-xl border border-teal-100 shadow-sm">
          <h2 className="text-xl font-bold text-[#1f7a68] mb-4 flex items-center gap-2">
            Prescription
          </h2>
          {data.prescription ? (
            <div className="space-y-4 text-gray-700">
              <div>
                <span className="font-semibold block mb-2">Medicines:</span>
                <div className="bg-white p-4 rounded-lg shadow-sm text-sm border border-teal-50 space-y-2">
                  {Array.isArray(data.prescription.medicines) ? data.prescription.medicines.map((m: any, i: number) => (
                    <div key={i} className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b last:border-0 pb-2 last:pb-0">
                      <span className="font-bold text-gray-800 text-base">{m.name}</span>
                      <span className="text-gray-500">{m.dosage || ''} &bull; {m.duration || ''}</span>
                    </div>
                  )) : (
                    <span>{data.prescription.medicines || 'None'}</span>
                  )}
                </div>
              </div>
              <div>
                <span className="font-semibold block mb-1">Notes:</span>
                <p className="bg-white p-4 rounded-lg shadow-sm text-sm border border-teal-50">
                  {data.prescription.notes || 'None'}
                </p>
              </div>
            </div>
          ) : (
             <div className="text-[#1f7a68] bg-white bg-opacity-50 p-6 rounded-lg text-center text-sm font-medium">
               No prescription written yet.
             </div>
          )}
        </div>

        {/* Report */}
        <div className="bg-indigo-50 p-6 rounded-xl border border-indigo-100 shadow-sm">
          <h2 className="text-xl font-bold text-indigo-800 mb-4 flex items-center gap-2">
            Medical Report
          </h2>
          {data.report ? (
             <div className="space-y-4 text-gray-700">
             <div>
               <span className="font-semibold block mb-2">Diagnosis:</span>
               <p className="bg-white p-4 rounded-lg shadow-sm text-sm border border-indigo-50 font-bold text-gray-800">
                 {data.report.diagnosis || 'None'}
               </p>
             </div>
             <div>
               <span className="font-semibold block mb-2">Tests:</span>
               <p className="bg-white p-4 rounded-lg shadow-sm text-sm border border-indigo-50">
                 {data.report.testRecommended || 'None'}
               </p>
             </div>
             <div>
               <span className="font-semibold block mb-2">Remarks:</span>
               <p className="bg-white p-4 rounded-lg shadow-sm text-sm border border-indigo-50 text-gray-600">
                 {data.report.remarks || 'None'}
               </p>
             </div>
           </div>
          ) : (
            <div className="text-indigo-600 bg-white bg-opacity-50 p-6 rounded-lg text-center text-sm font-medium">
              No medical report created yet.
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
