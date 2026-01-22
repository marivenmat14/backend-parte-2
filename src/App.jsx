// src/App.jsx - VERSIÓN SIMPLIFICADA
import React from 'react';
import { 
  FaBrain, 
  FaChartLine, 
  FaCalendarAlt, 
  FaUser,
  FaHeartbeat,
  FaChartBar,
  FaCalendarCheck 
} from "react-icons/fa";
import { GiHearts } from "react-icons/gi";
import './style.css';  // Cambia de App.css a style.css

function App() {
  return (
    <div>
      {/* Navbar SIMPLIFICADO */}
      <nav>
        <div className="nav-container">
          <div className="logo">
            <div className="logo-icon">
              <FaBrain />
            </div>
            <div className="logo-text">
              <h1>EmoRegistro</h1>
              <p>Tu bienestar académico</p>
            </div>
          </div>
          
          <div className="nav-links">
            <a href="/" className="nav-link">
              <span className="icon"><FaBrain /></span>
              <span>Inicio</span>
            </a>
            <a href="/registro" className="nav-link">
              <span className="icon"><GiHearts /></span>
              <span>Registro Diario</span>
            </a>
            <a href="/estadisticas" className="nav-link">
              <span className="icon"><FaChartLine /></span>
              <span>Estadísticas</span>
            </a>
            <a href="/calendario" className="nav-link">
              <span className="icon"><FaCalendarAlt /></span>
              <span>Calendario</span>
            </a>
            <a href="/perfil" className="nav-link">
              <span className="icon"><FaUser /></span>
              <span>Mi Perfil</span>
            </a>
            <button className="cta-button">Registrar Emoción</button>
          </div>
        </div>
      </nav>

      {/* Banner SIMPLIFICADO */}
      <section className="banner">
        <h1>Monitorea tu <span className="gradient-text">Bienestar Emocional</span></h1>
        <p>Registra tus emociones, identifica patrones y mejora tu rendimiento académico</p>
        
        <div className="features">
          <div className="feature-card">
            <div className="feature-icon">
              <FaHeartbeat />
            </div>
            <h3>Registro Emocional</h3>
            <p>Registra cómo te sientes cada día y asocia tus emociones con actividades académicas</p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">
              <FaChartBar />
            </div>
            <h3>Estadísticas Visuales</h3>
            <p>Visualiza gráficos interactivos que muestran tus patrones emocionales</p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">
              <FaCalendarCheck />
            </div>
            <h3>Seguimiento Académico</h3>
            <p>Relaciona tus emociones con exámenes, tareas y fechas importantes</p>
          </div>
        </div>
        
        <button className="cta-button">Comenzar Registro Gratis</button>
        <p className="disclaimer">Sin registro necesario · Tus datos son privados y seguros</p>
      </section>
    </div>
  );
}

export default App;
