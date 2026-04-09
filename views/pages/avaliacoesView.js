import { listarAvaliacoes, calcularMediaPorCurso } from '../../services/AvaliacaoService.js';
import { listarUsuarios } from '../../services/UsuarioService.js';
import { listarCursos } from '../../services/CursoService.js';
// import resolvido
import database from '../../db/database.js';
import { renderEstrelas, formatarData, escapeHTML } from '../../utils/helpers.js';

export function renderPageAvaliacoes(containerEl) {
  containerEl.innerHTML = `
    <div class="row mb-4">
      <div class="col">
        <h2><i class="bi bi-star text-primary"></i> Avaliações</h2>
        <p class="text-muted">Feedback dos alunos sobre os cursos.</p>
        <hr>
      </div>
    </div>

    <!-- Resumo de Médias -->
    <div class="row mb-4" id="cards-medias-cursos"></div>

    <div class="row">
      <div class="col-md-4 mb-4">
        <div class="card shadow-sm border-0">
          <div class="card-header bg-primary text-white"><i class="bi bi-pencil-square"></i> Deixar Avaliação</div>
          <div class="card-body">
            <form id="form-avaliacao" novalidate>
              <div class="mb-3">
                <label>Aluno</label>
                <select class="form-select select-usuarios" id="av-usuario" required></select>
              </div>
              <div class="mb-3">
                <label>Curso Matriculado</label>
                <select class="form-select" id="av-curso" required>
                  <option value="">Selecione aluno 1º</option>
                </select>
              </div>
              <div class="mb-3">
                <label>Nota (1 a 5)</label>
                <select class="form-select text-warning" id="av-nota" required>
                  <option value="5">&#9733;&#9733;&#9733;&#9733;&#9733; (5)</option>
                  <option value="4">&#9733;&#9733;&#9733;&#9733;&#9734; (4)</option>
                  <option value="3">&#9733;&#9733;&#9733;&#9734;&#9734; (3)</option>
                  <option value="2">&#9733;&#9733;&#9734;&#9734;&#9734; (2)</option>
                  <option value="1">&#9733;&#9734;&#9734;&#9734;&#9734; (1)</option>
                </select>
              </div>
              <div class="mb-3">
                <label>Comentário (opcional)</label>
                <textarea class="form-control" id="av-comentario" rows="3"></textarea>
              </div>
              <button type="submit" class="btn btn-primary w-100">Enviar Avaliação</button>
            </form>
          </div>
        </div>
      </div>
      <div class="col-md-8">
        <div class="card shadow-sm border-0">
          <div class="card-header bg-white"><i class="bi bi-chat-left-text"></i> Histórico de Comentários</div>
          <div class="card-body p-0">
            <ul class="list-group list-group-flush" id="lista-avaliacoes"></ul>
          </div>
        </div>
      </div>
    </div>`;
}

export function renderMediaPorCurso() {
  const container = document.getElementById('cards-medias-cursos');
  if(!container) return;
  const medias = calcularMediaPorCurso();
  if (medias.length === 0) {
    container.innerHTML = `<div class="col-12"><div class="alert alert-light text-center border">Nenhuma avaliação recebida ainda.</div></div>`;
    return;
  }
  container.innerHTML = medias.map(m => `
    <div class="col-sm-6 col-md-4 mb-3">
      <div class="card shadow-sm border-0 bg-light text-center">
        <div class="card-body py-2">
          <h6 class="text-truncate" title="${escapeHTML(m.curso.titulo)}">${escapeHTML(m.curso.titulo)}</h6>
          <h3 class="mb-0 text-warning">${m.media.toFixed(1)} <i class="bi bi-star-fill"></i></h3>
          <small class="text-muted">${m.total} avaliação(ões)</small>
        </div>
      </div>
    </div>`).join('');
}

export function atualizarTabelaAvaliacoes() {
  const ul = document.getElementById('lista-avaliacoes');
  if(!ul) return;
  const avaliacoes = listarAvaliacoes();
  
  if (avaliacoes.length === 0) {
    ul.innerHTML = `<li class="list-group-item text-center text-muted">Sem comentários.</li>`;
    return;
  }
  ul.innerHTML = [...avaliacoes].reverse().map(a => {
    const usr = database.usuarios.find(u=>u.id===a.idUsuario);
    const crs = database.cursos.find(c=>c.id===a.idCurso);
    return `
      <li class="list-group-item">
        <div class="d-flex justify-content-between align-items-start">
          <div>
            <div class="fw-bold">${usr?escapeHTML(usr.nomeCompleto):'Oculto'} <span class="text-muted fw-normal fs-6">em ${crs?escapeHTML(crs.titulo):''}</span></div>
            <div class="text-warning mb-1" style="font-size:1.1rem; letter-spacing:2px;">${renderEstrelas(a.nota)}</div>
            <p class="mb-0 fst-italic text-secondary">${escapeHTML(a.comentario || 'Sem comentário.')}</p>
          </div>
          <div class="text-end">
            <small class="text-muted d-block mb-2">${formatarData(a.dataAvaliacao)}</small>
            <button class="btn btn-sm btn-outline-danger py-0 border-0" onclick="window.appControllers.avaliacao.excluir(${a.id})"><i class="bi bi-trash"></i></button>
          </div>
        </div>
      </li>`;
  }).join('');
}
