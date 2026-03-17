'use client';

import { useEffect, useState } from 'react';
import { fetchApi } from '@/lib/api';
import { format } from 'date-fns';
import Link from 'next/link';

export default function PatientDashboard() {
  const [appointments, setAppointments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchApi('/appointments/my')
      .then((data) => setAppointments(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div>Loading appointments...</div>;
  if (error) return <div className="text-red-600">{error}</div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-[#1f7a68]">Patient Dashboard</h1>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-sm max-w-4xl mb-8">
        <h2 className="text-lg font-bold text-gray-800 mb-4">Welcome</h2>
        <p className="text-sm text-gray-700 mb-6">Use the menu to book an appointment, view your appointments, prescriptions, or medical reports.</p>
        
        <div className="flex flex-wrap gap-3">
          <Link
            href="/patient/book"
            className="bg-[#1f7a68] hover:bg-teal-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
          >
            Book Appointment
          </Link>
          <Link
            href="/patient"
            className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
          >
            My Appointments
          </Link>
          <Link
            href="/patient/prescriptions"
            className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
          >
            My Prescriptions
          </Link>
          <Link
            href="/patient/reports"
            className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
          >
            My Reports
          </Link>
        </div>
      </div>

      {appointments.length === 0 ? (
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 text-center text-gray-500">
          You have no appointments yet.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {appointments.map((app) => (
            <div key={app.id} className="bg-white rounded-lg shadow-sm border border-gray-100 p-5 hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-4">
                <div className="text-lg font-bold text-gray-800">
                  {app.appointmentDate ? format(new Date(app.appointmentDate), 'MMM dd, yyyy') : 'Unknown Date'}
                </div>
                <span className={`px-2 py-1 text-xs rounded-full font-medium ${
                  app.status === 'done' ? 'bg-green-100 text-green-800' :
                  (app.status === 'in_progress' || app.status === 'in-progress') ? 'bg-blue-100 text-blue-800' :
                  app.status === 'skipped' ? 'bg-red-100 text-red-800' :
                  'bg-yellow-100 text-yellow-800'
                }`}>
                  {app.status.replace('_', ' ').toUpperCase()}
                </span>
              </div>
              
              <div className="space-y-2 text-sm text-gray-600 mb-6">
                <div className="flex justify-between border-b pb-1">
                  <span>Slot Time</span>
                  <span className="font-medium text-gray-800">{app.timeSlot || 'Any'}</span>
                </div>
                {/* Assuming there might be a queue token we could show if populated, but keep it simple */}
              </div>

              <Link
                href={`/patient/appointments/${app.id}`}
                className="block w-full text-center border border-[#1f7a68] text-[#1f7a68] hover:bg-teal-50 px-4 py-2 rounded-lg text-sm font-bold transition-colors shadow-sm"
              >
                View Details
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
