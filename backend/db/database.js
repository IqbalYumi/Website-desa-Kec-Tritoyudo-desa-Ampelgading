// backend/database.js
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Tentukan path ke file pengaduan.db
const dbPath = path.join(__dirname, 'pengaduan.db');

// Buat dan export koneksi ke database
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Gagal koneksi ke database:', err.message);
  } else {
    console.log('Berhasil konek ke database SQLite.');
  }
});

module.exports = db;
