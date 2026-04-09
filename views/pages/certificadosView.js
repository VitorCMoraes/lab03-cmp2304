import { listarCertificados } from '../../services/CertificadoService.js';
import { listarUsuarios } from '../../services/UsuarioService.js';
import { listarCursos } from '../../services/CursoService.js';
import { formatarData, escapeHTML } from '../../utils/helpers.js';

export function renderPageCertificados(containerEl) {
  containerEl.innerHTML = `
    <div class="row mb-4">
      <div class="col">
        <h2><i class="bi bi-patch-check-fill text-warning"></i> Emissão de Certificados</h2>
        <p class="text-muted">Acompanhe as certificações dos alunos concluídos.</p>
        <hr>
      </div>
    </div>
    <div class="row">
      <div class="col-12">
        <div class="card shadow-sm border-0">
          <div class="card-header bg-white"><i class="bi bi-award"></i> Certificados Emitidos</div>
          <div class="card-body p-0">
            <div class="table-responsive">
              <table class="table table-striped table-hover mb-0">
                <thead class="table-dark">
                  <tr><th>ID</th><th>Aluno</th><th>Curso</th><th>Data Emissão</th><th>Cód. Verificação</th><th>Visualizar</th></tr>
                </thead>
                <tbody id="tbody-certificados"></tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal Certificado -->
    <div class="modal fade" id="modalCertificado" tabindex="-1">
      <div class="modal-dialog modal-lg modal-dialog-centered">
        <div class="modal-content">
          <div class="modal-header d-print-none border-0">
            <button type="button" class="btn btn-primary btn-sm me-2" onclick="window.print()"><i class="bi bi-printer"></i> Imprimir</button>
            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body p-0">
            <div id="certificado-render"></div>
          </div>
        </div>
      </div>
    </div>`;
}

export function atualizarTabelaCertificados() {
  const tb = document.getElementById('tbody-certificados');
  if(!tb) return;
  const certs = listarCertificados();
  const usuarios = listarUsuarios();
  const cursos = listarCursos();

  if (certs.length === 0) {
    tb.innerHTML = `<tr><td colspan="6" class="text-center text-muted py-3">Nenhum certificado emitido.</td></tr>`;
    return;
  }

  tb.innerHTML = certs.map(c => {
    const usr = usuarios.find(u => u.id === c.idUsuario);
    const crs = cursos.find(cu => cu.id === c.idCurso);
    return `<tr>
      <td>${c.id}</td>
      <td>${usr?escapeHTML(usr.nomeCompleto):''}</td>
      <td>${crs?escapeHTML(crs.titulo):''}</td>
      <td>${formatarData(c.dataEmissao)}</td>
      <td><code>${escapeHTML(c.codigoVerificacao)}</code></td>
      <td>
        <button class="btn btn-sm btn-warning rounded-pill" onclick="window.appControllers.certificado.visualizar(${c.id})"><i class="bi bi-eye"></i> Ver Certificado</button>
      </td>
    </tr>`;
  }).join('');
}

export function renderModalCertificado(cert, usuario, curso) {
  const container = document.getElementById('certificado-render');
  if(!container) return;
  
  container.innerHTML = `
    <div class="certificado-container m-4">
      <div class="certificado-titulo">Certificado de Conclusão</div>
      <div class="mt-4 fs-5">Certificamos que</div>
      <div class="certificado-nome fw-bold">${usuario?escapeHTML(usuario.nomeCompleto):''}</div>
      <div class="fs-5 mt-2">concluiu com êxito o curso</div>
      <div class="fs-3 fw-bold my-3 text-secondary">${curso?escapeHTML(curso.titulo):''}</div>
      <div class="row mt-5">
        <div class="col-6 text-start text-muted">
          <strong>Carga Horária:</strong> ${curso?curso.totalHoras:0} horas<br>
          <strong>Data de Emissão:</strong> ${formatarData(cert.dataEmissao)}
        </div>
        <div class="col-6 text-end">
          <div class="certificado-codigo text-dark">
            <small class="d-block text-muted" style="font-size:0.7rem">Código de Verificação</small>
            ${escapeHTML(cert.codigoVerificacao)}
          </div>
        </div>
      </div>
      <div class="mt-5 pt-3 border-top w-50 mx-auto text-muted">
        EduPlat - Excelência em Ensino Digital
      </div>
    </div>
  `;
}
