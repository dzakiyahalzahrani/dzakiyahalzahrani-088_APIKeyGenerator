const User = require('./user');
const ApiKey = require('./apiKey');
const Admin = require('./admin');

// ----------------------------------------------------
// DEFINISI RELASI: User (1) <---> (1) ApiKey
// ----------------------------------------------------

// User memiliki satu ApiKey
User.hasOne(ApiKey, {
  foreignKey: 'userId', // Nama Foreign Key di tabel ApiKey
  onDelete: 'CASCADE', // Jika User dihapus, ApiKey juga dihapus
});

// ApiKey dimiliki oleh satu User
ApiKey.belongsTo(User, {
  foreignKey: 'userId',
});

// Admin tidak memiliki relasi langsung dengan User atau ApiKey.

// Ekspor semua model
module.exports = { User, ApiKey, Admin };