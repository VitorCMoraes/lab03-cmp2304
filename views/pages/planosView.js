import { listarPlanos } from '../../services/FinanceiroService.js';
import { formatarMoeda, escapeHTML } from '../../utils/helpers.js';

export function renderPagePlanos(containerEl) {
  containerEl.innerHTML = `
    <div class="row mb-4">
      <div class="col">
        <h2><i class="bi bi-tags-fill text-primary"></i> Planos de Assinatura</h2>
        <p class="text-muted">Monte as ofertas para monetizar a plataforma.</p>
        <hr>
      </div>
    </div>
    <div class="row mb-4">
      <div class="col-12 text-end">
        <button class="btn btn-primary shadow-sm" data-bs-toggle="collapse" data-bs-target="#boxNovoPlano"><i class="bi bi-plus"></i> Novo Plano</button>
      </div>
    </div>
    
    <div class="collapse mb-4" id="boxNovoPlano">
      <div class="card shadow-sm border-0 border-top border-primary border-4 p-3 bg-light">
        <div class="card-body">
          <form id="form-plano" novalidate>
            <div class="row">
              <div class="col-md-3 mb-3">
                <label>Nome do Plano</label>
                <input type="text" class="form-control" id="plano-nome" placeholder="Ex: Pro Anual" required>
              </div>
              <div class="col-md-5 mb-3">
                <label>Vantagens / Descrição</label>
                <input type="text" class="form-control" id="plano-desc">
              </div>
              <div class="col-md-2 mb-3">
                <label>Validade (Meses)</label>
                <input type="number" class="form-control" id="plano-meses" min="1" value="1" required>
              </div>
              <div class="col-md-2 mb-3">
                <label>Preço (R$)</label>
                <input type="number" step="0.01" min="0" class="form-control" id="plano-preco" placeholder="0.00" required>
              </div>
            </div>
            <button type="submit" class="btn btn-success float-end"><i class="bi bi-check-lg"></i> Cadastrar Oferta</button>
          </form>
        </div>
      </div>
    </div>

    <!-- Cards Dinâmicos -->
    <div class="row justify-content-center" id="cards-planos"></div>
  `;
}

export function atualizarCardsPlanos() {
  const container = document.getElementById('cards-planos');
  if(!container) return;
  const planos = listarPlanos();
  if (planos.length === 0) {
    container.innerHTML = `<div class="col-12"><div class="alert alert-light text-center border">Nenhum plano cadastrado.</div></div>`;
    return;
  }
  container.innerHTML = planos.map(p => `
    <div class="col-md-4 mb-4">
      <div class="card plano-card h-100 shadow-sm border-0 text-center position-relative">
        ${p.assinaturasAtivas > 0 ? `<span class="position-absolute top-0 start-50 translate-middle badge rounded-pill bg-success blur-shadow" style="z-index: 1;">${p.assinaturasAtivas} Assinaturas Ativas</span>` : ''}
        <div class="card-header bg-white border-0 pt-4 pb-0">
          <h4 class="fw-bold text-uppercase" style="letter-spacing:1px; color:#3a3a3a">${escapeHTML(p.nome)}</h4>
        </div>
        <div class="card-body">
          <h1 class="card-title text-primary my-3 fw-bold">${formatarMoeda(p.preco)}</h1>
          <p class="text-muted">${escapeHTML(p.descricao)}</p>
          <ul class="list-unstyled mt-4 mb-4 bg-light p-3 rounded text-start">
            <li><i class="bi bi-check-circle-fill text-success me-2"></i> ${p.duracaoMeses} mês(es) de acesso</li>
            <li><i class="bi bi-check-circle-fill text-success me-2"></i> Certificados Inclusos</li>
            <li><i class="bi bi-check-circle-fill text-success me-2"></i> Suporte Prioritário</li>
          </ul>
        </div>
      </div>
    </div>
  `).join('');
}
