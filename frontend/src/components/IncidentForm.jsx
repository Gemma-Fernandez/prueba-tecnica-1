import { useState } from 'react';
import api from '../services/api';

export default function IncidentForm() {
  const [step, setStep] = useState(1);
  const [mensaje, setMensaje] = useState('');
  const [formData, setFormData] = useState({
    nombre: '',
    apellidos: '',
    lugar: '',
    tipo_intervencion: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleNext = (e) => {
    e.preventDefault();
    setStep(2); // Pasamos al paso 2
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Enviamos los datos al backend (El token se añade solo gracias a nuestro interceptor en api.js)
      await api.post('/incidents', formData);
      setMensaje('¡Datos guardados correctamente en tu Tenant!');
      
      // Reseteamos el formulario
      setFormData({ nombre: '', apellidos: '', lugar: '', tipo_intervencion: '' });
      setStep(1);
    } catch (error) {
      setMensaje('Error al guardar los datos.');
    }
  };

  return (
    <div style={{ maxWidth: '500px', margin: '20px auto', padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
      <h2>Reportar Incidente (Paso {step} de 2)</h2>
      {mensaje && <p style={{ color: 'green', fontWeight: 'bold' }}>{mensaje}</p>}

      <form onSubmit={step === 1 ? handleNext : handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        
        {step === 1 && (
          <>
            <input name="nombre" placeholder="Nombre" value={formData.nombre} onChange={handleChange} required />
            <input name="apellidos" placeholder="Apellidos" value={formData.apellidos} onChange={handleChange} required />
            <input name="lugar" placeholder="Lugar (ej. Calle Mayor 12)" value={formData.lugar} onChange={handleChange} required />
            <button type="submit">Siguiente</button>
          </>
        )}

        {step === 2 && (
          <>
            <select name="tipo_intervencion" value={formData.tipo_intervencion} onChange={handleChange} required>
              <option value="">Seleccione el tipo de intervención...</option>
              <option value="Urgencia médica">Urgencia médica</option>
              <option value="Incendio">Incendio</option>
              <option value="Rescate">Rescate</option>
              <option value="Falsa alarma">Falsa alarma</option>
            </select>
            
            <div style={{ display: 'flex', gap: '10px' }}>
              <button type="button" onClick={() => setStep(1)} style={{ flex: 1 }}>⬅️ Atrás</button>
              <button type="submit" style={{ flex: 1, backgroundColor: '#4CAF50', color: 'white' }}>Enviar al servidor ✅</button>
            </div>
          </>
        )}
      </form>
    </div>
  );
}