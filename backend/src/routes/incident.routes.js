const express = require('express');
const router = express.Router();
const incidentController = require('../controllers/incident.controller');
const { verifyToken } = require('../middlewares/auth.middlewares');

// Protegemos rutas ccon el 'verifyToken' antes del controlador
// Si no hay token, o es inválido, la petición se rechaza
router.post('/', verifyToken, incidentController.createIncident);
router.get('/', verifyToken, incidentController.getIncidents);

module.exports = router;