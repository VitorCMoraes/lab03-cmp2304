import db from '../db/database.js';
import Usuario from '../models/Usuario.js';
import { validarEmail, validarSenha, validarNome } from '../utils/validators.js';
import { gerarId, hashSenha, dataHoje } from '../utils/helpers.js';

export function cadastrarUsuario({ nomeCompleto, email, senha, confirmarSenha }) {
  if (!validarNome(nomeCompleto))
    return { success: false, error: 'Nome deve ter pelo menos 3 caracteres.' };
  if (!validarEmail(email))
    return { success: false, error: 'E-mail inválido.' };
  if (!validarSenha(senha))
    return { success: false, error: 'Senha deve ter pelo menos 6 caracteres.' };
  if (senha !== confirmarSenha)
    return { success: false, error: 'As senhas não coincidem.' };
  if (db.usuarios.find(u => u.email === email))
    return { success: false, error: 'Este e-mail já está cadastrado.' };

  const usuario = new Usuario(
    gerarId(db, 'usuario'),
    nomeCompleto.trim(),
    email.trim(),
    hashSenha(senha),
    dataHoje()
  );
  db.usuarios.push(usuario);
  return { success: true, data: usuario };
}

export function listarUsuarios() {
  return db.usuarios;
}

export function excluirUsuario(id) {
  const temMatricula = db.matriculas.some(m => m.idUsuario === id);
  if (temMatricula)
    return { success: false, error: 'Usuário possui matrículas e não pode ser excluído.' };
  
  db.usuarios = db.usuarios.filter(u => u.id !== id);
  return { success: true };
}
