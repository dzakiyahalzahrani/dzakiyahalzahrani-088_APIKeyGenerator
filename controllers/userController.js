const { User, ApiKey } = require('../models');
const { v4: uuidv4 } = require('uuid'); // Pustaka untuk generate key unik (jika belum instal: npm install uuid)

// Fungsi untuk meng-generate API Key (dipanggil saat tombol ditekan)
exports.generateApiKey = async (req, res) => {
  try {
    // String unik untuk API Key
    const key = uuidv4().replace(/-/g, ''); // Menghilangkan tanda hubung untuk string yang lebih pendek
    
    return res.status(200).json({ 
        message: 'API Key berhasil dibuat.', 
        apiKey: key 
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Gagal membuat API Key.' });
  }
};

// Fungsi untuk registrasi User dan menyimpan ApiKey (dipanggil saat tombol Save Data ditekan)
exports.registerUser = async (req, res) => {
  const { firstName, lastName, email, apiKey } = req.body;

  // Cek apakah data sudah lengkap
  if (!firstName || !lastName || !email || !apiKey) {
    return res.status(400).json({ message: 'Semua field wajib diisi.' });
  }

  try {
    // 1. Buat User baru
    const newUser = await User.create({
      firstName,
      lastName,
      email,
    });

    // 2. Buat ApiKey baru dan hubungkan dengan User
    await ApiKey.create({
      key: apiKey,
      userId: newUser.id, // Foreign Key yang menghubungkan ke User
    });

    return res.status(201).json({ 
        message: 'Pendaftaran User dan API Key berhasil!', 
        user: newUser 
    });

  } catch (error) {
    if (error.name === 'SequelizeUniqueConstraintError') {
      return res.status(409).json({ message: 'Email sudah terdaftar.' });
    }
    console.error(error);
    return res.status(500).json({ message: 'Pendaftaran gagal.' });
  }
};