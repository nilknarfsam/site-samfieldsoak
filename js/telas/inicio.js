import { linksBio } from '../dados/links.js';
import { novidades, rotaNovidade, iconesTema } from '../dados/novidades.js';
import { rotuloTema } from '../modules/templates-novidades.js';
import { albuns, albumDestaque, salmosCobertos, comoFaco, destaqueSuno } from '../dados/albuns.js';
import { perfil } from '../dados/perfil.js';
import { reflexoes } from '../dados/reflexoes.js';
import { renderizarLista, botaoBio, cartaoNovidade, escapar, icone } from '../modules/templates.js';
import { capaAlbum, seloIA, destaqueFaixaSuno } from '../modules/templates-musica.js';
import { animarCartoes, contarAoAparecer, prefereMenosMovimento } from '../modules/movimento.js';
import { prepararPlayerSpotify, prepararPlayerSuno } from '../modules/player.js';
import { protegerCapas } from '../modules/protecao.js';
import { faixasPrimeiras } from '../dados/primeiras-versoes.js';
import { idDaFaixa, resolverFaixa } from '../modules/playlist.js';
import { faixaDaSemana } from '../modules/templates-primeiras.js';
import { tocarFila } from '../modules/tocador.js';

// Faixa da semana: percorre todas as faixas tocáveis, uma por semana (segunda a domingo, horário local).
function escolherFaixaDaSemana(hoje = new Date()) {
  const ids = Object.entries(faixasPrimeiras).flatMap(([slug, d]) => d.faixas.map((_, i) => idDaFaixa(slug, i)));
  if (!ids.length) return null;
  const dias = Math.floor((Date.UTC(hoje.getFullYear(), hoje.getMonth(), hoje.getDate()) / 86400000) + 3);   // 0 = segunda
  return resolverFaixa(ids[Math.floor(dias / 7) % ids.length]);
}

// Quantas novidades aparecem na home (as mais novas de js/dados/novidades.js).
const NOVIDADES_NA_HOME = 3;

// Números da home, calculados dos dados: atualizam sozinhos a cada lançamento.
function numeros() {
  const salmos = salmosCobertos().reduce((s, t) => s + (t.ate - t.de + 1), 0);
  const livros = [...new Set(albuns.map((a) => a.base || '').filter((b) => b && !/^Salmos?\b/.test(b)).map((b) => b.split(' ')[0]))];
  return [
    { valor: String(albuns.length), rotulo: 'álbuns', contar: true },
    { valor: String(salmos), rotulo: 'de 150 salmos', contar: true },
    livros.length ? { valor: livros.join(' e '), rotulo: 'cartas do Novo Testamento', texto: true } : null,
  ].filter(Boolean);
}

// Número do topo: a parte visível conta até o valor (movimento.js); o leitor de tela lê só o texto oculto.
const valorNumero = (n) => (n.contar
  ? `<span class="numero__valor" data-contar="${escapar(n.valor)}" style="--digitos: ${n.valor.length}" aria-hidden="true">${escapar(n.valor)}</span><span class="visualmente-oculto">${escapar(n.valor)}</span>`
  : escapar(n.valor));

// Imagem do cartão de novidade na home (T-36), sempre na mesma proporção: a capa do carrossel; senão, a
// capa do álbum para onde a novidade leva; senão, uma faixa com o ícone e a cor do tema. Decorativa: o título vem abaixo.
function midiaNovidade(n) {
  const img = (src) => `<img class="novidade__midia" src="${escapar(src)}" alt="" width="320" height="200" loading="lazy" draggable="false">`;
  if (n.carrossel?.capa) return img(n.carrossel.capa);
  const slug = /^#\/musica\/([^/]+)$/.exec(n.rota || '')?.[1];
  const album = slug && albuns.find((a) => a.slug === decodeURIComponent(slug) && a.capa);
  if (album) return img(`${album.capa}-480.webp`);
  return `<span class="novidade__midia novidade__midia--tema novidade__midia--${escapar(n.tema)}" aria-hidden="true">${icone(iconesTema[n.tema] || 'brilho')}</span>`;
}

// Mosaico do topo: deriva bem lenta (só CSS) com botão de pausa. A escolha fica salva no navegador.
const CHAVE_MOSAICO = 'samfieldsoak-mosaico-pausado';

