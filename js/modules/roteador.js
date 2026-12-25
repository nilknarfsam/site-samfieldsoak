import { marcarMenuAtivo, fecharMenu } from './menu.js';
import { telaCarregando, telaErro } from './templates.js';
import { animarTela, prefereMenosMovimento, revelarAoRolar } from './movimento.js';
import { contarVisita } from './contador.js';
import { encerrarPlayerAtivo } from './player.js';
import { iniciarLeitura } from './leitura.js';

const NOME_SITE = 'Franklin Carvalho';
const ESPERA_ESQUELETO = 150;
let rotas = {}, app, navegacaoAtual = 0, primeiraTela = true;
let hashRenderizado, cartaoClicado, retornoCapa, transicaoAtiva;
const cache = new Map();
const CAPA_CARTAO = '.cartao-album__capa';
const CAPA_DETALHE = '.album-topo__capa .capa';
const CAPA_EM_TRANSICAO = 'capa--transicao';

function guardarCartao(evento) {
  const cartao = evento.target.closest('.cartao-album');
  if (!cartao || evento.defaultPrevented || evento.button !== 0 ||
      evento.ctrlKey || evento.metaKey || evento.shiftKey || evento.altKey) return;
  const destino = cartao.hash;
  if (destino !== location.hash && location.hash === hashRenderizado) {
    cartaoClicado = {
      cartao, origem: location.hash, destino, rolagem: window.scrollY,
      veioDoCatalogo: Boolean(cartao.closest('#discografia')),
    };
  }
}

async function carregarView(caminho) {
  if (!cache.has(caminho)) {
    const resposta = await fetch(caminho);
    if (!resposta.ok) throw new Error('HTTP ' + resposta.status + ' em ' + caminho); // fetch não rejeita em 404
    cache.set(caminho, await resposta.text());
  }
  return cache.get(caminho);
}

