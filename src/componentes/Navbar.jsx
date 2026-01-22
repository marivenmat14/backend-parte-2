// Asegúrate de que tienes ESTAS importaciones:
import { 
  FaBrain, 
  FaChartLine, 
  FaCalendarAlt, 
  FaUser,
  FaBars,
  FaTimes 
} from "react-icons/fa";  // Iconos de FontAwesome

import { GiHearts } from "react-icons/gi";  // Iconos de Game Icons

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { id: 1, title: "Inicio", icon: <FaBrain />, url: "/" },
    { id: 2, title: "Registro Diario", icon: <GiHearts />, url: "/registro" },
    { id: 3, title: "Estadísticas", icon: <FaChartLine />, url: "/estadisticas" },
    { id: 4, title: "Calendario", icon: <FaCalendarAlt />, url: "/calendario" },
    { id: 5, title: "Mi Perfil", icon: <FaUser />, url: "/perfil" },
  ];

  return (
    <nav className="bg-gradient-to-r from-blue-50 to-indigo-50 shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3">
        <div className="flex justify-between items-center">
          
          {/* Logo y nombre */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3"
          >
            <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-3 rounded-xl shadow-md">
              <FaBrain className="text-white text-2xl" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-800">EmoRegistro</h1>
              <p className="text-xs text-gray-600">Tu bienestar académico</p>
            </div>
          </motion.div>

          {/* Navegación Desktop */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link, index) => (
              <motion.a
                key={link.id}
                href={link.url}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center gap-2 px-4 py-3 rounded-lg hover:bg-white hover:shadow-md transition-all duration-300 group"
              >
                <span className="text-blue-500 group-hover:text-purple-600 transition-colors">
                  {link.icon}
                </span>
                <span className="font-medium text-gray-700 group-hover:text-gray-900">
                  {link.title}
                </span>
              </motion.a>
            ))}
            
            {/* Botón CTA */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="ml-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-3 rounded-lg font-semibold shadow-md hover:shadow-lg transition-shadow"
            >
              Registrar Emoción
            </motion.button>
          </div>

          {/* Botón menú móvil */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-2xl text-gray-700 p-2"
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {/* Menú Móvil */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden mt-4 bg-white rounded-xl shadow-lg overflow-hidden"
            >
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.url}
                  className="flex items-center gap-3 px-6 py-4 border-b last:border-b-0 hover:bg-blue-50 transition-colors"
                  onClick={() => setMenuOpen(false)}
                >
                  <span className="text-blue-500">{link.icon}</span>
                  <span className="font-medium text-gray-700">{link.title}</span>
                </a>
              ))}
              <div className="p-4">
                <button className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 rounded-lg font-semibold">
                  Registrar Emoción Hoy
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
};

export default Navbar;