const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const ApiKey = sequelize.define('ApiKey', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  key: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  // Sequelize akan otomatis menambahkan kolom userId karena relasi
}, {
  tableName: 'api_keys',
  timestamps: true,
});

module.exports = ApiKey;