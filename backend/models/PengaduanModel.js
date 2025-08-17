const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Koneksi ke database
const dbPath = path.join(__dirname, '..', 'pengaduan.db');
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Gagal koneksi ke database:', err.message);
  } else {
    console.log('Model terhubung ke database SQLite.');
  }
});

// Buat tabel jika belum ada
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

const PengaduanModel = {
  // Ambil semua pengaduan
  getAll(callback) {
    db.all('SELECT * FROM pengaduan ORDER BY id DESC', [], callback);
  },

  // Tambah pengaduan
  add(pengaduanData, callback) {
    const { nama, email, isi, rt, rw, alamat } = pengaduanData;
    const query = `
      INSERT INTO pengaduan (nama, email, isi, rt, rw, alamat)
      VALUES (?, ?, ?, ?, ?, ?)
    `;
    const params = [nama, email, isi, rt, rw, alamat];
    db.run(query, params, function (err) {
      callback(err, this?.lastID);
    });
  }
};

module.exports = PengaduanModel;
