import db from '../db/database.js';
import Plano from '../models/Plano.js';
import Assinatura from '../models/Assinatura.js';
import Pagamento from '../models/Pagamento.js';
import { gerarId, calcularDataFim, gerarIdTransacao, dataHoje } from '../utils/helpers.js';

export function listarPlanos() {
  // Retorna com a contagem extra de assinaturas ativas
  return db.planos.map(p => {
    let assinaturasAtivas = 0;
    db.assinaturas.forEach(a => {
      if (a.idPlano === p.id && a.dataFim >= dataHoje()) {
        assinaturasAtivas++;
      }
    });
    return { ...p, assinaturasAtivas };
  });
}

export function cadastrarPlano({ nome, descricao, preco, duracaoMeses }) {
  if (!nome || nome.trim() === '') return { success: false, error: 'Nome do plano obrigatório.' };
  if (!preco || parseFloat(preco) <= 0) return { success: false, error: 'Preço inválido.' };
  if (!duracaoMeses || parseInt(duracaoMeses) < 1) return { success: false, error: 'Duração deve ser no mínimo 1 mês.' };

  const existe = db.planos.some(p => p.nome.toLowerCase() === nome.trim().toLowerCase());
  if (existe) return { success: false, error: 'Já existe um plano com esse nome.' };

  const plano = new Plano(gerarId(db, 'plano'), nome.trim(), descricao ? descricao.trim() : '', preco, duracaoMeses);
  db.planos.push(plano);
  return { success: true, data: plano };
}

export function realizarCheckout(idUsuario, idPlano, metodoPagamento, dadosCartao = null) {
  idUsuario = parseInt(idUsuario);
  idPlano = parseInt(idPlano);

  if (!idUsuario || !idPlano || !metodoPagamento) {
    return { success: false, error: 'Preencha todos os campos obrigatórios.' };
  }

  const plano = db.planos.find(p => p.id === idPlano);
  if (!plano) return { success: false, error: 'Plano não encontrado.' };

  const hojeStr = dataHoje();
  const dFim = calcularDataFim(hojeStr, plano.duracaoMeses);
  const idAss = gerarId(db, 'assinatura');
  const idPag = gerarId(db, 'pagamento');
  const txn = gerarIdTransacao();

  const assinatura = new Assinatura(idAss, idUsuario, idPlano, hojeStr, dFim);
  const pagamento = new Pagamento(idPag, idAss, plano.preco, hojeStr, metodoPagamento, txn);

  db.assinaturas.push(assinatura);
  db.pagamentos.push(pagamento);

  return { success: true, data: { assinatura, pagamento, plano } };
}

export function listarPagamentos() {
  return [...db.pagamentos].sort((a,b) => b.id - a.id);
}

export function listarAssinaturas() {
  return db.assinaturas;
}
