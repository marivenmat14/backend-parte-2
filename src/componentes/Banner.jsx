import React from "react";
import { motion } from "framer-motion";
import { FaHeartbeat, FaChartBar, FaCalendarCheck } from "react-icons/fa";
const Banner = () => {
  return (
    <div className="bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-16 px-4">
      <div className="container mx-auto">
        
        {/* Título principal */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Monitorea tu <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Bienestar Emocional</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Registra tus emociones, identifica patrones y mejora tu rendimiento académico
          </p>
        </motion.div>

        {/* Tarjetas de características */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            whileHover={{ y: -10 }}
            className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all"
          >
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-6 mx-auto">
              <FaHeartbeat className="text-3xl text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">
              Registro Emocional
            </h3>
            <p className="text-gray-600 text-center">
              Registra cómo te sientes cada día y asocia tus emociones con actividades académicas
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            whileHover={{ y: -10 }}
            className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all"
          >
            <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mb-6 mx-auto">
              <FaChartBar className="text-3xl text-purple-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">
              Estadísticas Visuales
            </h3>
            <p className="text-gray-600 text-center">
              Visualiza gráficos interactivos que muestran tus patrones emocionales a lo largo del tiempo
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            whileHover={{ y: -10 }}
            className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all"
          >
            <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mb-6 mx-auto">
              <FaCalendarCheck className="text-3xl text-green-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">
              Seguimiento Académico
            </h3>
            <p className="text-gray-600 text-center">
              Relaciona tus emociones con exámenes, tareas y fechas importantes del calendario académico
            </p>
          </motion.div>

        </div>

        {/* CTA Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-16 text-center"
        >
          <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-xl text-lg font-semibold shadow-lg hover:shadow-xl transition-all hover:scale-105">
            Comenzar Registro Gratis
          </button>
          <p className="text-gray-500 mt-4 text-sm">
            Sin registro necesario • Tus datos son privados y seguros
          </p>
        </motion.div>

      </div>
    </div>
  );
};

export default Banner;