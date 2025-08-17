import React, { useEffect, useState } from 'react';

export default function DaftarPengaduan() {
  const [pengaduan, setPengaduan] = useState([]);

  useEffect(() => {
    fetch('http://localhost:3000/pengaduan') // Ganti URL jika backend kamu beda port/path
      .then(res => res.json())
      .then(data => setPengaduan(data))
      .catch(err => console.error('Gagal memuat data:', err));
  }, []);

  return (
    <div className="min-h-screen p-6 bg-gray-100">
      <h1 className="text-3xl font-bold mb-6 text-blue-700">Daftar Pengaduan</h1>

      {pengaduan.length === 0 ? (
        <p className="text-gray-600">Belum ada pengaduan.</p>
      ) : (
        <div className="space-y-4">
          {pengaduan.map((item, index) => (
            <div
              key={index}
              className="bg-white p-4 rounded-xl shadow-md border-l-4 border-blue-500"
            >
              <p><strong>Nama:</strong> {item.nama}</p>
              <p><strong>Email:</strong> {item.email || '-'}</p>
              <p><strong>RT/RW:</strong> {item.rt || '-'} / {item.rw || '-'}</p>
              <p><strong>Alamat:</strong> {item.alamat || '-'}</p>
              <p><strong>Isi:</strong> {item.isi}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
