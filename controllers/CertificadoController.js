import { buscarCertificado } from '../services/CertificadoService.js';
import { renderModalCertificado } from '../views/pages/certificadosView.js';
import { abrirModal } from '../views/components/modal.js';
import db from '../db/database.js';

export function visualizarCertificadoHandler(id) {
  const c = buscarCertificado(id);
  if(!c) return;
  const u = db.usuarios.find(u=>u.id===c.idUsuario);
  const cur = db.cursos.find(cr=>cr.id===c.idCurso);
  
  renderModalCertificado(c, u, cur);
  abrirModal('modalCertificado');
}
