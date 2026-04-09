import { cadastrarModulo, excluirModulo, cadastrarAula, excluirAula } from '../services/ModuloAulaService.js';
import { atualizarTabelasMA } from '../views/pages/modulosAulasView.js';
import { showToast } from '../views/components/toast.js';
import { confirmarExclusao } from '../views/components/modal.js';
import { renderCamposDinamicosCartao } from '../views/pages/financeiroView.js'; // ignorar import n/a

export function initModuloAulaController() {
  document.getElementById('filtro-ma-curso')?.addEventListener('change', () => {
    atualizarTabelasMA();
  });

  document.addEventListener('submit', (e) => {
    if (e.target.id === 'form-modulo') {
      e.preventDefault();
      const idCur = document.getElementById('mod-curso-id').value;
      const t = document.getElementById('mod-titulo').value;
      const o = document.getElementById('mod-ordem').value;
      
      const res = cadastrarModulo(idCur, t, o);
      if(!res.success) showToast(res.error, 'danger');
      else {
        document.getElementById('mod-titulo').value = '';
        document.getElementById('mod-ordem').value = parseInt(o)+1;
        atualizarTabelasMA();
        showToast('Módulo Criado', 'success');
      }
    }
    
    if (e.target.id === 'form-aula') {
      e.preventDefault();
      const idMod = document.getElementById('aula-modulo').value;
      const t = document.getElementById('aula-titulo').value;
      const d = document.getElementById('aula-duracao').value;
      const tp = document.getElementById('aula-tipo').value;
      const url = document.getElementById('aula-url').value;
      const o = document.getElementById('aula-ordem').value;

      const res = cadastrarAula({idModulo:idMod, titulo:t, tipoConteudo:tp, duracaoMinutos:d, urlConteudo:url, ordem:o});
      
      const errEl = document.getElementById('err-aula-geral');
      if(!res.success) {
        errEl.textContent = res.error;
        errEl.classList.remove('d-none');
      } else {
        errEl.classList.add('d-none');
        document.getElementById('aula-titulo').value = '';
        document.getElementById('aula-url').value = '';
        document.getElementById('aula-ordem').value = parseInt(o)+1;
        atualizarTabelasMA();
        showToast('Aula Criada', 'success');
      }
    }
  });

  document.addEventListener('change', e => {
    if(e.target.id === 'aula-tipo') {
      const urlEl = document.getElementById('aula-url');
      if(e.target.value === 'Vídeo') {
        urlEl.required = true;
        urlEl.disabled = false;
      } else {
        urlEl.required = false;
        urlEl.disabled = true;
        urlEl.value = '';
      }
    }
  });
}

export function excluirModuloHandler(id, nome) {
  confirmarExclusao(`Excluir o módulo "${nome}"?`, () => {
    const res = excluirModulo(id);
    if(!res.success) showToast(res.error,'warning');
    else { atualizarTabelasMA(); showToast('Módulo removido','info'); }
  });
}

export function excluirAulaHandler(id, nome) {
  confirmarExclusao(`Excluir aula "${nome}"?`, () => {
    excluirAula(id);
    atualizarTabelasMA();
    showToast('Aula removida','info');
  });
}
