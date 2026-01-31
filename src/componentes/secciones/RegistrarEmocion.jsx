import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  FaSmile, 
  FaFrown, 
  FaMeh, 
  FaLaugh, 
  FaSadTear,
  FaCheck,
  FaCalendar,
  FaBook,
  FaGraduationCap
} from "react-icons/fa";

const RegistrarEmocion = () => {
  const navigate = useNavigate();
  const [emocionSeleccionada, setEmocionSeleccionada] = useState(null);
  const [intensidad, setIntensidad] = useState(5);
  const [notas, setNotas] = useState('');
  const [actividad, setActividad] = useState('');

  const emociones = [
    { id: 1, nombre: "Muy Feliz", icono: <FaLaugh />, color: "#10B981" },
    { id: 2, nombre: "Feliz", icono: <FaSmile />, color: "#34D399" },
    { id: 3, nombre: "Neutral", icono: <FaMeh />, color: "#FBBF24" },
    { id: 4, nombre: "Triste", icono: <FaFrown />, color: "#F87171" },
    { id: 5, nombre: "Muy Triste", icono: <FaSadTear />, color: "#DC2626" },
  ];

  const actividadesAcademicas = [
    { id: 1, nombre: "Estudiando", icono: <FaBook /> },
    { id: 2, nombre: "En Clase", icono: <FaGraduationCap /> },
    { id: 3, nombre: "Examen", icono: <FaBook /> },
    { id: 4, nombre: "Tarea", icono: <FaBook /> },
    { id: 5, nombre: "Proyecto", icono: <FaBook /> },
    { id: 6, nombre: "Descanso", icono: <FaBook /> },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Aquí normalmente enviarías los datos a una API
    console.log({
      emocion: emocionSeleccionada,
      intensidad,
      notas,
      actividad,
      fecha: new Date().toISOString()
    });
    
    // Mostrar mensaje de éxito
    alert('¡Emoción registrada exitosamente!');
    
    // Redirigir al home o a estadísticas
    navigate('/');
  };

  return (
    <div className="registro-container">
      <div className="registro-card">
        <div className="registro-header">
          <h1>📝 Registrar Mi Emoción de Hoy</h1>
          <p className="fecha-hoy">
            <FaCalendar /> {new Date().toLocaleDateString('es-ES', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="registro-form">
          {/* Selección de Emoción */}
          <div className="form-section">
            <h2>¿Cómo te sientes hoy?</h2>
            <div className="emociones-grid">
              {emociones.map((emocion) => (
                <button
                  key={emocion.id}
                  type="button"
                  className={`emocion-btn ${emocionSeleccionada?.id === emocion.id ? 'selected' : ''}`}
                  onClick={() => setEmocionSeleccionada(emocion)}
                  style={{ borderColor: emocion.color }}
                >
                  <div className="emocion-icon" style={{ color: emocion.color }}>
                    {emocion.icono}
                  </div>
                  <span className="emocion-nombre">{emocion.nombre}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Intensidad */}
          <div className="form-section">
            <h2>Intensidad: <span className="intensidad-valor">{intensidad}/10</span></h2>
            <div className="intensidad-slider">
              <input
                type="range"
                min="1"
                max="10"
                value={intensidad}
                onChange={(e) => setIntensidad(parseInt(e.target.value))}
                className="slider"
              />
              <div className="slider-labels">
                <span>Baja</span>
                <span>Media</span>
                <span>Alta</span>
              </div>
            </div>
          </div>

          {/* Actividad Académica */}
          <div className="form-section">
            <h2>¿Qué actividad realizabas?</h2>
            <div className="actividades-grid">
              {actividadesAcademicas.map((act) => (
                <button
                  key={act.id}
                  type="button"
                  className={`actividad-btn ${actividad === act.nombre ? 'selected' : ''}`}
                  onClick={() => setActividad(act.nombre)}
                >
                  <div className="actividad-icon">{act.icono}</div>
                  <span>{act.nombre}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Notas adicionales */}
          <div className="form-section">
            <h2>Notas adicionales (opcional)</h2>
            <textarea
              value={notas}
              onChange={(e) => setNotas(e.target.value)}
              placeholder="Describe qué pasó, por qué te sientes así, o cualquier cosa que quieras recordar..."
              className="notas-textarea"
              rows="4"
            />
          </div>

          {/* Botones de acción */}
          <div className="form-actions">
            <button
              type="button"
              className="btn-secondary"
              onClick={() => navigate('/')}
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="btn-primary"
              disabled={!emocionSeleccionada}
            >
              <FaCheck /> Guardar Registro
            </button>
          </div>
        </form>

        <div className="registro-stats">
          <p>✅ Has registrado 15 emociones este mes</p>
          <p>📊 Tu estado emocional promedio: Positivo</p>
        </div>
      </div>
    </div>
  );
};

export default RegistrarEmocion;