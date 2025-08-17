// src/components/Navbar.jsx
import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const location = useLocation();

  const navLinkClass = (path) =>
    location.pathname === path
      ? 'text-blue-600 font-semibold'
      : 'text-gray-700 hover:text-blue-500';

  return (
    <nav className="bg-white shadow-md px-6 py-4 mb-6">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-xl font-bold text-blue-700">Sistem Pengaduan Desa Ampelgading</h1>
        <div className="space-x-4">
          <Link to="/" className={navLinkClass('/')}>Beranda</Link>
          <Link to="/pengaduan" className={navLinkClass('/pengaduan')}>Form Pengaduan</Link>
          <Link to="/daftar-pengaduan" className={navLinkClass('/daftar-pengaduan')}>Daftar Pengaduan</Link>
        </div>
      </div>
    </nav>
  );
}
