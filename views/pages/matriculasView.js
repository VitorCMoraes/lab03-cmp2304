import { listarMatriculas } from '../../services/MatriculaService.js';
import { listarUsuarios } from '../../services/UsuarioService.js';
import { listarCursos } from '../../services/CursoService.js';
import { formatarData, dataHoje, escapeHTML } from '../../utils/helpers.js';

export function renderPageMatriculas(containerEl) {
  containerEl.innerHTML = `
    <div class="row mb-4">
      <div class="col">
        <h2><i class="bi bi-journal-check text-primary"></i> Matrículas</h2>
        <p class="text-muted">Desbloqueie o acesso dos alunos aos cursos.</p>
        <hr>
      </div>
    </div>
    <div class="row">
      <div class="col-md-4 mb-4">
        <div class="card shadow-sm border-0">
          <div class="card-header bg-primary text-white"><i class="bi bi-person-badge"></i> Nova Matrícula</div>
          <div class="card-body">
            <form id="form-matricula" novalidate>
              <div class="mb-3">
                <label class="form-label">Aluno</label>
                <select class="form-select select-usuarios" id="mat-usuario" required></select>
              </div>
              <div class="mb-3">
                <label class="form-label">Curso</label>
                <select class="form-select select-cursos" id="mat-curso" required></select>
              </div>
              <div class="mb-3">
                <label class="form-label">Data Matrícula</label>
                <input type="date" class="form-control" id="mat-data" required value="${dataHoje()}">
              </div>
              <button type="submit" class="btn btn-primary w-100">Realizar Matrícula</button>
            </form>
          </div>
        </div>
      </div>
      <div class="col-md-8">
        <div class="card shadow-sm border-0">
          <div class="card-header bg-white"><i class="bi bi-table"></i> Controle de Matrículas</div>
          <div class="card-body p-0">
            <div class="table-responsive">
              <table class="table table-striped table-hover mb-0">
                <thead class="table-dark">
                  <tr><th>ID</th><th>Aluno</th><th>Curso</th><th>Data Mat.</th><th>Conclusão</th><th>Ação</th></tr>
                </thead>
                <tbody id="tbody-matriculas"></tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>`;
}

export function populateSelectsMatricula() {
  const users = listarUsuarios();
  const cursos = listarCursos();
  
  const selUser = document.getElementById('mat-usuario');
  if(selUser) selUser.innerHTML = '<option value="">Selecione...</option>' + users.map(u=>`<option value="${u.id}">${escapeHTML(u.nomeCompleto)} (ID ${u.id})</option>`).join('');
  
  const selCurso = document.getElementById('mat-curso');
  if(selCurso) selCurso.innerHTML = '<option value="">Selecione...</option>' + cursos.map(c=>`<option value="${c.id}">${escapeHTML(c.titulo)}</option>`).join('');
}

export function atualizarTabelaMatriculas() {
  const tb = document.getElementById('tbody-matriculas');
  if(!tb) return;
  const matriculas = listarMatriculas();
  const users = listarUsuarios();
  const cursos = listarCursos();

  tb.innerHTML = matriculas.map(m => {
    const u = users.find(x=>x.id==m.idUsuario);
    const c = cursos.find(x=>x.id==m.idCurso);
    let btnConcluir = '';
    let dtConc = '-';
    if(m.dataConclusao) {
      dtConc = `<span class="badge bg-success">${formatarData(m.dataConclusao)}</span>`;
      btnConcluir = `<i class="bi bi-check-all text-success fs-5"></i>`;
    } else {
      dtConc = `<span class="badge bg-warning text-dark">Em curso</span>`;
      btnConcluir = `<button class="btn btn-sm btn-outline-success" onclick="window.appControllers.matricula.concluir(${m.id})" title="Forçar Conclusão e Emitir Certificado"><i class="bi bi-check-circle"></i></button>`;
    }

    return `<tr>
      <td>${m.id}</td>
      <td>${u?escapeHTML(u.nomeCompleto):''}</td><td>${c?escapeHTML(c.titulo):''}</td>
      <td>${formatarData(m.dataMatricula)}</td>
      <td>${dtConc}</td>
      <td>${btnConcluir}</td>
    </tr>`;
  }).join('');
}
