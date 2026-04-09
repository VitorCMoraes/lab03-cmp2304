import db from '../db/database.js';
import Curso from '../models/Curso.js';
import { gerarId } from '../utils/helpers.js';

export function cadastrarCurso({ titulo, descricao, idInstrutor, idCategoria, nivel, dataPublicacao, totalAulas, totalHoras }) {
  if (!titulo || titulo.trim() === '') return { success: false, error: 'O título é obrigatório.' };
  if (!descricao || descricao.trim() === '') return { success: false, error: 'A descrição é obrigatória.' };
  if (!idInstrutor) return { success: false, error: 'O instrutor é obrigatório.' };
  if (!idCategoria) return { success: false, error: 'A categoria é obrigatória.' };
  if (!nivel) return { success: false, error: 'O nível é obrigatório.' };
  if (!dataPublicacao) return { success: false, error: 'A data de publicação é obrigatória.' };

  const curso = new Curso(
    gerarId(db, 'curso'),
    titulo.trim(),
    descricao.trim(),
    parseInt(idInstrutor),
    parseInt(idCategoria),
    nivel,
    dataPublicacao,
    parseInt(totalAulas) || 0,
    parseFloat(totalHoras) || 0
  );
  db.cursos.push(curso);
  return { success: true, data: curso };
}

export function listarCursos() {
  return db.cursos;
}

export function filtrarPorCategoria(idCategoria) {
  if (!idCategoria) return db.cursos;
  return db.cursos.filter(c => c.idCategoria === parseInt(idCategoria));
}

export function buscarCursoCompleto(idCurso) {
  const c = db.cursos.find(curso => curso.id === parseInt(idCurso));
  if (!c) return null;

  const mods = db.modulos.filter(m => m.idCurso === c.id).sort((a,b)=>a.ordem-b.ordem);
  const modulosArray = mods.map(m => {
    return { 
      ...m, 
      aulas: db.aulas.filter(a => a.idModulo === m.id).sort((a,b)=>a.ordem-b.ordem)
    };
  });

  const matriculados = db.matriculas.filter(m => m.idCurso === c.id).map(m => {
    return {
      matricula: m,
      usuario: db.usuarios.find(u => u.id === m.idUsuario)
    };
  });

  return { curso: c, modulos: modulosArray, matriculados };
}

export function excluirCurso(id) {
  db.cursos = db.cursos.filter(c => c.id !== id);
  db.modulos = db.modulos.filter(m => m.idCurso !== id);
  db.matriculas = db.matriculas.filter(m => m.idCurso !== id);
  return { success: true };
}
