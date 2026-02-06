const http = require("http");
const PORT = 3000;

console.log("?? Iniciando API de Emociones Estudiantes...");

const server = http.createServer((req, res) => {
  console.log(`[${new Date().toLocaleTimeString()}] ${req.method} ${req.url}`);
  
  res.writeHead(200, { "Content-Type": "application/json" });
  
  const response = {
    proyecto: "Emociones Estudiantes",
    asignatura: "Frameworks",
    estudiante: "Tu Nombre",
    endpoint: req.url,
    metodo: req.method,
    timestamp: new Date().toISOString(),
    status: "activo"
  };
  
  res.end(JSON.stringify(response, null, 2));
});

server.listen(PORT, () => {
  console.log("=".repeat(50));
  console.log("? API BACKEND FUNCIONANDO");
  console.log("=".repeat(50));
  console.log(`?? URL: http://localhost:${PORT}`);
  console.log(`?? Carpeta: ${process.cwd()}`);
  console.log("=".repeat(50));
  console.log("?? Para tu tarea universitaria:");
  console.log("   1. Esta API responde en JSON");
  console.log("   2. Tiene manejo básico de rutas");
  console.log("   3. Lista para agregar Express y MongoDB");
  console.log("=".repeat(50));
});
