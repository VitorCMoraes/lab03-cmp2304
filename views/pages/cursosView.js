import { listarCursos, filtrarPorCategoria } from '../../services/CursoService.js';
import { listarCategorias } from '../../services/CategoriaService.js';
import { listarUsuarios } from '../../services/UsuarioService.js';
import { formatarData, escapeHTML } from '../../utils/helpers.js';

export function renderPageCursos(containerEl) {
  containerEl.innerHTML = `
    <!-- Modal Detalhe Curso será injetado nativamente ao click, ou fixo no fim do corpo. -->
    <div class="row mb-4">
      <div class="col">
        <h2><i class="bi bi-journal-code text-primary"></i> Cursos</h2>
        <p class="text-muted">A espinha dorsal da plataforma.</p>
        <hr>
      </div>
    </div>
    <div class="row">
      <div class="col-md-4 mb-4">
        <div class="card shadow-sm border-0">
          <div class="card-header bg-primary text-white"><i class="bi bi-plus-circle"></i> Novo Curso</div>
          <div class="card-body">
            <form id="form-cursos" novalidate>
              <div class="mb-3">
                <label class="form-label">Título</label>
                <input type="text" class="form-control" id="curso-titulo" required>
                <div class="invalid-feedback" id="err-curso-titulo"></div>
              </div>
              <div class="mb-3">
                <label class="form-label">Descrição</label>
                <textarea class="form-control" id="curso-desc" rows="2" required></textarea>
                <div class="invalid-feedback" id="err-curso-desc"></div>
              </div>
              <div class="mb-3">
                <label class="form-label">Instrutor</label>
                <select class="form-select select-usuarios" id="curso-instrutor" required></select>
                <div class="invalid-feedback" id="err-curso-instrutor"></div>
              </div>
              <div class="mb-3">
                <label class="form-label">Categoria</label>
                <select class="form-select select-categorias" id="curso-categoria" required></select>
                <div class="invalid-feedback" id="err-curso-categoria"></div>
              </div>
              <div class="mb-3">
                <label class="form-label">Nível</label>
                <select class="form-select" id="curso-nivel" required>
                  <option value="">Selecione...</option>
                  <option value="Iniciante">Iniciante</option>
                  <option value="Intermediário">Intermediário</option>
                  <option value="Avançado">Avançado</option>
                </select>
                <div class="invalid-feedback" id="err-curso-nivel"></div>
              </div>
              <div class="mb-3">
                <label class="form-label">Data de Publicação</label>
                <input type="date" class="form-control" id="curso-data" required>
                <div class="invalid-feedback" id="err-curso-data"></div>
              </div>
              <div class="row">
                <div class="col-6 mb-3">
                  <label class="form-label">Total Aulas</label>
                  <input type="number" class="form-control" id="curso-aulas" min="0" value="0">
                </div>
                <div class="col-6 mb-3">
                  <label class="form-label">Total Horas</label>
                  <input type="number" class="form-control" id="curso-horas" min="0" step="0.5" value="0">
                </div>
              </div>
              <button type="submit" class="btn btn-primary w-100"><i class="bi bi-save"></i> Salvar Curso</button>
            </form>
          </div>
        </div>
      </div>
      <div class="col-md-8">
        <div class="card shadow-sm border-0">
          <div class="card-header bg-white d-flex justify-content-between align-items-center">
            <span><i class="bi bi-table"></i> Lista de Cursos</span>
            <div style="width: 200px;">
              <select class="form-select form-select-sm" id="filtro-curso-categoria">
                <option value="">Filtrar por Categoria (Todos)</option>
              </select>
            </div>
          </div>
          <div class="card-body p-0">
            <div class="table-responsive">
              <table class="table table-striped table-hover mb-0">
                <thead class="table-dark">
                  <tr><th>ID</th><th>Título</th><th>Instrutor</th><th>Categoria</th><th>Nível</th><th>Dt. Pub.</th><th>Aulas</th><th>Horas</th><th>Ações</th></tr>
                </thead>
                <tbody id="tbody-cursos"></tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <!-- Modal Local -->
    <div class="modal fade" id="modalDetalheCurso" tabindex="-1" aria-hidden="true">
      <div class="modal-dialog modal-lg">
        <div class="modal-content">
          <div class="modal-header bg-primary text-white">
            <h5 class="modal-title" id="tituloDetalheCurso">Detalhe do Curso</h5>
            <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body" id="bodyDetalheCurso"></div>
        </div>
      </div>
    </div>
  `;
}

