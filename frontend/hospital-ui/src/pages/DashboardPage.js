import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getPatients, getDoctors, getAppointments } from '../services/api';

function StatCard({ title, count, icon, to, color }) {
  return (
    <Link to={to} className={`${color} text-white rounded-2xl p-6 shadow hover:shadow-lg transition flex items-center gap-4`}>
      <span className="text-4xl">{icon}</span>
      <div>
        <p className="text-sm opacity-80">{title}</p>
        <p className="text-3xl font-bold">{count}</p>
      </div>
    </Link>
  );
}

export default function DashboardPage() {
  const [counts, setCounts] = useState({ patients: 0, doctors: 0, appointments: 0 });

  useEffect(() => {
    Promise.all([getPatients(), getDoctors(), getAppointments()])
      .then(([p, d, a]) => setCounts({
        patients: p.data.length,
        doctors: d.data.length,
        appointments: a.data.length,
      }))
      .catch(() => {});
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold text-gray-800 mb-2">Dashboard</h1>
      <p className="text-gray-500 mb-8">Welcome to the Hospital Management System</p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <StatCard title="Total Patients" count={counts.patients} icon="🧑‍⚕️" to="/patients" color="bg-blue-600" />
        <StatCard title="Total Doctors" count={counts.doctors} icon="👨‍⚕️" to="/doctors" color="bg-green-600" />
        <StatCard title="Appointments" count={counts.appointments} icon="📅" to="/appointments" color="bg-purple-600" />
      </div>
    </div>
  );
}
