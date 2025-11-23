const express = require('express');
const { connectDB } = require('./config/database');
const path = require('path');
const userRoutes = require('./routes/userRoutes'); // <-- Import Routes User
const adminRoutes = require('./routes/adminRoutes');
require('dotenv').config();
const { createInitialAdmin } = require('./controllers/adminController');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware built-in Express
app.use(express.json()); // Untuk parsing body JSON
app.use(express.urlencoded({ extended: true })); // Untuk parsing data form
app.use('/api', userRoutes);
app.use('/admin', adminRoutes);

// Middleware untuk menyajikan file statis (HTML, CSS, JS) dari folder public
app.use(express.static(path.join(__dirname, 'public')));

// Panggil fungsi koneksi database
connectDB().then(() => {
    // PENTING: Hanya buat admin awal SETELAH DB terkoneksi dan model tersinkronisasi
    createInitialAdmin(); // <-- PASTIKAN BARIS INI ADA!
});

// TODO: Tambahkan routes di sini nanti

// Server mendengarkan koneksi
app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});