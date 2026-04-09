import { listarPagamentos } from '../../services/FinanceiroService.js';
import { listarUsuarios } from '../../services/UsuarioService.js';
import { listarPlanos } from '../../services/FinanceiroService.js'; // reuso util
import database from '../../db/database.js';
import { formatarMoeda, formatarData, escapeHTML } from '../../utils/helpers.js';

export function renderPageFinanceiro(containerEl) {
  containerEl.innerHTML = `
    <div class="row mb-4">
      <div class="col">
        <h2><i class="bi bi-wallet2 text-primary"></i> Pagamentos & Assinaturas (Checkout Público)</h2>
        <p class="text-muted">Simulador de Checkout e Histórico de Transações.</p>
        <hr>
      </div>
    </div>

    <div class="row">
      <!-- Checkout Wizard -->
      <div class="col-md-5 mb-4">
        <div class="card shadow border-0" style="border-radius: 12px; overflow:hidden">
          <div class="card-header bg-white py-3 border-bottom-0">
            <h5 class="mb-0 fw-bold"><i class="bi bi-cart3 text-primary me-2"></i> Assinar EduPlat</h5>
          </div>
          <div class="card-body bg-light">
            <form id="form-checkout" novalidate>
              <!-- Step 1 -->
              <div id="checkout-step-1">
                <div class="mb-3">
                  <label class="form-label fw-bold small text-uppercase">1. Identificação</label>
                  <select class="form-select select-usuarios" id="checkout-usuario" required></select>
                </div>
                <div class="mb-4">
                  <label class="form-label fw-bold small text-uppercase">2. Selecione o Plano</label>
                  <div class="row g-2" id="checkout-lista-planos"></div>
                </div>
                <button type="button" class="btn btn-primary w-100 py-2 fw-bold" id="btn-next-checkout" disabled>Ir para Pagamento <i class="bi bi-arrow-right"></i></button>
              </div>

              <!-- Step 2 -->
              <div id="checkout-step-2" class="d-none">
                <button type="button" class="btn btn-sm btn-link text-decoration-none mb-3 p-0" id="btn-back-checkout"><i class="bi bi-arrow-left"></i> Voltar</button>
                <div class="card border-primary mb-3 bg-white">
                  <div class="card-body p-2 d-flex justify-content-between align-items-center">
                    <div>
                      <small class="d-block text-muted" style="font-size: 0.7rem">Você selecionou</small>
                      <strong id="chk-resumo-plano" class="text-primary">-</strong>
                    </div>
                    <h5 class="mb-0 fw-bold" id="chk-resumo-preco">R$ 0,00</h5>
                  </div>
                </div>
                
                <h6 class="fw-bold mb-3 small text-uppercase">Método de Pagamento</h6>
                <div class="btn-group w-100 mb-3" role="group">
                  <input type="radio" class="btn-check" name="chk-metodo" id="chk-btn-cartao" value="Cartão de Crédito" autocomplete="off" checked>
                  <label class="btn btn-outline-primary py-2" for="chk-btn-cartao"><i class="bi bi-credit-card d-block mb-1 fs-5"></i>Cartão</label>
                  <input type="radio" class="btn-check" name="chk-metodo" id="chk-btn-pix" value="PIX" autocomplete="off">
                  <label class="btn btn-outline-primary py-2" for="chk-btn-pix"><i class="bi bi-qr-code-scan d-block mb-1 fs-5"></i>PIX</label>
                  <input type="radio" class="btn-check" name="chk-metodo" id="chk-btn-boleto" value="Boleto" autocomplete="off">
                  <label class="btn btn-outline-primary py-2" for="chk-btn-boleto"><i class="bi bi-upc-scan d-block mb-1 fs-5"></i>Boleto</label>
                </div>
                
                <div id="chk-form-dinamico" class="bg-white p-3 rounded border mb-3"></div>
                <button type="submit" class="btn btn-success w-100 py-3 fw-bold fs-5 text-uppercase shadow-sm" id="btn-finalizar-pgto"><i class="bi bi-lock-fill"></i> Pagar Agora</button>
              </div>
            </form>
          </div>
        </div>
      </div>

      <!-- Tabela Pagamentos -->
      <div class="col-md-7">
        <div class="card shadow-sm border-0">
          <div class="card-header bg-white"><i class="bi bi-clock-history"></i> Histórico de Transações Globais</div>
          <div class="card-body p-0">
            <div class="table-responsive" style="max-height: 500px">
              <table class="table table-striped table-hover mb-0">
                <thead class="table-dark" style="position: sticky; top: 0;">
                  <tr><th>ID Transação</th><th>Data</th><th>Usuário</th><th>Plano</th><th>Valor</th><th>Método</th></tr>
                </thead>
                <tbody id="tbody-pagamentos"></tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>`;
}

