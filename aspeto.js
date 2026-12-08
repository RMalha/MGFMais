// O aspeto do site: automático (como o computador), claro ou escuro.
// Carrega-se no <head>, sem «defer», para o aspeto escolhido estar posto antes de a página aparecer (não pisca).
// A escolha fica guardada neste navegador (localStorage); «automático» é não guardar nada.
(() => {
  const raiz = document.documentElement;
  const NOMES = { auto: 'automático', claro: 'claro', escuro: 'escuro' };
  let modo = 'auto';
  try { modo = localStorage.getItem('aspeto') || 'auto'; } catch (e) { /* navegador sem localStorage */ }
  if (!['auto', 'claro', 'escuro'].includes(modo)) modo = 'auto';

  const aplicar = () => {
    if (modo === 'auto') raiz.removeAttribute('data-aspeto');
    else raiz.setAttribute('data-aspeto', modo);
  };
  aplicar();

  document.addEventListener('DOMContentLoaded', () => {
    const botao = document.querySelector('.aspeto');
    if (!botao) return;
    const sistemaEscuro = matchMedia('(prefers-color-scheme: dark)');
    const mostrar = () => {
      const texto = `Aspeto: ${NOMES[modo]}. Carregue para mudar (claro, escuro ou automático).`;
      botao.dataset.modo = modo;
      botao.setAttribute('aria-label', texto);
      botao.title = texto;
    };
    // Roda entre os três; a primeira carga muda sempre o que se vê (do automático passa ao contrário do computador).
    botao.addEventListener('click', () => {
      const ordem = sistemaEscuro.matches ? ['auto', 'claro', 'escuro'] : ['auto', 'escuro', 'claro'];
      modo = ordem[(ordem.indexOf(modo) + 1) % ordem.length];
      try {
        if (modo === 'auto') localStorage.removeItem('aspeto');
        else localStorage.setItem('aspeto', modo);
      } catch (e) { /* fica só nesta página */ }
      aplicar();
      mostrar();
    });
    mostrar();
    botao.closest('li').hidden = false;
  });
})();
