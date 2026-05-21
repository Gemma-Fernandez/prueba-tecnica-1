# Aplicación Web Multi-Tenant con Formulario en Dos Pasos

Este proyecto es una prueba técnica que implementa una arquitectura web multi-tenant con aislamiento de datos a nivel lógico. Permite el registro y autenticación de usuarios asignados a diferentes organizaciones (tenants) y la gestión de un formulario en dos pasos cuyos datos quedan estrictamente aislados.

## Stack Tecnológico
- **Frontend:** React (Vite)
- **Backend:** Node.js (Express)
- **Base de Datos:** PostgreSQL (Alojada en la nube con Neon.tech)
- **Seguridad:** JSON Web Tokens (JWT) y Hashing de contraseñas con Bcrypt



## Estructura del Proyecto

El repositorio está dividido en dos partes principales:

* **`backend/`**: Código del servidor API REST (Node.js).
* **`frontend/`**: Código de la interfaz de usuario (React).

## Instrucciones de ejecucion local
Sigue estos pasos para levantar el entorno de desarrollo. No es necesario instalar PostgreSQL localmente, ya que la base de datos está en la nube.

### Prerrequisitos
* Tener instalado [Node.js](https://nodejs.org/).
* Conexión a internet.

### Paso 1: Clonar el repositorio
Clona este repositorio de GitHub y accede a la carpeta del proyecto:
    ```bash
    git clone https://github.com/Gemma-Fernandez/prueba-tecnica-1.git
    cd prueba1
    ``` 
### Paso 2: Configurar y arrancar el Backend
1.  Abre una terminal y navega hasta la carpeta del backend:
    ```bash
    cd backend
    ```
2.  Instala las dependencias:
    ```bash
    npm install
    ```
3.  Crea un archivo llamado `.env` en la raíz de la carpeta `backend` y añade las siguientes variables:
    ```env
    PORT=3000
    DATABASE_URL=postgresql://[USUARIO]:[PASSWORD]@[HOST_DE_NEON]/neondb?sslmode=require
    JWT_SECRET_KEY=super_secreto_para_la_entrevista_123
    ```
4.  Arranca el servidor en modo desarrollo:
    ```bash
    npm run dev
    ```
    *El servidor se levantará en `http://localhost:3000`.*
### Paso 3: Configurar y arrancar el Frontend

1.  Abre una nueva pestaña en la terminal y navega hasta la carpeta del frontend:
    ```bash
    cd frontend
    ```
2.  Instala las dependencias:
    ```bash
    npm install
    ```
3.  Inicia el servidor de desarrollo:
    ```bash
    npm run dev
    ```
    *La aplicación estará disponible en `http://localhost:5173`.*
## Modelo de Datos

El diseño utiliza un enfoque de **Base de datos compartida, Esquema compartido** (Shared Database, Shared Schema). 

* **`tenants`**: Registro de las organizaciones o espacios de trabajo (ej. Empresa A, Empresa B).
* **`users`**: Usuarios vinculados obligatoriamente a un `tenant_id`.
* **`incidents`**: Registros del formulario vinculados forzosamente al `user_id` creador y a su respectivo `tenant_id`.



## Garantía de Aislamiento Multi-Tenant

Para asegurar que los datos entre organizaciones queden estrictamente aislados y evitar vulnerabilidades, se implementa la siguiente estrategia en la capa de aplicación:

1.  **Emisión de Token:** Durante el Login, se genera un JWT firmado criptográficamente que encapsula el `tenant_id` y el `user_id`.
2.  **Middleware de Intercepción:** Todas las peticiones protegidas pasan por un middleware que verifica la firma del token y extrae de forma segura el `tenant_id`, inyectándolo en el ciclo de vida de la petición.
3.  **Inyección Lógica Segura:** La API ignora cualquier identificador de tenant enviado por el cliente. Todas las consultas a la base de datos (lecturas y escrituras) inyectan automáticamente el `tenant_id` validado del token en las cláusulas `WHERE` o en los valores de inserción.

## Endpoints Implementados (API REST)
* **`POST /api/auth/register`** -> Registra un nuevo usuario asignándolo a un Tenant específico.
* **`POST /api/auth/login`** -> Autentica al usuario y devuelve el JWT.
* **`POST /api/incidents`** -> *(Ruta protegida)* Recibe y guarda los datos del formulario vinculados al Tenant del usuario.
* **`GET /api/incidents`** -> *(Ruta protegida)* Recupera el historial de incidentes aislados por el Tenant actual.