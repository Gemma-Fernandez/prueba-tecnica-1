-- 1. Tabla de Tenants
CREATE TABLE tenants (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Tabla de Usuarios
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    tenant_id INTEGER REFERENCES tenants(id) ON DELETE CASCADE,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(50) DEFAULT 'user',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. Tabla para el Formulario (Incidentes)
CREATE TABLE incidents (
    id SERIAL PRIMARY KEY,
    tenant_id INTEGER REFERENCES tenants(id) ON DELETE CASCADE,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    nombre VARCHAR(255) NOT NULL,       
    apellidos VARCHAR(255) NOT NULL,    
    lugar VARCHAR(255) NOT NULL,        
    tipo_intervencion VARCHAR(100),     
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 4. Insertar empresas de prueba
INSERT INTO tenants (name) VALUES ('Empresa A'), ('Empresa B');