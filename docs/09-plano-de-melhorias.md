# 09 – Plano de melhorias (para o ChatGPT/Codex executar)

Criado pelo Claude Code em 24/10/2026, a partir da auditoria `docs/08-auditoria-2026-10-24.md`. Este arquivo é o **roteiro de trabalho**: qualquer IA (ChatGPT/Codex, Claude) pega a próxima tarefa pendente, faz, testa e abre PR. Os códigos (F-01, D-02...) são os mesmos da auditoria.

Há uma cópia na pasta `docs` do projeto no Google Drive. Se as duas forem diferentes, vale esta (do repositório); é aqui que a tabela "Ordem e situação" é atualizada.

## Pedido para colar no ChatGPT (Codex)

```
No repositório nilknarfsam/site-samfieldsoak, leia AGENTS.md, CLAUDE.md,
docs/08-auditoria-2026-10-24.md e docs/09-plano-de-melhorias.md.
Pegue a próxima tarefa "pendente" da tabela "Ordem e situação" do docs/09,
siga o passo a passo dela, teste em 390px e 1280px e abra um PR.
Não faça merge. Me mostre o que mudou e as rotas para eu conferir.
```

## Antes de começar (obrigatório)

1. Ler `AGENTS.md` e `CLAUDE.md` (regras do projeto), `docs/02-arquitetura.md`, `docs/03-design-system.md` e `docs/10-sistema-de-publicacao.md`.
2. Ler o item da auditoria (`docs/08`) correspondente à tarefa.
3. Ler os arquivos citados na tarefa **antes** de editar. Copiar o estilo do código que já existe: nomes em português, funções curtas, comentários curtos em português explicando o porquê.

## Como trabalhamos aqui (a lógica do projeto)

- **Sem framework, sem biblioteca nova, sem build.** HTML, CSS e JavaScript puro com ES Modules. Se a tarefa parece pedir uma biblioteca, ela está errada: pare e pergunte ao Franklin.
- **Camadas:** dados em `js/dados/` (só objetos, sem HTML) → templates em `js/modules/templates*.js` (funções puras que devolvem HTML, todo texto passa por `escapar()`) → telas em `js/telas/` (pegam os dados, chamam os templates, injetam no `app`) → rotas em `js/main.js`.
- **CSS em camadas:** `variaveis` (único lugar com valores soltos: cores, tamanhos, tempos) → `base` → `layout` → `componentes` → `utilitarios`. Nome de classe no padrão BEM em português (`bloco__parte--variante`). Mobile first: estilo do celular primeiro, `@media (min-width: ...)` depois. Breakpoints: 576, 768, 992, 1200 px.
- **Animação:** só `transform` e `opacity`, curvas e tempos dos tokens (`--duracao-*`, `--curva-saida`), sempre com a versão de `prefers-reduced-motion`.
- **Acessibilidade:** um `h1` por tela; contraste ≥ 4,5:1 (texto escuro `--cor-sobre-destaque` sobre laranja, nunca branco); foco visível; alvo de toque ≥ 44 px (`--toque-minimo`); `alt` que diz o que a imagem mostra (ou `alt=""` se for decorativa); link externo com `target="_blank" rel="noopener"` e o aviso "(abre em nova aba)" oculto (usar `linkExterno()`).
- **Privacidade:** nada que colete dado. Sem cookie, sem formulário que envia, sem rastreador novo. `localStorage` só se for preferência do visitante e só no aparelho dele.
- **Conteúdo:** nunca mudar texto do Franklin (pregações, letras, `comoFaco`) sem ele pedir. Tarefa de design ou função **não mexe em conteúdo**.
- **Uma tarefa por PR** (ou tarefas pequenas do mesmo grupo juntas, quando o plano disser). PR pequeno é aprovado rápido pelo celular.

## Passo a passo de cada tarefa

1. `git checkout main && git pull`; criar a branch `feat/<codigo>-<nome-curto>` (ex.: `feat/d11-acentos-titulos`).
2. Fazer só o que a tarefa pede. Se achar outro problema no caminho, anotar no PR, não consertar junto.
3. Testar:
   - `python -m http.server 8080` e abrir as rotas citadas em **390 px e 1280 px** (DevTools, modo celular).
   - Console sem erro; um `h1`; sem rolagem horizontal; teclado (Tab) chega em tudo e o foco aparece.
   - Executar a sequência do README: conferir dados, gerar quando necessário, `--check`, três suítes Node e rotas com capturas. Sem navegador local, registrar a limitação e acompanhar o CI; entregar somente com a conferência aprovada no commit do PR.
4. Commit em português, Conventional Commits (`feat(...)`, `fix(...)`, `style(...)`, `docs(...)`), terminando com a linha `Feito-por: Codex`.
5. Abrir o PR com: o que mudou, rotas para conferir, o que foi testado, prints de 390 e 1280 px. **Nunca fazer merge sem o ok do Franklin.**
6. Marcar a tarefa como feita na tabela abaixo (no mesmo PR): `pendente` → `em PR #N`. Depois do merge, quem estiver trabalhando muda para `feito AAAA-MM-DD`.
7. Atualizar o `README.md` se a tarefa mudar algo que ele descreve.

## Ordem e situação

