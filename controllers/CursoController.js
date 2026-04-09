import { cadastrarCurso, excluirCurso, buscarCursoCompleto } from '../services/CursoService.js';
import { atualizarTabelaCursos, renderModalDetalhe } from '../views/pages/cursosView.js';
import { popularSelectCursosMA, atualizarTabelasMA } from '../views/pages/modulosAulasView.js';
import { populateSelectsMatricula } from '../views/pages/matriculasView.js';
import { showToast } from '../views/components/toast.js';
import { confirmarExclusao, abrirModal } from '../views/components/modal.js';

export function initCursoController() {
  document.addEventListener('submit', (e) => {
    if (e.target.id !== 'form-cursos') return;
    e.preventDefault();

    const titulo = document.getElementById('curso-titulo').value;
    const descricao = document.getElementById('curso-desc').value;
    const idInstrutor = document.getElementById('curso-instrutor').value;
    const idCategoria = document.getElementById('curso-categoria').value;
    const nivel = document.getElementById('curso-nivel').value;
    const dataPublicacao = document.getElementById('curso-data').value;
    const totalAulas = document.getElementById('curso-aulas').value;
    const totalHoras = document.getElementById('curso-horas').value;

    const res = cadastrarCurso({ titulo, descricao, idInstrutor, idCategoria, nivel, dataPublicacao, totalAulas, totalHoras });
    if (!res.success) {
      showToast(res.error, 'danger');
      return;
    }

    document.getElementById('form-cursos').reset();
    atualizarTabelaCursos();
    popularSelectCursosMA();
    popularSelectsMatricula();
    showToast('Curso salvo!', 'success');
  });

  const fcat = document.getElementById('filtro-curso-categoria');
  if(fcat) fcat.addEventListener('change', atualizarTabelaCursos);
}

export function excluirCursoHandler(id, nome) {
  confirmarExclusao(`Excluir curso "${nome}" e todo o seu conteúdo associado (módulos, matrícula)?`, () => {
    const res = excluirCurso(id);
    if (!res.success) showToast(res.error, 'danger');
    else {
      atualizarTabelaCursos();
      popularSelectCursosMA();
      atualizarTabelasMA();
      showToast('Curso excluído.', 'warning');
    }
  });
}

export function abrirDetalheHandler(id) {
  const comp = buscarCursoCompleto(id);
  if(!comp) return;
  renderModalDetalhe(comp);
  abrirModal('modalDetalheCurso');
}
