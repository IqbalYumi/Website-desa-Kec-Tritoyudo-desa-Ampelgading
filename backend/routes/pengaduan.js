const express = require('express');
const router = express.Router();
const pool = require('../backend/database'); // import koneksi PostgreSQL

// GET semua pengaduan
router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM pengaduan ORDER BY id DESC');
    res.json(result.rows); // PostgreSQL hasil query ada di result.rows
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
    const result = await pool.query(
      `INSERT INTO pengaduan (nama, email, isi, rt, rw, alamat) 
       VALUES ($1, $2, $3, $4, $5, $6) RETURNING id`,
      [nama, email, isi, rt, rw, alamat]
    );

    res.status(201).json({ 
      message: 'Pengaduan berhasil ditambahkan.', 
      id: result.rows[0].id 
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
