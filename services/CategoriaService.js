import db from '../db/database.js';
import Categoria from '../models/Categoria.js';
import { gerarId } from '../utils/helpers.js';

export function cadastrarCategoria(nome, descricao) {
  if (!nome || typeof nome !== 'string' || nome.trim() === '')
    return { success: false, error: 'Nome é obrigatório.' };

  const isUnico = !db.categorias.find(c => c.nome.toLowerCase() === nome.trim().toLowerCase());
  if (!isUnico)
    return { success: false, error: 'Categoria já existe.' };

  const cat = new Categoria(gerarId(db, 'categoria'), nome.trim(), descricao ? descricao.trim() : '');
  db.categorias.push(cat);
  
  return { success: true, data: cat };
}

export function listarCategorias() {
  return db.categorias;
}

export function buscarCategoria(id) {
  return db.categorias.find(c => c.id === id);
}

export function excluirCategoria(id) {
  const temCurso = db.cursos.some(c => c.idCategoria === id);
  if (temCurso)
    return { success: false, error: 'Não é possível excluir: existem cursos vinculados.' };

  db.categorias = db.categorias.filter(c => c.id !== id);
  return { success: true };
}
