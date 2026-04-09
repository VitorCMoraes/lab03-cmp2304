export function validarEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function validarSenha(senha) {
  return typeof senha === 'string' && senha.length >= 6;
}

export function validarNome(nome) {
  return typeof nome === 'string' && nome.trim().length >= 3;
}

export function validarData(data) {
  return !!data && !isNaN(Date.parse(data));
}

export function validarURL(url) {
  if(!url) return false;
  try { new URL(url); return true; } catch { return false; }
}

export function validarNumeroPositivo(n) {
  return !isNaN(n) && Number(n) > 0;
}