export function populateSelectsCurso() {
  const cats = listarCategorias();
  const catOpts = '<option value="">Selecione...</option>' + cats.map(c=>`<option value="${c.id}">${escapeHTML(c.nome)}</option>`).join('');
  document.getElementById('curso-categoria').innerHTML = catOpts;
  
  const fcat = document.getElementById('filtro-curso-categoria');
  const val = fcat.value;
  fcat.innerHTML = '<option value="">Filtrar por Categoria (Todos)</option>' + cats.map(c=>`<option value="${c.id}">${escapeHTML(c.nome)}</option>`).join('');
  fcat.value = val;

  const users = listarUsuarios();
  document.getElementById('curso-instrutor').innerHTML = '<option value="">Selecione...</option>' + users.map(u=>`<option value="${u.id}">${escapeHTML(u.nomeCompleto)}</option>`).join('');
}

export function atualizarTabelaCursos() {
  const filtro = document.getElementById('filtro-curso-categoria')?.value;
  const tb = document.getElementById('tbody-cursos');
  if(!tb) return;

  const cursos = filtrarPorCategoria(filtro);
  const usuarios = listarUsuarios();
  const categorias = listarCategorias();

  tb.innerHTML = cursos.map(c => {
    const inst = usuarios.find(u=>u.id==c.idInstrutor);
    const cat = categorias.find(ca=>ca.id==c.idCategoria);
    return `<tr>
      <td>${c.id}</td>
      <td><a href="#" class="text-decoration-none fw-bold" onclick="window.appControllers.curso.abrirDetalhe(${c.id}); return false;">${escapeHTML(c.titulo)}</a></td>
      <td>${inst?escapeHTML(inst.nomeCompleto):''}</td><td>${cat?escapeHTML(cat.nome):''}</td>
      <td>${c.nivel}</td><td>${formatarData(c.dataPublicacao)}</td><td>${c.totalAulas}</td><td>${c.totalHoras}h</td>
      <td><button class="btn btn-sm btn-danger" onclick="window.appControllers.curso.excluir(${c.id}, '${escapeHTML(c.titulo)}')"><i class="bi bi-trash"></i></button></td>
    </tr>`;
  }).join('');
}

export function renderModalDetalhe(dadosView) {
  const { curso, modulos, matriculados } = dadosView;
  document.getElementById('tituloDetalheCurso').textContent = curso.titulo;

  let htmlMod = modulos.map(m => {
    return `<div class="mb-3 border rounded p-3 bg-light">
      <h6>Módulo ${m.ordem}: ${escapeHTML(m.titulo)}</h6>
      <ul class="list-group list-group-sm mt-2">
        ${m.aulas.map(a=>`<li class="list-group-item d-flex justify-content-between align-items-center py-1">
          <span>A${a.ordem}: ${escapeHTML(a.titulo)}</span> <span class="badge bg-secondary">${a.tipoConteudo} - ${a.duracaoMinutos}m</span>
        </li>`).join('')}
        ${m.aulas.length===0?'<li class="list-group-item text-muted py-1">Nenhuma aula.</li>':''}
      </ul>
    </div>`;
  }).join('');
  if (modulos.length === 0) htmlMod = "<p class='text-muted'>Nenhum módulo cadastrado.</p>";

  let htmlMats = matriculados.map(m=>`<li>${m.usuario?escapeHTML(m.usuario.nomeCompleto):''} (${formatarData(m.matricula.dataMatricula)})</li>`).join('');
  if (matriculados.length === 0) htmlMats = "<li class='text-muted'>Nenhum aluno.</li>";

  document.getElementById('bodyDetalheCurso').innerHTML = `
    <p><strong>Descrição:</strong> ${escapeHTML(curso.descricao)}</p>
    <div class="row mb-3">
      <div class="col-6"><strong>Nível:</strong> ${curso.nivel}</div>
      <div class="col-6"><strong>Carga:</strong> ${curso.totalHoras}h (${curso.totalAulas} aulas)</div>
    </div>
    <hr>
    <h5>Grade Curricular</h5>
    ${htmlMod}
    <hr>
    <h5>Alunos Matriculados (${matriculados.length})</h5>
    <ul>${htmlMats}</ul>
  `;
}
