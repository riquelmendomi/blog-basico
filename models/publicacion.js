const { DataTypes } = require('sequelize');
const sequelize = require('../database');

const publicacion = sequelize.define('publicacion', {
  titulo: {
    type: DataTypes.STRING,
    allowNull: false
  },
  contenido: {
    type: DataTypes.TEXT,
    allowNull: false
  }
});

module.exports = publicacion;