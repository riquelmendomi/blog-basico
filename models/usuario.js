const { DataTypes } = require('sequelize');
const sequelize = require('../database');

const usuario = sequelize.define('usuario', {
  nombre: {
    type: DataTypes.STRING,
    allowNull: false
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false
  }
});

module.exports = usuario;