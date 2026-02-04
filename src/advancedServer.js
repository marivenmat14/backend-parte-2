// advancedServer.js
import { createServer } from "node:http";
import { readFile, appendFile } from "node:fs/promises";

const server = createServer(async (req, res) => {
    // Logger
    const logEntry = `[${new Date().toISOString()}] ${req.method} ${req.url}\n`;
    await appendFile('access.log', logEntry).catch(console.error);

    // Manejo de rutas
    if (req.url === '/') {
        res.statusCode = 200;
        res.setHeader("Content-Type", "text/plain");
        res.end("¡Bienvenido al sistema de gestión de emociones estudiantiles!\n");
    } else if (req.url === '/users') {
        if (req.method === 'GET') {
            try {
                const usersData = await readFile('usuarios.json', 'utf-8');
                res.statusCode = 200;
                res.setHeader("Content-Type", "application/json");
                res.end(usersData);
            } catch (error) {
                res.statusCode = 404;
                res.end(JSON.stringify({ error: "No hay usuarios registrados" }));
            }
        } else if (req.method === 'POST') {
            res.statusCode = 405;
            res.setHeader("Content-Type", "application/json");
            res.end(JSON.stringify({ 
                message: "Todavía no aceptamos datos, solo lectura" 
            }));
        } else {
            res.statusCode = 405;
            res.end("Método no permitido");
        }
    } else {
        res.statusCode = 404;
        res.setHeader("Content-Type", "text/plain");
        res.end("Ruta no encontrada\n");
    }
});

const PORT = 3000;
server.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}/`);
});