| Ordem | Tarefa | Código | Tamanho | Situação |
|---|---|---|---|---|
| 1 | ~~Palavra em ordem de data~~ | F-01 | — | cancelada: já estava certo (ver docs/08) |
| 2 | Pular para o topo sem rolagem animada | F-03 | pequeno | feito 2026-10-24 (Claude) |
| 3 | Singles acessíveis na Jornada dos Salmos | F-09 | pequeno | feito 2026-10-24 (Claude) |
| 4 | PNG pesada para WebP | D-07 | pequeno | feito 2026-10-24 (Claude): 330 KB → 35 KB; a PNG ficou no repositório |
| 5 | Véu atrás dos números da home | D-01 | pequeno | feito 2026-10-24 (Claude): véu mais forte + caixa própria nos números |
| 6 | Atalhos da bio em grade uniforme | D-02 | médio | feito 2026-10-24 (Claude): ficou com 2 colunas no celular (1 coluna deixava a home longa demais) |
| 7 | Ícone do tema nas novidades sem capa | D-03 | pequeno | feito 2026-10-24 (Claude) |
| 8 | Cartões Tecnologia e Palavra da home | D-04 | pequeno | feito 2026-10-24 (Claude): opção A, "Último: ..." nos três cartões |
| 9 | Página da novidade: voltar, tempo de leitura, anterior/próxima | D-06 | médio | feito 2026-10-24 (Claude) |
| 10 | "Outras pregações" do mesmo livro primeiro | F-02 | pequeno | feito 2026-10-24 (Claude) |
| 11 | Índice no topo da página Música | D-05 | médio | feito 2026-10-24 (Claude) |
| 12 | Script que confere os dados | F-07 | médio | feito 2026-10-24 (Claude): `ferramentas/conferir-dados.mjs` |
| 13 | Script que testa as rotas | F-08 | médio | feito 2026-10-24 (Claude): `ferramentas/testar-rotas.mjs` + GitHub Actions |
| 14 | Botão Compartilhar | F-04 | médio | feito 2026-10-24 (Claude) |
| 15 | Valores soltos viram tokens | D-09 | pequeno | feito 2026-10-24 (Claude) |
| 16 | Rodapé com Sobre e compromisso | D-10 | pequeno | feito 2026-10-24 (Claude) |
| 17 | **Acentos dos títulos grandes e sobretítulo encostando na faixa** | D-11 | pequeno | feito 2026-10-27 (Claude) dentro da fase 1 do plano visual (`docs/11`, V-02 e V-03) |
| 18 | Ícones SVG no lugar dos emojis | D-08 | médio | feito 2026-10-27 (Claude) na fase 5 do plano visual (`docs/11`, V-13): ícones Lucide em `imagens/icones/sprite.svg` |
| 19 | Busca no site | F-05 | grande | feito 2026-11-16; revisão do Claude e merge do PR [#39](https://github.com/nilknarfsam/site-samfieldsoak/pull/39), commit 35c0f2e |
| 20 | Páginas de compartilhamento e sitemap gerados | F-06 | grande | feito 2026-11-16; merge do PR [#40](https://github.com/nilknarfsam/site-samfieldsoak/pull/40), commit 6b608a1 |
| 21 | Player individual do Suno com reprodução exclusiva (piloto Álbum 7 + Salmo 73 na home) | F-10 | médio | piloto integrado no PR [#30](https://github.com/nilknarfsam/site-samfieldsoak/pull/30), merge confirmado em 06/11/2026; aceite real da integração continua separado |
| 22 | IA sem lábia: mais recentes no topo, inclusive após filtros | F-11 | pequeno | feito 2026-11-12; revisão do Claude e merge do PR [#32](https://github.com/nilknarfsam/site-samfieldsoak/pull/32) pelo Franklin |
| 23 | Conferência robusta de estrutura, campos IA e destinos internos | F-12 | médio | feito 2026-11-12; revisão do Claude e merge do PR [#33](https://github.com/nilknarfsam/site-samfieldsoak/pull/33) pelo Franklin |
| 24 | Datas da análise e das fontes identificadas na IA sem lábia | D-12 | pequeno | feito 2026-11-12; revisão do Claude e merge do PR [#34](https://github.com/nilknarfsam/site-samfieldsoak/pull/34) pelo Franklin |
| 25 | Preservar filtros da IA sem lábia ao voltar do artigo | F-13 | pequeno | feito no PR [#35](https://github.com/nilknarfsam/site-samfieldsoak/pull/35), merge em 12/11/2026; correção do teste em PR [#36](https://github.com/nilknarfsam/site-samfieldsoak/pull/36) |
| 26 | Índice de seções e tempo de leitura na IA sem lábia | D-13 | médio | feito 2026-11-16; revisão do Claude e merge do PR [#37](https://github.com/nilknarfsam/site-samfieldsoak/pull/37) pelo Franklin |
| 27 | Apresentação e categorias da IA sem lábia | D-14 | pequeno/médio | feito 2026-11-16; revisão do Claude e merge do PR [#38](https://github.com/nilknarfsam/site-samfieldsoak/pull/38) pelo Franklin |
| 28 | Primeiras versões com player próprio (piloto Trono de Fogo) | — | grande | feito 2026-11-21; merge do PR [#45](https://github.com/nilknarfsam/site-samfieldsoak/pull/45) pelo Franklin |
| 29 | Métricas de escuta, Minha playlist, abas da Música e faixa da semana | — | grande | feito 2026-11-21; merge do PR [#46](https://github.com/nilknarfsam/site-samfieldsoak/pull/46) pelo Franklin |
| 30 | Página Ouvir e tela "Tocando agora" | — | grande | feito 2026-11-21; merge do PR [#48](https://github.com/nilknarfsam/site-samfieldsoak/pull/48) pelo Franklin |
| 31 | Letra sincronizada na tela "Tocando agora" (piloto Trono de Fogo) | — | médio | feito em 23/11/2026 (#49) |
| 32 | Pacote de manutenção (aviso de escopo, rotaNovidade na busca, anúncio da busca, filtros vazios) | — | pequeno/médio | feito em 03/12/2026 (#53) |
| 33 | Layout da página Sentinela | — | pequeno | feito em 02/12/2026 [#51](https://github.com/nilknarfsam/site-samfieldsoak/pull/51) |
| 34 | Revelar seções ao rolar | — | pequeno | feito em 03/12/2026 (#54) |
| 35 | Transição da capa de álbum | — | médio | feito em 04/12/2026 (#55) |
| 36 | Home mais viva | — | médio | feito em 09/12/2026 (#56) |
| 37 | Hierarquia visual da home | — | pequeno | feito em 24/12/2026 [#57](https://github.com/nilknarfsam/site-samfieldsoak/pull/57) |
| 38 | Leitura dos artigos | — | médio | feito em 24/12/2026 [#59](https://github.com/nilknarfsam/site-samfieldsoak/pull/59) |
| 39 | Carregamento elegante | — | médio | em PR [#60](https://github.com/nilknarfsam/site-samfieldsoak/pull/60) |
| 40 | Instalar no celular | — | grande | pendente, ícones sujeitos à aprovação |
| 41 | Página Projetos | — | médio | pendente, texto sujeito à aprovação |
| 42 | Desempenho | — | médio | pendente |

As tarefas iniciais e fases visuais foram incorporadas nas rodadas anteriores. A tabela acima representa a situação atual; os itens e auditorias abaixo preservam a especificação e o histórico. Uma tarefa por PR, com escopo aprovado antes de alterar Produto.

Atenção: os números das tarefas mudaram em 24/10/2026. A antiga T-17 (ícones) agora é a 18, a T-18 (busca) é a 19 e a T-19 (páginas geradas) é a 20. Os títulos das seções abaixo seguem a numeração nova.

---

## Tarefas

### T-01 · ~~Palavra em ordem de data~~ (F-01)

Cancelada em 24/10/2026: `js/dados/reflexoes.js` já ordena a lista pela data. Nada a fazer.

### T-02 · Pular para o topo sem rolagem animada (F-03)

- **Arquivo:** `js/modules/roteador.js`.
- **Lógica:** trocar `window.scrollTo(0, 0)` por `window.scrollTo({ top: 0, behavior: 'instant' })`. Manter o `scroll-behavior: smooth` do `css/base.css` (ele serve para as âncoras). As âncoras (`#/musica/como-eu-faco`) continuam rolando até a seção.
- **Pronto quando:** de `#/musica` rolada até o fim, clicar em "Palavra" no menu abre a Palavra já no topo, sem animação de rolagem.

### T-03 · Singles acessíveis na Jornada dos Salmos (F-09)

- **Arquivo:** `js/modules/templates-musica.js` (`jornadaSalmos`).
- **Lógica:** no `<span class="jornada__trecho jornada__trecho--single">`, acrescentar `role="img"` e `aria-label="${rotulo}"` (o rótulo já está escapado na variável). Manter o `title`.
- **Pronto quando:** no leitor de tela (ou no painel de acessibilidade do DevTools), cada trecho de single é anunciado com nome e salmo.

### T-04 · PNG pesada para WebP (D-07)

- **Arquivos:** `imagens/ia/instagram-claude-parceria/card-08.png`, `js/dados/ferramentas.js`.
- **Lógica:** gerar `card-08.webp` (qualidade ~82, mesmo tamanho 1080×1350), trocar o caminho no dado. **Não apagar a PNG** (regra do projeto: nunca apagar arquivo); avisar no PR que ela pode ser apagada se o Franklin quiser.
- **Pronto quando:** `#/ia-sem-labia/instagram-claude-parceria` mostra o card 8 normalmente, carregando o `.webp`.

### T-05 · Véu atrás dos números da home (D-01)

- **Arquivos:** `css/componentes.css` (bloco `.home-topo`), `css/variaveis.css`.
- **Lógica:** em `.home-topo__conteudo` (ou num `::before` do `.home-topo`), aplicar um degradê radial escuro centralizado atrás do texto, usando `--cor-veu` (criar um token novo, ex.: `--cor-veu-forte: rgba(18, 18, 18, 0.8)`, se precisar). O mosaico continua visível nas bordas. Sem mexer no HTML.
- **Pronto quando:** em 1280 px e 390 px, nome, frase, papéis e números se leem sem nenhum título de capa aparecendo por trás das letras. Medir o contraste do texto suave (`#B3B3B3`) sobre a parte mais clara do fundo: ≥ 4,5:1.

### T-06 · Atalhos da bio em grade uniforme (D-02)

- **Arquivos:** `css/componentes.css` (`.bio-lista`, `.bio-lista--compacta`, `.botao-bio`), `js/dados/links.js`.
- **Lógica:**
  - Grade: 1 coluna no celular, 2 colunas a partir de 576 px, 4 a partir de 992 px; todos os botões com a mesma altura mínima (`align-items: stretch`).
  - O botão com `destaque: true` vai para o começo (ordem do array em `links.js`) e ocupa a linha inteira (`grid-column: 1 / -1`).
  - Rótulo do guia mais curto: `rotulo: 'Guia: IA no Instagram'`, `dica: 'As verdades que ninguém conta'`. (É texto de botão, não conteúdo do Franklin; está liberado.)
- **Pronto quando:** em 390, 768 e 1280 px não sobra buraco no fim da grade e nenhum botão quebra em mais de 2 linhas.

### T-07 · Ícone do tema nas novidades sem capa (D-03)

- **Arquivos:** `js/modules/templates.js` (`cartaoNovidade`), `js/modules/templates-novidades.js` (`cartaoNovidadeLista`), `js/dados/novidades.js` (mapa de ícones), `css/componentes.css`.
- **Lógica:** criar em `novidades.js` um `iconesTema = { tecnologia: '⚡', musica: '♪', palavra: '✝', site: '★' }` (ou SVG, se a T-18 já tiver sido feita). Quando não houver `carrossel.capa`, renderizar `<span class="novidade-item__capa novidade-item__capa--icone" aria-hidden="true">ícone</span>` no mesmo tamanho da imagem, fundo `--cor-superficie-alta`, ícone centralizado.
- **Pronto quando:** na home e em `#/novidades`, todos os cartões têm o quadrinho à esquerda alinhado.

### T-08 · Cartões Tecnologia e Palavra da home (D-04)

- **Arquivos:** `js/telas/inicio.js` (`frentes`), `css/componentes.css` (`.frente__simbolo`).
- **Lógica (escolher a opção A; a B só com ok do Franklin):**
  - A) Reduzir `.frente__simbolo` para a altura das capas do cartão Música e mostrar embaixo do título uma linha "Último: <título>" (Tecnologia: novidade mais nova com tema `tecnologia`; Palavra: primeira de `reflexoes`, que já vem ordenada pela data), escapada.
  - B) Trocar o quadro por miniaturas reais.
- **Pronto quando:** os três cartões têm a mesma altura em 1280 px e nenhum tem um quadro vazio.

### T-09 · Página da novidade: voltar, tempo de leitura, anterior/próxima (D-06)

- **Arquivos:** `js/modules/templates-novidades.js` (`detalheNovidade`), `js/telas/novidades-detalhe.js`, `js/dados/novidades.js`.
- **Lógica:**
  - Começar com `<a class="voltar" href="#/novidades">← Novidades</a>`, igual a `detalheFerramenta`.
  - Tempo de leitura: somar as palavras dos itens de texto de `paragrafos` (ignorar objetos de imagem), dividir por 200, arredondar para cima, mínimo 1. Mostrar no sobretítulo: "· 6 min de leitura". Só para novidade com `paragrafos`.
  - No fim, antes de "Ver todas": links "← Anterior" e "Próxima →" usando a ordem de `novidades` (já ordenada). A "anterior" é a mais antiga. Usar `rotaNovidade()` (algumas novidades apontam para outra página com `rota`).
- **Pronto quando:** `#/novidades/prompt-motion` mostra o voltar, o tempo de leitura e o link para a novidade mais antiga; a mais nova não mostra "Próxima".

### T-10 · "Outras pregações" do mesmo livro primeiro (F-02)

- **Arquivo:** `js/modules/templates-palavra.js` (`detalheReflexao`).
- **Lógica:** `outras` = primeiro as do mesmo `livro` (sem a atual), depois as demais, ainda na ordem de data; cortar em 3.
- **Pronto quando:** em `#/palavra/quem-me-livrara` (Romanos) as outras de Romanos aparecem primeiro.

### T-11 · Índice no topo da página Música (D-05)

- **Arquivos:** `html/musica.html`, `js/main.js` (`ancoras` da rota `musica`), `css/componentes.css`.
- **Lógica:**
  - Dar `id` às seções que ainda não têm (`jornada`, `discografia`, `singles`; `como-eu-faco` e `primeiras-versoes` já existem). Ids em português, sem acento.
  - Logo depois do `header`, um `<nav class="indice" aria-label="Nesta página">` com links `#/musica/<id>` em formato de chip (reaproveitar o visual de `.chip span`), rolando na horizontal no celular.
  - Acrescentar os novos ids em `ancoras: [...]` da rota `musica` em `js/main.js` (sem isso o roteador acha que é um slug de álbum e mostra "não encontrado").
  - Cuidado: nenhum id pode ser igual a um slug de álbum.
- **Pronto quando:** cada chip leva à seção certa, o foco vai para a seção, e F5 em `#/musica/discografia` abre já na discografia.

### T-12 · Script que confere os dados (F-07)

- **Arquivo novo:** `ferramentas/conferir-dados.mjs` (Node 18+, sem dependência, roda da raiz: `node ferramentas/conferir-dados.mjs`).
- **Lógica:** importar os módulos de `js/dados/` (eles são ES Modules puros, funcionam no Node) e conferir, imprimindo uma linha por erro e saindo com código 1 se houver erro:
  - slugs únicos e no formato `^[a-z0-9-]+$` em `novidades`, `ferramentas`, `reflexoes`, `albuns`;
  - datas no formato `AAAA-MM-DD` e válidas;
  - novidade: `tema` existe em `temasNovidade`; `titulo` e `resumo` preenchidos; tem `rota` ou `paragrafos`; tema `tecnologia` tem `fontes` e `conferidoEm`; nenhuma nova com `carrossel` (só a `claude-code-outubro-2026` pode);
  - todo caminho de imagem citado nos dados existe no disco (capas de álbum: conferir `-480.webp` e `-960.webp`);
  - toda URL externa começa com `https://`;
  - nenhum texto de dado contém `<` seguido de letra (HTML dentro de dado é proibido).
- Documentar o comando no `README.md` e no `docs/07-novidades.md` (passo 5).
- **Pronto quando:** roda sem erro no `main` de hoje, e acusa erro se você duplicar um slug de teste (desfazer depois).

### T-13 · Script que testa as rotas (F-08)

- **Arquivo novo:** `ferramentas/testar-rotas.mjs`. Usa Playwright (`npx playwright` ou instalado globalmente; **não** acrescentar `package.json` só para isso sem ok do Franklin — se precisar, perguntar).
- **Lógica:** com o servidor rodando em `http://127.0.0.1:8080`, para cada largura (390 e 1280) e para cada rota (as fixas + todos os slugs lidos de `js/dados/`): abrir, esperar ~800 ms e conferir: exatamente um `h1`; `scrollWidth <= innerWidth`; nenhuma `img` sem `alt`; nenhum `pageerror`; nenhuma requisição local que falhou (ignorar `gc.zgo.at` e `open.spotify.com`). Salvar capturas em `ferramentas/capturas/` (pôr essa pasta no `.gitignore`).
- Modelo de partida (o mesmo usado na auditoria):

```js
import { chromium } from 'playwright';
const rotas = ['inicio', 'novidades', 'ia-sem-labia', 'musica', 'palavra', 'sobre', 'novidades/nao-existe'];
const navegador = await chromium.launch();
let falhas = 0;
for (const largura of [390, 1280]) {
  const pagina = await navegador.newPage({ viewport: { width: largura, height: 900 } });
  const erros = [];
  pagina.on('pageerror', (e) => erros.push(e.message));
  for (const rota of rotas) {
    await pagina.goto(`http://127.0.0.1:8080/#/${rota}`);
    await pagina.waitForTimeout(800);
    const r = await pagina.evaluate(() => ({
      h1: document.querySelectorAll('h1').length,
      rolagemLateral: document.documentElement.scrollWidth > innerWidth,
      semAlt: document.querySelectorAll('img:not([alt])').length,
    }));
    if (r.h1 !== 1 || r.rolagemLateral || r.semAlt) { falhas++; console.log('FALHA', largura, rota, r); }
  }
  if (erros.length) { falhas++; console.log('ERROS', largura, erros); }
}
await navegador.close();
process.exit(falhas ? 1 : 0);
```

- **Pronto quando:** passa no `main` de hoje e falha se você colocar um segundo `h1` de teste.

### T-14 · Botão Compartilhar (F-04)

- **Arquivos novos/alterados:** `js/modules/compartilhar.js` (novo), templates de detalhe (`detalheNovidade`, `detalheReflexao`, `detalheFerramenta`, `detalheAlbum`), `js/telas/*-detalhe.js`, `css/componentes.css`.
- **Lógica:**
  - Template devolve `<button class="botao botao--contorno" type="button" data-acao="compartilhar">Compartilhar</button>` perto do título.
  - Em `compartilhar.js`, uma função `registrarCompartilhar(app)` chamada **uma vez** no `js/main.js` (delegação de evento, igual a `registrarEventosIaLista`): no clique, se existir `navigator.share`, chamar com `{ title: document.title, url: location.href }`; se não, `navigator.clipboard.writeText(location.href)` e trocar o texto do botão para "Link copiado" por 2 s (com `aria-live="polite"` num `span`).
  - Ignorar o erro `AbortError` (pessoa cancelou).
  - Não usar SDK de rede social nenhuma (regra de privacidade).
- **Pronto quando:** no celular abre a folha de compartilhar do sistema; no computador copia o link e avisa.

### T-15 · Valores soltos viram tokens (D-09)

- **Arquivos:** `css/variaveis.css`, `css/componentes.css`, `css/layout.css`.
- **Lógica:** criar tokens (ex.: `--altura-botao-bio: 64px`, `--retrato: 96px`, `--miniatura-novidade: 56px`, `--miniatura-novidade-md: 108px`, `--borda-destaque: 3px`, `--borda-destaque-forte: 4px`, `--cor-topo: rgba(18, 18, 18, 0.92)`, `--altura-topo: 64px`) e trocar os valores pelos tokens. Usar `--altura-topo` também no `inset` do `.menu__lista`. **Nada pode mudar visualmente**: comparar prints antes/depois.
- **Pronto quando:** `grep -nE '[0-9]+px|#[0-9a-fA-F]{3,6}|rgba\(' css/componentes.css css/layout.css` só mostra o que for 1px/2px de borda ou `@media`.

### T-16 · Rodapé com Sobre e compromisso (D-10)

- **Arquivos:** `index.html` (rodapé), `css/layout.css`.
- **Lógica:** acrescentar um link interno `<a href="#/sobre">Sobre e compromisso</a>` antes das redes e trocar o texto para "Franklin Carvalho · @samfieldsoak · Manaus/AM. Sem patrocínio, sem coleta de dados." Não acrescentar e-mail, telefone ou endereço.
- **Pronto quando:** o rodapé leva à página Sobre em todas as rotas.

### T-17 · Acentos dos títulos grandes e sobretítulo encostando na faixa (D-11)

- **Arquivos:** `css/variaveis.css` (`--altura-linha-titulo`), `css/base.css` (`h1, h2, h3`), `css/componentes.css` (`.titulo-faixa`, `.sobretitulo`).
- **O problema (visto em 24/10/2026):**
  - Nos títulos em Oswald caixa alta, com `--altura-linha-titulo: 1.05`, o acento de uma linha (Ã, Õ, Á: "ANIMAÇÕES", "TRÁS") encosta na linha de cima quando o título quebra em várias linhas. Ver `#/novidades/prompt-motion` em 390 px.
  - Nas listas (`#/novidades`, `#/palavra`, `#/ia-sem-labia`, `#/musica`), o sobretítulo ("O QUE ENTROU NO SITE") fica quase colado na faixa laranja do `h1` logo abaixo.
- **Lógica:** subir `--altura-linha-titulo` aos poucos (1.1, depois 1.15) e conferir as telas; se o espaço ficar grande demais nos títulos de uma linha, usar `padding-top` pequeno só no `.titulo-faixa__marca`. Para o sobretítulo, aumentar a margem de baixo do `.sobretitulo` quando ele vem antes de `.titulo-faixa` (`.sobretitulo + .titulo-faixa { margin-top: var(--esp-2); }`). Só CSS e tokens; não mexer em texto nem em HTML.
- **Pronto quando:** em 390 px e 1280 px, nenhum acento toca a linha de cima em `#/novidades/prompt-motion`, `#/novidades/claude-code-outubro-2026` e `#/ia-sem-labia/verdades-ia-instagram`, e o sobretítulo tem respiro visível acima da faixa. `node ferramentas/testar-rotas.mjs --capturas` passa; anexar no PR as capturas de antes e depois.

### T-18 · Ícones SVG no lugar dos emojis (D-08)

- **Antes de fazer:** mostrar ao Franklin 2 opções de estilo (traço fino / preenchido) com uma captura. Só seguir com o ok.
- **Lógica:** ícones SVG próprios ou de um conjunto com licença livre (ex.: Lucide, ISC; **baixar** os SVG para `imagens/icones/`, não usar CDN). Usar `currentColor` para herdar a cor. Em `links.js` (botões da bio) e em `iconesTema` de `js/dados/novidades.js` (miniaturas das novidades sem capa), trocar `icone: '⚡'` por `icone: 'raio'`, e o template `botaoBio` monta `<svg ...><use href="imagens/icones/sprite.svg#raio"/></svg>` com `aria-hidden="true"`.
- **Pronto quando:** os ícones são iguais em Android, iPhone e Windows, e na mesma cor.

### T-19 · Busca no site (F-05)

- **Plano aprovado em 16/11/2026:** Franklin autorizou o escopo apresentado após o merge #38 (e03570b): Buscar no menu, busca local nos metadados das quatro seções, normalização, rótulos e deduplicação. Um PR de Produto, revisão do Claude e merge pelo Franklin.
- **Implementação:** índice calculado em memória por rota; destinos canônicos entram antes das chamadas de Novidades. A chamada acrescenta termos ao destino, preservando título/resumo canônicos. Combinar palavras, priorizar correspondência no título e desempatar alfabeticamente. Metadados incluem títulos/referências das faixas; não incluem letras, corpo de artigos, singles ou primeiras versões sem páginas próprias.
- **Interface:** página #/busca, label visível, input de busca, resultados ao digitar, botão Buscar, Limpar busca e contagem acessível. Campo vazio mostra orientação; zero resultados mostra ajuda. Limpar retorna foco ao campo; reabrir a tela começa vazio. Sem query string, histórico de consultas, armazenamento, rede ou contador ao digitar. Menu em painel até 991px para acomodar o novo link; conferir 768/992px além de 390/1280px.
- **Arquivos:** html/busca.html, js/telas/busca.js, js/modules/busca.js, templates-busca.js, main.js, index.html, CSS, testes e documentação.
- **Testes:** sete casos Node do índice/escape integrados ao CI; suíte de 39 rotas, consultas Salmo 73/Claude/graça, ausência de resultado, deduplicação, Enter/Tab/Limpar, navegação e retorno, URL/histórico/storage e ausência de novas requisições ao digitar. Capturas de resultados e menu.
- **Lógica sugerida:** rota nova `#/busca` (view `html/busca.html`, tela `js/telas/busca.js`), um `<input type="search">` com `<label>`, filtrando em memória (sem servidor) títulos, resumos, referências e temas de `novidades`, `ferramentas`, `reflexoes` e `albuns`. Comparar sem acento e sem maiúscula (`normalize('NFD').replace(/\p{Diacritic}/gu, '')`). Resultado em lista com o rótulo da seção. Contagem em `role="status"`. Link "Buscar" no menu. Não guardar o que a pessoa digitou (nem em `localStorage`), e não enviar para o contador.
- **Pronto quando:** buscar "salmo 73", "claude" e "graça" traz os resultados certos.

### T-20 · Páginas de compartilhamento e sitemap gerados (F-06)

- **Plano aprovado:** Franklin aprovou o escopo e os seis pontos técnicos em 16/11/2026; depois autorizou implementar com Pillow, capas centralizadas sem corte, escape HTML, Twitter Card/og:url e fallback com título/resumo/link. Pediu também revisão completa da documentação operacional e README.
- **Arquivos:** catálogo em paginas-publicas.js, compartilhar.js, gerador Node, auxiliar Pillow, biblioteca/testes, HTMLs em p/, JPGs e manifesto, sitemap, CI e documentos.
- **Contrato:** `/p/<secao>/<slug>/` permanente; catálogo de 29 detalhes iniciais, sem duplicar chamadas ou inventar páginas de singles. `location.replace()` abre `/#/...` sem degrau extra no Voltar. Passagem sem GoatCounter; destino mantém contagem normal. HTML contém texto escapado, canonical, og:url e Twitter Card; Abrir página funciona como alternativa.
- **Imagens:** Pillow local, JPEG 1200 × 630, <300.000 bytes, capa inteira centralizada sobre fundo escuro. Sem capa, imagem padrão. Imagens prontas versionadas; sem dependência npm nova. CI confere dimensões/peso e assinaturas de fonte/saídas; não processa pixels.
- **Publicação:** gerador obrigatório em docs/12 e AGENTS; saídas p/ e sitemap permitidas em Conteúdo apenas se corresponderem ao gerador. `--check` somente lê e falha com arquivos ausentes/desatualizados. Sitemap lista raiz e URLs permanentes, sem hash ou data inventada.
- **Pronto quando:** conferir dados, testes Node, regressões de rotas, quatro passagens com/sem JS em 390/1280px, voltar/contador/compartilhar/copiar, imagens e capturas. Revisão do Claude e merge pelo Franklin. Prévia real no WhatsApp somente depois do deploy.
- **Referência:** docs/14-compartilhamento-e-paginas-permanentes.md. Nenhuma afirmação de indexação ou aparência de aplicativo externo baseada apenas no CI.

---

### T-21 · Player individual do Suno e reprodução exclusiva (F-10)

- **Plano aprovado:** Franklin autorizou em 06/11/2026 após confirmar o player por música no teste HTTPS. Especificação e mapa das 12 gravações: `docs/13-player-suno-por-faixa.md`.
- **Arquivos:** `js/dados/albuns.js`, `js/modules/player.js`, `js/modules/roteador.js`, `js/modules/templates-musica.js`, `js/telas/inicio.js`, `js/telas/musica-detalhe.js`, `css/variaveis.css`, `css/componentes.css`, as duas ferramentas de conferência, README e documentação.
- **Lógica:** só criar iframe após clique por música. Um único player gerenciado (Suno ou Spotify) aberto; abrir outro remove o anterior e restaura a fachada. Encerrar ao trocar de página. Destaque do Salmo 73 aponta para o mesmo cadastro do Álbum 7. Letras, títulos e ordem preservados.
- **Pronto quando:** dados aprovados; home e 12 faixas sem iframe inicial; troca primeira/última e Suno/Spotify sem sobreposição; letra independente; encerrar/foco e navegação funcionando em 390/1280px. Testes automatizados com embeds simulados; reprodução real em HTTPS confirmada por Franklin depois do merge. Revisão do Claude e merge só por Franklin.
- **Depois:** mapear 15 IDs de Trono de Fogo e aprovar expansão às primeiras versões; não incluir gravações presumidas neste PR. Não apagar a página de teste.
- **Mudança de rumo (Fase 1, aprovada por Franklin em 07/11 e executada em 21/11/2026):** álbuns oficiais se ouvem só pelo Spotify. Saíram os 12 `sunoId` do Álbum 7, o `destaqueSuno` da home e o link "Também no Suno" dos três álbuns oficiais que o tinham. O código do player (`player.js`, fachada e exclusividade) continua para ser reaproveitado no player próprio das primeiras versões, com áudio no Cloudflare R2. Detalhes em `docs/13`.

---

## Quando acabar uma rodada

- Conferir a tabela "Ordem e situação" atualizada.
- Acrescentar uma linha em `docs/registro-de-publicacoes.md` por PR aprovado (seção "Site").
- Se surgir melhoria nova, acrescentar como T-21, T-22... com o mesmo formato (arquivos, lógica, pronto quando), e o código correspondente em `docs/08` (ou numa auditoria nova `docs/08-auditoria-AAAA-MM-DD.md`).


### T-22 · IA sem lábia: mais recentes no topo (F-11)

- **Plano aprovado:** Franklin autorizou em 12/11/2026 seguir a primeira melhoria da revisão de 11/11. Esta tarefa vem antes das pendências maiores T-19/T-20 por sua escolha. Evidência: `docs/08-auditoria-2026-11-12.md`.
- **Arquivos:** `js/telas/ia-lista.js`, `ferramentas/testar-rotas.mjs`, README, esta tabela e registro.
- **Lógica:** ordenar cópias dos itens pela data `analisadoEm`, decrescente; no mesmo dia, o último cadastro vem primeiro, como em Novidades. Filtrar essa lista ordenada por categoria e status. Não usar `conferidoEm` para promover artigo antigo; não alterar a ordem original de `ferramentas` nem seus objetos. Publicações continuam sendo acrescentadas ao fim do cadastro.
- **Pronto quando:** recentes no topo na lista inicial, em todas as combinações de filtros disponíveis e ao voltar a Todas; nenhum artigo perdido/duplicado, contagem correta. Conferir em 390/1280 px; dados e rotas aprovados; links e detalhes preservados.
- **Fora do escopo:** datas nos cards, novos filtros, categorias, busca, índice de leitura, persistência dos filtros ao navegar e reforço do validador. Cada melhoria aprovada terá sua própria tarefa/PR. Revisão do Claude e merge pelo Franklin.


### T-23 · Fortalecer a validação dos dados (F-12)

- **Plano aprovado:** próxima tarefa da revisão de 11/11, autorizada pelo Franklin em 12/11 após o merge da T-22. O recado do Claude de 12/11 aprovou a T-22 e deixou a mensagem de lista vazia como melhoria futura, fora deste PR.
- **Arquivos:** `ferramentas/conferir-dados.mjs`, `ferramentas/testar-validacao-dados.mjs`, `.github/workflows/conferir.yml`, README, auditoria e registro.
- **Lógica:** identificar buracos, null/undefined e tipo incorreto de entrada antes dos percursos. Validar título/nome, resumo, categoria, fontes/links e data de conferência em IA sem lábia. Aceitar Links oficiais como fonte dos cadastros antigos. Verificar se destinos internos cadastrados existem entre seções, âncoras e detalhes; não inventar páginas de singles que o roteador não atende. Erro de importação deve informar o arquivo e sair com código 1.
- **Pronto quando:** cadastro atual aprovado; exemplos inválidos isolados falham com código 1 e diagnóstico, sem falso verde; exemplos válidos de formatos antigos e âncoras continuam aceitos. Suíte negativa integrada ao CI; dados e 38 rotas em 390/1280px aprovados. Nenhuma alteração de conteúdo ou de interface.
- **Escopo:** validação do cadastro e regressões. Não auditar disponibilidade de todos os sites externos, migrar arquitetura ou implementar o aviso de filtros vazios nesta tarefa. Revisão do Claude e merge pelo Franklin.


### T-24 · Datas da análise e das fontes identificadas (D-12)

- **Plano aprovado:** próxima melhoria da revisão de 11/11, autorizada pelo Franklin em 12/11 após o merge da T-23. Datas cadastradas preservadas; não é uma nova pesquisa das fontes.
- **Arquivos:** `js/modules/templates.js`, `ferramentas/testar-rotas.mjs`, README, auditoria, plano e registro. Reutilizar os estilos existentes; nenhum CSS novo necessário.
- **Lógica:** nos cards, mostrar “Análise: DD/MM/AAAA” e “Fontes conferidas em DD/MM/AAAA”, com elementos `time` e `datetime` ISO. No detalhe, identificar a data antes sem rótulo e mostrar a conferência das fontes no cabeçalho, inclusive sem custos. Se a data de conferência não estiver cadastrada, omitir essa linha. Não inventar publicação/atualização, alterar os dados ou promover artigos antigos na ordem da lista.
- **Pronto quando:** ambas as datas correspondem a seus próprios campos; rótulos acessíveis ao leitor de tela; cards alinhados e legíveis em 390px/1280px; conferir detalhes antigos/novos e relacionados. Templates testados com datas diferentes e conferência ausente; dados, regressões e rotas aprovados.
- **Fora do escopo:** filtros persistentes, categorias, busca e ajustes de manutenção sugeridos pelo Claude na T-23. Revisão do Claude e merge pelo Franklin.


### T-25 · Preservar os filtros ao voltar do artigo (F-13)

- **Plano aprovado:** sequência da revisão de 11/11, autorizada pelo Franklin em 12/11 após o merge da T-24. Evidência e escopo em `docs/08-auditoria-2026-11-12.md`.
- **Arquivos:** `js/telas/ia-lista.js`, `ferramentas/testar-rotas.mjs`, README, auditoria, plano e registro. Não é necessário alterar o roteador.
- **Lógica:** guardar categoria/status somente na memória do módulo, enquanto a página estiver aberta na aba. Restaurar seleções válidas antes de filtrar ao reconstruir a lista. Usar Todas como reserva se uma opção não existir mais. Voltar pelo navegador, pelo link da seção ou circular por outra seção preserva a seleção; Todas limpa cada grupo. Recarregar ou abrir outra aba começa em Todas. Sem localStorage, cookies, servidor ou parâmetros novos na URL.
- **Pronto quando:** filtros, contagem e ordem preservados nos dois retornos e ao trocar de seção; limpeza e recarga previsíveis; dados, 31 regressões e rotas em 390/1280px aprovados. Capturas do retorno filtrado para revisão.
- **Fora do escopo:** persistência entre recargas/abas, mudança de Novidades, recuperação da posição de rolagem, mensagem de lista vazia e outras observações de manutenção. Uma tarefa por PR; revisão do Claude e merge pelo Franklin.

### Correção dos testes da T-25 · revisão do Claude em 12/11

- Corrigir somente a conferência: remover a espera por decodificação de todas as imagens nos desvios entre seções (as lazy fora da tela podem nunca carregar).
- Desconsiderar apenas `net::ERR_ABORTED` de requisições associadas às navegações controladas do teste, inclusive eventos atrasados. Manter erros de JavaScript, HTTP 404 e outras falhas de rede.
- Validar os dados, as 31 regressões e todas as rotas em 390/1280px; PR separado, revisão do Claude e merge pelo Franklin. Não iniciar T-26 neste PR.


### T-26 · Índice e tempo de leitura na IA sem lábia (D-13)

- **Plano aprovado:** Franklin autorizou concluir esta etapa em 16/11/2026, após confirmar o merge do PR #36. Proposta originária do Painel de Melhorias e Ideias: artigos longos sem acesso rápido às seções.
- **Arquivos:** templates.js, leitura-ia.js, ia-detalhe.js, componentes.css, testar-rotas.mjs e documentação.
- **Lógica:** índice derivado dos h2 das seções realmente renderizadas, com títulos personalizados e sem repetir selos. Botões nativos levam o foco ao h2 e rolam sem animação, com margem para o cabeçalho. Não alteram hash, histórico ou URL de Compartilhar; não exigem novo segmento no roteador. Relacionados ficam fora do índice. Tempo estimado a 200 palavras/minuto, mínimo 1 minuto, contando título, resumo e texto das seções; exclui galeria de imagens, avisos de nova aba, metadados, índice e relacionados.
- **Pronto quando:** dados e regressões aprovados; índice e tempo nas seis páginas em 390/1280px; Enter/Espaço, foco, toque mínimo, títulos visíveis, URL e histórico preservados. Capturas revisadas. Revisão independente do Claude e merge pelo Franklin.
- **Fora do escopo:** categorias/T-27, busca/T-19, compartilhamento/T-20, índices em Palavra/Novidades e reconciliação geral de registros antigos.


### T-27 · Apresentação e categorias da IA sem lábia (D-14)

- **Autorização:** Franklin pediu ler a nota do Claude e seguir, em 16/11/2026. A nota aprova T-26; merge #37 confirmado em d450518. Escolha editorial adotada nesta implementação: manter IA sem lábia, ampliar a apresentação para IA e tecnologia prática e reunir os guias de PC na categoria `windows`, rótulo “Windows e segurança”. Evita duas categorias com um artigo cada; slugs, títulos, textos, status e datas preservados.
- **Arquivos:** html/ia-lista.html, js/telas/ia-lista.js, rótulos em templates.js, somente categoria dos dois guias em ferramentas.js, validador, suíte de rotas e documentação.
- **Lógica:** mostrar status como filtro somente se houver mais de um valor no cadastro. Com um único status, exibir nota informativa com o valor, ocultar/desabilitar o fieldset e normalizar a seleção para Todas. O filtro reaparece automaticamente com diversidade, preservando o retorno na aba. Categorias continuam calculadas pelos artigos presentes.
- **Pronto quando:** categoria seleciona exatamente os dois guias, rótulos iguais na lista/detalhe, status único sem controle redundante nem exclusão de resultados. Testar também base simulada com dois status: seleção, limpeza e retorno. Conferir dados, 31 regressões e 38 rotas em 390/1280px, capturas, revisão do Claude e merge pelo Franklin.
- **Fora do escopo:** busca, sitemap, mudanças no texto dos artigos e avisos da T-26. A observação do Claude sobre subir o aviso de escopo antes do índice fica registrada abaixo para tarefa separada.

### Observações da revisão T-26 · 16/11/2026

- Claude aprovou o commit f436969; PR #37 mesclado em d450518. O recado anterior sobre img.decode/ERR_ABORTED já foi resolvido no PR #36, merge bf4b6ee, com CI aprovado; não refazer a correção.
- Planejar melhoria própria para mover o aviso de escopo dos artigos para antes do índice. Hoje ele é contado como parte do corpo; ao mover, definir explicitamente se continua na estimativa de leitura.
- Parágrafo da estimativa vazio se a inicialização falhar: observação sem bloqueio; nenhuma alteração necessária nesta tarefa.


### T-28 · Primeiras versões com player próprio (piloto Trono de Fogo)

- **Plano aprovado:** plano do Drive de 07/11/2026 (Fases 2 e 3). Franklin aprovou em 21/11/2026: página "Primeiras versões", MP3 320 kbps no Cloudflare R2, piloto Trono de Fogo. Especificação: `docs/15-primeiras-versoes-player.md`.
- **Arquivos:** `js/dados/primeiras-versoes.js`, `js/dados/letras/trono-de-fogo.js`, `js/modules/tocador.js`, `js/modules/templates-primeiras.js`, `js/telas/primeiras-versoes.js`, `html/primeiras-versoes.html`, `js/main.js`, `js/modules/roteador.js` (campo `menu`), `js/modules/player.js` (evento `player-externo`), `js/telas/musica.js`, `html/musica.html`, `css/variaveis.css`, `css/componentes.css`, `imagens/icones/sprite.svg`, as duas ferramentas de conferência, README e docs.
- **Lógica:** um `<audio preload="none">` numa barra fixa fora do `#app`, que continua entre as páginas; fila do álbum; Media Session; um som por vez com Spotify/Suno; letra por faixa (sem sincronizar ainda).
- **Pronto quando:** Trono de Fogo toca inteiro no celular e no PC, tela bloqueada funcionando, conferências ✅ em 390/1280px. Aceite do som pelo Franklin depois do merge. Revisão do Claude e merge só pelo Franklin.
- **Depois:** tempos da letra (sincronizada), `AUDIO_BASE` em `audio.samfieldsoak.com.br`, os outros 6 álbuns (só dados), métricas, playlists, painel e visual da Música.

### T-29 · Métricas de escuta, Minha playlist, abas da Música e faixa da semana

- **Plano aprovado:** Fases 4, 5 e 7 do plano do Drive de 07/11/2026; Franklin pediu em 21/11/2026 ("vamos fazer isso que falta"). Especificação: `docs/15`.
- **Arquivos:** `js/modules/contador.js` (`contarEvento`), `js/modules/tocador.js`, `js/modules/player.js`, `js/modules/playlist.js`, `js/telas/playlist.js`, `js/telas/primeiras-versoes.js`, `js/telas/inicio.js`, `js/modules/templates-primeiras.js`, `js/modules/roteador.js` (consulta `?f=`), `js/main.js`, `html/playlist.html`, `html/musica.html`, `html/primeiras-versoes.html`, `html/inicio.html`, CSS, sprite, `testar-rotas`, docs.
- **Pronto quando:** eventos anônimos sem novo rastreador; "+" guarda e tira; playlist toca, compartilha e recebe link; abas cabem em 390px; faixa da semana toca; testes ✅ em 390/1280px. Merge só pelo Franklin.

### T-30 · Página Ouvir e tela "Tocando agora"

- **Plano aprovado:** Franklin escolheu "Página Ouvir" em 21/11/2026: tirar as músicas da página Música, dar a elas uma página própria com link no topo e um player no jeito do YouTube Music, com botão de letra. Especificação: `docs/15`.
- **Arquivos:** `js/modules/tela-tocando.js` (novo), `js/modules/tocador.js` (botão que abre a tela, fila/tempo/pular exportados), `js/modules/templates-primeiras.js`, `js/telas/primeiras-versoes.js`, `js/telas/playlist.js`, `js/telas/musica.js`, `js/main.js`, `js/modules/roteador.js` (`redirecionar`), `index.html` (menu e rodapé), `html/primeiras-versoes.html` (view de `#/ouvir`), `html/playlist.html`, `html/musica.html`, `html/inicio.html`, CSS, sprite (`subir`, `descer`), as duas ferramentas de conferência, README e docs.
- **Pronto quando:** "Ouvir" no menu; Música sem as primeiras versões; links antigos redirecionam; tela cheia abre, troca de faixa, mostra a letra e fecha com Voltar; testes ✅ em 390/1280px. Merge só pelo Franklin.
- **Depois:** letra sincronizada na aba Letra (tempos do Whisper).

### T-31 · Letra sincronizada na tela "Tocando agora"

- **Plano aprovado:** Franklin escolheu "Letra sincronizada" em 22/11/2026, como próxima melhoria depois da T-30. Especificação: `docs/15`.
- **Arquivos:** `ferramentas/tempos-da-letra.py` (novo, roda só no PC), `js/dados/tempos/trono-de-fogo.js` (novo), campo `tempos` em `js/dados/primeiras-versoes.js`, `js/modules/tela-tocando.js`, `css/componentes.css`, `ferramentas/conferir-dados.mjs`, `ferramentas/testar-rotas.mjs`, docs.
- **Lógica:** o Whisper local dá o tempo de cada palavra; o script casa com a letra do Franklin (sem mudar o texto) e grava o início de cada linha. Na aba Letra, a linha atual acende (`aria-current`), a letra rola sozinha (pausa de 4 s quando a pessoa rola) e tocar numa linha pula para ela. Sem tempos, nada muda.
- **Pronto quando:** Trono de Fogo com a letra acompanhando a voz; conferência dos tempos (um por linha, em ordem, dentro da faixa); testes ✅ em 390/1280px. Aceite do sincronismo pelo Franklin ouvindo. Merge só pelo Franklin.
- **Depois:** tempos dos outros álbuns (só dados).

### T-32 · Pacote de manutenção

- **Plano aprovado:** Franklin escolheu em 22/11/2026, para depois da T-31. Itens da lista "Manutenção proposta após esta rodada" abaixo, mais a mensagem de lista vazia nos filtros da IA sem lábia. Feita pelo Claude Code em 03/12/2026 (branch `feat/t32-manutencao`), com o ok do Franklin.
- **Arquivos:** `js/modules/templates.js`, `js/modules/leitura-ia.js`, `html/ia-lista.html`, `js/telas/ia-lista.js`, `js/modules/busca.js`, `js/telas/busca.js`, `ferramentas/testar-rotas.mjs`, docs.
- **O que mudou:** o aviso de escopo dos artigos IA fica antes do índice "Nesta página" e **continua contando** na leitura estimada (decisão: é texto que a pessoa lê); a lista da IA sem lábia mostra "Nenhum artigo com esses filtros" quando a combinação não deixa nenhum card; o índice da busca usa `rotaNovidade`; os resultados da busca mudam a cada tecla, mas a contagem (`role="status"`) só é anunciada depois de 300 ms sem digitar (Buscar e Limpar anunciam na hora).
- **Fica para depois:** conferir as capturas quando o primeiro artigo com outro status fizer o filtro de status reaparecer.

## Manutenção proposta após esta rodada

Estas observações estão registradas, sem implementação nesta T-20:

- Subir o aviso de escopo dos artigos IA para antes do índice; definir se o texto continua na estimativa de leitura.
- Usar rotaNovidade no índice da busca para unificar a construção dos links.
- Avaliar pausa de aproximadamente 300 ms apenas no anúncio da contagem da busca, para evitar mensagens a cada tecla no leitor de tela.
- Conferir capturas quando o primeiro artigo com outro status fizer reaparecer o filtro.

As duas observações da revisão #39 não eram bloqueantes. A busca foi aprovada e publicada; não reabrir a tarefa como falha funcional.

### T-33 · Layout da página Sentinela

- **Arquivos** — `html/sentinela.html` e `css/componentes.css`.
- **Plano aprovado em 02/12/2026** — trazer o download e a captura principal para o topo. Mostrar os dois lado a lado no desktop e empilhados no celular. Aproximar a captura da lista de funções e alinhar as seções de privacidade e limites.
- **Pronto quando** — `#/sentinela` mantém o download oficial e as duas capturas, com um único título principal, navegação por teclado e sem rolagem horizontal em 390 px e 1280 px.

## Pacote "mais dinâmico e mais profissional" (T-34 a T-42)

- **Plano aprovado:** Franklin aprovou em 03/12/2026 o pacote proposto pelo Claude depois de olhar o site em 390 e 1280 px. Diagnóstico: na home quase tudo é a mesma caixa com borda laranja, nada reage à rolagem e as novidades da home são linhas iguais sem imagem.
- **Como trabalhamos:** fluxo de três motores. O Claude especifica e revisa; o Gemini (Antigravity) escreve o código volumoso; o Codex gera imagens. Uma tarefa por PR, testes em 390/1280 px, merge só pelo Franklin.
- **Regras do pacote:** JavaScript puro, sem biblioteca nova; só `transform` e `opacity` nas animações; `prefers-reduced-motion` respeitado (só fade ou nada); contraste ≥ 4,5:1 e foco visível; nenhum rastreador novo.

### Fase 1 · Mais dinâmico

#### T-34 · Seções que aparecem ao rolar
- **Arquivos:** `js/modules/movimento.js`, `js/modules/roteador.js`, `css/componentes.css`, docs.
- **Lógica:** um `IntersectionObserver` por tela. Só os blocos que começam **abaixo da dobra** ganham a classe de entrada; o que já está visível não pisca. Cada bloco revela uma vez. Sem suporte, com "reduzir movimento" ou em navegador automatizado (capturas do CI), nada fica escondido.
- **Pronto quando:** home, Música, Sobre, Sentinela e artigos sobem de leve ao rolar; nenhum conteúdo fica invisível sem JS, ao imprimir ou ao pular por âncora; testes ✅ em 390/1280 px.
- **Situação:** feita em 03/12/2026 (branch `feat/t34-revelar-ao-rolar`). Código pelo Gemini (Antigravity); tokens `--deslocamento-revelar` e `--duracao-revelar` movidos para `variaveis.css` e revisão pelo Claude. Achado para a T-35: trocar de página muito rápido deixa um `AbortError` da View Transition no console (já existia antes).

#### T-35 · Capa que "voa" do cartão para a página do álbum
- **Arquivos:** `js/modules/roteador.js`, templates dos cartões de álbum, `css/componentes.css`.
- **Lógica:** a View Transition de página já existe (V-12). Acrescentar `view-transition-name` só na capa clicada e na capa do álbum aberto, para a imagem fazer o caminho entre as duas. Navegador sem suporte continua com o fade.
- **Pronto quando:** abrir e voltar de um álbum anima a capa sem saltos; nada muda com "reduzir movimento".
- **Situação:** implementada em 04/12/2026. A volta para a discografia recupera a posição do cartão, e navegações mais recentes encerram transições que ainda estão em andamento.

#### T-36 · Home mais viva
- **Arquivos:** `js/telas/inicio.js`, `html/inicio.html`, `css/componentes.css`.
- **Lógica:** números do topo contam até o valor quando aparecem (o leitor de tela lê só o valor final); mosaico de capas com movimento bem lento e botão de pausa; novidades da home em cartões com imagem num carrossel horizontal com `scroll-snap`.
- **Pronto quando:** movimento pausável, sem rolagem lateral da página em 390 px, carrossel usável por teclado.
- **Situação:** implementada em 08/12/2026 (branch `feat/t36-home-mais-viva`), código escrito pelo Claude (tarefa pequena, sem delegar). Contagem em `contarAoAparecer()` (`movimento.js`); números já visíveis começam direto. Deriva das capas só em CSS (`--duracao-mosaico`, `--escala-mosaico`), pausa salva em `localStorage` (`samfieldsoak-mosaico-pausado`) e parada em navegador automatizado. Cartões de novidade com imagem 16:10: capa do carrossel, senão a capa do álbum da rota `#/musica/...`, senão o ícone do tema. Em 1280 px os três cabem lado a lado; no celular o carrossel rola e o cartão focado pelo Tab entra inteiro. Testes ✅ em 390/1280 px.

### Fase 2 · Mais profissional

#### T-37 · Hierarquia visual da home
- Um destaque forte (último lançamento); demais blocos em superfícies mais limpas, laranja só como acento; fundo das seções alternado para dar ritmo. Tokens só em `css/variaveis.css`.

#### T-38 · Leitura dos artigos
- **Situação:** feita em 24/12/2026 no PR [#59](https://github.com/nilknarfsam/site-samfieldsoak/pull/59). O botão Link copia um endereço de seção com `?secao=`. Compartilhar mantém a página permanente do artigo.
- Barra fina de progresso de leitura no topo, medida de texto confortável e botão para copiar o link de cada seção (Novidades, IA sem lábia, Palavra). O link copiado não altera o hash usado pelo roteador.

#### T-39 · Carregamento elegante
- Esqueleto enquanto a view carrega (só quando demorar mais de ~150 ms) e tela de erro amigável com "Tentar de novo".

### Fase 3 · Cara de app

#### T-40 · Instalar no celular (PWA)
- `manifest.webmanifest`, ícones (gerados pelo Codex, aprovados pelo Franklin) e service worker com cache das páginas já visitadas. Sem coleta de dados; o GoatCounter continua igual.

#### T-41 · Página Projetos
- Portfólio de desenvolvedor: Sentinela e projetos do GitHub em cartões, com dados em `js/dados/projetos.js`. Texto aprovado pelo Franklin antes de publicar.

#### T-42 · Desempenho
- Imagens com `srcset`/tamanhos certos e auditoria Lighthouse antes e depois, com os números no PR.
