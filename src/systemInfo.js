// systemInfo.js
import os from 'os';

console.log("=== INFORMACIÓN DEL SISTEMA ===");
console.log(`1. Sistema Operativo: ${os.platform()} ${os.release()}`);
console.log(`2. Arquitectura: ${os.arch()}`);
console.log(`3. Procesador: ${os.cpus()[0].model}`);
console.log(`4. Memoria RAM Total: ${(os.totalmem() / (1024 ** 3)).toFixed(2)} GB`);
console.log(`5. Memoria RAM Libre: ${(os.freemem() / (1024 ** 3)).toFixed(2)} GB`);
console.log(`6. Uptime del Sistema: ${(os.uptime() / 3600).toFixed(2)} horas`);
console.log(`7. Directorio Home: ${os.homedir()}`);
console.log(`8. Usuario: ${os.userInfo().username}`);