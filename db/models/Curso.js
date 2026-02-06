import mongoose from 'mongoose';

const cursoSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: [true, 'El nombre del curso es obligatorio'],
    trim: true,
    minlength: 3
  },
  codigo: {
    type: String,
    required: [true, 'El código del curso es obligatorio'],
    unique: true,
    uppercase: true,
    match: [/^[A-Z]{2,4}\d{3}$/, 'Formato de código inválido (ej: MAT101)']
  },
  creditos: {
    type: Number,
    required: true,
    min: [1, 'Mínimo 1 crédito'],
    max: [10, 'Máximo 10 créditos']
  },
  profesor: {
    type: String,
    required: true,
    trim: true
  },
  horario: {
    type: String,
    required: true,
    enum: ['Lunes 8-10', 'Martes 10-12', 'Miércoles 14-16', 'Jueves 16-18', 'Viernes 18-20']
  },
  aula: {
    type: String,
    required: true,
    match: [/^[A-Z]-\d{3}$/, 'Formato de aula inválido (ej: A-101)']
  },
  estudiantesInscritos: {
    type: Number,
    default: 0,
    min: 0
  },
  activo: {
    type: Boolean,
    default: true
  },
  fechaCreacion: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

export const Curso = mongoose.model('Curso', cursoSchema);
