// A consulta fica dentro do endereço da SPA, como na playlist. Só o link copiado a recebe.
function prepararSecoes(artigo, aviso) {
  const chaves = new Set();
  const [rota, consulta] = location.hash.split('?');
  const destino = new URLSearchParams(consulta).get('secao');
  let alvo, temporizador;
  const titulos = artigo.querySelectorAll(
    '[data-corpo-ia] > section > h2, .novidade-corpo > h2, :scope > section > h2, .bloco--texto > h3'
  );
  for (const titulo of titulos) {
    const copia = titulo.cloneNode(true);
    copia.querySelectorAll('.selo').forEach((selo) => selo.remove());
    const nome = copia.textContent.trim();
    const base = nome.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
      .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'secao';
    let chave = base;
    for (let i = 2; chaves.has(chave); i++) chave = base + '-' + i;
    chaves.add(chave);
    titulo.tabIndex = -1;
    titulo.setAttribute('aria-label', titulo.textContent.trim());
    titulo.classList.add('titulo-leitura');
    if (chave === destino) alvo = titulo;

    const botao = document.createElement('button');
    botao.type = 'button';
    botao.className = 'link-secao';
    botao.textContent = 'Link';
    botao.title = 'Copiar link desta seção';
    botao.setAttribute('aria-label', 'Copiar link da seção ' + nome);
    botao.addEventListener('click', async () => {
      const url = new URL(rota + '?secao=' + chave, location.href);
      url.search = ''; // Não repassar parâmetros da visita, como campanhas e referências.
      try {
        await navigator.clipboard.writeText(url.href);
        aviso.textContent = 'Link da seção copiado';
      } catch {
        aviso.textContent = 'Não foi possível copiar o link';
      }
      clearTimeout(temporizador);
      temporizador = setTimeout(() => { aviso.textContent = ''; }, 2500);
    });
    titulo.append(botao);
  }
  return alvo;
}

let encerrar;

// O roteador chama uma vez por tela, inclusive ao sair de uma página de leitura.
export function iniciarLeitura(app) {
  encerrar?.();
  encerrar = null;
  const artigo = app.querySelector('article.container--texto[data-detalhe]');
  if (!artigo?.querySelector('[data-acao="compartilhar"]')) return;

  artigo.classList.add('artigo-leitura');
  const topo = document.querySelector('.topo');
  const barra = document.createElement('div');
  barra.className = 'barra-leitura';
  barra.setAttribute('aria-hidden', 'true');
  const aviso = document.createElement('div');
  aviso.className = 'aviso-leitura';
  aviso.setAttribute('role', 'status');
  topo.append(barra, aviso);
  const alvo = prepararSecoes(artigo, aviso);

  // Termina quando o fim do texto entra na tela, antes dos cartões relacionados e do rodapé.
  const relacionadas = artigo.querySelector(':scope > section > .grid')?.parentElement;
  const fim = artigo.querySelector('[data-corpo-ia]') || relacionadas?.previousElementSibling ||
    artigo.querySelector('.vizinhas, .credito-biblico')?.previousElementSibling || artigo;
  const tocador = document.querySelector('.tocador');
  function atualizar() {
    const limite = tocador && !tocador.hidden ? tocador.getBoundingClientRect().top : window.innerHeight;
    const total = fim.getBoundingClientRect().bottom + window.scrollY - limite;
    const fracao = total > 0 ? Math.min(1, Math.max(0, window.scrollY / total)) : 1;
    barra.style.transform = 'scaleX(' + fracao + ')';
  }
  const observador = window.ResizeObserver && new ResizeObserver(atualizar);
  observador?.observe(artigo);
  if (tocador) observador?.observe(tocador);
  window.addEventListener('scroll', atualizar, { passive: true });
  window.addEventListener('resize', atualizar);
  atualizar();
  encerrar = () => {
    observador?.disconnect();
    window.removeEventListener('scroll', atualizar);
    window.removeEventListener('resize', atualizar);
    barra.remove();
    aviso.remove();
  };
  return alvo;
}
