const db = require('../db');

// GUARDAR LOS DATOS FORMULARIO
exports.createIncident = async (req, res) => {
    // Los datos del formulario vienen del cuerpo de la petición (req.body)
    const { nombre, apellidos, lugar, tipo_intervencion } = req.body;

    /* No confiamos en ningún tenant_id que envíe el user. 
    Lo extraemos directamente de 'req.user', que es inyectado por el middleware 
    después de verificar criptográficamente el token. */
    const { id: user_id, tenant_id } = req.user;

    try {
        const result = await db.query(
            `INSERT INTO incidents (tenant_id, user_id, nombre, apellidos, lugar, tipo_intervencion) 
             VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
            [tenant_id, user_id, nombre, apellidos, lugar, tipo_intervencion]
        );
        res.status(201).json(result.rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error guardando los datos del formulario' });
    }
};

// OBTENER HISTORIAL (comprobar aislamiento funciona)
exports.getIncidents = async (req, res) => {
    const { tenant_id } = req.user;

    try {
        /* garantizamos que un usuario de la Empresa A 
        no podrá ver los incidentes de la Empresa B, aislando los datos */
        const result = await db.query(
            'SELECT * FROM incidents WHERE tenant_id = $1 ORDER BY created_at DESC',
            [tenant_id]
        );
        res.json(result.rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error al obtener los datos' });
    }
};