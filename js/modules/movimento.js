// Animações do site: tempero discreto, só transform e opacity.
// As durações e curvas ficam em css/variaveis.css; aqui só se aplica a classe.
// Quem pediu "reduzir movimento" recebe a versão do CSS em
// @media (prefers-reduced-motion: reduce): só opacidade, sem deslocamento nem cascata.

const consulta = window.matchMedia('(prefers-reduced-motion: reduce)');

export const prefereMenosMovimento = () => consulta.matches;

// Reinicia uma animação CSS no elemento (precisa tirar a classe e forçar um reflow).
function reiniciar(elemento, classe) {
  elemento.classList.remove(classe);
  void elemento.offsetWidth;
  elemento.classList.add(classe);
}

// Fade rápido na troca de rota.
export function animarTela(app) {
  reiniciar(app, 'mov-tela');
}

// Entrada em cascata curta dos cartões de uma lista. Limite de 8 posições
// para a cascata nunca atrasar a leitura (8 × 50ms = 400ms no máximo).
export function animarCartoes(container, seletor = '[data-animar]') {
  container.querySelectorAll(seletor).forEach((item, i) => {
    item.style.setProperty('--ordem', String(Math.min(i, 8)));
    reiniciar(item, 'mov-cartao');
  });
}

const SELETOR_REVELAR = '.home-bloco, .bloco, .secao-musica, [data-revelar]';
let observadorRevelar = null;
let focoRevelarLigado = false;

function revelarNoFoco(evento) {
  const bloco = evento.target.closest?.('.revelar:not(.revelar--visivel)');
  if (!bloco) return;
  bloco.classList.add('revelar--visivel');
  observadorRevelar?.unobserve(bloco);
}

// Revela blocos que começam abaixo da dobra quando entram na área visível.
export function revelarAoRolar(app) {
  if (observadorRevelar) {
    observadorRevelar.disconnect();
    observadorRevelar = null;
  }

  // Quem pediu menos movimento vê todos os blocos já no lugar, sem esconder nada.
  if (prefereMenosMovimento()) return;
  // Navegadores sem IntersectionObserver mantêm o conteúdo sempre visível.
  if (!('IntersectionObserver' in window)) return;
  // Capturas automáticas do CI precisam ver a página inteira sem precisar rolar.
  if (navigator.webdriver) return;

  // Teclado nunca cai em conteúdo invisível: revela na hora ao receber foco.
  if (!focoRevelarLigado) {
    app.addEventListener('focusin', revelarNoFoco);
    focoRevelarLigado = true;
  }

  const alturaTela = window.innerHeight;
  const alvos = [];
  for (const alvo of app.querySelectorAll(SELETOR_REVELAR)) {
    if (alvo.hasAttribute('hidden')) continue;
    if (alvo.parentElement?.closest(SELETOR_REVELAR)) continue;
    // Só esconde o que está abaixo da dobra para a primeira tela não piscar.
    if (alvo.getBoundingClientRect().top <= alturaTela) continue;
    alvo.classList.add('revelar');
    alvos.push(alvo);
  }

  if (!alvos.length) return;

  observadorRevelar = new IntersectionObserver((entradas, obs) => {
    for (const entrada of entradas) {
      if (!entrada.isIntersecting) continue;
      entrada.target.classList.add('revelar--visivel');
      obs.unobserve(entrada.target);
    }
  }, { rootMargin: '0px 0px -10% 0px', threshold: 0 });

  for (const alvo of alvos) observadorRevelar.observe(alvo);
}
