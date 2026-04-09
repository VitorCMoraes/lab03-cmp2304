import db from './database.js';
import Usuario from '../models/Usuario.js';
import Categoria from '../models/Categoria.js';
import Curso from '../models/Curso.js';
import Modulo from '../models/Modulo.js';
import Aula from '../models/Aula.js';
import Matricula from '../models/Matricula.js';
import ProgressoAula from '../models/ProgressoAula.js';
import Avaliacao from '../models/Avaliacao.js';
import Trilha from '../models/Trilha.js';
import TrilhaCurso from '../models/TrilhaCurso.js';
import Certificado from '../models/Certificado.js';
import Plano from '../models/Plano.js';
import Assinatura from '../models/Assinatura.js';
import Pagamento from '../models/Pagamento.js';

export function initSeed() {
  /* Usuários */
  db.usuarios.push(
    new Usuario(db.counters.usuario++, 'Ana Silva',     'ana@email.com',    btoa('123456'), '2024-01-10'),
    new Usuario(db.counters.usuario++, 'Carlos Mendes', 'carlos@email.com', btoa('123456'), '2024-02-15')
  );

  /* Categorias */
  db.categorias.push(
    new Categoria(db.counters.categoria++, 'Programação',      'Cursos de desenvolvimento de software'),
    new Categoria(db.counters.categoria++, 'Design',           'UI/UX e design gráfico'),
    new Categoria(db.counters.categoria++, 'Marketing Digital','SEO, tráfego pago e redes sociais')
  );

  /* Cursos */
  db.cursos.push(
    new Curso(db.counters.curso++, 'JavaScript do Zero',  'Aprenda JS moderno', 1, 1, 'Iniciante',     '2024-03-01', 4, 10),
    new Curso(db.counters.curso++, 'UI/UX com Figma',     'Design profissional', 1, 2, 'Intermediário', '2024-04-10', 4, 8),
    new Curso(db.counters.curso++, 'Google Ads na Prática','Anúncios eficientes',1, 3, 'Avançado',      '2024-05-20', 4, 12)
  );

  /* Módulos — 2 por curso */
  [1,2,3].forEach(idCurso => {
    db.modulos.push(
      new Modulo(db.counters.modulo++, idCurso, `Módulo Básico`, 1),
      new Modulo(db.counters.modulo++, idCurso, `Módulo Avançado`, 2)
    );
  });

  /* Aulas — 2 por módulo */
  const tipos = ['Vídeo','Texto','Quiz'];
  db.modulos.forEach(m => {
    db.aulas.push(
      new Aula(db.counters.aula++, m.id, `Introdução ao Conteúdo`, tipos[0], 'https://video.com', 20, 1),
      new Aula(db.counters.aula++, m.id, `Exercícios Práticos`, tipos[1], '', 15, 2)
    );
  });

  /* Planos */
  db.planos.push(
    new Plano(db.counters.plano++, 'Básico', 'Acesso a itens básicos', 29.90,  1),
    new Plano(db.counters.plano++, 'Pro',    'Acesso total mensal',             59.90,  1),
    new Plano(db.counters.plano++, 'Anual',  'Acesso total anual',       499.90, 12)
  );

  /* Trilhas */
  db.trilhas.push(
    new Trilha(db.counters.trilha++, 'Fullstack Starter', 'Do frontend ao backend', 1),
    new Trilha(db.counters.trilha++, 'Designer PRO',      'Domine o design',        2)
  );

  /* TrilhasCursos */
  db.trilhasCursos.push(
    new TrilhaCurso(1, 1, 1),
    new TrilhaCurso(2, 2, 1)
  );

  /* Matrícula, Assinatura e Pagamento iniciais (Carlos=2 / Curso=1 / Plano=2(Pro)) */
  db.matriculas.push(new Matricula(db.counters.matricula++, 2, 1, '2024-06-01', null));
  db.assinaturas.push(new Assinatura(db.counters.assinatura++, 2, 2, '2024-06-01', '2024-07-01'));
  db.pagamentos.push(new Pagamento(db.counters.pagamento++, 1, 59.90, '2024-06-01', 'Cartão de Crédito', 'TXN-123456-SEED'));
}
