//Para conectar a la base de datos PostgreSQL en la nube.

const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

pool.connect((err) => {
  if (err) {
    console.error('Error conectando a la base de datos', err.stack);
  } else {
    console.log('Conectado a PostgreSQL en la nube con éxito');
  }
});

module.exports = {
  query: (text, params) => pool.query(text, params),
};