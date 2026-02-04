// crudOperations.js
import { MongoClient } from "mongodb";

class EmocionesManager {
    constructor() {
        this.url = "mongodb://localhost:27017/";
        this.dbName = "emociones_estudiantiles";
        this.client = null;
        this.emociones = null;
    }

    async connect() {
        this.client = new MongoClient(this.url);
        await this.client.connect();
        const db = this.client.db(this.dbName);
        this.emociones = db.collection("registros");
        console.log("✅ Conectado a la base de datos");
    }

    async create(registro) {
        const result = await this.emociones.insertOne({
            ...registro,
            fecha_registro: new Date(),
            activo: true
        });
        console.log(`📝 CREADO: Registro ID ${result.insertedId}`);
        return result;
    }

    async readAll() {
        const registros = await this.emociones.find().toArray();
        console.log(`📋 LEÍDOS: ${registros.length} registros`);
        return registros;
    }

    async readOne(filtro) {
        const registro = await this.emociones.findOne(filtro);
        console.log(`🔍 BUSCADO: ${registro ? 'Encontrado' : 'No encontrado'}`);
        return registro;
    }

    async readByCondition(condicion) {
        const registros = await this.emociones.find(condicion).toArray();
        console.log(`🔎 CON CONDICIÓN: ${registros.length} registros`);
        return registros;
    }

    async update(id, cambios) {
        const result = await this.emociones.updateOne(
            { _id: id },
            { $set: { ...cambios, fecha_actualizacion: new Date() } }
        );
        console.log(`✏️ ACTUALIZADO: ${result.modifiedCount} registro(s)`);
        return result;
    }

    async delete(id) {
        const result = await this.emociones.deleteOne({ _id: id });
        console.log(`🗑️ ELIMINADO: ${result.deletedCount} registro(s)`);
        return result;
    }

    async sort(field, order = 'asc') {
        const sortOrder = order === 'asc' ? 1 : -1;
        const registros = await this.emociones.find().sort({ [field]: sortOrder }).toArray();
        console.log(`📊 ORDENADO por ${field} (${order}): ${registros.length} registros`);
        return registros;
    }

    async disconnect() {
        await this.client.close();
        console.log("🔌 Desconectado");
    }
}

// Ejemplo de uso
async function main() {
    const manager = new EmocionesManager();
    
    try {
        await manager.connect();
        
        // Crear
        const nuevoRegistro = {
            estudiante: "Ana Torres",
            emocion_principal: "Felicidad",
            emociones_secundarias: ["Orgullo", "Satisfacción"],
            intensidad: 9,
            contexto: "Aprobé el examen final",
            factores: ["Estudio constante", "Apoyo familiar"],
            ubicacion: "Universidad",
            duracion_horas: 3,
            impacto_academico: "Positivo",
            necesidades: ["Continuar con el ritmo", "Compartir logros"]
        };
        
        const created = await manager.create(nuevoRegistro);
        
        // Leer todos
        const todos = await manager.readAll();
        
        // Buscar uno
        const encontrado = await manager.readOne({ estudiante: "Ana Torres" });
        
        // Buscar con condición
        const intensos = await manager.readByCondition({ intensidad: { $gte: 8 } });
        
        // Ordenar ascendente
        const asc = await manager.sort("intensidad", "asc");
        
        // Ordenar descendente
        const desc = await manager.sort("intensidad", "desc");
        
        // Actualizar
        if (encontrado) {
            await manager.update(encontrado._id, { intensidad: 10 });
        }
        
        // Eliminar (comentado para no eliminar en ejemplo)
        // await manager.delete(encontrado._id);
        
    } catch (error) {
        console.error("❌ Error en operaciones:", error);
    } finally {
        await manager.disconnect();
    }
}

main();