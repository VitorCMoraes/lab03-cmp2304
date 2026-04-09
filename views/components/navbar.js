const secoes = [
  { id: 'dashboard',       label: 'Dashboard',          icon: 'bi-speedometer2'    },
  { id: 'usuarios',        label: 'Usuários',           icon: 'bi-people'          },
  { id: 'categorias',      label: 'Categorias',         icon: 'bi-tags'            },
  { id: 'cursos',          label: 'Cursos',             icon: 'bi-journal-code'    },
  { id: 'modulos-aulas',   label: 'Módulos & Aulas',    icon: 'bi-collection-play' },
  { id: 'matriculas',      label: 'Matrículas',         icon: 'bi-journal-check'   },
  { id: 'progresso',       label: 'Progresso',          icon: 'bi-bar-chart-line'  },
  { id: 'avaliacoes',      label: 'Avaliações',         icon: 'bi-star'            },
  { id: 'trilhas',         label: 'Trilhas',            icon: 'bi-map'             },
  { id: 'certificados',    label: 'Certificados',       icon: 'bi-patch-check'     },
  { id: 'planos',          label: 'Planos',             icon: 'bi-tags-fill'       },
  { id: 'financeiro',      label: 'Assinaturas & Pag.', icon: 'bi-wallet2'         },
];

export function renderNavbar() {
  const nav = document.createElement('nav');
  nav.className = 'navbar navbar-expand-lg navbar-dark bg-primary fixed-top shadow-sm';
  nav.innerHTML = `
    <div class="container-fluid">
      <a class="navbar-brand d-flex align-items-center fw-bold" href="#" data-section="dashboard">
        <i class="bi bi-mortarboard-fill me-2 fs-4"></i> EduPlat
      </a>
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navMenu">
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="navMenu">
        <ul class="navbar-nav me-auto mb-2 mb-lg-0">
          ${secoes.map(s => `
            <li class="nav-item">
              <a class="nav-link" id="nav-${s.id}" href="#" data-section="${s.id}">
                ${s.label}
              </a>
            </li>`).join('')}
        </ul>
      </div>
    </div>`;
  document.body.prepend(nav);
}