async function renderizar() {
  // A consulta (?f=...) é da tela, não da rota: #/playlist?f=a.01,b.02 abre a rota playlist.
  let [nome, segundo] = location.hash.slice(2).split('?')[0].split('/').map(decodeURIComponent);
  if (!nome || !rotas[nome]) { nome = 'inicio'; segundo = undefined; history.replaceState(null, '', '#/inicio'); }
  if (rotas[nome].redirecionar) {   // endereço antigo: troca no histórico, sem degrau no Voltar
    nome = rotas[nome].redirecionar;
    history.replaceState(null, '', `#/${nome}${segundo ? `/${encodeURIComponent(segundo)}` : ''}`);
  }
  const rota = rotas[nome];
  // Seções com páginas de detalhe usam o segundo segmento como slug (#/ia-sem-labia/<slug>)
  // Âncoras declaradas na rota (#/musica/como-eu-faco) rolam até a seção em vez de abrir um detalhe.
  const ancora = segundo && (!rota.detalhe || (rota.ancoras || []).includes(segundo)) ? segundo : null;
  const alvoRota = segundo && rota.detalhe && !ancora ? rota.detalhe : rota;
  const esta = ++navegacaoAtual;                 // descarta resposta atrasada (condição de corrida)
  const hash = location.hash;
  const clique = cartaoClicado;
  // Guardar a posição antes que uma espera longa retire o cartão da tela.
  const ida = clique?.destino === hash && app.contains(clique.cartao) ? clique : null;
  cartaoClicado = null;
  transicaoAtiva?.skipTransition();
  app.querySelector(`.${CAPA_EM_TRANSICAO}`)?.classList.remove(CAPA_EM_TRANSICAO);
  app.setAttribute('aria-busy', 'true');
  const estado = document.querySelector('[data-estado-navegacao]');
  const mostrarEspera = () => {
    if (esta !== navegacaoAtual) return;
    encerrarPlayerAtivo();
    app.innerHTML = telaCarregando(rota.titulo);
    iniciarLeitura(app); // Retira a barra do artigo anterior durante a espera.
    estado.textContent = 'Carregando ' + rota.titulo;
    window.scrollTo({ top: 0, behavior: 'instant' });
  };
  let espera;
  if (!cache.has(alvoRota.view)) {
    if (app.querySelector('.carregamento')) mostrarEspera();
    else espera = setTimeout(mostrarEspera, ESPERA_ESQUELETO);
  }
  let html, titulo = rota.titulo, ok = true;
  try {
    html = await carregarView(alvoRota.view);
  } catch (erro) {
    if (esta !== navegacaoAtual) return;
    console.error('[roteador]', erro);
    ok = false;
    titulo = 'Não foi possível abrir esta página';
    const mensagem = navigator.onLine
      ? 'Tente de novo em alguns instantes.'
      : 'Você parece estar sem conexão. Reconecte-se à internet e tente de novo.';
    html = telaErro(titulo, mensagem, nome === 'inicio');
  } finally {
    clearTimeout(espera);
  }
  if (esta !== navegacaoAtual) return;
  estado.textContent = '';

  const transicaoNativa = document.startViewTransition && !primeiraTela;
  const animarCapa = transicaoNativa && ok && !prefereMenosMovimento();
  const volta = retornoCapa && retornoCapa.destino === hashRenderizado &&
    (hash === retornoCapa.origem || (nome === 'musica' && !segundo && retornoCapa.veioDoCatalogo));
  const retorno = animarCapa && volta ? retornoCapa : null;
  const capaAnterior = animarCapa && (ida ? ida.cartao.isConnected && ida.cartao.querySelector(CAPA_CARTAO) : retorno && app.querySelector(CAPA_DETALHE));
  let capaNova;

  const trocarConteudo = () => {
    if (esta !== navegacaoAtual) return;
    encerrarPlayerAtivo();
    const molde = document.createElement('template');
    molde.innerHTML = html;
    app.replaceChildren(molde.content);
    app.removeAttribute('aria-busy');
    marcarMenuAtivo(ok ? (rota.menu || nome) : '');   // rota.menu: subpágina que acende outra seção (playlist → ouvir)
    if (ok && alvoRota.iniciar) {
      try { titulo = alvoRota.iniciar(app, segundo) || titulo; } catch (e) { console.error('[roteador]', e); }
    }
    const detalhe = ida && ok && app.querySelector(CAPA_DETALHE);
    if (capaAnterior && detalhe) capaNova = detalhe;
    if (retorno) {
      const cartao = [...app.querySelectorAll('.cartao-album')].find((item) => item.hash === retorno.destino);
      // O cartão já estava visível na ida. Na volta, entra direto no quadro da transição.
      cartao?.closest('.mov-cartao')?.classList.remove('mov-cartao');
      if (capaAnterior) capaNova = cartao?.querySelector(CAPA_CARTAO);
    }
    capaNova?.classList.add(CAPA_EM_TRANSICAO);
    retornoCapa = detalhe ? {
      origem: ida.origem, destino: ida.destino, rolagem: ida.rolagem, veioDoCatalogo: ida.veioDoCatalogo,
    } : null;
    hashRenderizado = hash;
    window.scrollTo({ top: retorno?.rolagem ?? 0, behavior: 'instant' });
  };
  // Transição nativa entre páginas (docs/11, V-12) quando o navegador tem; senão, o fade de sempre.
  // Na primeira tela não há "antes", então troca direto.
  if (transicaoNativa) {
    document.documentElement.classList.add('vt-ativa');
    if (capaAnterior) capaAnterior.classList.add(CAPA_EM_TRANSICAO);
    const transicao = document.startViewTransition(trocarConteudo);
    transicaoAtiva = transicao;
    transicao.ready.catch((e) => { if (e.name !== 'AbortError') console.error('[roteador]', e); });
    const limpar = () => {
      if (transicaoAtiva !== transicao) return;
      transicaoAtiva = null;
      capaNova?.classList.remove(CAPA_EM_TRANSICAO);
    };
    transicao.finished.then(limpar, limpar);
    await transicao.updateCallbackDone.catch((e) => console.error('[roteador]', e));
  } else {
    trocarConteudo();
  }
  if (esta !== navegacaoAtual) return;
  primeiraTela = false;
  document.title = NOME_SITE + ' | ' + titulo;
  contarVisita();
  animarTela(app);
  revelarAoRolar(app);
  const secaoLeitura = iniciarLeitura(app);
  if (secaoLeitura) {
    // A troca para as fontes do site pode mudar a altura dos parágrafos anteriores.
    await document.fonts.ready;
    if (esta !== navegacaoAtual) return;
  }
  const secaoAncora = secaoLeitura || (ancora && document.getElementById(ancora));
  const alvo = secaoAncora || app.querySelector('h1');
  if (alvo) { alvo.setAttribute('tabindex', '-1'); alvo.focus({ preventScroll: true }); } // foco gerenciado para leitor de tela
  if (secaoAncora && !retorno) secaoAncora.scrollIntoView({ behavior: secaoLeitura ? 'instant' : 'auto' });
}

export function iniciarRoteador(mapa) {
  rotas = mapa; app = document.getElementById('app');
  // O roteador posiciona cada tela. O histórico não deve mover o cartão depois da captura.
  history.scrollRestoration = 'manual';
  window.addEventListener('pagehide', encerrarPlayerAtivo);
  window.addEventListener('hashchange', () => {
    if (!location.hash.startsWith('#/')) return;  // âncoras comuns (ex.: #app) não são rotas
    fecharMenu(); renderizar();
  });
  if (document.readyState === 'loading') window.addEventListener('DOMContentLoaded', renderizar);
  else renderizar();
  app.addEventListener('click', (e) => {
    if (e.target.closest('[data-acao="recarregar-view"]')) {
      if (!app.hasAttribute('aria-busy')) renderizar();
    } else guardarCartao(e);
  });
}
