export function initBtnTopo() {
  const btn = document.createElement('button');
  btn.id = 'btnTopo';
  btn.title = 'Voltar ao topo';
  btn.innerHTML = '<i class="bi bi-arrow-up-circle-fill"></i>';
  
  document.body.appendChild(btn);
  
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  
  window.addEventListener('scroll', () => {
    btn.style.display = window.scrollY > 300 ? 'block' : 'none';
  });
}
