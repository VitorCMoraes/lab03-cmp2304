import { cadastrarTrilha, excluirTrilha, associarCurso, removerCursoDeTrilha } from '../services/TrilhaService.js';
import { atualizarCardsTrilhas, popularSelectsTrilhas } from '../views/pages/trilhasView.js';
import { showToast } from '../views/components/toast.js';
import { confirmarExclusao } from '../views/components/modal.js';

export function initTrilhaController() {
  document.addEventListener('submit', (e) => {
    if(e.target.id === 'form-trilha') {
      e.preventDefault();
      const t = document.getElementById('trilha-titulo').value;
      const d = document.getElementById('trilha-desc').value;
      const c = document.getElementById('trilha-categoria').value;

      const res = cadastrarTrilha({ titulo: t, descricao: d, idCategoria: c });
      if(!res.success) showToast(res.error, 'danger');
      else {
        document.getElementById('form-trilha').reset();
        popularSelectsTrilhas();
        atualizarCardsTrilhas();
        showToast('Trilha criada.', 'success');
      }
    }

    if(e.target.id === 'form-trilha-curso') {
      e.preventDefault();
      const t = document.getElementById('tc-trilha').value;
      const c = document.getElementById('tc-curso').value;
      const o = document.getElementById('tc-ordem').value;

      const res = associarCurso(t, c, o);
      if(!res.success) showToast(res.error, 'danger');
      else {
        document.getElementById('tc-curso').value = '';
        document.getElementById('tc-ordem').value = parseInt(o) + 1;
        atualizarCardsTrilhas();
        showToast('Curso anexado à trilha.', 'success');
      }
    }
  });
}

export function excluirTrilhaHandler(id, nome) {
  confirmarExclusao(`Excluir a trilha "${nome}"?`, () => {
    const res = excluirTrilha(id);
    if(!res.success) showToast(res.error, 'warning');
    else {
      popularSelectsTrilhas();
      atualizarCardsTrilhas();
      showToast('Trilha apagada.', 'info');
    }
  });
}

export function removerCursoTrilhaHandler(idTrilha, idCurso) {
  confirmarExclusao('Remover curso desta trilha?', () => {
    removerCursoDeTrilha(idTrilha, idCurso);
    atualizarCardsTrilhas();
    showToast('Curso desvinculado.', 'info');
  });
}
