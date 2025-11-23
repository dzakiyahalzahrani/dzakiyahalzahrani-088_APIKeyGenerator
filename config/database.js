const { Sequelize } = require('sequelize');
require('dotenv').config();

// Inisialisasi Sequelize
const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    dialect: process.env.DB_DIALECT,
    port: process.env.DB_PORT,
    logging: false, // Set true jika ingin melihat query SQL yang dijalankan
  }
);

// Fungsi untuk menguji koneksi
const connectDB = async () => {
  try {
    require('../models');
    await sequelize.authenticate();
    console.log('✅ Koneksi ke database PostgreSQL berhasil.');
    
    // Sinkronisasi model (membuat/memperbarui tabel di DB)
    await sequelize.sync({ alter: true }); // 'alter: true' agar tidak menghapus data
    console.log('✅ Semua model telah disinkronkan.');

  } catch (error) {
    console.error('❌ Gagal koneksi ke database:', error);
    // Keluar dari aplikasi jika koneksi gagal
    process.exit(1); 
  }
};

module.exports = { sequelize, connectDB };