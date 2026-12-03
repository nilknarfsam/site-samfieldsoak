import { ferramentas } from '../dados/ferramentas.js';
import { renderizarLista, cartaoFerramenta, escapar, rotuloCategoria, rotuloStatus } from '../modules/templates.js';
import { animarCartoes } from '../modules/movimento.js';

const TODAS = 'todas';
// Só nesta aba enquanto a página estiver aberta; recarregar começa em Todas.
let filtrosAtuais = { categoria: TODAS, status: TODAS };

// Mais recente primeiro; no mesmo dia, o último cadastro vem antes (igual a Novidades).
// Ordena cópias para não mudar os dados usados pelas outras telas.
const ferramentasRecentes = ferramentas
  .map((f, i) => ({ ...f, _ordem: i }))
  .sort((a, b) => (a.analisadoEm === b.analisadoEm
    ? b._ordem - a._ordem : b.analisadoEm.localeCompare(a.analisadoEm)));

// Só mostra as opções de filtro que têm conteúdo.
const valoresUnicos = (campo) => [...new Set(ferramentas.map((f) => f[campo]))];

function opcoes(campo, rotulo) {
  return [TODAS, ...valoresUnicos(campo)].map((valor, i) => `
    <label class="chip"><input type="radio" name="${campo}" value="${escapar(valor)}"${i === 0 ? ' checked' : ''}>
    <span>${escapar(valor === TODAS ? 'Todas' : rotulo(valor))}</span></label>`).join('');
}

function aplicarFiltro(app) {
  const form = app.querySelector('[data-filtros]');
  const categoria = form.elements.categoria.value;
  const status = form.elements.status.value;
  filtrosAtuais = { categoria, status };
  const lista = ferramentasRecentes.filter((f) =>
    (categoria === TODAS || f.categoria === categoria) && (status === TODAS || f.status === status));
  renderizarLista(app.querySelector('[data-lista]'), lista, cartaoFerramenta);
  app.querySelector('[data-contagem]').textContent =
    lista.length === 1 ? '1 página' : `${lista.length} páginas`;
  app.querySelector('[data-vazio]').hidden = lista.length > 0;
  animarCartoes(app.querySelector('[data-lista]'));
}

export function iniciarIaLista(app) {
  app.querySelector('[data-opcoes="categoria"]').innerHTML = opcoes('categoria', rotuloCategoria);
  app.querySelector('[data-opcoes="status"]').innerHTML = opcoes('status', rotuloStatus);
  const form = app.querySelector('[data-filtros]');
  const status = valoresUnicos('status');
  const filtroStatus = app.querySelector('[data-filtro-status]');
  filtroStatus.hidden = status.length < 2;
  filtroStatus.disabled = filtroStatus.hidden;
  const avisoStatus = app.querySelector('[data-status-unico]');
  avisoStatus.hidden = status.length !== 1;
  avisoStatus.textContent = status.length === 1
    ? `Todos os artigos têm o status “${rotuloStatus(status[0])}”. Consulte o status e as datas em cada artigo.` : '';
  // Um único status não restringe a lista; o filtro reaparece quando houver variedade.
  if (filtroStatus.hidden) filtrosAtuais.status = TODAS;
  for (const campo of ['categoria', 'status']) {
    const valor = filtrosAtuais[campo];
    form.elements[campo].value = [TODAS, ...valoresUnicos(campo)].includes(valor) ? valor : TODAS;
  }
  aplicarFiltro(app);
}

// Delegação: registrado uma vez no main.js
export function registrarEventosIaLista(app) {
  app.addEventListener('change', (e) => {
    if (e.target.closest('[data-filtros]')) aplicarFiltro(app);
  });
  app.addEventListener('submit', (e) => {
    if (e.target.closest('[data-filtros]')) e.preventDefault();
  });
}
