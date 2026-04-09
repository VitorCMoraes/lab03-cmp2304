export default class Avaliacao {
  constructor(id, idUsuario, idCurso, nota, comentario, dataAvaliacao) {
    this.id            = id;
    this.idUsuario     = idUsuario;
    this.idCurso       = idCurso;
    this.nota          = parseInt(nota);
    this.comentario    = comentario;
    this.dataAvaliacao = dataAvaliacao;
  }
}
