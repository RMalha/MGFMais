(() => {
  const corpo = document.body;
  const [encolher, fechar] = document.querySelectorAll('.barra .encolher');
  const reabrir = document.querySelector('.reabrir');

  // A seta do cimo encolhe a barra, como no programa.
  encolher.addEventListener('click', () => {
    const encolhida = corpo.classList.toggle('encolhida');
    encolher.setAttribute('aria-expanded', String(!encolhida));
    const texto = encolhida ? 'Abrir a barra' : 'Encolher a barra';
    encolher.title = texto;
    encolher.querySelector('.vh').textContent = texto;
  });

  // O X fecha a barra; fica um botão para a voltar a abrir.
  fechar.addEventListener('click', () => { corpo.classList.add('sem-barra'); reabrir.focus(); });
  reabrir.addEventListener('click', () => { corpo.classList.remove('sem-barra'); fechar.focus(); });

  // O «?» abre o balão à altura do botão.
  document.querySelectorAll('.balao').forEach(balao => {
    balao.addEventListener('beforetoggle', e => {
      if (e.newState !== 'open' || innerWidth <= 700) return;
      const linha = document.querySelector(`[popovertarget="${balao.id}"]`).closest('li').getBoundingClientRect();
      balao.style.top = `${Math.max(8, Math.min(linha.top, innerHeight - 220))}px`;
    });
  });

  // Ao descer a página, fica marcado o botão da ferramenta que está à vista.
  const ligacoes = [...document.querySelectorAll('.barra .ir')];
  const marcar = id => ligacoes.forEach(l => l.hash === '#' + id ? l.setAttribute('aria-current', 'true') : l.removeAttribute('aria-current'));
  const vistas = new IntersectionObserver(entradas => {
    entradas.forEach(en => { if (en.isIntersecting) marcar(en.target.id); });
  }, { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('.ferramenta').forEach(s => vistas.observe(s));
  const fora = new IntersectionObserver(entradas => {
    entradas.forEach(en => { if (en.isIntersecting) marcar(''); });
  }, { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('.abertura, .ferramentas-titulo, .parte').forEach(s => fora.observe(s));
})();
