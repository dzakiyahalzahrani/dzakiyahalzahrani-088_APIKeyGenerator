const jwt = require('jsonwebtoken');
require('dotenv').config();

exports.protect = (req, res, next) => {
    // Ambil token dari header (misalnya "Bearer TOKEN_XYZ")
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
        return res.status(401).json({ message: 'Akses ditolak, tidak ada token.' });
    }

    try {
        // Verifikasi token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.adminId = decoded.id; // Menyimpan ID Admin di request
        next(); // Lanjut ke controller
    } catch (error) {
        return res.status(401).json({ message: 'Token tidak valid.' });
    }
};