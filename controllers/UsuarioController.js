import { cadastrarUsuario, excluirUsuario } from '../services/UsuarioService.js';
import { atualizarTabelaUsuarios } from '../views/pages/usuariosView.js';
import { showToast } from '../views/components/toast.js';
import { confirmarExclusao } from '../views/components/modal.js';

function setFieldError(inputId, errId, mensagem) {
  document.getElementById(inputId)?.classList.add('is-invalid');
  const errEl = document.getElementById(errId);
  if (errEl) errEl.textContent = mensagem;
}

function clearFormErrors(formId) {
  document.querySelectorAll(`#${formId} .is-invalid`).forEach(el => el.classList.remove('is-invalid', 'is-valid'));
}

export function initUsuarioController() {
  document.addEventListener('submit', (e) => {
    if (e.target.id !== 'form-usuarios') return;
    e.preventDefault();
    clearFormErrors('form-usuarios');

    const nomeCompleto = document.getElementById('usuario-nome')?.value;
    const email = document.getElementById('usuario-email')?.value;
    const senha = document.getElementById('usuario-senha')?.value;
    const confirmarSenha = document.getElementById('usuario-confirma')?.value;

    const resultado = cadastrarUsuario({ nomeCompleto, email, senha, confirmarSenha });

    if (!resultado.success) {
      if (resultado.error.includes('Nome')) setFieldError('usuario-nome', 'err-usuario-nome', resultado.error);
      else if (resultado.error.includes('E-mail')) setFieldError('usuario-email', 'err-usuario-email', resultado.error);
      else if (resultado.error.includes('coincidem')) setFieldError('usuario-confirma', 'err-usuario-confirma-senha', resultado.error);
      else if (resultado.error.includes('Senha')) setFieldError('usuario-senha', 'err-usuario-senha', resultado.error);
      else showToast(resultado.error, 'danger');
      return;
    }

    document.getElementById('form-usuarios').reset();
    atualizarTabelaUsuarios();
    showToast('Usuário cadastrado com sucesso!', 'success');
  });
}

export function excluirUsuarioHandler(id, nome) {
  confirmarExclusao(`Deseja realmente excluir o usuário "${nome}"?`, () => {
    const res = excluirUsuario(id);
    if (!res.success) {
      showToast(res.error, 'danger');
    } else {
      atualizarTabelaUsuarios();
      showToast('Usuário excluído.', 'warning');
    }
  });
}
