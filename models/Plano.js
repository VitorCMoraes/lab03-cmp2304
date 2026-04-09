export default class Plano {
  constructor(id, nome, descricao, preco, duracaoMeses) {
    this.id           = id;
    this.nome         = nome;
    this.descricao    = descricao;
    this.preco        = parseFloat(preco);
    this.duracaoMeses = parseInt(duracaoMeses);
  }
}
