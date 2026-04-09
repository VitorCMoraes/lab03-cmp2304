export function gerarId(db, entidade) {
  return db.counters[entidade]++;
}

export function gerarCodigoVerificacao() {
  return 'CERT-' + Math.random().toString(36).substr(2,9).toUpperCase();
}

export function gerarIdTransacao() {
  return 'TXN-' + Date.now() + '-' + Math.floor(Math.random() * 10000);
}

export function formatarData(dateStr) {
  if (!dateStr) return '—';
  // Ajuste explícito de TZ caso venha no formato YYYY-MM-DD
  const d = new Date(dateStr);
  if(!dateStr.includes('T')) {
      return new Date(d.getTime() + d.getTimezoneOffset() * 60000).toLocaleDateString('pt-BR');
  }
  return d.toLocaleDateString('pt-BR');
}

export function formatarMoeda(valor) {
  return Number(valor).toLocaleString('pt-BR', { style:'currency', currency:'BRL' });
}

export function calcularDataFim(dataInicio, duracaoMeses) {
  const d = new Date(dataInicio);
  // Se for uma string sem time, adicionar algo ou ajustar pra n\u00e3o perder 1 dia
  if(typeof dataInicio === 'string' && !dataInicio.includes('T')) {
      d.setMinutes(d.getMinutes() + d.getTimezoneOffset());
  }
  d.setMonth(d.getMonth() + Number(duracaoMeses));
  return d.toISOString().split('T')[0];
}

export function dataHoje() {
  return new Date().toISOString().split('T')[0];
}

export function renderEstrelas(nota) {
  return '\u2605'.repeat(nota) + '\u2606'.repeat(5 - nota);
}

export function hashSenha(senha) {
  return btoa(senha);
}

export function escapeHTML(str) {
  if (!str && str !== 0) return '';
  return String(str).replace(/[&<>'"]/g, tag => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;'
  }[tag]));
}
