import db from '../db/database.js';
import Modulo from '../models/Modulo.js';
import Aula from '../models/Aula.js';
import { validarURL } from '../utils/validators.js';
import { gerarId as utilsId } from '../utils/helpers.js';

export function cadastrarModulo(idCurso, titulo, ordem) {
  if (!idCurso) return { success: false, error: 'Curso é obrigatório.' };
  if (!titulo || titulo.trim() === '') return { success: false, error: 'Título é obrigatório.' };
  if (!ordem || parseInt(ordem) < 1) return { success: false, error: 'Ordem inválida.' };

  const modulo = new Modulo(utilsId(db, 'modulo'), parseInt(idCurso), titulo.trim(), parseInt(ordem));
  db.modulos.push(modulo);
  return { success: true, data: modulo };
}

export function listarModulos() {
  return [...db.modulos].sort((a, b) => {
    if(a.idCurso === b.idCurso) return a.ordem - b.ordem;
    return a.idCurso - b.idCurso;
  });
}

export function excluirModulo(id) {
  const temAulas = db.aulas.some(a => a.idModulo === id);
  if (temAulas) return { success: false, error: 'Não é possível excluir: o módulo contém aulas.' };
  
  db.modulos = db.modulos.filter(m => m.id !== id);
  return { success: true };
}

export function cadastrarAula({ idModulo, titulo, tipoConteudo, duracaoMinutos, urlConteudo, ordem }) {
  if (!idModulo) return { success: false, error: 'Módulo é obrigatório.' };
  if (!titulo || titulo.trim() === '') return { success: false, error: 'Título é obrigatório.' };
  if (!tipoConteudo) return { success: false, error: 'Tipo de Conteúdo é obrigatório.' };
  if (!duracaoMinutos || parseInt(duracaoMinutos) < 1) return { success: false, error: 'Duração mínima é de 1 minuto.' };
  if (!ordem || parseInt(ordem) < 1) return { success: false, error: 'Ordem inválida.' };
  
  if (tipoConteudo === 'Vídeo') {
    if (!validarURL(urlConteudo)) {
      return { success: false, error: 'URL é obrigatória e deve ser válida para vídeos.' };
    }
  }

  const aula = new Aula(utilsId(db, 'aula'), parseInt(idModulo), titulo.trim(), tipoConteudo, urlConteudo ? urlConteudo.trim() : '', parseInt(duracaoMinutos), parseInt(ordem));
  db.aulas.push(aula);
  return { success: true, data: aula };
}

export function listarAulas() {
  return [...db.aulas].sort((a, b) => a.ordem - b.ordem);
}

export function excluirAula(id) {
  db.aulas = db.aulas.filter(a => a.id !== id);
  return { success: true };
}
