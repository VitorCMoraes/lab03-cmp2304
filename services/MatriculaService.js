import db from '../db/database.js';
import Matricula from '../models/Matricula.js';
import { emitirCertificado } from './CertificadoService.js';
import { gerarId, dataHoje } from '../utils/helpers.js';

export function realizarMatricula(idUsuario, idCurso, dataMatricula) {
  idUsuario = parseInt(idUsuario);
  idCurso = parseInt(idCurso);
  
  if (!idUsuario) return { success: false, error: 'Aluno não selecionado.' };
  if (!idCurso) return { success: false, error: 'Curso não selecionado.' };
  if (!dataMatricula) return { success: false, error: 'Data de matrícula inválida.' };

  const matriculaExiste = db.matriculas.find(m => m.idUsuario === idUsuario && m.idCurso === idCurso);
  if (matriculaExiste) {
    return { success: false, error: 'Usuário já está matriculado neste curso!' };
  }

  const mat = new Matricula(gerarId(db, 'matricula'), idUsuario, idCurso, dataMatricula, null);
  db.matriculas.push(mat);
  return { success: true, data: mat };
}

export function listarMatriculas() {
  return db.matriculas;
}

export function concluirMatricula(idMatricula) {
  const mat = db.matriculas.find(m => m.id === parseInt(idMatricula));
  if (!mat) return { success: false, error: 'Matrícula não encontrada.' };
  if (mat.dataConclusao) return { success: false, error: 'Matrícula já está concluída.' };

  mat.dataConclusao = dataHoje();

  // Gerar certificado automaticamente
  let msg = "Matrícula concluída com sucesso.";
  const certExiste = db.certificados.find(c => c.idUsuario === mat.idUsuario && c.idCurso === mat.idCurso);
  
  if (!certExiste) {
    emitirCertificado(mat.idUsuario, mat.idCurso, null, dataHoje());
    msg = "Matrícula concluída e Certificado gerado automaticamente.";
  }

  return { success: true, message: msg };
}
