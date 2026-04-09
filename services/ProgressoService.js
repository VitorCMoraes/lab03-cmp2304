import db from '../db/database.js';
import ProgressoAula from '../models/ProgressoAula.js';
import { dataHoje } from '../utils/helpers.js';

export function carregarProgressoCurso(idUsuario, idCurso) {
  idUsuario = parseInt(idUsuario);
  idCurso = parseInt(idCurso);

  if (!idUsuario || !idCurso) return null;

  const modulosArray = db.modulos.filter(m => m.idCurso === idCurso).sort((a,b) => a.ordem - b.ordem);
  return modulosArray.map(m => {
    return {
      modulo: m,
      aulas: db.aulas.filter(a => a.idModulo === m.id).sort((a,b) => a.ordem - b.ordem).map(a => {
        const progresso = db.progressoAulas.find(p => p.idUsuario === idUsuario && p.idAula === a.id);
        return {
          aula: a,
          concluida: !!progresso
        };
      })
    };
  });
}

export function marcarAulaConcluida(idUsuario, idAula) {
  idUsuario = parseInt(idUsuario);
  idAula = parseInt(idAula);

  const existe = db.progressoAulas.find(p => p.idUsuario === idUsuario && p.idAula === idAula);
  if (existe) return { success: false, error: 'Aula já concluída.' };

  const prog = new ProgressoAula(idUsuario, idAula, dataHoje(), 'Concluído');
  db.progressoAulas.push(prog);
  
  return { success: true };
}

export function calcularPercentual(idUsuario, idCurso) {
  const data = carregarProgressoCurso(idUsuario, idCurso);
  if (!data) return 0;

  let totAulas = 0;
  let checkAulas = 0;

  data.forEach(item => {
    item.aulas.forEach(a => {
      totAulas++;
      if (a.concluida) checkAulas++;
    });
  });

  if (totAulas === 0) return 0;
  return Math.round((checkAulas / totAulas) * 100);
}
