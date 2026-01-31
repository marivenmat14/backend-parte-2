import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './style.css';

// Importar componentes
import Navbar from "./componentes/Navbar.jsx";
import Home from "./componentes/secciones/Home.jsx";
import Registro from "./componentes/secciones/Registro.jsx";
import Estadisticas from "./componentes/secciones/Estadisticas.jsx";
import Calendario from "./componentes/secciones/Calendario.jsx";
import Perfil from "./componentes/secciones/Perfil.jsx";
import About from "./componentes/secciones/About.jsx";
import RegistrarEmocion from "./componentes/secciones/RegistrarEmocion.jsx"; // NUEVO

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/registro" element={<Registro />} />
            <Route path="/estadisticas" element={<Estadisticas />} />
            <Route path="/calendario" element={<Calendario />} />
            <Route path="/perfil" element={<Perfil />} />
            <Route path="/about" element={<About />} />
            <Route path="/registrar-emocion" element={<RegistrarEmocion />} /> {/* NUEVA RUTA */}
          </Routes>
        </main>
      </BrowserRouter>
    </div>
  );
}

export default App;