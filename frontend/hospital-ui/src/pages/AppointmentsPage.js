import React, { useEffect, useState } from 'react';
import {
  getAppointments, createAppointment, deleteAppointment,
  getPatients, getDoctors
} from '../services/api';

const EMPTY_FORM = { patientId: '', doctorId: '', date: '' };

export default function AppointmentsPage() {
  const [appointments, setAppointments] = useState([]);
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [form, setForm] = useState(EMPTY_FORM);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchAll = async () => {
    try {
      const [a, p, d] = await Promise.all([getAppointments(), getPatients(), getDoctors()]);
      setAppointments(a.data);
      setPatients(p.data);
      setDoctors(d.data);
    } catch {
      setError('Failed to load data.');
    }
  };

  useEffect(() => { fetchAll(); }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await createAppointment({
        patientId: parseInt(form.patientId),
        doctorId: parseInt(form.doctorId),
        date: form.date,
      });
      setForm(EMPTY_FORM);
      fetchAll();
    } catch {
      setError('Failed to book appointment.');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Cancel this appointment?')) return;
    try {
      await deleteAppointment(id);
      fetchAll();
    } catch {
      setError('Failed to cancel appointment.');
    }
  };

  const getPatientName = (id) => patients.find((p) => p.id === id)?.name || `Patient #${id}`;
  const getDoctorName = (id) => doctors.find((d) => d.id === id)?.name || `Doctor #${id}`;

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Appointment Management</h1>

      {/* Book Appointment Form */}
      <div className="bg-white rounded-2xl shadow p-6 mb-8">
        <h2 className="text-lg font-semibold text-gray-700 mb-4">Book New Appointment</h2>
        {error && <div className="text-red-500 text-sm mb-3">{error}</div>}
        <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <select
            name="patientId"
            value={form.patientId}
            onChange={handleChange}
            required
            className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
          >
            <option value="">Select Patient</option>
            {patients.map((p) => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>

          <select
            name="doctorId"
            value={form.doctorId}
            onChange={handleChange}
            required
            className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
          >
            <option value="">Select Doctor</option>
            {doctors.map((d) => (
              <option key={d.id} value={d.id}>{d.name} — {d.specialization}</option>
            ))}
          </select>

          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            required
            className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
          />

          <button
            type="submit"
            disabled={loading}
            className="sm:col-span-3 bg-purple-600 hover:bg-purple-700 text-white font-medium py-2 rounded-lg transition disabled:opacity-60"
          >
            {loading ? 'Booking...' : 'Book Appointment'}
          </button>
        </form>
      </div>

      {/* Appointments Table */}
      <div className="bg-white rounded-2xl shadow overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="text-left px-5 py-3 text-gray-600 font-semibold">ID</th>
              <th className="text-left px-5 py-3 text-gray-600 font-semibold">Patient</th>
              <th className="text-left px-5 py-3 text-gray-600 font-semibold">Doctor</th>
              <th className="text-left px-5 py-3 text-gray-600 font-semibold">Date</th>
              <th className="text-left px-5 py-3 text-gray-600 font-semibold">Action</th>
            </tr>
          </thead>
          <tbody>
            {appointments.length === 0 ? (
              <tr><td colSpan={5} className="text-center py-8 text-gray-400">No appointments found.</td></tr>
            ) : (
              appointments.map((a) => (
                <tr key={a.id} className="border-b hover:bg-gray-50 transition">
                  <td className="px-5 py-3 text-gray-500">{a.id}</td>
                  <td className="px-5 py-3 font-medium">{getPatientName(a.patientId)}</td>
                  <td className="px-5 py-3">{getDoctorName(a.doctorId)}</td>
                  <td className="px-5 py-3">
                    <span className="bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full text-xs">{a.date}</span>
                  </td>
                  <td className="px-5 py-3">
                    <button
                      onClick={() => handleDelete(a.id)}
                      className="text-red-500 hover:text-red-700 font-medium text-xs"
                    >
                      Cancel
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
