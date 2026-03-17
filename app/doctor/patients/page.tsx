'use client';

import { useEffect, useState } from 'react';
import { fetchApi } from '@/lib/api';

export default function DoctorPatients() {
  return (
    <div className="max-w-7xl mx-auto mt-6">
      <h1 className="text-2xl font-bold text-[#1f7a68] mb-6">My Patients Directory</h1>
      
      <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 max-w-4xl text-center">
        <h2 className="text-lg font-bold text-gray-800 mb-2">Feature Not Yet Available</h2>
        <p className="text-gray-500">The historical patient directory API has not been implemented by the server yet.</p>
        <p className="text-gray-500 mt-2">Please use the <a href="/doctor" className="text-[#1f7a68] underline font-medium">Today's Queue</a> to manage active patients and write prescriptions.</p>
      </div>
    </div>
  );
}
