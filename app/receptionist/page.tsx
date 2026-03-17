'use client';

import { useEffect, useState } from 'react';
import { fetchApi } from '@/lib/api';

export default function ReceptionistDashboard() {
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [queue, setQueue] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const loadQueue = async (fetchDate: string) => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchApi(`/queue?date=${fetchDate}`);
      setQueue(data);
    } catch (err: any) {
      setError(err.message || 'Failed to load queue');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadQueue(date);
  }, [date]);

  const updateStatus = async (id: string, newStatus: string) => {
    try {
      await fetchApi(`/queue/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({ status: newStatus }),
      });
      loadQueue(date);
    } catch (err: any) {
      alert(err.message || 'Failed to update status');
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-[#1f7a68] mb-6 flex items-center gap-2">
        TV display &ndash; Queue
      </h1>

      <div className="bg-white p-6 rounded-xl shadow-sm mb-8 max-w-4xl flex flex-col gap-6">
        <div className="flex items-center gap-4 text-sm font-bold text-black border-b pb-6">
          <label>Date</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="px-4 py-2 text-black border border-gray-300 rounded focus:ring-[#1f7a68] outline-none w-48 font-medium bg-white"
          />
        </div>
        
        {loading ? (
          <div className="text-gray-500">Loading queue...</div>
        ) : error ? (
          <div className="text-red-500">{error}</div>
        ) : queue.length === 0 ? (
          <div className="text-gray-500">No appointments found for this date.</div>
        ) : (
          <div className="flex flex-col gap-4">
            {queue.map((q) => (
              <div key={q.id} className="flex items-center gap-4">
                <div className="bg-[#1f7a68] text-white py-1 px-3 rounded-md text-sm font-bold min-w-[2.5rem] text-center">
                  {q.tokenNumber || '-'}
                </div>
                <div className="text-gray-800 font-medium">
                  {q.appointment?.patient ? q.appointment.patient.name : 'Unknown Patient'}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Admin management tools conditionally matching "Queue (manage)" mockup... */}
      <h2 className="text-xl font-bold text-[#1f7a68] mb-4 mt-12">Queue Management Station</h2>
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 max-w-6xl">
        <h2 className="text-lg font-bold text-gray-800 mb-4 p-6 border-b">Manage Queue for {date}</h2>
        
        {loading ? (
          <div className="p-6">Loading queue...</div>
        ) : error ? (
          <div className="p-6 text-red-500">{error}</div>
        ) : queue.length === 0 ? (
          <div className="p-10 text-center text-gray-500">No appointments found for this date.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b text-sm font-semibold text-gray-600">
                  <th className="py-3 px-6">Token</th>
                  <th className="py-3 px-6">Patient</th>
                  <th className="py-3 px-6">Time Slot</th>
                  <th className="py-3 px-6">Status</th>
                  <th className="py-3 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {queue.map((q) => (
                   <tr key={q.id} className="border-b last:border-0 hover:bg-gray-50 transition-colors">
                     <td className="py-4 px-6 font-mono text-gray-800">{q.tokenNumber || '-'}</td>
                     <td className="py-4 px-6 text-gray-800 font-medium">
                       {q.appointment?.patient ? q.appointment.patient.name : 'Unknown Patient'}
                     </td>
                     <td className="py-4 px-6 text-gray-600 text-sm">
                       {q.appointment ? q.appointment.timeSlot : '-'}
                     </td>
                     <td className="py-4 px-6">
                       <span className={`px-3 py-1 text-xs rounded-full font-bold uppercase
                         ${q.status === 'done' ? 'bg-green-100 text-green-700' :
                           (q.status === 'in_progress' || q.status === 'in-progress') ? 'bg-blue-100 text-blue-700' :
                           q.status === 'skipped' ? 'bg-red-100 text-red-700' :
                           'bg-yellow-100 text-yellow-700'
                         }`}>
                         {q.status.replace('_', ' ')}
                       </span>
                     </td>
                     <td className="py-4 px-6 text-right space-x-2">
                       {q.status === 'waiting' && (
                         <div className="flex gap-2">
                          <button
                            onClick={() => updateStatus(q.id, 'in-progress')}
                            disabled={q.status !== 'waiting'}
                            className="bg-blue-100 hover:bg-blue-200 text-blue-800 px-3 py-1.5 rounded text-xs font-bold disabled:opacity-50"
                          >
                            Mark In-Progress
                          </button>
                          <button
                            onClick={() => updateStatus(q.id, 'skipped')}
                            disabled={q.status !== 'waiting'}
                            className="bg-red-100 hover:bg-red-200 text-red-800 px-3 py-1.5 rounded text-xs font-bold disabled:opacity-50"
                          >
                            Skip
                          </button>
                        </div>
                       )}
                       {(q.status === 'in_progress' || q.status === 'in-progress') && (
                         <button
                           onClick={() => updateStatus(q.id, 'done')}
                           className="bg-green-100 hover:bg-green-200 text-green-800 px-3 py-1.5 rounded text-xs font-bold transition-colors shadow-sm"
                         >
                           Mark Done
                         </button>
                       )}
                       {(q.status === 'done' || q.status === 'skipped') && (
                         <span className="text-gray-400 text-xs font-medium">No actions</span>
                       )}
                     </td>
                   </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
