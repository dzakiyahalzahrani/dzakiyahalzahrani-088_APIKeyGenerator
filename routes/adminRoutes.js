const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { protect } = require('../middleware/authMiddleware');

// Route 1: Admin Login (Tidak perlu dilindungi)
router.post('/login', adminController.adminLogin);

// Route 2: Get All Users (Perlu dilindungi)
router.get('/users', protect, adminController.getUsers);

// Route 3: Update User Data (Perlu dilindungi)
router.put('/users/:id', protect, adminController.updateUser);

module.exports = router;