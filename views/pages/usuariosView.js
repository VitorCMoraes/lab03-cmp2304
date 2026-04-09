import { listarUsuarios } from '../../services/UsuarioService.js';
import { formatarData, escapeHTML } from '../../utils/helpers.js';

export function renderPageUsuarios(containerEl) {
  containerEl.innerHTML = `
    <div class="row mb-4">
      <div class="col">
        <h2><i class="bi bi-people-fill text-primary"></i> Usuários</h2>
        <p class="text-muted">Gerencie os alunos e instrutores.</p>
        <hr>
      </div>
    </div>
    <div class="row">
      <div class="col-md-4 mb-4">
        <div class="card shadow-sm border-0">
          <div class="card-header bg-primary text-white">
            <i class="bi bi-person-plus-fill"></i> Novo Usuário
          </div>
          <div class="card-body">
            <form id="form-usuarios" novalidate>
              <div class="mb-3">
                <label class="form-label">Nome Completo</label>
                <input type="text" class="form-control" id="usuario-nome" required minlength="3">
                <div class="invalid-feedback" id="err-usuario-nome">Digite um nome válido.</div>
              </div>
              <div class="mb-3">
                <label class="form-label">E-mail</label>
                <input type="email" class="form-control" id="usuario-email" required>
                <div class="invalid-feedback" id="err-usuario-email">E-mail inválido ou já cadastrado.</div>
              </div>
              <div class="mb-3">
                <label class="form-label">Senha</label>
                <input type="password" class="form-control" id="usuario-senha" required minlength="6">
                <div class="invalid-feedback" id="err-usuario-senha">Minimo 6 caracteres.</div>
              </div>
              <div class="mb-3">
                <label class="form-label">Confirmar Senha</label>
                <input type="password" class="form-control" id="usuario-confirma" required>
                <div class="invalid-feedback" id="err-usuario-confirma-senha">Não coincide.</div>
              </div>
              <button type="submit" class="btn btn-primary w-100"><i class="bi bi-save"></i> Cadastrar Usuário</button>
            </form>
          </div>
        </div>
      </div>
      <div class="col-md-8">
        <div class="card shadow-sm border-0">
          <div class="card-header bg-white">
            <i class="bi bi-table"></i> Lista de Usuários
          </div>
          <div class="card-body p-0">
            <div class="table-responsive">
              <table class="table table-striped table-hover mb-0">
                <thead class="table-dark">
                  <tr><th>ID</th><th>Nome</th><th>Email</th><th>Data Cadastro</th><th>Ações</th></tr>
                </thead>
                <tbody id="tbody-usuarios"></tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>`;
}

export function atualizarTabelaUsuarios() {
  const tbody = document.getElementById('tbody-usuarios');
  if (!tbody) return;
  const usuarios = listarUsuarios();
  if (usuarios.length === 0) {
    tbody.innerHTML = `<tr><td colspan="5" class="text-center text-muted">Nenhum usuário cadastrado.</td></tr>`;
    return;
  }
  tbody.innerHTML = usuarios.map(u => `
    <tr>
      <td>${u.id}</td>
      <td>${escapeHTML(u.nomeCompleto)}</td>
      <td>${escapeHTML(u.email)}</td>
      <td>${formatarData(u.dataCadastro)}</td>
      <td>
        <button class="btn btn-sm btn-danger px-2 py-0" onclick="window.appControllers.usuario.excluir(${u.id}, '${escapeHTML(u.nomeCompleto)}')">
          <i class="bi bi-trash"></i>
        </button>
      </td>
    </tr>`).join('');
}
