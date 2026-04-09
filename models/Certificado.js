export default class Certificado {
  constructor(id, idUsuario, idCurso, idTrilha, codigoVerificacao, dataEmissao) {
    this.id                = id;
    this.idUsuario         = idUsuario;
    this.idCurso           = idCurso;
    this.idTrilha          = idTrilha;
    this.codigoVerificacao = codigoVerificacao;
    this.dataEmissao       = dataEmissao;
  }
}
