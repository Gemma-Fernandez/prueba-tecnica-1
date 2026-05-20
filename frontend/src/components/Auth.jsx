import { useState } from 'react';
import api from '../services/api';


// Componente de autenticación (LOGIN and SIGNUP)

export default function Auth({ onLoginSuccess }) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [tenantId, setTenantId] = useState('1'); // Por defecto a la Empresa A

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isLogin) {
        // Petición de Login
        const response = await api.post('/auth/login', { email, password });
        localStorage.setItem('token', response.data.token); // Guardamos el JWT
        onLoginSuccess(); // Avisamos a App.jsx que ya estamos logueados
      } else {
        // Petición de Registro
        await api.post('/auth/register', { email, password, tenant_id: tenantId });
        alert('Registro exitoso. Ahora puedes iniciar sesión.');
        setIsLogin(true); // Cambiamos a la vista de login
      }
    } catch (error) {
      alert(error.response?.data?.error || 'Ha ocurrido un error');
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: '0 auto', padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
      <h2>{isLogin ? 'Iniciar Sesión' : 'Registrarse'}</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        
        {!isLogin && (
          <select value={tenantId} onChange={(e) => setTenantId(e.target.value)} required>
            <option value="1">Empresa A (Tenant 1)</option>
            <option value="2">Empresa B (Tenant 2)</option>
          </select>
        )}

        <input 
          type="email" 
          placeholder="Correo electrónico" 
          value={email} 
          onChange={(e) => setEmail(e.target.value)} 
          required 
        />
        <input 
          type="password" 
          placeholder="Contraseña" 
          value={password} 
          onChange={(e) => setPassword(e.target.value)} 
          required 
        />
        
        <button type="submit">{isLogin ? 'Entrar' : 'Crear cuenta'}</button>
      </form>
      
      <p style={{ marginTop: '15px', fontSize: '14px', cursor: 'pointer', color: 'blue' }} onClick={() => setIsLogin(!isLogin)}>
        {isLogin ? '¿No tienes cuenta? Regístrate aquí' : '¿Ya tienes cuenta? Inicia sesión'}
      </p>
    </div>
  );
}