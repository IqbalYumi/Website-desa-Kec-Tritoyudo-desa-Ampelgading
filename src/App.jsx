// src/App.jsx
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import FormPengaduan from './pages/FormPengaduan';
import DaftarPengaduan from './pages/DaftarPengaduan';
import Navbar from './components/Navbar'; // pastikan file ini ada

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/pengaduan" element={<FormPengaduan />} />
        <Route path="/daftar-pengaduan" element={<DaftarPengaduan />} />
      </Routes>
    </BrowserRouter>
  );
}
