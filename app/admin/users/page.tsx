'use client';

import { useEffect, useState } from 'react';
import { fetchApi } from '@/lib/api';

export default function AdminUsersPage() {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('patient');
  const [phone, setPhone] = useState('');
  const [formLoading, setFormLoading] = useState(false);
  const [error, setError] = useState('');

  const loadUsers = async () => {
    setLoading(true);
    try {
      const data = await fetchApi('/admin/users');
      setUsers(data);
    } catch (err: any) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleAddUser = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormLoading(true);
    setError('');
    try {
      await fetchApi('/admin/users', {
        method: 'POST',
        body: JSON.stringify({ name, email, password, role, phone }),
      });
      // Clear form
      setName('');
      setEmail('');
      setPassword('');
      setPhone('');
      setRole('patient');
      loadUsers();
    } catch (err: any) {
      setError(err.message || 'Failed to add user');
    } finally {
      setFormLoading(false);
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-[#1f7a68] mb-6 flex items-center gap-2">
        Clinic Users
      </h1>

      {/* Add User Form */}
      <div className="bg-white p-6 rounded-xl shadow-sm mb-8 max-w-4xl">
        <h2 className="text-lg font-bold text-gray-800 mb-2">Add receptionist, doctor, or patient</h2>
        <p className="text-sm font-medium text-gray-900 mb-6">Create a user in your clinic. They will sign in with the email and password you set (no registration).</p>

        {error && <div className="text-red-500 mb-4 text-sm">{error}</div>}

        <form onSubmit={handleAddUser} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-black mb-1">Name</label>
              <input
                required
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2 text-black border border-gray-300 rounded focus:ring-teal-500 focus:border-teal-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-black mb-1">Email</label>
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 text-black border border-blue-300 rounded focus:ring-teal-500 focus:border-teal-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-black mb-1">Password</label>
              <input
                required
                minLength={6}
                type="password"
                placeholder="Min 6 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3 py-2 text-black border border-gray-300 rounded focus:ring-teal-500 focus:border-teal-500 outline-none"
              />
            </div>
            <div className="flex gap-4">
              <div className="w-1/2">
                <label className="block text-sm font-semibold text-black mb-1">Role</label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full px-3 py-2 text-black border border-gray-300 rounded focus:ring-teal-500 focus:border-teal-500 outline-none bg-white"
                >
                  <option value="patient">Patient</option>
                  <option value="receptionist">Receptionist</option>
                  <option value="doctor">Doctor</option>
                </select>
              </div>
              <div className="w-1/2">
                <label className="block text-sm font-semibold text-black mb-1">Phone (optional)</label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3 py-2 text-black border border-gray-300 rounded focus:ring-teal-500 focus:border-teal-500 outline-none"
                />
              </div>
            </div>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={formLoading}
              className="bg-[#1f7a68] hover:bg-teal-700 text-white font-medium py-2 px-5 rounded text-sm disabled:opacity-50 transition-colors shadow-sm"
            >
              {formLoading ? 'Adding...' : 'Add user'}
            </button>
          </div>
        </form>
      </div>

      {/* Users List */}
      <div className="bg-white p-6 rounded-xl shadow-sm max-w-4xl border-t border-gray-50">
        <h2 className="text-lg font-bold text-gray-800 mb-6">Users in this clinic</h2>

        {loading ? (
          <div className="text-sm text-gray-500">Loading users...</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b text-sm font-semibold text-gray-700">
                  <th className="py-3 px-2">Name</th>
                  <th className="py-3 px-2">Email</th>
                  <th className="py-3 px-2">Role</th>
                  <th className="py-3 px-2">Phone</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u.id} className="border-b border-gray-100 last:border-0 hover:bg-gray-50">
                    <td className="py-3 px-2 text-sm text-gray-800">{u.name}</td>
                    <td className="py-3 px-2 text-sm text-gray-600">{u.email}</td>
                    <td className="py-3 px-2">
                      <span className="bg-sky-100 text-sky-800 px-2.5 py-1 rounded text-xs font-medium">
                        {u.role}
                      </span>
                    </td>
                    <td className="py-3 px-2 text-sm text-gray-600">{u.phone || '—'}</td>
                  </tr>
                ))}
                {users.length === 0 && (
                  <tr>
                    <td colSpan={4} className="py-4 text-center text-gray-500 text-sm">No users found</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

    </div>
  );
}
