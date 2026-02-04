// filesEnhanced.js
import { writeFile, readFile, access, constants } from 'node:fs/promises';

async function addUser(newUser) {
    try {
        // Verificar si el archivo existe
        try {
            await access('usuarios.json', constants.F_OK);
            const existingData = await readFile('usuarios.json', 'utf-8');
            const users = JSON.parse(existingData);
            users.push(newUser);
            await writeFile('usuarios.json', JSON.stringify(users, null, 2));
            console.log('Usuario agregado:', newUser);
        } catch {
            // Si no existe, crear con el primer usuario
            const users = [newUser];
            await writeFile('usuarios.json', JSON.stringify(users, null, 2));
            console.log('Archivo creado con usuario:', newUser);
        }
        
        // Leer y mostrar contenido actualizado
        const updatedData = await readFile('usuarios.json', 'utf-8');
        console.log('Usuarios actuales:', JSON.parse(updatedData));
    } catch (error) {
        console.error('Error:', error);
    }
}

// Ejemplo de uso
const newEscalador = { 
    nombre: "Janja Garnbret", 
    email: "janja@climb.ing",
    nivel: "Profesional",
    pais: "Eslovenia",
    edad: 24,
    especialidad: "Boulder"
};

addUser(newEscalador);