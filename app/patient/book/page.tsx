'use client';

import { useState } from 'react';
import { fetchApi } from '@/lib/api';
import { useRouter } from 'next/navigation';

export default function BookAppointment() {
  const [date, setDate] = useState('');
  const [timeSlot, setTimeSlot] = useState('10:00-10:15');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  const handleBook = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await fetchApi('/appointments', {
        method: 'POST',
        body: JSON.stringify({ appointmentDate: date, timeSlot }),
      });
      router.push('/patient');
    } catch (err: any) {
      setError(err.message || 'Failed to book appointment.');
    } finally {
      setLoading(false);
    }
  };

  // Generate tomorrow or min date
  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="max-w-4xl mx-auto mt-6">
      <h1 className="text-2xl font-bold text-[#1f7a68] mb-6">Book Appointment</h1>

      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8 max-w-4xl">
        {error && <div className="text-red-500 mb-4 bg-red-50 p-3 rounded">{error}</div>}

        <form onSubmit={handleBook} className="space-y-6">
          <div className="border border-gray-200 rounded-lg p-4 space-y-4 shadow-sm pb-10">
            <div>
              <label className="block text-sm font-semibold text-black mb-2">Date</label>
              <input
                type="date"
                required
                min={today}
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-4 py-2 text-black border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1f7a68] focus:border-transparent outline-none transition-all"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-black mb-2">Time slot</label>
              <select
                value={timeSlot}
                onChange={(e) => setTimeSlot(e.target.value)}
                className="w-full px-4 py-2 border border-[#1f7a68] text-[#1f7a68] font-medium rounded-lg focus:ring-2 focus:ring-[#1f7a68] focus:border-transparent outline-none bg-white transition-all shadow-sm"
              >
                <option value="10:00-10:15">10:00 AM - 10:15 AM</option>
                <option value="11:30-11:45">11:30 AM - 11:45 AM</option>
                <option value="14:00-14:15">02:00 PM - 02:15 PM</option>
                <option value="16:00-16:15">04:00 PM - 04:15 PM</option>
              </select>
              <p className="text-sm font-medium text-gray-900 mt-3 border-t pt-2 max-w-max border-gray-100">Time slots are approximate based on queue.</p>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className="bg-[#1f7a68] hover:bg-teal-700 text-white font-bold py-2.5 px-6 rounded-lg shadow-sm transition-colors disabled:opacity-50"
              >
                {loading ? 'Booking...' : 'Book'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
