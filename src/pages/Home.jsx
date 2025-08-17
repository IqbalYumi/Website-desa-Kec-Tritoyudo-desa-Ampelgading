// src/pages/Home.jsx
import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-blue-100 px-4">
      <h1 className="text-4xl font-bold text-blue-800 mb-4">
        Website Pengaduan Desa Ampelgading Kec, Tirtuyudo
      </h1>
      <p className="text-gray-700 text-center max-w-md mb-6">
        Selamat datang di sistem pengaduan masyarakat desa. Sampaikan aspirasi, keluhan, atau laporan Anda secara langsung kepada perangkat desa.
      </p>
      <Link
        to="/pengaduan"
        className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition"
      >
        Laporkan Pengaduan
      </Link>
    </div>
  );
}
