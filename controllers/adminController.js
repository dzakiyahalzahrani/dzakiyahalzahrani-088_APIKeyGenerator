const { User, ApiKey, Admin } = require('../models');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Helper function untuk membuat JWT Token
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '1d' });
};

// --- Fungsionalitas 1: LOGIN ADMIN ---
exports.adminLogin = async (req, res) => {
    const { email, password } = req.body;
    // console.log(`[DEBUG] Percobaan login oleh: ${email}`); // Opsional untuk debugging

    try {
        // 1. Cari Admin berdasarkan email
        const admin = await Admin.findOne({ where: { email } });

        if (!admin) {
            return res.status(401).json({ message: 'Kredensial tidak valid (Email).' });
        }

        // 2. Bandingkan password (password di DB sudah di-hash!)
        const isMatch = await bcrypt.compare(password, admin.password);

        if (!isMatch) {
            return res.status(401).json({ message: 'Kredensial tidak valid (Password).' });
        }

        // 3. Beri token jika sukses
        res.json({
            message: 'Login berhasil!',
            token: generateToken(admin.id),
        });

    } catch (error) {
        console.error('❌ GAGAL LOGIN SERVER-SIDE:', error); 
        res.status(500).json({ message: 'Error server saat login.' });
    }
};

// --- Fungsionalitas 2: GET ALL USERS (VIEW) ---
exports.getUsers = async (req, res) => {
    try {
        // Ambil semua User dan ApiKey terkait (JOIN)
        const users = await User.findAll({
            include: [{ model: ApiKey, attributes: ['key'] }],
            attributes: ['id', 'firstName', 'lastName', 'email', 'createdAt'],
        });
        
        res.json(users);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Gagal mengambil data pengguna.' });
    }
};

// --- Fungsionalitas 3: UPDATE USER DATA (EDIT) ---
exports.updateUser = async (req, res) => {
    const { id } = req.params; 
    const { firstName, lastName, email } = req.body;

    try {
        const user = await User.findByPk(id);

        if (!user) {
            return res.status(404).json({ message: 'Pengguna tidak ditemukan.' });
        }

        // Update data
        user.firstName = firstName || user.firstName;
        user.lastName = lastName || user.lastName;
        user.email = email || user.email;

        await user.save();

        res.json({ 
            message: 'Data pengguna berhasil diperbarui.', 
            user: user 
        });

    } catch (error) {
        if (error.name === 'SequelizeUniqueConstraintError') {
             return res.status(409).json({ message: 'Email sudah digunakan oleh pengguna lain.' });
        }
        console.error(error);
        res.status(500).json({ message: 'Gagal memperbarui data pengguna.' });
    }
};

// --- Fungsi untuk Admin Awal (Pastikan ini dipanggil di server.js) ---
exports.createInitialAdmin = async () => {
    try {
        const adminCount = await Admin.count();
        if (adminCount === 0) {
            const hashedPassword = await bcrypt.hash('admin123', 10); // Password 'admin123'
            await Admin.create({
                email: 'admin@example.com',
                password: hashedPassword
            });
            console.log("⭐ Admin awal berhasil dibuat: admin@example.com / admin123");
        }
    } catch (error) {
        console.error("Gagal membuat admin awal:", error);
    }
}