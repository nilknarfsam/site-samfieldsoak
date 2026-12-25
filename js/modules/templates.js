// Funções puras que devolvem HTML. Todo texto vindo de dados passa por escapar().

export const escapar = (t) => String(t ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;')
  .replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

// Ícone do sprite (imagens/icones/sprite.svg, Lucide). Decorativo: quem está ao lado dá o nome.
// Nome inválido não quebra a página: devolve vazio.
export const icone = (nome, classe = 'icone') => (/^[a-z0-9-]+$/.test(nome || '')
  ? `<svg class="${classe}" aria-hidden="true" focusable="false"><use href="imagens/icones/sprite.svg#${nome}"></use></svg>`
  : '');

export function renderizarLista(container, itens, template) {
  container.innerHTML = itens.map(template).join('');   // uma única injeção
}

// "2026-10-20" → "20/10/2026"
export const dataBR = (iso) => (iso ? iso.split('-').reverse().join('/') : '');

const rotulosStatus = { analisado: 'Analisado', testado: 'Testado', 'em-uso': 'Em uso' };
const rotulosCategoria = { instagram: 'Instagram', video: 'Vídeo', voz: 'Voz', whatsapp: 'WhatsApp', dev: 'Dev', design: 'Design', windows: 'Windows e segurança', outros: 'Outros' };
export const rotuloStatus = (s) => rotulosStatus[s] || s;
export const rotuloCategoria = (c) => rotulosCategoria[c] || c;

export const linkExterno = (url, rotulo, classe = '') =>
  `<a${classe ? ` class="${classe}"` : ''} href="${escapar(url)}" target="_blank" rel="noopener">${escapar(rotulo)}<span class="visualmente-oculto"> (abre em nova aba)</span></a>`;

// Botão das páginas de detalhe; o clique é tratado em js/modules/compartilhar.js.
export const botaoCompartilhar = () => `<p class="compartilhar"><button class="botao botao--contorno" type="button" data-acao="compartilhar">
  ${icone('compartilhar')} <span data-rotulo aria-live="polite">Compartilhar</span></button></p>`;

export function telaCarregando(titulo) {
  return `<section class="carregamento">
    <h1 class="sobretitulo">Carregando · ${escapar(titulo)}</h1>
    <div class="esqueleto" aria-hidden="true">
      <div class="esqueleto__titulo"></div>
      <div class="esqueleto__linha"></div>
      <div class="esqueleto__grade"><span></span><span></span><span></span></div>
    </div>
  </section>`;
}

export function telaErro(titulo, mensagem, inicio) {
  return `<section class="container--texto erro-navegacao">
    <h1>${escapar(titulo)}</h1>
    <p class="lead">${escapar(mensagem)}</p>
    <div class="erro-navegacao__acoes">
      <button class="botao" type="button" data-acao="recarregar-view">Tentar de novo</button>
      ${inicio ? '' : '<a class="botao botao--contorno" href="#/inicio">Ir para o início</a>'}
    </div>
  </section>`;
}

export function naoEncontrado(rotuloLista, rotaLista) {
  return `<section class="container--texto">
    <p class="sobretitulo">Erro 404</p>
    <h1>Conteúdo não encontrado</h1>
    <p class="lead">Este endereço não existe ou mudou de lugar.</p>
    <a class="botao" href="${escapar(rotaLista)}">Ver ${escapar(rotuloLista)}</a>
  </section>`;
}

export const botaoBio = (link) => {
  const externo = /^https?:/.test(link.destino);
  return `<li data-animar><a class="botao-bio${link.destaque ? ' botao-bio--destaque' : ''}" href="${escapar(link.destino)}"${externo ? ' target="_blank" rel="noopener"' : ''}>
    <span class="botao-bio__icone" aria-hidden="true">${icone(link.icone)}</span>
    <span class="botao-bio__texto">${escapar(link.rotulo)}${link.dica ? `<small>${escapar(link.dica)}</small>` : ''}${externo ? '<span class="visualmente-oculto"> (abre em nova aba)</span>' : ''}</span>
    <span class="botao-bio__seta" aria-hidden="true">→</span>
  </a></li>`;
};

// capa: HTML pronto da miniatura (imagem ou ícone), feito por quem chama.
// Cartão das novidades da home (carrossel, T-36): imagem em cima, tema e data, título.
export const cartaoNovidade = (item, rota, rotuloSecao, capa = '') => `
  <a class="cartao cartao--novidade cartao--link" href="${escapar(rota)}">
    ${capa}
    <span class="novidade__texto">
      <span>${escapar(rotuloSecao)} · ${escapar(dataBR(item.analisadoEm || item.data))}</span>
      <strong>${escapar(item.titulo || item.nome)}</strong>
    </span>
    <span class="novidade__mais" aria-hidden="true">Ler <span class="botao-bio__seta">→</span></span>
  </a>`;

// Cartão das listas: o link fica no título e se estica sobre o cartão inteiro (.cartao__link::after),
// então o leitor de tela anuncia só o título, e o toque funciona em qualquer parte do cartão.
// Estrutura fixa (docs/11, V-06): meta → título → resumo → rodapé.
export const cartaoFerramenta = (f) => `
  <li class="col-md-6 col-lg-4" data-animar>
    <article class="cartao cartao--clicavel">
      <div class="selos mb-0">
        <span class="selo selo--${escapar(f.status)}">${escapar(rotuloStatus(f.status))}</span>
        <span class="selo selo--categoria">${escapar(rotuloCategoria(f.categoria))}</span>
      </div>
      <p class="cartao__meta">Análise: <time datetime="${escapar(f.analisadoEm)}">${escapar(dataBR(f.analisadoEm))}</time>${f.conferidoEm ? `<br>Fontes conferidas em <time datetime="${escapar(f.conferidoEm)}">${escapar(dataBR(f.conferidoEm))}</time>.` : ''}</p>
      <h2 class="cartao__titulo"><a class="cartao__link" href="#/ia-sem-labia/${escapar(f.slug)}">${escapar(f.titulo || f.nome)}</a></h2>
      <p class="cartao__resumo">${escapar(f.resumo)}</p>
      <p class="cartao__rodape" aria-hidden="true"><span class="cartao__acao">Ver a verdade completa →</span></p>
    </article>
  </li>`;

// ---------- Detalhe da IA sem lábia ----------

const itens = (lista) => lista.map((t) => `<li>${escapar(t)}</li>`).join('');

function bloco(titulo, conteudo, extra = '', classe = '') {
  return `<section class="bloco${classe ? ' ' + classe : ''}"><h2>${titulo}${extra}</h2>${conteudo}</section>`;
}

const tem = (lista) => Array.isArray(lista) && lista.length > 0;

export function detalheFerramenta(f, relacionadas) {
  const partes = [];
  partes.push(`
    <a class="voltar" href="#/ia-sem-labia">← IA sem lábia</a>
    <div class="progresso" aria-hidden="true"><span>IA SEM LÁBIA</span><span class="progresso__barra"><span></span></span><span>${escapar(rotuloCategoria(f.categoria)).toUpperCase()}</span></div>
    <header class="mb-5">
      <div class="selos">
        <span class="selo selo--${escapar(f.status)}">${escapar(rotuloStatus(f.status))}</span>
        <span class="selo selo--categoria">${escapar(rotuloCategoria(f.categoria))}</span>
        <span class="selos__texto">Análise: <time datetime="${escapar(f.analisadoEm)}">${escapar(dataBR(f.analisadoEm))}</time></span>
      </div>
      <h1 class="titulo-faixa">${tituloComFaixa(f)}</h1>
      <p class="lead">${escapar(f.resumo)}</p>
      <p class="nota" data-tempo-leitura></p>
      ${f.conferidoEm ? `<p class="nota">Fontes conferidas em <time datetime="${escapar(f.conferidoEm)}">${escapar(dataBR(f.conferidoEm))}</time>.</p>` : ''}
      ${f.status === 'analisado' ? '<p class="nota">Analisado a partir de fontes públicas. Ainda não testado por mim.</p>' : ''}
      ${botaoCompartilhar()}
    </header>
    ${f.aviso ? `<div class="aviso" role="note" data-aviso-ia><p><strong>${escapar(f.aviso)}</strong></p></div>` : ''}
    <nav class="indice-artigo" aria-label="Nesta página" data-indice-artigo hidden></nav>
    <div data-corpo-ia>`);

  if (tem(f.promete)) partes.push(bloco('O que promete', `<ul class="lista-marcada">${itens(f.promete)}</ul>`));
  if (tem(f.verdade)) partes.push(bloco('O que é verdade', `<ul class="lista-marcada">${itens(f.verdade)}</ul>`, ' <span class="selo selo--verdade">Verdade</span>', 'bloco--verdade'));
  if (tem(f.quemFaz)) partes.push(bloco('Quem faz o quê', `<div class="quem-faz">${f.quemFaz.map((q) => `
      <div class="dado"><div class="dado__texto"><strong>${escapar(q.tarefa)}</strong>${q.obs ? `<span>${escapar(q.obs)}</span>` : ''}</div><div class="dado__valor">${escapar(q.servicos)}</div></div>`).join('')}</div>`));
  if (tem(f.requisitos)) partes.push(bloco('Requisitos', `<ul class="lista-marcada">${itens(f.requisitos)}</ul>`));
  if (tem(f.naoConta)) partes.push(bloco(f.tituloNaoConta || 'O que o post não conta', `<ul class="lista-marcada">${itens(f.naoConta)}</ul>`, ' <span class="selo selo--nao-conta">O post não conta</span>', 'bloco--nao-conta'));
  if (tem(f.custos)) partes.push(bloco('Quanto custa de verdade', `<div class="dados">${f.custos.map((c) => `
      <div class="dado"><div class="dado__texto"><strong>${escapar(c.ferramenta ? c.ferramenta + ' · ' + c.plano : c.plano)}</strong>${c.obs ? `<span>${escapar(c.obs)}</span>` : ''}</div><div class="dado__valor">${escapar(c.preco)}${c.periodo ? `<br><small>${escapar(c.periodo)}</small>` : ''}</div></div>`).join('')}</div>
      <p class="nota">Preços conferidos em ${escapar(dataBR(f.conferidoEm))} nos sites oficiais. Podem mudar; confira antes de assinar.</p>`));
  if (tem(f.paraQuem) || tem(f.naoServePara)) {
    partes.push(bloco('Para quem serve', `<div class="duas-colunas">
      ${tem(f.paraQuem) ? `<div><h3>Serve para</h3><ul class="lista-marcada">${itens(f.paraQuem)}</ul></div>` : ''}
      ${tem(f.naoServePara) ? `<div><h3>Não serve para</h3><ul class="lista-marcada">${itens(f.naoServePara)}</ul></div>` : ''}
    </div>`));
  }
  if (tem(f.caminhoGratis)) partes.push(bloco('Caminho grátis', `<ul class="lista-marcada">${itens(f.caminhoGratis)}</ul>`));
  if (tem(f.comoComecar)) partes.push(bloco(f.tituloComoComecar || 'Como começar', `<ol class="lista-numerada">${f.comoComecar.map((t) => `<li>${formatarCodigo(t)}</li>`).join('')}</ol>`));
  if (tem(f.perguntas)) partes.push(bloco('Antes de assinar, pergunte', `<ol class="lista-numerada">${itens(f.perguntas)}</ol>`));
  if (tem(f.links)) partes.push(bloco('Links oficiais', `<ul class="links-oficiais">${f.links.map((l) => `<li>${linkExterno(l.url, l.rotulo, 'botao botao--contorno')}</li>`).join('')}</ul>`));
  if (tem(f.fontes)) partes.push(bloco('Fontes', `<ul class="lista-marcada">${f.fontes.map((l) => `<li>${linkExterno(l.url, l.rotulo)}</li>`).join('')}</ul>`));
  if (f.carrossel?.cards?.length) {
    const total = f.carrossel.cards.length;
    partes.push(bloco('O carrossel', `
      <ul class="galeria" tabindex="0" aria-label="Cards do carrossel (role para o lado)">
        ${f.carrossel.cards.map((c, i) => `<li><img src="${escapar(c.src)}" alt="Card ${i + 1} de ${total}: ${escapar(c.alt)}" width="1080" height="1350" loading="lazy"></li>`).join('')}
      </ul>
      ${f.carrossel.post ? `<p>${linkExterno(f.carrossel.post, 'Ver o post no Instagram')}</p>` : ''}`));
  }
  partes.push('</div>');
  if (tem(relacionadas)) {
    partes.push(bloco('Páginas relacionadas', `<ul class="grid lista-limpa">${relacionadas.map(cartaoFerramenta).join('')}</ul>`));
  }
  partes.push('<p class="frase-ponte">Gostou? Comente e compartilhe o post com quem precisa ver isso.</p>');
  return partes.join('');
}

// Destaca a palavra-chave do título dentro da faixa laranja (campo faixa).
function tituloComFaixa(f) {
  const titulo = f.titulo || f.nome;
  if (!f.faixa || !titulo.includes(f.faixa)) return escapar(titulo);
  const [antes, depois] = titulo.split(f.faixa);
  return `${escapar(antes)}<span class="titulo-faixa__marca">${escapar(f.faixa)}</span>${escapar(depois)}`;
}

// Trechos entre crases viram <code> (comandos de instalação).
function formatarCodigo(texto) {
  return escapar(texto).replace(/`([^`]+)`/g, '<code>$1</code>');
}

export const cartaoAlbum = (a) => `
  <li class="col-md-6 col-lg-4" data-animar>
    <article class="cartao">
      <p class="album__base mb-0">${escapar(a.base || 'Álbum')}</p>
      <h2>${escapar(a.titulo)}</h2>
      <p>${escapar([a.estilo, a.faixas ? a.faixas + ' faixas' : ''].filter(Boolean).join(' · '))}</p>
      ${a.links.length ? `<ul class="links-oficiais">${a.links.map((l) => `<li>${linkExterno(l.url, l.rotulo, 'botao botao--contorno')}</li>`).join('')}</ul>` : `<p class="nota">${escapar(a.situacao || 'Links em breve.')}</p>`}
    </article>
  </li>`;
