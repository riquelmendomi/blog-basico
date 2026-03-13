const sequelize = require('./database');

const usuario = require('./models/usuario');
const publicacion = require('./models/publicacion');

usuario.hasMany(publicacion);
publicacion.belongsTo(usuario);

async function iniciar() {
  try {
    await sequelize.sync({ force: true });

    const nuevousuario = await usuario.create({
      nombre: 'carlos',
      email: 'carlos@example.com'
    });

    await nuevousuario.createPublicacion({
      titulo: 'mi primera publicacion',
      contenido: 'este es el contenido de mi post, creado con sequelize'
    });

    const resultado = await usuario.findByPk(nuevousuario.id, {
      include: publicacion
    });

    console.log(JSON.stringify(resultado, null, 2));
  } catch (error) {
    console.error('error:', error);
  }
}

iniciar();