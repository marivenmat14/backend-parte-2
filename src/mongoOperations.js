// mongoOperations.js
import { MongoClient } from "mongodb";

const url = "mongodb://localhost:27017/";
const dbName = "emociones_db";

async function mongoOperations() {
    const client = new MongoClient(url);
    
    try {
        await client.connect();
        console.log("✅ Conectado a MongoDB");
        const db = client.db(dbName);
        const emociones = db.collection("emociones");

        // 1. CREAR documentos (mínimo 6 atributos)
        const nuevaEmocion = {
            estudiante: "Juan Pérez",
            emocion: "Ansiedad",
            intensidad: 8,
            fecha: new Date(),
            materia: "Matemáticas",
            descripcion: "Examen parcial próximo",
            estrategia: "Respiración profunda",
            ubicacion: "Biblioteca"
        };

        const insertResult = await emociones.insertOne(nuevaEmocion);
        console.log("1. Documento creado ID:", insertResult.insertedId);

        // 2. CREAR múltiples documentos
        const emocionesArray = [
            {
                estudiante: "María García",
                emocion: "Motivación",
                intensidad: 9,
                fecha: new Date(),
                materia: "Programación",
                descripcion: "Terminé mi proyecto",
                estrategia: "Celebrar pequeños logros",
                ubicacion: "Casa"
            },
            {
                estudiante: "Carlos López",
                emocion: "Frustración",
                intensidad: 7,
                fecha: new Date(),
                materia: "Física",
                descripcion: "No entendí el tema",
                estrategia: "Pedir ayuda al profesor",
                ubicacion: "Salón de clases"
            }
        ];
        await emociones.insertMany(emocionesArray);
        console.log("2. Múltiples documentos insertados");

        // 3. LISTAR todos los documentos
        const todasEmociones = await emociones.find().toArray();
        console.log("3. Todas las emociones:", todasEmociones.length, "documentos");

        // 4. LISTAR documento específico
        const emocionEspecifica = await emociones.findOne({ 
            estudiante: "Juan Pérez" 
        });
        console.log("4. Emoción específica:", emocionEspecifica);

        // 5. LISTAR con condición
        const emocionesIntensas = await emociones.find({ 
            intensidad: { $gt: 5 } 
        }).toArray();
        console.log("5. Emociones intensas (>5):", emocionesIntensas.length);

        // 6. ORDENAR ascendente
        const ascendente = await emociones.find().sort({ intensidad: 1 }).toArray();
        console.log("6. Orden ascendente (intensidad): Primer registro:", ascendente[0].intensidad);

        // 7. ORDENAR descendente
        const descendente = await emociones.find().sort({ intensidad: -1 }).toArray();
        console.log("7. Orden descendente (intensidad): Primer registro:", descendente[0].intensidad);

        // 8. MODIFICAR documento
        const updateResult = await emociones.updateOne(
            { estudiante: "Juan Pérez" },
            { $set: { intensidad: 6, estrategia: "Planificación del estudio" } }
        );
        console.log("8. Documento modificado:", updateResult.modifiedCount, "registro");

        // 9. ELIMINAR documento
        const deleteResult = await emociones.deleteOne({ 
            estudiante: "Carlos López" 
        });
        console.log("9. Documento eliminado:", deleteResult.deletedCount, "registro");

        // 10. VERIFICAR estado final
        const finalCount = await emociones.countDocuments();
        console.log("10. Total documentos finales:", finalCount);

    } catch (error) {
        console.error("❌ Error:", error);
    } finally {
        await client.close();
        console.log("🔌 Conexión cerrada");
    }
}

mongoOperations();