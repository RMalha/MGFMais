// Vídeos «como usar» das ferramentas. Até se carregar no botão, a página não pede nada ao YouTube (nem a imagem):
// o botão é um retângulo com o logótipo da ferramenta. Ao carregar, dá lugar ao vídeo, da versão «sem cookies» do
// YouTube (youtube-nocookie.com). O Content-Security-Policy (_headers) só deixa abrir esse endereço numa moldura.
(() => {
  document.querySelectorAll('button.video-capa[data-video]').forEach(botao => {
    botao.addEventListener('click', () => {
      const id = botao.dataset.video;
      if (!/^[\w-]{11}$/.test(id)) return;            // só o código do vídeo, nunca um endereço inteiro
      const quadro = document.createElement('iframe');
      quadro.className = 'video-quadro';
      quadro.title = botao.dataset.titulo || 'Vídeo';
      quadro.allow = 'autoplay; encrypted-media; picture-in-picture';
      quadro.allowFullscreen = true;
      // o site não manda o endereço a ninguém (Referrer-Policy: no-referrer), mas o YouTube recusa vídeos sem saber
      // em que site estão: aqui vai só «https://mgfmais.pt/», nunca a página
      quadro.referrerPolicy = 'strict-origin-when-cross-origin';
      quadro.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1`;
      botao.replaceWith(quadro);
      quadro.focus();
    });
  });
})();
