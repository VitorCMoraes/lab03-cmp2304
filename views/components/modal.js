let modalConfEl = null;
let bsModalConf = null;
let callbackConfirmar = null;

function garantirModalConfirmacao() {
  if (modalConfEl) return;
  modalConfEl = document.createElement('div');
  modalConfEl.id = 'modalConfirmarExclusao';
  modalConfEl.className = 'modal fade';
  modalConfEl.tabIndex = -1;
  modalConfEl.innerHTML = `
    <div class="modal-dialog modal-sm modal-dialog-centered">
      <div class="modal-content">
        <div class="modal-header bg-danger text-white">
          <h5 class="modal-title fs-5"><i class="bi bi-exclamation-triangle"></i> Confirmar</h5>
          <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
        </div>
        <div class="modal-body">
          <p id="msgConfirmarExclusao" class="mb-0">Tem certeza?</p>
        </div>
        <div class="modal-footer p-1">
          <button type="button" class="btn btn-sm btn-secondary" data-bs-dismiss="modal">Cancelar</button>
          <button type="button" class="btn btn-sm btn-danger" id="btnConfirmarExclusaoModal">Confirmar Exclusão</button>
        </div>
      </div>
    </div>`;
    
  document.body.appendChild(modalConfEl);
  bsModalConf = new bootstrap.Modal(modalConfEl);
  
  document.getElementById('btnConfirmarExclusaoModal').addEventListener('click', () => {
    if (typeof callbackConfirmar === 'function') callbackConfirmar();
    bsModalConf.hide();
  });
}

export function confirmarExclusao(mensagem, callbackFn) {
  garantirModalConfirmacao();
  document.getElementById('msgConfirmarExclusao').textContent = mensagem;
  callbackConfirmar = callbackFn;
  bsModalConf.show();
}

export function abrirModal(id) {
  const el = document.getElementById(id);
  if(el) bootstrap.Modal.getOrCreateInstance(el).show();
}

export function fecharModal(id) {
  const el = document.getElementById(id);
  if(el) bootstrap.Modal.getOrCreateInstance(el).hide();
}
