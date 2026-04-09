import db from '../db/database.js';
import Certificado from '../models/Certificado.js';
import { gerarId, gerarCodigoVerificacao, dataHoje } from '../utils/helpers.js';

export function emitirCertificado(idUsuario, idCurso, idTrilha, dataEmissao) {
  idUsuario = parseInt(idUsuario);
  idCurso = parseInt(idCurso);

  if (!idUsuario || !idCurso) return { success: false, error: 'Usuário e curso são obrigatórios.' };

  const existe = db.certificados.find(c => c.idUsuario === idUsuario && c.idCurso === idCurso);
  if (existe) return { success: false, error: 'Certificado já emitido para este aluno neste curso.' };

  const certificado = new Certificado(
    gerarId(db, 'certificado'),
    idUsuario,
    idCurso,
    idTrilha ? parseInt(idTrilha) : null,
    gerarCodigoVerificacao(),
    dataEmissao || dataHoje()
  );

  db.certificados.push(certificado);
  return { success: true, data: certificado };
}

export function listarCertificados() {
  return db.certificados;
}

export function buscarCertificado(id) {
  return db.certificados.find(c => c.id === parseInt(id));
}
