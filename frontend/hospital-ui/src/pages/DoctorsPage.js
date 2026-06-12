import React, { useEffect, useState } from 'react';
import { getDoctors, createDoctor, deleteDoctor } from '../services/api';

const EMPTY_FORM = { name: '', specialization: '' };

export default function DoctorsPage() {
  const [doctors, setDoctors] = useState([]);
  const [form, setForm] = useState(EMPTY_FORM);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchDoctors = async () => {
    try {
      const res = await getDoctors();
      setDoctors(res.data);
    } catch {
      setError('Failed to load doctors.');
    }
  };

  useEffect(() => { fetchDoctors(); }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await createDoctor(form);
      setForm(EMPTY_FORM);
      fetchDoctors();
    } catch {
      setError('Failed to add doctor.');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this doctor?')) return;
    try {
      await deleteDoctor(id);
      fetchDoctors();
    } catch {
      setError('Failed to delete doctor.');
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Doctor Management</h1>

      {/* Add Doctor Form */}
      <div className="bg-white rounded-2xl shadow p-6 mb-8">
        <h2 className="text-lg font-semibold text-gray-700 mb-4">Add New Doctor</h2>
        {error && <div className="text-red-500 text-sm mb-3">{error}</div>}
        <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            placeholder="Doctor Name"
            className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          <input
            name="specialization"
            value={form.specialization}
            onChange={handleChange}
            required
            placeholder="Specialization (e.g. Cardiology)"
            className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          <button
            type="submit"
            disabled={loading}
            className="sm:col-span-2 bg-green-600 hover:bg-green-700 text-white font-medium py-2 rounded-lg transition disabled:opacity-60"
          >
            {loading ? 'Adding...' : 'Add Doctor'}
          </button>
        </form>
      </div>

      {/* Doctors Table */}
      <div className="bg-white rounded-2xl shadow overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="text-left px-5 py-3 text-gray-600 font-semibold">ID</th>
              <th className="text-left px-5 py-3 text-gray-600 font-semibold">Name</th>
              <th className="text-left px-5 py-3 text-gray-600 font-semibold">Specialization</th>
              <th className="text-left px-5 py-3 text-gray-600 font-semibold">Action</th>
            </tr>
          </thead>
          <tbody>
            {doctors.length === 0 ? (
              <tr><td colSpan={4} className="text-center py-8 text-gray-400">No doctors found.</td></tr>
            ) : (
              doctors.map((d) => (
                <tr key={d.id} className="border-b hover:bg-gray-50 transition">
                  <td className="px-5 py-3 text-gray-500">{d.id}</td>
                  <td className="px-5 py-3 font-medium">{d.name}</td>
                  <td className="px-5 py-3">
                    <span className="bg-green-100 text-green-700 px-2 py-0.5 rounded-full text-xs">{d.specialization}</span>
                  </td>
                  <td className="px-5 py-3">
                    <button
                      onClick={() => handleDelete(d.id)}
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
