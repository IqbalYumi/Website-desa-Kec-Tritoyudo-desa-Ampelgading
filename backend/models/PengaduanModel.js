const express = require('express');
const router = express.Router();
const mysql = require('mysql2/promise');

// Buat pool koneksi MySQL
const pool = mysql.createPool({
  host: process.env.MYSQL_HOST || 'localhost',
  user: process.env.MYSQL_USER || 'root',
  password: process.env.MYSQL_PASSWORD || '',
  database: process.env.MYSQL_DATABASE || 'pengaduan_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// GET semua pengaduan
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM pengaduan ORDER BY id DESC');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST pengaduan baru
router.post('/', async (req, res) => {
  const { nama, email, isi, rt, rw, alamat } = req.body;

  if (!nama || !isi) {
    return res.status(400).json({ error: 'Nama dan isi pengaduan wajib diisi.' });
  }

  try {
    const [result] = await pool.query(
      `INSERT INTO pengaduan (nama, email, isi, rt, rw, alamat) VALUES (?, ?, ?, ?, ?, ?)`,
      [nama, email, isi, rt, rw, alamat]
    );

    res.status(201).json({ message: 'Pengaduan berhasil ditambahkan.', id: result.insertId });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
