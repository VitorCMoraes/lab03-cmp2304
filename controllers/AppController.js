import { initSeed } from '../db/seed.js';
import { renderNavbar } from '../views/components/navbar.js';
import { initBtnTopo } from '../views/components/btnTopo.js';

import { renderDashboard } from '../views/pages/dashboard.js';
import { renderPageUsuarios, atualizarTabelaUsuarios } from '../views/pages/usuariosView.js';
import { renderPageCategorias, atualizarTabelaCategorias } from '../views/pages/categoriasView.js';
import { renderPageCursos, atualizarTabelaCursos, populateSelectsCurso } from '../views/pages/cursosView.js';
import { renderPageModulosAulas, atualizarTabelasMA, popularSelectCursosMA } from '../views/pages/modulosAulasView.js';
import { renderPageMatriculas, atualizarTabelaMatriculas, populateSelectsMatricula } from '../views/pages/matriculasView.js';
import { renderPageProgresso } from '../views/pages/progressoView.js';
import { renderPageAvaliacoes, atualizarTabelaAvaliacoes, renderMediaPorCurso } from '../views/pages/avaliacoesView.js';
import { renderPageTrilhas, atualizarCardsTrilhas, popularSelectsTrilhas } from '../views/pages/trilhasView.js';
import { renderPageCertificados, atualizarTabelaCertificados } from '../views/pages/certificadosView.js';
import { renderPagePlanos, atualizarCardsPlanos } from '../views/pages/planosView.js';
import { renderPageFinanceiro, atualizarTabelaPagamentos, atualizarDadosCheckout } from '../views/pages/financeiroView.js';

import { initUsuarioController, excluirUsuarioHandler } from './UsuarioController.js';
import { initCategoriaController, excluirCategoriaHandler } from './CategoriaController.js';
import { initCursoController, excluirCursoHandler, abrirDetalheHandler } from './CursoController.js';
import { initModuloAulaController, excluirModuloHandler, excluirAulaHandler } from './ModuloAulaController.js';
import { initMatriculaController, concluirMatriculaHandler } from './MatriculaController.js';
import { initProgressoController, marcarConcluidoHandler } from './ProgressoController.js';
import { initAvaliacaoController, excluirAvaliacaoHandler } from './AvaliacaoController.js';
import { initTrilhaController, excluirTrilhaHandler, removerCursoTrilhaHandler } from './TrilhaController.js';
import { visualizarCertificadoHandler } from './CertificadoController.js';
import { initFinanceiroController } from './FinanceiroController.js';

import db from '../db/database.js'; // Acesso global readonly utilitario

const PAGES = [
  'dashboard','usuarios','categorias','cursos','modulos-aulas',
  'matriculas','progresso','avaliacoes','trilhas',
  'certificados','planos','financeiro'
];

const rendered = new Set();

function navigateTo(sectionId) {
  PAGES.forEach(id => {
    const el = document.getElementById(`page-${id}`);
    if(el) el.style.display = 'none';
  });
  
  document.querySelectorAll('.nav-link').forEach(a => a.classList.remove('active'));
  const activeLink = document.getElementById(`nav-${sectionId}`);
  if(activeLink) activeLink.classList.add('active');

  const page = document.getElementById(`page-${sectionId}`);
  if(!page) return;
  page.style.display = 'block';

  if (!rendered.has(sectionId)) {
    const renderFns = {
      'dashboard': () => {}, // render inside update fn
      'usuarios': () => renderPageUsuarios(page),
      'categorias': () => renderPageCategorias(page),
      'cursos': () => renderPageCursos(page),
      'modulos-aulas': () => renderPageModulosAulas(page),
      'matriculas': () => renderPageMatriculas(page),
      'progresso': () => renderPageProgresso(page),
      'avaliacoes': () => renderPageAvaliacoes(page),
      'trilhas': () => renderPageTrilhas(page),
      'certificados': () => renderPageCertificados(page),
      'planos': () => renderPagePlanos(page),
      'financeiro': () => renderPageFinanceiro(page)
    };
    if(renderFns[sectionId]) renderFns[sectionId]();
    rendered.add(sectionId);
  }

  // Update dynamic content on every load
  const updateFns = {
    'dashboard': () => renderDashboard(),
    'usuarios': () => atualizarTabelaUsuarios(),
    'categorias': () => atualizarTabelaCategorias(),
    'cursos': () => { atualizarTabelaCursos(); populateSelectsCurso(); },
    'modulos-aulas': () => { atualizarTabelasMA(); popularSelectCursosMA(); },
    'matriculas': () => { atualizarTabelaMatriculas(); populateSelectsMatricula(); },
    'progresso': () => {
      const su = document.getElementById('prog-usuario');
      const oldU = su.value;
      su.innerHTML = '<option value="">Selecione...</option>' + 
        db.usuarios.map(u=>`<option value="${u.id}">${u.nomeCompleto}</option>`).join('');
      if(oldU) su.value = oldU; // persist selection logic if we wanted.
    },
    'avaliacoes': () => { 
      atualizarTabelaAvaliacoes(); 
      renderMediaPorCurso(); 
      const su = document.getElementById('av-usuario');
      su.innerHTML = '<option value="">Aluno...</option>' + db.usuarios.map(u=>`<option value="${u.id}">${u.nomeCompleto}</option>`).join('');
    },
    'trilhas': () => { atualizarCardsTrilhas(); popularSelectsTrilhas(); },
    'certificados': () => atualizarTabelaCertificados(),
    'planos': () => atualizarCardsPlanos(),
    'financeiro': () => { atualizarDadosCheckout(); atualizarTabelaPagamentos(); }
  };
  
  if(updateFns[sectionId]) updateFns[sectionId]();
}

export function initApp() {
  initSeed();
  renderNavbar();
  initBtnTopo();

  const main = document.getElementById('app');
  PAGES.forEach(id => {
    const div = document.createElement('div');
    div.id = `page-${id}`;
    div.className = 'section-page container py-4';
    div.style.display = 'none';
    main.appendChild(div);
  });

  // Call initialization handlers from Controllers
  initUsuarioController();
  initCategoriaController();
  initCursoController();
  initModuloAulaController();
  initMatriculaController();
  initProgressoController();
  initAvaliacaoController();
  initTrilhaController();
  initFinanceiroController();

  // Export handlers to window scoped for inline HTMl events from Views
  window.appControllers = {
    usuario: { excluir: excluirUsuarioHandler },
    categoria: { excluir: excluirCategoriaHandler },
    curso: { excluir: excluirCursoHandler, abrirDetalhe: abrirDetalheHandler },
    modulo: { excluir: excluirModuloHandler },
    aula: { excluir: excluirAulaHandler },
    matricula: { concluir: concluirMatriculaHandler },
    progresso: { marcarConcluido: marcarConcluidoHandler },
    avaliacao: { excluir: excluirAvaliacaoHandler },
    trilha: { excluir: excluirTrilhaHandler, removerCurso: removerCursoTrilhaHandler },
    certificado: { visualizar: visualizarCertificadoHandler }
  };

  document.addEventListener('click', (e) => {
    const link = e.target.closest('[data-section]');
    if (link) {
      e.preventDefault();
      navigateTo(link.dataset.section);
    }
  });

  // Initial routing
  navigateTo('dashboard');
}
