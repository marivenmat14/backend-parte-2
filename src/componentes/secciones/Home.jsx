import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  FaHeartbeat, 
  FaChartBar, 
  FaCalendarCheck,
  FaSmile,
  FaChartLine,
  FaCalendarAlt,
  FaArrowRight,
  FaCheckCircle,
  FaUsers,
  FaShieldAlt
} from "react-icons/fa";
import { GiBrain } from "react-icons/gi";

const Home = () => {
  const navigate = useNavigate();

  const handleComenzarRegistro = () => {
    navigate('/registrar-emocion');
  };

  const features = [
    {
      id: 1,
      title: "Registro Emocional",
      description: "Registra cómo te sientes cada día y asocia tus emociones con actividades académicas",
      icon: <FaHeartbeat />,
      color: "#667eea",
      gradient: "from-blue-500 to-purple-600"
    },
    {
      id: 2,
      title: "Estadísticas Visuales",
      description: "Visualiza gráficos interactivos que muestran tus patrones emocionales",
      icon: <FaChartBar />,
      color: "#10b981",
      gradient: "from-green-500 to-emerald-600"
    },
    {
      id: 3,
      title: "Seguimiento Académico",
      description: "Relaciona tus emociones con exámenes, tareas y fechas importantes",
      icon: <FaCalendarCheck />,
      color: "#f59e0b",
      gradient: "from-yellow-500 to-orange-600"
    }
  ];

  const benefits = [
    { id: 1, text: "Mejora tu rendimiento académico", icon: <GiBrain /> },
    { id: 2, text: "Identifica patrones emocionales", icon: <FaChartLine /> },
    { id: 3, text: "Gestiona tu estrés académico", icon: <FaSmile /> },
    { id: 4, text: "Planifica mejor tu tiempo", icon: <FaCalendarAlt /> }
  ];

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-container">
          <div className="hero-content">
            <div className="hero-badge">
              <span className="badge-icon">🎯</span>
              <span>Tu bienestar es nuestra prioridad</span>
            </div>
            
            <h1 className="hero-title">
              Monitorea tu <span className="hero-gradient">Bienestar Emocional</span>
            </h1>
            
            <p className="hero-subtitle">
              Registra tus emociones, identifica patrones y mejora tu rendimiento académico
            </p>
            
            <div className="hero-actions">
              <button 
                className="primary-action-btn"
                onClick={handleComenzarRegistro}
              >
                <span>Comenzar Registro Gratis</span>
                <FaArrowRight className="action-icon" />
              </button>
              
              <div className="hero-security">
                <FaCheckCircle className="security-icon" />
                <span>Sin registro necesario</span>
                <span className="separator">•</span>
                <FaShieldAlt className="security-icon" />
                <span>Tus datos son privados y seguros</span>
              </div>
            </div>
          </div>
          
          <div className="hero-visual">
            <div className="floating-element element-1">
              <FaSmile className="floating-icon" />
            </div>
            <div className="floating-element element-2">
              <FaChartLine className="floating-icon" />
            </div>
            <div className="floating-element element-3">
              <GiBrain className="floating-icon" />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="section-container">
          <div className="section-header">
            <h2 className="section-title">Cómo funciona EmoRegistro</h2>
            <p className="section-subtitle">Tres pasos simples para mejorar tu bienestar académico</p>
          </div>
          
          <div className="features-grid">
            {features.map((feature) => (
              <div key={feature.id} className="feature-card">
                <div className={`feature-icon-wrapper bg-gradient-${feature.gradient}`}>
                  {feature.icon}
                </div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
                <div className="feature-number">0{feature.id}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="benefits-section">
        <div className="section-container">
          <div className="benefits-header">
            <h2 className="section-title">Beneficios para estudiantes</h2>
            <p className="section-subtitle">Únete a miles de estudiantes que ya mejoraron su bienestar emocional</p>
          </div>
          
          <div className="benefits-grid">
            {benefits.map((benefit) => (
              <div key={benefit.id} className="benefit-item">
                <div className="benefit-icon">{benefit.icon}</div>
                <p className="benefit-text">{benefit.text}</p>
              </div>
            ))}
          </div>
          
          <div className="stats-container">
            <div className="stat-item">
              <div className="stat-number">10,000+</div>
              <div className="stat-label">Estudiantes registrados</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">95%</div>
              <div className="stat-label">Mejora en bienestar</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">4.8</div>
              <div className="stat-label">Calificación promedio</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="section-container">
          <div className="cta-card">
            <h2 className="cta-title">¿Listo para comenzar?</h2>
            <p className="cta-text">
              Únete hoy mismo y comienza a transformar tu experiencia académica
            </p>
            <button 
              className="cta-button"
              onClick={handleComenzarRegistro}
            >
              <span>Registrar mi primera emoción</span>
              <FaArrowRight className="cta-button-icon" />
            </button>
            <p className="cta-note">
              <FaUsers className="note-icon" />
              <span>Más de 10,000 estudiantes confían en nosotros</span>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;