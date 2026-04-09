import { realizarMatricula, concluirMatricula } from '../services/MatriculaService.js';
import { atualizarTabelaMatriculas } from '../views/pages/matriculasView.js';
import { atualizarDadosCheckout } from '../views/pages/financeiroView.js';
import { atualizarCardsPlanos } from '../views/pages/planosView.js';
import { showToast } from '../views/components/toast.js';

export function initMatriculaController() {
  document.addEventListener('submit', (e) => {
    if(e.target.id !== 'form-matricula') return;
    e.preventDefault();
    
    const idU = document.getElementById('mat-usuario').value;
    const idC = document.getElementById('mat-curso').value;
    const dtm = document.getElementById('mat-data').value;
    
    const res = realizarMatricula(idU, idC, dtm);
    if(!res.success) showToast(res.error, 'danger');
    else {
      atualizarTabelaMatriculas();
      showToast('Matrícula realizada.', 'success');
    }
  });
}

export function concluirMatriculaHandler(id) {
  if(!confirm("Deseja forçar a conclusão desta matrícula? Se o aluno cumpriu os requisitos, isso irá gerar o certificado irreversivelmente.")) return;
  const res = concluirMatricula(id);
  if(!res.success) showToast(res.error, 'danger');
  else {
    atualizarTabelaMatriculas();
    showToast(res.message, 'success');
  }
}
