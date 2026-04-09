const db = {
  usuarios: [],
  categorias: [],
  cursos: [],
  modulos: [],
  aulas: [],
  matriculas: [],
  progressoAulas: [],
  avaliacoes: [],
  trilhas: [],
  trilhasCursos: [],
  certificados: [],
  planos: [],
  assinaturas: [],
  pagamentos: [],
  counters: {
    usuario: 1, categoria: 1, curso: 1, modulo: 1,
    aula: 1, matricula: 1, avaliacao: 1, trilha: 1,
    certificado: 1, plano: 1, assinatura: 1, pagamento: 1
  }
};

export default db;
