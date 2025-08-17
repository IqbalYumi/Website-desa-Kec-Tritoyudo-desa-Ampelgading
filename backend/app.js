// app.js (pakai ES module)
import express from 'express';
import cors from 'cors';
import sqlite3 from 'sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

// Konversi __dirname di ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Inisialisasi
const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// DB setup
const dbPath = path.join(__dirname, 'pengaduan.db');
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Gagal koneksi ke database:', err.message);
  } else {
    console.log('Terhubung ke database SQLite.');
  }
});

// Buat tabel
db.run(`
  CREATE TABLE IF NOT EXISTS pengaduan (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nama TEXT NOT NULL,
    email TEXT,
    isi TEXT NOT NULL,
    rt TEXT,
    rw TEXT,
    alamat TEXT
  )
`);

// Endpoints
app.get('/pengaduan', (req, res) => {
  db.all('SELECT * FROM pengaduan ORDER BY id DESC', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

app.post('/pengaduan', (req, res) => {
  const { nama, email, isi, rt, rw, alamat } = req.body;
  if (!nama || !isi) {
    return res.status(400).json({ error: 'Nama dan isi pengaduan wajib diisi.' });
  }

  const query = `
    INSERT INTO pengaduan (nama, email, isi, rt, rw, alamat)
    VALUES (?, ?, ?, ?, ?, ?)
  `;
  const params = [nama, email, isi, rt, rw, alamat];

  db.run(query, params, function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ message: 'Pengaduan berhasil ditambahkan.', id: this.lastID });
  });
});

// Jalankan server
app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});
