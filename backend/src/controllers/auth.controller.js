const db = require('../db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

// REGISTRO DE USUARIO
exports.register = async (req, res) => {
    const { email, password, tenant_id } = req.body;
    
    try {
        //Encriptamos la contraseña
        const hashedPassword = await bcrypt.hash(password, 10);
        
        //Guardamos en base de datos
        const result = await db.query(
            'INSERT INTO users (email, password_hash, tenant_id) VALUES ($1, $2, $3) RETURNING id, email, tenant_id',
            [email, hashedPassword, tenant_id]
        );
        
        res.status(201).json(result.rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error registrando usuario. Comprueba el email' });
    }
};

// LOGIN DE USUARIO
exports.login = async (req, res) => {
    const { email, password } = req.body;
    
    try {
        //Buscamos al usuario por email
        const result = await db.query('SELECT * FROM users WHERE email = $1', [email]);
        const user = result.rows[0];

        if (!user) return res.status(401).json({ error: 'Credenciales inválidas' });

        //Comparamos la contraseña encriptada
        const isValid = await bcrypt.compare(password, user.password_hash);
        if (!isValid) return res.status(401).json({ error: 'Credenciales inválidas' });

        //Generamos el JWT inyectando el tenant_id
        const token = jwt.sign(
            { id: user.id, tenant_id: user.tenant_id, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: '2h' }
        );

        res.json({ token, user: { id: user.id, email: user.email, tenant_id: user.tenant_id } });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error en el servidor durante el login' });
    }
};