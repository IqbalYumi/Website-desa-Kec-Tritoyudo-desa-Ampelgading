// src/pages/FormPengaduan.jsx
import React, { useState } from 'react';

export default function FormPengaduan() {
  const [formData, setFormData] = useState({
    nama: '',
    email: '',
    isi: '',
    rt: '',
    rw: '',
    alamat: '',
  });

  const handleChange = (e) => {
    setFormData({ 
      ...formData, 
      [e.target.name]: e.target.value 
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch('http://localhost:3000/pengaduan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        alert('Pengaduan berhasil dikirim!');
        setFormData({ 
          nama: '', 
          email: '', 
          isi: '', 
          rt: '', 
          rw: '', 
          alamat: '' 
        });
      } else {
        alert('Gagal mengirim pengaduan.');
      }
    } catch (err) {
      alert('Terjadi kesalahan saat mengirim.');
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4">
      <form 
        onSubmit={handleSubmit} 
        className="w-full max-w-md bg-gray-100 p-6 rounded-xl shadow-md space-y-4"
      >
        <h2 className="text-2xl font-semibold text-center text-blue-700">Form Pengaduan</h2>

        <div>
          <label className="block text-sm font-medium">Nama</label>
          <input
            type="text"
            name="nama"
            value={formData.nama}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border rounded-lg"
          />
        </div>

        <div>
          <label className="block text-sm font-medium">Email (opsional)</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg"
          />
        </div>

        <div>
          <label className="block text-sm font-medium">RT</label>
          <input
            type="text"
            name="rt"
            value={formData.rt}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border rounded-lg"
          />
        </div>

        <div>
          <label className="block text-sm font-medium">RW</label>
          <input
            type="text"
            name="rw"
            value={formData.rw}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border rounded-lg"
          />
        </div>

        <div>
          <label className="block text-sm font-medium">Alamat</label>
          <textarea
            name="alamat"
            rows="2"
            value={formData.alamat}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border rounded-lg"
          />
        </div>

        <div>
          <label className="block text-sm font-medium">Isi Pengaduan</label>
          <textarea
            name="isi"
            rows="4"
            value={formData.isi}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border rounded-lg"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Kirim Pengaduan
        </button>
      </form>
    </div>
  );
}
