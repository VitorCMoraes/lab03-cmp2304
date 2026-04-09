import { listarCategorias } from '../../services/CategoriaService.js';
import db from '../../db/database.js'; // para leitura cruzada simples da grade
import { escapeHTML } from '../../utils/helpers.js';

export function renderPageCategorias(containerEl) {
  containerEl.innerHTML = `
    <div class="row mb-4">
      <div class="col">
        <h2><i class="bi bi-tags-fill text-primary"></i> Categorias</h2>
        <p class="text-muted">Classifique os cursos da plataforma.</p>
        <hr>
      </div>
    </div>
    <div class="row">
      <div class="col-md-4 mb-4">
        <div class="card shadow-sm border-0">
          <div class="card-header bg-primary text-white">
            <i class="bi bi-plus-circle"></i> Nova Categoria
          </div>
          <div class="card-body">
            <form id="form-categorias" novalidate>
              <div class="mb-3">
                <label class="form-label">Nome da Categoria</label>
                <input type="text" class="form-control" id="cat-nome" required>
                <div class="invalid-feedback" id="err-cat-nome">Nome obrigatório e único.</div>
              </div>
              <div class="mb-3">
                <label class="form-label">Descrição</label>
                <textarea class="form-control" id="cat-desc" rows="3"></textarea>
              </div>
              <button type="submit" class="btn btn-primary w-100"><i class="bi bi-save"></i> Salvar Categoria</button>
            </form>
          </div>
        </div>
      </div>
      <div class="col-md-8">
        <div class="card shadow-sm border-0">
          <div class="card-header bg-white"><i class="bi bi-table"></i> Lista de Categorias</div>
          <div class="card-body p-0">
            <div class="table-responsive">
              <table class="table table-striped table-hover mb-0">
                <thead class="table-dark">
                  <tr><th>ID</th><th>Nome</th><th>Descrição</th><th>Qtd. Cursos</th><th>Ações</th></tr>
                </thead>
                <tbody id="tbody-categorias"></tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>`;
}

export function atualizarTabelaCategorias() {
  const tbody = document.getElementById('tbody-categorias');
  if(!tbody) return;
  const categorias = listarCategorias();
  tbody.innerHTML = categorias.map(c => {
    const qtdCursos = db.cursos.filter(cur => cur.idCategoria === c.id).length;
    return `<tr>
      <td>${c.id}</td><td>${escapeHTML(c.nome)}</td><td>${escapeHTML(c.descricao)}</td>
      <td><span class="badge bg-secondary">${qtdCursos}</span></td>
      <td>
        <button class="btn btn-sm btn-danger" onclick="window.appControllers.categoria.excluir(${c.id}, '${escapeHTML(c.nome)}')">
          <i class="bi bi-trash"></i>
        </button>
      </td>
    </tr>`;
  }).join('');
}
