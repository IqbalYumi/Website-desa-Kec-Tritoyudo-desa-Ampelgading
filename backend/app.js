// app.js (pakai ES Module + PostgreSQL)
import express from 'express';
import cors from 'cors';
import pkg from 'pg';

const { Pool } = pkg;

// Inisialisasi
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Setup koneksi PostgreSQL (gunakan pool)
const pool = new Pool({
  host: process.env.PG_HOST || 'localhost',
  user: process.env.PG_USER || 'postgres',
  password: process.env.PG_PASSWORD || 'iqbal', // isi sesuai password PostgreSQL kamu
  database: process.env.PG_DATABASE || 'pengaduan_db',
  port: process.env.PG_PORT || 5432,
  max: 10,
  idleTimeoutMillis: 30000,
});

// Test koneksi ke PostgreSQL
(async () => {
  try {
    const client = await pool.connect();
    console.log("✅ Berhasil konek ke PostgreSQL.");
    client.release();
  } catch (err) {
    console.error("❌ Gagal koneksi ke PostgreSQL:", err.message);
  }
})();

// Endpoint GET semua pengaduan
app.get('/pengaduan', async (req, res) => {
  try {
    const result = await pool.query(`SELECT * FROM pengaduan ORDER BY id DESC`);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Endpoint POST tambah pengaduan
app.post('/pengaduan', async (req, res) => {
  const { nama, email, isi, rt, rw, alamat } = req.body;
  if (!nama || !isi) {
    return res.status(400).json({ error: 'Nama dan isi pengaduan wajib diisi.' });
  }

  try {
    const result = await pool.query(
      `INSERT INTO pengaduan (nama, email, isi, rt, rw, alamat) 
       VALUES ($1, $2, $3, $4, $5, $6) RETURNING id`,
      [nama, email, isi, rt, rw, alamat]
    );

    res.status(201).json({ message: 'Pengaduan berhasil ditambahkan.', id: result.rows[0].id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Jalankan server
app.listen(PORT, () => {
  console.log(`🚀 Server berjalan di http://localhost:${PORT}`);
});
