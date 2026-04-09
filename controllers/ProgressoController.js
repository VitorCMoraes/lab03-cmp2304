import { carregarProgressoCurso, marcarAulaConcluida, calcularPercentual } from '../services/ProgressoService.js';
import { renderAccordionProgresso, renderBarraProgresso } from '../views/pages/progressoView.js';
import db from '../db/database.js'; // Acesso seguro
import { showToast } from '../views/components/toast.js';
import { escapeHTML } from '../utils/helpers.js';

export function initProgressoController() {
  const selUsr = document.getElementById('prog-usuario');
  const selCur = document.getElementById('prog-curso');
  
  if(selUsr) {
    selUsr.addEventListener('change', () => {
      const u = selUsr.value;
      if(!u) return;
      // Filtrar cursos que esse usuario está matriculado
      const mat = db.matriculas.filter(m=>m.idUsuario == u);
      const htmlCursos = '<option value="">Cursos matriculados...</option>' + mat.map(m=>{
        const c = db.cursos.find(cu=>cu.id==m.idCurso);
        return c ? `<option value="${c.id}">${escapeHTML(c.titulo)}</option>` : '';
      }).join('');
      selCur.innerHTML = htmlCursos;
    });
  }

  document.addEventListener('click', e => {
    if(e.target.closest('#btn-carregar-progresso')) {
      const u = selUsr.value;
      const c = selCur.value;
      if(!u || !c) { showToast('Selecione Usuario e Curso', 'warning'); return; }
      
      const dataModulos = carregarProgressoCurso(u, c);
      const area = document.getElementById('area-progresso-curso');
      
      area.style.display = 'block';
      let perc = calcularPercentual(u, c);
      renderBarraProgresso(perc);
      renderAccordionProgresso(dataModulos, u);
    }
  });
}

export function marcarConcluidoHandler(idUsuario, idAula) {
  const res = marcarAulaConcluida(idUsuario, idAula);
  if(!res.success) showToast(res.error, 'warning');
  else {
    // Recarregar
    document.getElementById('btn-carregar-progresso').click();
    showToast('+1 Aula concluída!', 'success');
  }
}
