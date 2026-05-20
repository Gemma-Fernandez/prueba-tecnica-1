

import { useState, useEffect } from 'react';
import Auth from './components/Auth';
import IncidentForm from './components/IncidentForm';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Comprobar si ya hay un token al cargar la página
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) setIsAuthenticated(true);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    setIsAuthenticated(false);
  };

  return (
    <div style={{ fontFamily: 'system-ui, sans-serif', padding: '20px', textAlign: 'center' }}>
      <h1>Plataforma Multi-Tenant</h1>
      
      {isAuthenticated ? (
        <>
          <button onClick={handleLogout} style={{ marginBottom: '20px', backgroundColor: '#f44336', color: 'white' }}>
            Cerrar Sesión
          </button>
          <IncidentForm />
        </>
      ) : (
        <Auth onLoginSuccess={() => setIsAuthenticated(true)} />
      )}
    </div>
  );
}

export default App;