function prepararPausaMosaico(app) {
  const topo = app.querySelector('.home-topo');
  const botao = app.querySelector('[data-pausar-mosaico]');
  if (!topo || !botao) return;
  // Capturas automáticas precisam de imagem estável; quem pediu menos movimento não vê animação nem botão.
  if (navigator.webdriver) topo.classList.add('home-topo--pausado');
  if (prefereMenosMovimento() || navigator.webdriver) return;

  let pausado = false;
  try { pausado = localStorage.getItem(CHAVE_MOSAICO) === '1'; } catch { /* sem armazenamento */ }
  const aplicar = () => {
    topo.classList.toggle('home-topo--pausado', pausado);
    botao.setAttribute('aria-pressed', String(pausado));
    botao.querySelector('[data-icone]').innerHTML = icone(pausado ? 'play' : 'pausa');
  };
  aplicar();
  botao.hidden = false;
  botao.addEventListener('click', () => {
    pausado = !pausado;
    try { localStorage.setItem(CHAVE_MOSAICO, pausado ? '1' : '0'); } catch { /* segue só nesta tela */ }
    aplicar();
  });
}

const retrato = () => (perfil.foto
  ? `<img src="${escapar(perfil.foto)}-240.webp" srcset="${escapar(perfil.foto)}-240.webp 240w, ${escapar(perfil.foto)}-480.webp 480w" sizes="7rem" alt="Foto de ${escapar(perfil.nome)}" width="240" height="240">`
  : `<span aria-hidden="true">${escapar(perfil.monograma)}</span>`);

function lancamento(a) {
  return `
    <a class="lancamento__capa" href="#/musica/${encodeURIComponent(a.slug)}" aria-label="Ver o álbum ${escapar(a.titulo)}">${capaAlbum(a, { carregamento: 'eager' })}</a>
    <div class="lancamento__texto">
      ${a.subtitulo ? `<p class="hero-album__serie">${escapar(a.subtitulo)}</p>` : ''}
      <p class="lancamento__titulo">${escapar(a.titulo)}</p>
      ${a.frase ? `<p class="texto-suave">${escapar(a.frase)}</p>` : ''}
      <div class="selo-ia selo-ia--curto" role="note">${seloIA(comoFaco, false)}</div>
      <div class="player" data-player-album></div>
    </div>`;
}

// Faixa ilustrada do topo dos cartões (artes do PED-001, em imagens/home/). Decorativa: o título vem logo abaixo.
const faixaFrente = (nome) => `<div class="frente__faixa" aria-hidden="true"><img src="imagens/home/frente-${nome}-600.webp" srcset="imagens/home/frente-${nome}-600.webp 600w, imagens/home/frente-${nome}-1200.webp 1200w" sizes="(min-width: 992px) 22rem, (min-width: 768px) 45vw, 90vw" alt="" width="600" height="150" loading="lazy" draggable="false"></div>`;

function frentes() {
  const capas = albuns.filter((a) => a.capa).slice(0, 4);
  // "Último" de cada frente, tirado dos dados: atualiza sozinho a cada publicação.
  const tecnologia = novidades.find((n) => n.tema === 'tecnologia');
  const ultimos = {
    '#/musica': albumDestaque()?.titulo,
    '#/ia-sem-labia': tecnologia?.titulo,
    '#/palavra': reflexoes[0] && `${reflexoes[0].titulo} (${reflexoes[0].referencia})`,
  };
  return [
    { rota: '#/musica', titulo: 'Música', texto: 'A Bíblia cantada: a série dos Salmos, Hebreus e o Tratado de Romanos, com player em cada álbum.',
      topo: `<div class="frente__mosaico" aria-hidden="true">${capas.map((a) => `<img src="${escapar(a.capa)}-480.webp" alt="" width="240" height="240" loading="lazy" draggable="false">`).join('')}</div>` },
    { rota: '#/ia-sem-labia', titulo: 'Tecnologia', texto: 'IA sem lábia: ferramentas explicadas sem exagero, com preço e fonte. E os meus projetos no GitHub.',
      topo: faixaFrente('tecnologia'),
      extra: { rota: '#/sentinela', rotulo: 'Sentinela: baixe grátis' } },
    { rota: '#/palavra', titulo: 'Palavra', texto: 'Pregações e reflexões, ponto a ponto, com explicação das passagens difíceis.',
      topo: faixaFrente('palavra'), classe: 'frente--palavra' },
  ].map((f) => `
    <li class="col-md-6 col-lg-4" data-animar>
      <div class="cartao cartao--clicavel frente${f.classe ? ' ' + f.classe : ''}">
        ${f.topo}
        <strong class="frente__titulo"><a class="cartao__link" href="${escapar(f.rota)}">${escapar(f.titulo)}</a></strong>
        <span class="texto-suave">${escapar(f.texto)}</span>
        ${ultimos[f.rota] ? `<span class="frente__ultimo">Último: <strong>${escapar(ultimos[f.rota])}</strong></span>` : ''}
        <span class="nota-criacao__mais" aria-hidden="true">Entrar →</span>
        ${f.extra ? `<a class="frente__extra" href="${escapar(f.extra.rota)}">${escapar(f.extra.rotulo)} <span aria-hidden="true">→</span></a>` : ''}
      </div>
    </li>`).join('');
}

