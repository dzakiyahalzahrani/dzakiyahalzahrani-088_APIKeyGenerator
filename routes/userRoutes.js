const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

// Route 1: Untuk men-generate Key unik sementara
router.post('/generate-key', userController.generateApiKey);

// Route 2: Untuk menyimpan data user dan Key ke database
router.post('/register', userController.registerUser);

module.exports = router;