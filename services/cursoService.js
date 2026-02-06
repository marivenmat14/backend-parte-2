import { Curso } from '../db/models/Curso.js';

// CREATE
export const crearCurso = async (datos) => {
  return await Curso.create(datos);
};

// READ ALL
export const obtenerTodosCursos = async () => {
  return await Curso.find({});
};

// READ ONE
export const obtenerCursoPorId = async (id) => {
  return await Curso.findById(id);
};

// READ BY CONDITION (ej: créditos > 3)
export const obtenerCursosPorCondicion = async (filtro) => {
  return await Curso.find(filtro);
};

// UPDATE
export const actualizarCurso = async (id, datos) => {
  return await Curso.findByIdAndUpdate(id, datos, { 
    new: true, 
    runValidators: true 
  });
};

// DELETE
export const eliminarCurso = async (id) => {
  return await Curso.findByIdAndDelete(id);
};

// ORDENAR
export const obtenerCursosOrdenados = async (campo = 'nombre', orden = 'asc') => {
  const direccion = orden === 'desc' ? -1 : 1;
  return await Curso.find().sort({ [campo]: direccion });
};
