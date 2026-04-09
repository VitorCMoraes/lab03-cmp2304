import db from '../../db/database.js'; // Leitura direta do dashboard (view especial agregadora)
import { formatarMoeda, formatarData, escapeHTML } from '../../utils/helpers.js';

export function renderDashboard() {
  const container = document.getElementById('page-dashboard');
  if(!container.querySelector('h2')) { // render basico estatico
      container.innerHTML = `
        <div class="row mb-4">
          <div class="col">
            <h2><i class="bi bi-speedometer2 text-primary"></i> Dashboard</h2>
            <p class="text-muted">Visão geral do sistema EduPlat.</p>
            <hr>
          </div>
        </div>
        <div class="row g-3 mb-4" id="dashboard-cards"></div>
        <div class="row mt-4">
          <div class="col-12">
            <div class="card shadow-sm border-0">
              <div class="card-header bg-white">
                <h5 class="mb-0"><i class="bi bi-clock-history text-secondary"></i> Últimos Pagamentos</h5>
              </div>
              <div class="card-body p-0">
                <div class="table-responsive">
                  <table class="table table-striped table-hover mb-0">
                    <thead class="table-light">
                      <tr><th>Data</th><th>Valor</th><th>Método</th><th>Usuário</th><th>Plano</th></tr>
                    </thead>
                    <tbody id="tbody-dash-pagamentos"></tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      `;
  }

  // Dinamico
  const receita = db.pagamentos.reduce((acc, p) => acc + p.valorPago, 0);
  const cards = [
    { t: "Usuários", v: db.usuarios.length, i: "bi-people", c: "bg-primary text-white" },
    { t: "Cursos", v: db.cursos.length, i: "bi-journal-code", c: "bg-success text-white" },
    { t: "Matrículas", v: db.matriculas.length, i: "bi-person-badge", c: "bg-info text-dark" },
    { t: "Certificados", v: db.certificados.length, i: "bi-patch-check", c: "bg-warning text-dark" },
    { t: "Pagamentos", v: db.pagamentos.length, i: "bi-credit-card", c: "bg-danger text-white" },
    { t: "Receita", v: formatarMoeda(receita), i: "bi-currency-dollar", c: "bg-secondary text-white" },
    { t: "Trilhas", v: db.trilhas.length, i: "bi-map", c: "bg-dark text-white" },
    { t: "Avaliações", v: db.avaliacoes.length, i: "bi-star", c: "bg-primary-subtle text-primary border border-primary" }
  ];

  document.getElementById('dashboard-cards').innerHTML = cards.map(c => `
    <div class="col-6 col-md-3">
      <div class="card shadow-sm border-0 ${c.c} h-100">
        <div class="card-body d-flex flex-column justify-content-center">
          <div class="d-flex justify-content-between align-items-center">
            <div><h6 class="text-uppercase mb-1" style="font-size:0.8rem; letter-spacing:1px;">${c.t}</h6><h3 class="mb-0 fw-bold">${c.v}</h3></div>
            <i class="bi ${c.i} card-icon"></i>
          </div>
        </div>
      </div>
    </div>
  `).join('');

  const tb = document.getElementById('tbody-dash-pagamentos');
  const ultimos = [...db.pagamentos].sort((a,b)=>b.id-a.id).slice(0,5);
  tb.innerHTML = ultimos.map(p => {
    const ass = db.assinaturas.find(a=>a.id===p.idAssinatura);
    const usr = ass ? db.usuarios.find(u=>u.id===ass.idUsuario) : null;
    const pl = ass ? db.planos.find(pl=>pl.id===ass.idPlano) : null;
    return `<tr>
      <td>${formatarData(p.dataPagamento)}</td>
      <td>${formatarMoeda(p.valorPago)}</td>
      <td>${escapeHTML(p.metodoPagamento)}</td>
      <td>${usr ? escapeHTML(usr.nomeCompleto) : '-'}</td>
      <td>${pl ? escapeHTML(pl.nome) : '-'}</td>
    </tr>`;
  }).join('');
}
