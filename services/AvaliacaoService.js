import db from '../db/database.js';
import Avaliacao from '../models/Avaliacao.js';
import { gerarId, dataHoje } from '../utils/helpers.js';

export function avaliarCurso({ idUsuario, idCurso, nota, comentario }) {
  idUsuario = parseInt(idUsuario);
  idCurso = parseInt(idCurso);
  nota = parseInt(nota);

  if (!idUsuario || !idCurso) return { success: false, error: 'Aluno e curso são obrigatórios.' };
  if (!nota || nota < 1 || nota > 5) return { success: false, error: 'Nota inválida.' };

  const matriculado = db.matriculas.some(m => m.idUsuario === idUsuario && m.idCurso === idCurso);
  if (!matriculado) return { success: false, error: 'Usuário não está matriculado neste curso.' };

  const jaAvaliou = db.avaliacoes.some(a => a.idUsuario === idUsuario && a.idCurso === idCurso);
  if (jaAvaliou) return { success: false, error: 'Este curso já foi avaliado por você.' };

  const avaliacao = new Avaliacao(gerarId(db, 'avaliacao'), idUsuario, idCurso, nota, comentario ? comentario.trim() : '', dataHoje());
  db.avaliacoes.push(avaliacao);
  return { success: true, data: avaliacao };
}

export function listarAvaliacoes() {
  return db.avaliacoes;
}

export function excluirAvaliacao(id) {
  db.avaliacoes = db.avaliacoes.filter(a => a.id !== parseInt(id));
  return { success: true };
}

export function calcularMediaPorCurso() {
  const medias = [];
  db.cursos.forEach(c => {
    const avaliacoesDoCurso = db.avaliacoes.filter(a => a.idCurso === c.id);
    if (avaliacoesDoCurso.length > 0) {
      const soma = avaliacoesDoCurso.reduce((acc, a) => acc + a.nota, 0);
      medias.push({
        curso: c,
        media: (soma / avaliacoesDoCurso.length),
        total: avaliacoesDoCurso.length
      });
    }
  });
  return medias;
}
