import { cadastrarCategoria, excluirCategoria } from '../services/CategoriaService.js';
import { atualizarTabelaCategorias } from '../views/pages/categoriasView.js';
import { showToast } from '../views/components/toast.js';
import { confirmarExclusao } from '../views/components/modal.js';

export function initCategoriaController() {
  document.addEventListener('submit', (e) => {
    if (e.target.id !== 'form-categorias') return;
    e.preventDefault();
    document.getElementById('cat-nome').classList.remove('is-invalid');

    const nome = document.getElementById('cat-nome').value;
    const desc = document.getElementById('cat-desc').value;

    const res = cadastrarCategoria(nome, desc);

    if (!res.success) {
      document.getElementById('cat-nome').classList.add('is-invalid');
      if (res.error) document.getElementById('err-cat-nome').textContent = res.error;
      return;
    }

    document.getElementById('form-categorias').reset();
    atualizarTabelaCategorias();
    showToast('Categoria salva.', 'success');
  });
}

export function excluirCategoriaHandler(id, nome) {
  confirmarExclusao(`Deletar categoria "${nome}"?`, () => {
    const res = excluirCategoria(id);
    if(!res.success) {
      showToast(res.error, 'danger');
    } else {
      atualizarTabelaCategorias();
      showToast('Deletada!', 'warning');
    }
  });
}
