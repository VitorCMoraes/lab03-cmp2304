import { avaliarCurso, excluirAvaliacao } from '../services/AvaliacaoService.js';
import { atualizarTabelaAvaliacoes, renderMediaPorCurso } from '../views/pages/avaliacoesView.js';
import { showToast } from '../views/components/toast.js';
import { confirmarExclusao } from '../views/components/modal.js';
import db from '../db/database.js'; // Acesso seguro para combos
import { escapeHTML } from '../utils/helpers.js';

export function initAvaliacaoController() {
  const selUsr = document.getElementById('av-usuario');
  const selCur = document.getElementById('av-curso');

  if(selUsr) {
    selUsr.addEventListener('change', () => {
      const u = selUsr.value;
      if(!u) {
        selCur.innerHTML = '<option value="">Selecione aluno 1º</option>';
        return;
      }
      const mat = db.matriculas.filter(m=>m.idUsuario == u);
      selCur.innerHTML = '<option value="">Selecione um curso...</option>' + mat.map(m => {
        const c = db.cursos.find(cu => cu.id === m.idCurso);
        return c ? `<option value="${c.id}">${escapeHTML(c.titulo)}</option>` : '';
      }).join('');
    });
  }

  document.addEventListener('submit', (e) => {
    if(e.target.id !== 'form-avaliacao') return;
    e.preventDefault();

    const u = document.getElementById('av-usuario').value;
    const c = document.getElementById('av-curso').value;
    const n = document.getElementById('av-nota').value;
    const t = document.getElementById('av-comentario').value;

    const res = avaliarCurso({idUsuario: u, idCurso: c, nota: n, comentario: t});
    if(!res.success) {
      showToast(res.error, 'danger');
    } else {
      document.getElementById('form-avaliacao').reset();
      selCur.innerHTML = '<option value="">Selecione aluno 1º</option>';
      atualizarTabelaAvaliacoes();
      renderMediaPorCurso();
      showToast('Avaliação registrada!', 'success');
    }
  });
}

export function excluirAvaliacaoHandler(id) {
  confirmarExclusao('Apagar esta avaliação?', () => {
    excluirAvaliacao(id);
    atualizarTabelaAvaliacoes();
    renderMediaPorCurso();
    showToast('Avaliação excluída.', 'warning');
  });
}
