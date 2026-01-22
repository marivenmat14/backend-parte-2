// src/Prueba.jsx
import React from 'react';

const Prueba = () => {
  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold text-blue-600 mb-4">
        🎨 Prueba de Tailwind CSS
      </h1>
      
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-6 rounded-xl shadow-xl">
        <p className="text-xl">
          Si este cuadro tiene colores gradientes, ¡Tailwind funciona!
        </p>
      </div>
      
      <div className="mt-6 grid grid-cols-3 gap-4">
        <div className="bg-red-500 text-white p-4 rounded text-center">Rojo</div>
        <div className="bg-green-500 text-white p-4 rounded text-center">Verde</div>
        <div className="bg-yellow-500 text-white p-4 rounded text-center">Amarillo</div>
      </div>
      
      <button className="mt-6 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
        Botón con estilos Tailwind
      </button>
    </div>
  );
};

export default Prueba;