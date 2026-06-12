import React, { useEffect, useState } from 'react';
import { getPatients, createPatient, deletePatient } from '../services/api';

const EMPTY_FORM = { name: '', age: '', gender: '' };

export default function PatientsPage() {
  const [patients, setPatients] = useState([]);
  const [form, setForm] = useState(EMPTY_FORM);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchPatients = async () => {
    try {
      const res = await getPatients();
      setPatients(res.data);
    } catch {
      setError('Failed to load patients.');
    }
  };

  useEffect(() => { fetchPatients(); }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await createPatient({ ...form, age: parseInt(form.age) });
      setForm(EMPTY_FORM);
      fetchPatients();
    } catch {
      setError('Failed to add patient.');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this patient?')) return;
    try {
      await deletePatient(id);
      fetchPatients();
    } catch {
      setError('Failed to delete patient.');
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Patient Management</h1>

      {/* Add Patient Form */}
      <div className="bg-white rounded-2xl shadow p-6 mb-8">
        <h2 className="text-lg font-semibold text-gray-700 mb-4">Add New Patient</h2>
        {error && <div className="text-red-500 text-sm mb-3">{error}</div>}
        <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            placeholder="Full Name"
            className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            name="age"
            type="number"
            value={form.age}
            onChange={handleChange}
            required
            min="0"
            placeholder="Age"
            className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <select
            name="gender"
            value={form.gender}
            onChange={handleChange}
            required
            className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
          <button
            type="submit"
            disabled={loading}
            className="sm:col-span-3 bg-blue-700 hover:bg-blue-800 text-white font-medium py-2 rounded-lg transition disabled:opacity-60"
          >
            {loading ? 'Adding...' : 'Add Patient'}
          </button>
        </form>
      </div>

      {/* Patients Table */}
      <div className="bg-white rounded-2xl shadow overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="text-left px-5 py-3 text-gray-600 font-semibold">ID</th>
              <th className="text-left px-5 py-3 text-gray-600 font-semibold">Name</th>
              <th className="text-left px-5 py-3 text-gray-600 font-semibold">Age</th>
              <th className="text-left px-5 py-3 text-gray-600 font-semibold">Gender</th>
              <th className="text-left px-5 py-3 text-gray-600 font-semibold">Action</th>
            </tr>
          </thead>
          <tbody>
            {patients.length === 0 ? (
              <tr><td colSpan={5} className="text-center py-8 text-gray-400">No patients found.</td></tr>
            ) : (
              patients.map((p) => (
                <tr key={p.id} className="border-b hover:bg-gray-50 transition">
                  <td className="px-5 py-3 text-gray-500">{p.id}</td>
                  <td className="px-5 py-3 font-medium">{p.name}</td>
                  <td className="px-5 py-3">{p.age}</td>
                  <td className="px-5 py-3">
                    <span className="bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full text-xs">{p.gender}</span>
                  </td>
                  <td className="px-5 py-3">
                    <button
                      onClick={() => handleDelete(p.id)}
                      className="text-red-500 hover:text-red-700 font-medium text-xs"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
