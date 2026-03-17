'use client';

import { useEffect, useState } from 'react';
import { fetchApi } from '@/lib/api';

export default function DoctorDashboard() {
  const [queue, setQueue] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Expanded state for writing prescriptions/reports
  const [expandedRow, setExpandedRow] = useState<string | null>(null);
  
  // Forms state
  const [medicines, setMedicines] = useState('');
  const [notes, setNotes] = useState('');
  const [diagnosis, setDiagnosis] = useState('');
  const [tests, setTests] = useState('');
  const [remarks, setRemarks] = useState('');
  
  const [formLoading, setFormLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'prescription' | 'report'>('prescription');
  const [successMsg, setSuccessMsg] = useState('');

  const loadQueue = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchApi('/doctor/queue');
      setQueue(data);
    } catch (err: any) {
      setError(err.message || 'Failed to load queue');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadQueue();
  }, []);

  const openForm = (appointmentId: string) => {
    setExpandedRow(appointmentId === expandedRow ? null : appointmentId);
    setSuccessMsg('');
    setActiveTab('prescription');
    setMedicines('');
    setNotes('');
    setDiagnosis('');
    setTests('');
    setRemarks('');
  };

  const handlePrescription = async (appointmentId: string, e: React.FormEvent) => {
    e.preventDefault();
    setFormLoading(true);
    setSuccessMsg('');
    try {
      // Map the string to an array of objects to match backend schema.
      const medicinesArray = [
        { name: medicines || 'Prescription', dosage: 'As prescribed', duration: 'As prescribed' }
      ];

      await fetchApi(`/prescriptions/${appointmentId}`, {
         method: 'POST',
         body: JSON.stringify({ medicines: medicinesArray, notes })
      });
      setSuccessMsg('Prescription added successfully!');
      setTimeout(() => setSuccessMsg(''), 3000);
    } catch (err: any) {
      alert(err.message || 'Failed to add prescription');
    } finally {
      setFormLoading(false);
    }
  };

  const handleReport = async (appointmentId: string, e: React.FormEvent) => {
    e.preventDefault();
    setFormLoading(true);
    setSuccessMsg('');
    try {
      await fetchApi(`/reports/${appointmentId}`, {
         method: 'POST',
         body: JSON.stringify({ diagnosis, testRecommended: tests, remarks })
      });
      setSuccessMsg('Report added successfully!');
      setTimeout(() => setSuccessMsg(''), 3000);
    } catch (err: any) {
      alert(err.message || 'Failed to add report');
    } finally {
      setFormLoading(false);
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-[#1f7a68] mb-6 flex items-center justify-between">
        Doctor Dashboard - Today's Queue
        <button 
          onClick={loadQueue}
          className="text-sm bg-white hover:bg-gray-50 text-teal-700 font-medium px-4 py-2 rounded-md shadow-sm border border-gray-200 transition-colors"
        >
          Refresh Data
        </button>
      </h1>

      <div className="bg-white rounded-lg shadow-sm border border-gray-100 max-w-7xl overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-gray-500">Loading today's queue...</div>
        ) : error ? (
           <div className="p-8 text-center text-red-500 bg-red-50">{error}</div>
        ) : queue.length === 0 ? (
          <div className="p-10 text-center text-gray-500 font-medium text-lg">No patients in the queue for today.</div>
        ) : (
          <div className="divide-y divide-gray-100">
            {queue.map((q) => (
              <div key={q.id} className="transition-colors hover:bg-teal-50/10">
                <div className="p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div className="flex gap-6 items-center flex-1">
                     <span className="font-mono text-xl font-extrabold text-teal-700 bg-teal-50 px-3 py-1 rounded w-16 text-center shadow-inner">
                       {q.tokenNumber || '-'}
                     </span>
                     <div>
                       <h3 className="text-lg font-bold text-gray-800 mb-1">
                         {q.patientName || 'Unknown Patient'}
                       </h3>
                       <div className="flex items-center gap-3 text-sm text-gray-500 font-medium">
                         <span>Status:</span>
                         <span className={`uppercase font-bold tracking-wide
                           ${(q.status === 'in_progress' || q.status === 'in-progress') ? 'text-blue-600' : 
                             q.status === 'done' ? 'text-green-600' : 
                             'text-gray-500'}`}>
                           {q.status.replace('_', ' ')}
                         </span>
                       </div>
                     </div>
                  </div>
                  
                  <button
                    onClick={() => openForm(q.appointmentId)}
                    className="shrink-0 bg-[#1f7a68] hover:bg-teal-700 text-white px-5 py-2.5 rounded-lg shadow-sm font-semibold transition-all"
                  >
                    {expandedRow === q.appointmentId ? 'Close Panel' : 'Write Docs'}
                  </button>
                </div>

                {/* Expanding Form Area */}
                {expandedRow === q.appointmentId && (
                  <div className="bg-gray-50 border-t border-gray-100 p-6 shadow-inner">
                    <div className="flex bg-white rounded-lg border border-gray-200 overflow-hidden w-fit mb-6 shadow-sm">
                       <button 
                         onClick={() => setActiveTab('prescription')}
                         className={`px-6 py-2.5 font-semibold text-sm transition-colors ${activeTab === 'prescription' ? 'bg-[#1f7a68] text-white' : 'text-gray-600 hover:bg-gray-50'}`}
                       >
                         Prescription
                       </button>
                       <button 
                         onClick={() => setActiveTab('report')}
                         className={`px-6 py-2.5 font-semibold text-sm transition-colors ${activeTab === 'report' ? 'bg-indigo-600 text-white' : 'text-gray-600 hover:bg-gray-50'}`}
                       >
                         Medical Report
                       </button>
                    </div>

                    {successMsg && (
                      <div className="mb-4 bg-green-100 border border-green-200 text-green-800 p-3 rounded text-sm font-semibold border-l-4 border-l-green-600 shadow-sm animate-pulse">
                        {successMsg}
                      </div>
                    )}

                    {activeTab === 'prescription' ? (
                       <form onSubmit={(e) => handlePrescription(q.appointmentId, e)} className="max-w-3xl space-y-4">
                         <div>
                           <label className="block text-sm font-bold text-black mb-2">Medicines</label>
                           <textarea
                             required
                             rows={4}
                             value={medicines}
                             onChange={(e) => setMedicines(e.target.value)}
                             placeholder="e.g. Paracetamol 500mg, 1 tablet 3 times a day"
                             className="w-full px-4 py-3 text-black border border-teal-200 rounded-lg focus:ring-2 focus:ring-teal-500 outline-none shadow-inner"
                           />
                         </div>
                         <div>
                           <label className="block text-sm font-bold text-black mb-2">Notes</label>
                           <textarea
                             rows={2}
                             value={notes}
                             onChange={(e) => setNotes(e.target.value)}
                             className="w-full px-4 py-3 text-black border border-teal-200 rounded-lg focus:ring-2 focus:ring-teal-500 outline-none shadow-inner"
                           />
                         </div>
                         <button
                           type="submit"
                           disabled={formLoading}
                           className="bg-[#1f7a68] hover:bg-teal-700 text-white font-bold py-2.5 px-6 rounded-lg shadow-md disabled:bg-teal-400 transition-colors"
                         >
                           {formLoading ? 'Saving...' : 'Save Prescription'}
                         </button>
                       </form>
                    ) : (
                       <form onSubmit={(e) => handleReport(q.appointmentId, e)} className="max-w-3xl space-y-4">
                         <div>
                           <label className="block text-sm font-bold text-black mb-2">Diagnosis</label>
                           <input
                             required
                             type="text"
                             value={diagnosis}
                             onChange={(e) => setDiagnosis(e.target.value)}
                             className="w-full px-4 py-3 text-black border border-indigo-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none shadow-inner"
                           />
                         </div>
                         <div>
                           <label className="block text-sm font-bold text-black mb-2">Tests Recommended</label>
                           <input
                             type="text"
                             value={tests}
                             onChange={(e) => setTests(e.target.value)}
                             className="w-full px-4 py-3 text-black border border-indigo-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none shadow-inner"
                           />
                         </div>
                         <div>
                           <label className="block text-sm font-bold text-black mb-2">Remarks</label>
                           <textarea
                             rows={2}
                             value={remarks}
                             onChange={(e) => setRemarks(e.target.value)}
                             className="w-full px-4 py-3 text-black border border-indigo-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none shadow-inner"
                           />
                         </div>
                         <button
                           type="submit"
                           disabled={formLoading}
                           className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2.5 px-6 rounded-lg shadow-md disabled:opacity-50 transition-colors"
                         >
                           {formLoading ? 'Saving...' : 'Save Report'}
                         </button>
                       </form>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
