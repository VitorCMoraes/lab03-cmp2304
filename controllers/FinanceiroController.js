import { cadastrarPlano, realizarCheckout } from '../services/FinanceiroService.js';
import { atualizarCardsPlanos } from '../views/pages/planosView.js';
import { atualizarDadosCheckout, atualizarTabelaPagamentos, renderCamposDinamicosCartao, renderCamposDinamicosPix, renderCamposDinamicosBoleto } from '../views/pages/financeiroView.js';
import { showToast } from '../views/components/toast.js';
import { formatarMoeda, escapeHTML } from '../utils/helpers.js';

export function initFinanceiroController() {
  // Novo Plano
  document.addEventListener('submit', (e) => {
    if(e.target.id === 'form-plano') {
      e.preventDefault();
      const n = document.getElementById('plano-nome').value;
      const d = document.getElementById('plano-desc').value;
      const p = document.getElementById('plano-preco').value;
      const m = document.getElementById('plano-meses').value;

      const res = cadastrarPlano({nome: n, descricao: d, preco: p, duracaoMeses: m});
      if(!res.success) showToast(res.error, 'danger');
      else {
        document.getElementById('form-plano').reset();
        atualizarCardsPlanos();
        atualizarDadosCheckout();
        showToast('Oferta cadastrada!', 'success');
      }
    }
  });

  // Fluxo de Checkout
  let idPlanoSel = null;
  
  document.addEventListener('click', e => {
    const cardPlano = e.target.closest('.chk-plano-item');
    if(cardPlano) {
      document.querySelectorAll('.chk-plano-item').forEach(el=>el.classList.remove('selecionado'));
      cardPlano.classList.add('selecionado');
      idPlanoSel = cardPlano.dataset.id;
      document.getElementById('btn-next-checkout').disabled = false;
    }
    
    if(e.target.id === 'btn-next-checkout') {
      const u = document.getElementById('checkout-usuario').value;
      if(!u) { showToast('Selecione primeiro qual usuário está assinando.', 'warning'); return; }
      if(!idPlanoSel) return;

      const card = document.querySelector('.chk-plano-item.selecionado');
      document.getElementById('chk-resumo-plano').textContent = card.dataset.nome;
      document.getElementById('chk-resumo-preco').textContent = formatarMoeda(card.dataset.preco);
      
      document.getElementById('checkout-step-1').classList.add('d-none');
      document.getElementById('checkout-step-2').classList.remove('d-none');
      renderCamposDinamicosCartao();
    }
    
    if(e.target.id === 'btn-back-checkout' || e.target.closest('#btn-back-checkout')) {
      document.getElementById('checkout-step-2').classList.add('d-none');
      document.getElementById('checkout-step-1').classList.remove('d-none');
    }
  });

  document.addEventListener('change', e => {
    if(e.target.name === 'chk-metodo') {
      if(e.target.value === 'PIX') renderCamposDinamicosPix();
      else if(e.target.value === 'Boleto') renderCamposDinamicosBoleto();
      else renderCamposDinamicosCartao();
    }
  });

  document.addEventListener('submit', e => {
    if(e.target.id === 'form-checkout') {
      e.preventDefault();
      const u = document.getElementById('checkout-usuario').value;
      const m = document.querySelector('input[name="chk-metodo"]:checked').value;
      
      const res = realizarCheckout(u, idPlanoSel, m);
      if(!res.success) showToast(res.error, 'danger');
      else {
        document.getElementById('form-checkout').reset();
        document.querySelectorAll('.chk-plano-item').forEach(el=>el.classList.remove('selecionado'));
        idPlanoSel = null;
        document.getElementById('btn-next-checkout').disabled = true;
        document.getElementById('checkout-step-2').classList.add('d-none');
        document.getElementById('checkout-step-1').classList.remove('d-none');
        atualizarTabelaPagamentos();
        atualizarCardsPlanos(); // para repopular os badges
        showToast('Pagamento aprovado e assinatura liberada!', 'success');
      }
    }
  });
}
