import express from 'express';
import * as cursoService from '../services/cursoService.js';

const router = express.Router();

// CREATE - POST /api/cursos
router.post('/', async (req, res) => {
  try {
    const curso = await cursoService.crearCurso(req.body);
    res.status(201).json({ 
      success: true, 
      message: 'Curso creado exitosamente',
      data: curso 
    });
  } catch (error) {
    res.status(400).json({ 
      success: false, 
      error: error.message 
    });
  }
});

// READ ALL - GET /api/cursos
router.get('/', async (req, res) => {
  try {
    const cursos = await cursoService.obtenerTodosCursos();
    res.json({ 
      success: true, 
      count: cursos.length,
      data: cursos 
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      error: error.message 
    });
  }
});

// READ ONE - GET /api/cursos/:id
router.get('/:id', async (req, res) => {
  try {
    const curso = await cursoService.obtenerCursoPorId(req.params.id);
    if (!curso) {
      return res.status(404).json({ 
        success: false, 
        error: 'Curso no encontrado' 
      });
    }
    res.json({ 
      success: true, 
      data: curso 
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      error: error.message 
    });
  }
});

// READ BY CONDITION - GET /api/cursos/filtro/condicion
router.get('/filtro/condicion', async (req, res) => {
  try {
    const { creditos, activo } = req.query;
    const filtro = {};
    
    if (creditos) filtro.creditos = { $gte: parseInt(creditos) };
    if (activo !== undefined) filtro.activo = activo === 'true';
    
    const cursos = await cursoService.obtenerCursosPorCondicion(filtro);
    res.json({ 
      success: true, 
      count: cursos.length,
      data: cursos 
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      error: error.message 
    });
  }
});

// READ ORDERED - GET /api/cursos/ordenados/:campo/:orden
router.get('/ordenados/:campo/:orden', async (req, res) => {
  try {
    const { campo, orden } = req.params;
    const cursos = await cursoService.obtenerCursosOrdenados(campo, orden);
    res.json({ 
      success: true, 
      data: cursos 
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      error: error.message 
    });
  }
});

// UPDATE - PUT /api/cursos/:id
router.put('/:id', async (req, res) => {
  try {
    const curso = await cursoService.actualizarCurso(req.params.id, req.body);
    if (!curso) {
      return res.status(404).json({ 
        success: false, 
        error: 'Curso no encontrado' 
      });
    }
    res.json({ 
      success: true, 
      message: 'Curso actualizado exitosamente',
      data: curso 
    });
  } catch (error) {
    res.status(400).json({ 
      success: false, 
      error: error.message 
    });
  }
});

// DELETE - DELETE /api/cursos/:id
router.delete('/:id', async (req, res) => {
  try {
    const curso = await cursoService.eliminarCurso(req.params.id);
    if (!curso) {
      return res.status(404).json({ 
        success: false, 
        error: 'Curso no encontrado' 
      });
    }
    res.json({ 
      success: true, 
      message: 'Curso eliminado exitosamente' 
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      error: error.message 
    });
  }
});

export default router;
