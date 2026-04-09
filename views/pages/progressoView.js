import { calcularPercentual } from '../../services/ProgressoService.js';
import { escapeHTML } from '../../utils/helpers.js';

export function renderPageProgresso(containerEl) {
  containerEl.innerHTML = `
    <div class="row mb-4">
      <div class="col">
        <h2><i class="bi bi-bar-chart-line text-primary"></i> Assistir & Progresso</h2>
        <p class="text-muted">Simulação da experiência do aluno consumindo aulas.</p>
        <hr>
      </div>
    </div>
    
    <div class="row mb-4">
      <div class="col-md-5">
        <label>Aluno</label>
        <select class="form-select select-usuarios" id="prog-usuario"></select>
      </div>
      <div class="col-md-5">
        <label>Curso Matriculado</label>
        <select class="form-select select-cursos" id="prog-curso"></select>
      </div>
      <div class="col-md-2 d-flex align-items-end">
        <button class="btn btn-primary w-100" id="btn-carregar-progresso"><i class="bi bi-search"></i> Carregar</button>
      </div>
    </div>

    <!-- Visor de Vídeo Simulado -->
    <div class="row mb-4 d-none" id="visor-aula">
      <div class="col-12 text-center bg-dark p-5 rounded text-white shadow-lg mb-3">
        <i class="bi bi-play-circle" style="font-size:4rem; cursor:pointer; color:#0d6efd"></i>
        <h4 id="visor-titulo" class="mt-3">Título da Aula</h4>
      </div>
    </div>

    <!-- Conteúdo da Grade -->
    <div class="row" id="area-progresso-curso" style="display:none;">
      <div class="col-12">
        <div class="card shadow-sm border-0">
          <div class="card-header bg-white d-flex justify-content-between align-items-center">
            <span class="fw-bold"><i class="bi bi-list-check"></i> Conteúdo do Curso</span>
            <div id="barra-progresso-container" style="width: 250px;"></div>
          </div>
          <div class="card-body p-0">
            <div class="accordion accordion-flush" id="accordionProgresso"></div>
          </div>
        </div>
      </div>
    </div>
  `;
}

export function renderBarraProgresso(percentual) {
  const container = document.getElementById('barra-progresso-container');
  if(!container) return;
  container.innerHTML = `
    <div class="d-flex justify-content-between small text-muted mb-1">
      <span>Progresso Geral</span><span>${percentual}%</span>
    </div>
    <div class="progress" style="height: 10px;">
      <div class="progress-bar ${percentual===100?'bg-success':''}" role="progressbar" style="width: ${percentual}%"></div>
    </div>
  `;
}

export function renderAccordionProgresso(modulosData, idUsuario) {
  const acc = document.getElementById('accordionProgresso');
  if(!acc) return;
  acc.innerHTML = modulosData.map((mData, idx) => `
    <div class="accordion-item">
      <h2 class="accordion-header">
        <button class="accordion-button ${idx===0?'':'collapsed'} bg-light" type="button" data-bs-toggle="collapse" data-bs-target="#acProg${mData.modulo.id}">
          <i class="bi bi-folder2-open me-2"></i> ${escapeHTML(mData.modulo.titulo)}
        </button>
      </h2>
      <div id="acProg${mData.modulo.id}" class="accordion-collapse collapse ${idx===0?'show':''}" data-bs-parent="#accordionProgresso">
        <div class="accordion-body p-0">
          <div class="list-group list-group-flush">
            ${mData.aulas.map(aData => {
              const btnIcon = aData.concluida ? '<i class="bi bi-check-circle-fill text-success"></i> Concluída' : 'Marcar Concluída';
              const btnClass = aData.concluida ? 'btn-light disabled' : 'btn-outline-primary';
              return `
              <div class="list-group-item d-flex justify-content-between align-items-center">
                <div class="cursor-pointer" onclick="document.getElementById('visor-aula').classList.remove('d-none'); document.getElementById('visor-titulo').textContent='${escapeHTML(aData.aula.titulo)}'; window.scrollTo({top:0,behavior:'smooth'});" style="cursor:pointer;">
                  <i class="bi ${aData.aula.tipoConteudo==='Vídeo'?'bi-play-btn':'bi-file-earmark-text'} text-primary me-2"></i>
                  ${aData.aula.ordem}. ${escapeHTML(aData.aula.titulo)}
                </div>
                <button class="btn btn-sm ${btnClass}" onclick="${aData.concluida?'':'window.appControllers.progresso.marcarConcluido('+idUsuario+', '+aData.aula.id+')'}">
                  ${btnIcon}
                </button>
              </div>`;
            }).join('')}
          </div>
        </div>
      </div>
    </div>
  `).join('');
}
