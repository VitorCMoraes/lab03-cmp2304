import { listarTrilhas, listarTrilhasCursosGeral } from '../../services/TrilhaService.js';
import { listarCategorias } from '../../services/CategoriaService.js';
import { listarCursos } from '../../services/CursoService.js';
import { escapeHTML } from '../../utils/helpers.js';

export function renderPageTrilhas(containerEl) {
  containerEl.innerHTML = `
    <div class="row mb-4">
      <div class="col">
        <h2><i class="bi bi-map-fill text-primary"></i> Trilhas de Conhecimento</h2>
        <p class="text-muted">Agrupe cursos em jornadas formativas.</p>
        <hr>
      </div>
    </div>
    
    <div class="row">
      <!-- CRUD Trilha -->
      <div class="col-md-4 mb-4">
        <div class="card shadow-sm border-0 mb-4">
          <div class="card-header bg-primary text-white"><i class="bi bi-signpost-split"></i> Nova Trilha</div>
          <div class="card-body">
            <form id="form-trilha" novalidate>
              <div class="mb-3">
                <label>Título</label>
                <input type="text" class="form-control" id="trilha-titulo" required>
              </div>
              <div class="mb-3">
                <label>Descrição</label>
                <textarea class="form-control" id="trilha-desc" rows="2"></textarea>
              </div>
              <div class="mb-3">
                <label>Categoria Alvo</label>
                <select class="form-select select-categorias" id="trilha-categoria" required></select>
              </div>
              <button type="submit" class="btn btn-primary w-100">Criar Trilha</button>
            </form>
          </div>
        </div>

        <div class="card shadow-sm border-0">
          <div class="card-header bg-dark text-white"><i class="bi bi-link-45deg"></i> Associar Curso à Trilha</div>
          <div class="card-body p-2 bg-light">
            <form id="form-trilha-curso" novalidate>
              <div class="mb-2">
                <select class="form-select form-select-sm" id="tc-trilha" required><option value="">Trilha...</option></select>
              </div>
              <div class="mb-2">
                <select class="form-select form-select-sm select-cursos" id="tc-curso" required><option value="">Curso...</option></select>
              </div>
              <div class="row g-2 mb-2">
                <div class="col-8 d-flex align-items-center">
                  <span class="small fw-bold">Ordem na Trilha:</span>
                </div>
                <div class="col-4">
                  <input type="number" class="form-control form-control-sm" id="tc-ordem" min="1" value="1" required>
                </div>
              </div>
              <button type="submit" class="btn btn-sm btn-dark w-100">Adicionar Curso</button>
            </form>
          </div>
        </div>
      </div>

      <!-- Display -->
      <div class="col-md-8">
        <div class="row" id="cards-trilhas"></div>
      </div>
    </div>`;
}

export function popularSelectsTrilhas() {
  const cats = listarCategorias();
  const trilhas = listarTrilhas();
  const sCats = document.getElementById('trilha-categoria');
  if(sCats) sCats.innerHTML = '<option value="">Selecione...</option>' + cats.map(c=>`<option value="${c.id}">${escapeHTML(c.nome)}</option>`).join('');
  
  const sT = document.getElementById('tc-trilha');
  if(sT) sT.innerHTML = '<option value="">Trilha...</option>' + trilhas.map(t=>`<option value="${t.id}">${escapeHTML(t.titulo)}</option>`).join('');

  const cursos = listarCursos();
  const sC = document.getElementById('tc-curso');
  if(sC) sC.innerHTML = '<option value="">Curso...</option>' + cursos.map(c=>`<option value="${c.id}">${escapeHTML(c.titulo)}</option>`).join('');
}

export function atualizarCardsTrilhas() {
  const container = document.getElementById('cards-trilhas');
  if(!container) return;

  const trilhas = listarTrilhas();
  const tcGeral = listarTrilhasCursosGeral();
  const categs = listarCategorias();
  const cursos = listarCursos();

  if(trilhas.length === 0) {
    container.innerHTML = '<div class="col-12"><div class="alert alert-light text-center">Nenhuma trilha criada.</div></div>';
    return;
  }

  container.innerHTML = trilhas.map(t => {
    const cursosVinculados = tcGeral.filter(tc => tc.idTrilha === t.id);
    const cat = categs.find(c => c.id === t.idCategoria);
    const htmlCursos = cursosVinculados.map(tc => {
      const cObj = cursos.find(c => c.id === tc.idCurso);
      return `<li class="list-group-item d-flex justify-content-between align-items-center bg-transparent py-1 px-0 border-0 border-bottom">
        <small><span class="badge bg-secondary me-2">${tc.ordem}</span> ${cObj?escapeHTML(cObj.titulo):''}</small>
        <i class="bi bi-x text-danger" style="cursor:pointer;" onclick="window.appControllers.trilha.removerCurso(${t.id}, ${tc.idCurso})"></i>
      </li>`;
    }).join('');

    return `
      <div class="col-12 mb-3">
        <div class="card shadow-sm border-0 border-start border-4 border-primary trilha-card bg-light">
          <div class="card-body">
            <div class="d-flex justify-content-between align-items-start">
              <div>
                <h5 class="card-title fw-bold text-primary mb-1">${escapeHTML(t.titulo)} <span class="badge bg-dark ms-2" style="font-size:0.6rem;">${cat?escapeHTML(cat.nome):''}</span></h5>
                <p class="card-text text-muted small mb-2">${escapeHTML(t.descricao)}</p>
              </div>
              <button class="btn btn-sm btn-outline-danger border-0" onclick="window.appControllers.trilha.excluir(${t.id}, '${escapeHTML(t.titulo)}')"><i class="bi bi-trash"></i></button>
            </div>
            <div class="mt-3 bg-white rounded p-2 shadow-sm">
              <h6 class="small fw-bold border-bottom pb-1 mb-1"><i class="bi bi-mortarboard me-1"></i> Formação (${cursosVinculados.length} cursos)</h6>
              <ul class="list-group list-group-flush">${htmlCursos || '<li class="list-group-item bg-transparent text-muted small py-1 px-0 border-0">Nenhum curso associado.</li>'}</ul>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join('');
}