export function iniciarInicio(app) {
  // Topo
  const capas = albuns.filter((a) => a.capa);
  app.querySelector('[data-mosaico]').innerHTML = [...capas, ...capas].slice(0, 20)
    .map((a) => `<img src="${escapar(a.capa)}-480.webp" alt="" width="240" height="240" draggable="false">`).join('');
  app.querySelector('[data-retrato]').innerHTML = retrato();
  app.querySelector('[data-nome]').textContent = perfil.nome;
  app.querySelector('[data-frase]').textContent = perfil.frase;
  app.querySelector('[data-papeis]').innerHTML = perfil.papeis.map((p) => `<li>${escapar(p)}</li>`).join('');
  app.querySelector('[data-numeros]').innerHTML = numeros().map((n) => `
    <li class="numero${n.texto ? ' numero--texto' : ''}"><strong>${valorNumero(n)}</strong><span>${escapar(n.rotulo)}</span></li>`).join('');

  // Último lançamento
  const destaque = albumDestaque();
  app.querySelector('[data-lancamento]').innerHTML = lancamento(destaque);
  if (destaque.spotifyId) {
    prepararPlayerSpotify(app.querySelector('[data-player-album]'), {
      tipo: 'album', id: destaque.spotifyId, titulo: `${destaque.titulo} no Spotify`, rotulo: 'Ouvir agora', compacto: true,
    });
  }

  // Primeiras versões: uma faixa por semana, tocando no player do site.
  const semana = escolherFaixaDaSemana();
  if (semana) {
    app.querySelector('[data-semana]').innerHTML = faixaDaSemana(semana);
    app.querySelector('[data-semana-bloco]').hidden = false;
    app.querySelector('[data-acao="tocar-semana"]').addEventListener('click', () => tocarFila([semana], 0));
  }

  // Destaque individual: cadastro compartilhado com as faixas do álbum.
  const albumSuno = albuns.find((a) => a.slug === destaqueSuno?.album);
  const faixaSuno = albumSuno?.faixasLista?.[destaqueSuno?.faixa - 1];
  if (faixaSuno?.sunoId) {
    app.querySelector('.lancamento__texto').insertAdjacentHTML('beforeend', destaqueFaixaSuno(albumSuno, faixaSuno));
    prepararPlayerSuno(app.querySelector('[data-player-suno]'), { id: faixaSuno.sunoId, titulo: faixaSuno.titulo });
  }

  // Atalhos (botões da bio) e Novidade
  renderizarLista(app.querySelector('[data-links]'), linksBio, botaoBio);
  const ultimas = novidades.slice(0, NOVIDADES_NA_HOME);
  if (ultimas.length) {
    app.querySelector('[data-novidade]').innerHTML = ultimas
      .map((n) => `<li>${cartaoNovidade(n, rotaNovidade(n), rotuloTema(n.tema), midiaNovidade(n))}</li>`).join('');
    app.querySelector('#novidade').hidden = false;
    // Teclado: o cartão que recebe foco entra inteiro no carrossel (o navegador não rola se ele já aparece
    // pela metade). Fica para o próximo quadro porque a rolagem do próprio foco cancelaria esta.
    app.querySelector('[data-novidade]').addEventListener('focusin', (e) => {
      const item = e.target.closest('li');
      requestAnimationFrame(() => item?.scrollIntoView({ block: 'nearest', inline: 'start', behavior: prefereMenosMovimento() ? 'auto' : 'smooth' }));
    });
  }

  app.querySelector('[data-frentes]').innerHTML = frentes();
  animarCartoes(app);
  contarAoAparecer(app);
  prepararPausaMosaico(app);
  protegerCapas(app);
  app.querySelectorAll('.home-topo__mosaico, .frente__mosaico').forEach((el) => {
    el.addEventListener('contextmenu', (e) => e.preventDefault());
  });
}
