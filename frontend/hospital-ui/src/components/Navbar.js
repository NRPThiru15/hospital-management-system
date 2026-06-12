import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('credentials');
    navigate('/login');
  };

  return (
    <nav className="bg-blue-700 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="text-xl font-bold tracking-wide">
          🏥 HospitalMS
        </Link>
        <div className="flex gap-6 items-center text-sm font-medium">
          <Link to="/" className="hover:text-blue-200 transition">Dashboard</Link>
          <Link to="/patients" className="hover:text-blue-200 transition">Patients</Link>
          <Link to="/doctors" className="hover:text-blue-200 transition">Doctors</Link>
          <Link to="/appointments" className="hover:text-blue-200 transition">Appointments</Link>
          <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded transition"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}
