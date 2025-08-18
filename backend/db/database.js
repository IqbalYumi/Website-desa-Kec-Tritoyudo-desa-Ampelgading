const { Pool } = require('pg');

const pool = new Pool({
  host: 'localhost',
  user: 'postgres',       // sesuaikan user postgres kamu
  password: 'iqbal', // sesuaikan
  database: 'pengaduan_db',
  port: 5432
});

(async () => {
  try {
    const client = await pool.connect();
    console.log('✅ Berhasil konek ke PostgreSQL');
    client.release();
  } catch (err) {
    console.error('❌ Gagal koneksi ke PostgreSQL:', err.message);
  }
})();

module.exports = pool;