export function atualizarDadosCheckout() {
  const ufSelect = document.getElementById('checkout-usuario');
  if(!ufSelect) return;
  const users = listarUsuarios();
  ufSelect.innerHTML = '<option value="">Usuário Simulador...</option>' + users.map(u=>`<option value="${u.id}">${escapeHTML(u.nomeCompleto)} (ID ${u.id})</option>`).join('');

  const listaPlanos = document.getElementById('checkout-lista-planos');
  const planos = listarPlanos();
  if(listaPlanos) {
    if(planos.length === 0) {
      listaPlanos.innerHTML = '<div class="alert alert-secondary">Crie planos na tela Planos primeiro.</div>';
    } else {
      listaPlanos.innerHTML = planos.map(p => `
        <div class="col-6">
          <div class="p-2 border rounded plano-card bg-white h-100 text-center chk-plano-item" data-id="${p.id}" data-nome="${escapeHTML(p.nome)}" data-preco="${p.preco}">
            <h6 class="mb-1">${escapeHTML(p.nome)}</h6>
            <span class="text-primary fw-bold form-control-sm border-0 p-0 fs-5">${formatarMoeda(p.preco)}</span>
          </div>
        </div>
      `).join('');
    }
  }
}

export function atualizarTabelaPagamentos() {
  const tb = document.getElementById('tbody-pagamentos');
  if(!tb) return;
  const pags = listarPagamentos();
  const assinaturas = database.assinaturas;
  const users = database.usuarios;
  const planos = database.planos;

  if (pags.length === 0) {
    tb.innerHTML = `<tr><td colspan="6" class="text-center py-3 text-muted">Nenhum pagamento registrado.</td></tr>`;
    return;
  }

  tb.innerHTML = pags.map(p => {
    const ass = assinaturas.find(a => a.id === p.idAssinatura);
    const usr = ass ? users.find(u => u.id === ass.idUsuario) : null;
    const pl = ass ? planos.find(pl => pl.id === ass.idPlano) : null;
    return `<tr>
      <td><code class="text-dark bg-light px-1">${escapeHTML(p.idTransacaoGateway)}</code></td>
      <td>${formatarData(p.dataPagamento)}</td>
      <td>${usr?escapeHTML(usr.nomeCompleto):'-'}</td>
      <td>${pl?escapeHTML(pl.nome):'-'}</td>
      <td class="text-success fw-bold">${formatarMoeda(p.valorPago)}</td>
      <td>${escapeHTML(p.metodoPagamento)}</td>
    </tr>`;
  }).join('');
}

export function renderCamposDinamicosPix() {
  document.getElementById('chk-form-dinamico').innerHTML = `
    <div class="text-center p-2">
      <img src="https://api.qrserver.com/v1/create-qr-code/?size=120x120&data=SIMULACAOPIX" style="width:120px" class="mb-2 shadow-sm rounded">
      <p class="small text-muted mb-0">Escaneie o QR Code.</p>
    </div>`;
}

export function renderCamposDinamicosBoleto() {
  document.getElementById('chk-form-dinamico').innerHTML = `
    <div class="p-2 text-center text-muted">
      <i class="bi bi-upc-scan fs-1 d-block mb-2"></i>
      O boleto será gerado após confirmação.
    </div>`;
}

export function renderCamposDinamicosCartao() {
  document.getElementById('chk-form-dinamico').innerHTML = `
    <div class="mb-2">
      <input type="text" class="form-control form-control-sm" placeholder="Número do Cartão" required>
    </div>
    <div class="mb-2">
      <input type="text" class="form-control form-control-sm" placeholder="Nome no Cartão" required>
    </div>
    <div class="row g-2">
      <div class="col-6"><input type="text" class="form-control form-control-sm" placeholder="MM/YY" required></div>
      <div class="col-6"><input type="text" class="form-control form-control-sm" placeholder="CVC" required></div>
    </div>`;
}
