const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Importar rutas
const authRoutes = require('./routes/auth.routes');
const incidentRoutes = require('./routes/incident.routes');

// Middlewares globales
app.use(cors());
app.use(express.json()); // Para que Node entienda los JSON que envíe React

// Usar las rutas de autenticación
app.use('/api/auth', authRoutes);
app.use('/api/incidents', incidentRoutes);

app.get('/', (req, res) => {
  res.send('API Multi-tenant funcionando correctamente');
});


// Arrancar el servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});