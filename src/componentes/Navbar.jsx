import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom'; // AÑADE useNavigate
import { 
  FaBrain, 
  FaChartLine, 
  FaCalendarAlt, 
  FaUser,
  FaBars,
  FaTimes,
  FaHome,
  FaHeart,
  FaChartBar,
  FaCalendarDay,
  FaPlus // AÑADE ESTE ICONO
} from "react-icons/fa";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate(); // CREA EL NAVEGADOR

  // Función para manejar el clic en "Registrar Emoción"
  const handleRegistrarEmocion = () => {
    navigate('/registrar-emocion');
    setMenuOpen(false); // Cierra el menú móvil si está abierto
  };

  // Definir los enlaces de navegación
  const navLinks = [
    { 
      id: 1, 
      title: "Inicio", 
      icon: <FaHome />, 
      url: "/",
      activeIcon: "❤️"
    },
    { 
      id: 2, 
      title: "Registro Diario", 
      icon: <FaHeart />, 
      url: "/registro",
      activeIcon: "❤️"
    },
    { 
      id: 3, 
      title: "Estadísticas", 
      icon: <FaChartBar />, 
      url: "/estadisticas",
      activeIcon: "📅"
    },
    { 
      id: 4, 
      title: "Calendario", 
      icon: <FaCalendarDay />, 
      url: "/calendario",
      activeIcon: "🌐"
    },
    { 
      id: 5, 
      title: "Mi Perfil", 
      icon: <FaUser />, 
      url: "/perfil",
      activeIcon: "🏆"
    },
  ];

  // Verificar si un enlace está activo
  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        {/* Logo */}
        <div className="logo">
          <Link to="/" className="logo-link">
            <div className="logo-icon">
              <FaBrain className="brain-icon" />
            </div>
            <div className="logo-text">
              <h1>EmoRegistro</h1>
              <p>Tu bienestar académico</p>
            </div>
          </Link>
        </div>

        {/* Navegación Desktop */}
        <div className="nav-links-desktop">
          {navLinks.map((link) => (
            <Link 
              key={link.id} 
              to={link.url} 
              className={`nav-link ${isActive(link.url) ? 'active' : ''}`}
              onClick={() => setMenuOpen(false)}
            >
              <span className="nav-icon">
                {isActive(link.url) ? link.activeIcon : link.icon}
              </span>
              <span className="nav-text">{link.title}</span>
            </Link>
          ))}
          
          {/* Botón CTA - ACTUALIZADO CON onClick */}
          <button 
            className="cta-button"
            onClick={handleRegistrarEmocion}
          >
            <FaPlus className="cta-icon" />
            Registrar Emoción
          </button>
        </div>

        {/* Botón menú móvil */}
        <button 
          className="menu-toggle" 
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Menú Móvil */}
      {menuOpen && (
        <div className="nav-menu-mobile">
          {navLinks.map((link) => (
            <Link 
              key={link.id} 
              to={link.url} 
              className={`nav-link-mobile ${isActive(link.url) ? 'active' : ''}`}
              onClick={() => setMenuOpen(false)}
            >
              <span className="nav-icon-mobile">
                {isActive(link.url) ? link.activeIcon : link.icon}
              </span>
              <span className="nav-text-mobile">{link.title}</span>
              {isActive(link.url) && <span className="active-indicator">•</span>}
            </Link>
          ))}
          
          <div className="mobile-cta">
            <button 
              className="cta-button-mobile"
              onClick={handleRegistrarEmocion}
            >
              <FaPlus className="cta-icon-mobile" />
              Registrar Emoción Hoy
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;