import { escapeHTML } from '../../utils/helpers.js';

let toastContainer = null;

function garantirContainer() {
  if (!toastContainer) {
    toastContainer = document.createElement('div');
    toastContainer.className = 'toast-container position-fixed';
    toastContainer.style.cssText = 'top:70px;right:20px;z-index:1055;';
    document.body.appendChild(toastContainer);
  }
}

export function showToast(mensagem, tipo = 'info') {
  garantirContainer();
  
  const id = 'toast-' + Date.now();
  let icone = 'bi-info-circle';
  if(tipo === 'success') icone = 'bi-check-circle';
  if(tipo === 'danger') icone = 'bi-exclamation-circle';
  if(tipo === 'warning') icone = 'bi-exclamation-triangle';
  
  const cores = { success:'text-bg-success', danger:'text-bg-danger', warning:'text-bg-warning text-dark', info:'text-bg-info text-dark' };
  const corClass = cores[tipo] || 'text-bg-primary';

  const html = `
    <div id="${id}" class="toast align-items-center ${corClass} border-0 mb-2 shadow" role="alert" aria-live="assertive" aria-atomic="true">
      <div class="d-flex">
        <div class="toast-body"><i class="bi ${icone} me-2"></i> ${escapeHTML(mensagem)}</div>
        <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
      </div>
    </div>`;
    
  toastContainer.insertAdjacentHTML('beforeend', html);
  
  const toastEl = document.getElementById(id);
  const bsToast = new bootstrap.Toast(toastEl, { delay: 4000 });
  bsToast.show();
  
  toastEl.addEventListener('hidden.bs.toast', () => toastEl.remove());
}
