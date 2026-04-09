import { listarModulos, listarAulas } from '../../services/ModuloAulaService.js';
import { listarCursos } from '../../services/CursoService.js';
import { escapeHTML } from '../../utils/helpers.js';

export function renderPageModulosAulas(containerEl) {
  containerEl.innerHTML = `
    <div class="row mb-4">
      <div class="col">
        <h2><i class="bi bi-collection-play-fill text-primary"></i> Módulos e Aulas</h2>
        <p class="text-muted">Estruture o conteúdo dos cursos.</p>
        <hr>
      </div>
    </div>
    
    <!-- Filtro Superior -->
    <div class="row mb-4">
      <div class="col-md-6">
        <label class="form-label fw-bold">Selecione o Curso para gerenciar:</label>
        <select class="form-select form-select-lg select-cursos" id="filtro-ma-curso">
          <option value="">-- Escolha um curso --</option>
        </select>
      </div>
    </div>

    <!-- Interface Oculta até selecionar curso -->
    <div id="area-gerenciamento-ma" style="display:none;">
      <div class="row">
        <!-- Coluna Modulos -->
        <div class="col-md-5 mb-4">
          <div class="card shadow-sm border-0 mb-4">
            <div class="card-header bg-primary text-white"><i class="bi bi-folder-plus"></i> Novo Módulo</div>
            <div class="card-body">
              <form id="form-modulo" novalidate>
                <input type="hidden" id="mod-curso-id">
                <div class="mb-3">
                  <label class="form-label">Título do Módulo</label>
                  <input type="text" class="form-control form-control-sm" id="mod-titulo" required>
                </div>
                <div class="mb-3">
                  <label class="form-label">Ordem</label>
                  <input type="number" class="form-control form-control-sm" id="mod-ordem" min="1" value="1" required>
                </div>
                <button type="submit" class="btn btn-sm btn-primary w-100">Salvar Módulo</button>
              </form>
            </div>
          </div>
          
          <div class="card shadow-sm border-0">
            <div class="card-header bg-white fw-bold"><i class="bi bi-list-task"></i> Módulos do Curso</div>
            <ul class="list-group list-group-flush" id="lista-modulos"></ul>
          </div>
        </div>

        <!-- Coluna Aulas -->
        <div class="col-md-7 border-start">
          <div class="card shadow-sm border-0 mb-4">
            <div class="card-header bg-success text-white"><i class="bi bi-file-earmark-plus"></i> Nova Aula</div>
            <div class="card-body">
              <form id="form-aula" novalidate>
                <div class="mb-3">
                  <label class="form-label">Módulo Pai</label>
                  <select class="form-select form-select-sm" id="aula-modulo" required></select>
                </div>
                <div class="row">
                  <div class="col-8 mb-3">
                    <label class="form-label">Título da Aula</label>
                    <input type="text" class="form-control form-control-sm" id="aula-titulo" required>
                  </div>
                  <div class="col-4 mb-3">
                    <label class="form-label">Duração (min)</label>
                    <input type="number" class="form-control form-control-sm" id="aula-duracao" min="1" required>
                  </div>
                </div>
                <div class="row">
                  <div class="col-4 mb-3">
                    <label class="form-label">Tipo</label>
                    <select class="form-select form-select-sm" id="aula-tipo" required>
                      <option value="Vídeo">Vídeo</option>
                      <option value="Texto">Texto</option>
                      <option value="Quiz">Quiz</option>
                    </select>
                  </div>
                  <div class="col-8 mb-3">
                    <label class="form-label">URL (Obrigatório p/ Vídeo)</label>
                    <input type="url" class="form-control form-control-sm" id="aula-url">
                  </div>
                </div>
                <div class="mb-3">
                  <label class="form-label">Ordem</label>
                  <input type="number" class="form-control form-control-sm" id="aula-ordem" min="1" value="1" required>
                </div>
                <div id="err-aula-geral" class="text-danger small mb-2 d-none"></div>
                <button type="submit" class="btn btn-sm btn-success w-100">Salvar Aula</button>
              </form>
            </div>
          </div>
          
          <div class="card shadow-sm border-0" id="card-lista-aulas">
            <div class="card-header bg-white fw-bold"><i class="bi bi-collection"></i> Grade do Curso</div>
            <div class="card-body p-0">
              <div class="accordion accordion-flush" id="accordionGrade"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

export function popularSelectCursosMA() {
  const select = document.getElementById('filtro-ma-curso');
  if(!select) return;
  const val = select.value;
  select.innerHTML = '<option value="">-- Escolha um curso --</option>' + listarCursos().map(c=>`<option value="${c.id}">${escapeHTML(c.titulo)}</option>`).join('');
  select.value = val;
}

export function atualizarTabelasMA() {
  const idCurso = parseInt(document.getElementById('filtro-ma-curso')?.value);
  const area = document.getElementById('area-gerenciamento-ma');
  if(!area) return;

  if(!idCurso) {
    area.style.display = 'none';
    return;
  }
  area.style.display = 'block';
  document.getElementById('mod-curso-id').value = idCurso;

  const modulos = listarModulos().filter(m => m.idCurso === idCurso);
  
  // Lista de módulos lateral
  document.getElementById('lista-modulos').innerHTML = modulos.map(m => `
    <li class="list-group-item d-flex justify-content-between align-items-center">
      <span>[${m.ordem}] ${escapeHTML(m.titulo)}</span>
      <button class="btn btn-sm btn-outline-danger py-0 border-0" onclick="window.appControllers.modulo.excluir(${m.id}, '${escapeHTML(m.titulo)}')"><i class="bi bi-trash"></i></button>
    </li>`).join('');
  if (modulos.length === 0) document.getElementById('lista-modulos').innerHTML = "<li class='list-group-item text-muted'>Nenhum módulo.</li>";

  // Select do form aula
  const selMod = document.getElementById('aula-modulo');
  const oldVal = selMod.value;
  selMod.innerHTML = modulos.map(m=>`<option value="${m.id}">${escapeHTML(m.titulo)}</option>`).join('');
  if(modulos.some(m=>m.id==oldVal)) selMod.value = oldVal;

  // Grade accordion
  const aulasTotais = listarAulas();
  document.getElementById('accordionGrade').innerHTML = modulos.map((m, idx) => {
    const aulas = aulasTotais.filter(a => a.idModulo === m.id);
    return `
      <div class="accordion-item">
        <h2 class="accordion-header">
          <button class="accordion-button ${idx===0?'':'collapsed'} bg-light" type="button" data-bs-toggle="collapse" data-bs-target="#acMod${m.id}">
            <strong>${escapeHTML(m.titulo)}</strong> &nbsp;<span class="badge bg-secondary rounded-pill">${aulas.length} aulas</span>
          </button>
        </h2>
        <div id="acMod${m.id}" class="accordion-collapse collapse ${idx===0?'show':''}" data-bs-parent="#accordionGrade">
          <div class="accordion-body p-0">
            <ul class="list-group list-group-flush">
              ${aulas.map(a => `
                <li class="list-group-item d-flex justify-content-between align-items-center bg-white border-bottom-0">
                  <div><span class="text-muted pe-2">${a.ordem}.</span> <i class="bi ${a.tipoConteudo==='Vídeo'?'bi-play-circle-fill text-danger':(a.tipoConteudo==='Texto'?'bi-file-text-fill text-info':'bi-question-circle-fill text-warning')}"></i> ${escapeHTML(a.titulo)} <small class="text-muted mx-2">(${a.duracaoMinutos}m)</small></div>
                  <button class="btn btn-sm text-danger" onclick="window.appControllers.aula.excluir(${a.id}, '${escapeHTML(a.titulo)}')"><i class="bi bi-trash"></i></button>
                </li>`).join('')}
              ${aulas.length===0?'<li class="list-group-item text-muted">Vazio</li>':''}
            </ul>
          </div>
        </div>
      </div>
    `;
  }).join('');
}
