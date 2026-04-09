import db from '../db/database.js';
import Trilha from '../models/Trilha.js';
import TrilhaCurso from '../models/TrilhaCurso.js';
import { gerarId } from '../utils/helpers.js';

export function cadastrarTrilha({ titulo, descricao, idCategoria }) {
  if (!titulo || titulo.trim() === '') return { success: false, error: 'Título é obrigatório.' };
  
  const existe = db.trilhas.some(t => t.titulo.toLowerCase() === titulo.trim().toLowerCase());
  if (existe) return { success: false, error: 'Já existe uma trilha com esse título.' };

  const trilha = new Trilha(gerarId(db, 'trilha'), titulo.trim(), descricao ? descricao.trim() : '', parseInt(idCategoria));
  db.trilhas.push(trilha);
  return { success: true, data: trilha };
}

export function listarTrilhas() {
  return db.trilhas;
}

export function excluirTrilha(id) {
  id = parseInt(id);
  const temCursos = db.trilhasCursos.some(tc => tc.idTrilha === id);
  if (temCursos) return { success: false, error: 'Remova os cursos da trilha antes de excluí-la.' };

  db.trilhas = db.trilhas.filter(t => t.id !== id);
  return { success: true };
}

export function associarCurso(idTrilha, idCurso, ordem) {
  idTrilha = parseInt(idTrilha);
  idCurso = parseInt(idCurso);
  ordem = parseInt(ordem);

  if (!idTrilha || !idCurso || !ordem) return { success: false, error: 'Preencha todos os campos.' };

  const duplicata = db.trilhasCursos.some(tc => tc.idTrilha === idTrilha && tc.idCurso === idCurso);
  if (duplicata) return { success: false, error: 'Este curso já está associado a esta trilha.' };

  const tc = new TrilhaCurso(idTrilha, idCurso, ordem);
  db.trilhasCursos.push(tc);
  return { success: true, data: tc };
}

export function listarCursosDaTrilha(idTrilha) {
  return db.trilhasCursos.filter(tc => tc.idTrilha === parseInt(idTrilha)).sort((a,b)=>a.ordem - b.ordem);
}

export function listarTrilhasCursosGeral() {
  return [...db.trilhasCursos].sort((a,b) => (a.idTrilha - b.idTrilha) || (a.ordem - b.ordem));
}

export function removerCursoDeTrilha(idTrilha, idCurso) {
  db.trilhasCursos = db.trilhasCursos.filter(tc => !(tc.idTrilha === parseInt(idTrilha) && tc.idCurso === parseInt(idCurso)));
  return { success: true };
}
