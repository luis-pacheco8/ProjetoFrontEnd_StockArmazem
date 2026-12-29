# Registo de Utilização de Inteligência Artificial (Nível 3)

**Unidade Curricular:** Programação Web (Front-End) · 2026/2027  
**Projeto:** Gestão de stock de armazém  
**Elementos do Grupo:**
- **Elemento 1:** Luís Pacheco
- **Elemento 2:** Ruben Moreira

---

## Diário de Interações

### Registo #1 (Luís) · Setup do Projeto Front-End, Cliente HTTP, Autenticação e Detalhe
- **Ferramenta Utilizada:** Antigravity (Google DeepMind)
- **Fase do Projeto:** P1 · Setup Vite/React, Gestão de Sessão e Página de Detalhe

#### 1. Pedidos / Prompts Realizados:
1. *"Inicializar o repositório Git e configurar o projeto Front-End em Vite + React (`app/`)."*
2. *"Criar o cliente HTTP com `fetch()` (`services/api.js`), o contexto de autenticação em React (`AuthContext.jsx`), o ecrã de Login (`Login.jsx`), a barra de navegação (`Navbar.jsx`), o componente de alertas (`AlertBanner.jsx`) e a página de detalhe de localizações (`LocationDetail.jsx`)."*

#### 2. Resposta / Conteúdo Gerado pela IA:
- Estrutura base Vite + React (`package.json`, `vite.config.js`, `index.html`, `main.jsx`, `index.css`) e camada HTTP assíncrona (`services/api.js`) com envio automático do cabeçalho `Authorization: Bearer` e tratamento centralizado de erros de rede e validação;
- Gestão global de sessão no cliente (`AuthContext.jsx`), ecrã de autenticação (`Login.jsx`), barra de navegação (`Navbar.jsx`), componente de alertas acessíveis (`AlertBanner.jsx`) e página de detalhe de zonas físicas (`LocationDetail.jsx`).

#### 3. O que foi Aceite:
- Separação modular dos pedidos `fetch()` em `services/api.js` e persistência do token no `localStorage` através de React Context (`AuthContext.jsx`);
- Atalhos rápidos no ecrã de Login para facilitar os testes da interface com os dois perfis de utilizador (Administrador e Operador);
- Organização do projeto em duas pastas independentes: `landing-page/` e `app/`.

#### 4. O que foi Rejeitado / Alterado Manualmente:
- Corrigiu-se manualmente um atributo `style` escrito em formato HTML string para objeto JSX no estado vazio de `LocationDetail.jsx`;
- Removeram-se elementos decorativos em `LocationDetail.jsx` para apresentar apenas métricas diretas e reais.

#### 5. Como foi Verificado e Testado:
- **Browser / DevTools:** Teste de início e fecho de sessão e inspeção no separador *Network* (`Fetch/XHR`) confirmando o envio do token e o carregamento dos dados no ecrã de detalhe;
- **Tratamento de Erros:** Teste de falha de ligação validando a exibição da mensagem de erro no componente `AlertBanner` sem quebrar a interface.

#### 6. Reflexão Crítica e Domínio do Código:
- Compreendemos a vantagem de isolar todas as chamadas `fetch()` num módulo dedicado (`services/api.js`) e centralizar o estado da sessão no `AuthContext.jsx`: os componentes de interface ficam mais limpos, evitam repetição de código e garantem tratamento uniforme de estados de erro e carregamento.


---

### Registo #2 (Ruben) · Desenvolvimento da Página de Apresentação em HTML e CSS
- **Ferramenta Utilizada:** Antigravity (Google DeepMind)
- **Fase do Projeto:** Requisito R1 (HTML Semântico e CSS Próprio)

#### 1. Pedidos / Prompts Realizados:
1. *"Construir a página de apresentação (`landing-page/index.html` e `landing-page/css/style.css`) aplicando HTML5 semântico e CSS próprio."*

#### 2. Resposta / Conteúdo Gerado pela IA:
- Estrutura semântica da página de apresentação (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<figure>`, `<footer>`) e ligação de acessibilidade *"Saltar para o conteúdo principal"*;
- Folha de estilos própria (`css/style.css`) com variáveis CSS (`:root`), abordagem mobile-first (`@media (min-width: 768px)` e `1024px`), Flexbox na navegação e CSS Grid nas grelhas de funcionalidades, catálogo de demonstração e rodapé.

#### 3. O que foi Aceite:
- Organização semântica das secções da página e responsividade mobile-first construída integralmente em CSS.

#### 4. O que foi Rejeitado / Alterado Manualmente:
- Foram removidas todas as referências a nomes provisórios do projeto, mantendo a designação oficial *"Gestão de stock de armazém"* em todos os títulos, textos e metadados.

#### 5. Como foi Verificado e Testado:
- **HTML Semântico e Responsividade:** Validação no navegador em ecrãs mobile, tablet e desktop, verificando a adaptação das grelhas CSS Grid (1 → 2 → 3 colunas) e o alinhamento Flexbox da barra de navegação.

#### 6. Reflexão Crítica e Domínio do Código:
- Vimos a razão pela qual a página de apresentação (`landing-page/`) e a SPA React (`app/`) estão separadas: a página inicial demonstra domínio de HTML semântico, CSS próprio e JavaScript nativo, enquanto `app/` utiliza React e Vite para gerir estado e componentes dinâmicos.


---

### Registo #3 (Luís) · Multimédia Acessível e Filtro em JavaScript Puro
- **Ferramenta Utilizada:** Antigravity (Google DeepMind)
- **Fase do Projeto:** Requisitos R2 (Vídeo + WebVTT) e R3 (JS sem Framework)

#### 1. Pedidos / Prompts Realizados:
1. *"Integrar o vídeo de apresentação (`landing-page/video/armazem.mp4`)."*
2. *"Criar uma funcionalidade interativa simples em JavaScript puro (`landing-page/js/filter.js`): filtro de artigos por categoria e pesquisa textual."*

#### 2. Resposta / Conteúdo Gerado pela IA:
- Script `landing-page/js/filter.js` em JavaScript vanilla (~60 linhas) que manipula o DOM em tempo real através de eventos `input` e `click` nos botões de categoria (`data-category`), controlando também o estado de lista vazia.

#### 3. O que foi Aceite:
- O filtro interativo de artigos em JavaScript puro (`filter.js`), por ser direto, coerente com o tema do armazém e simples de manter;
- A sincronização das legendas exclusivamente através da tag nativa `<track>` ligada a `captions/legendas.vtt`.

#### 4. O que foi Rejeitado / Alterado Manualmente:
- As legendas em formato WebVTT (`landing-page/captions/legendas.vtt`) foram feitas manualmente, ajustadas à duração real do vídeo (~13 segundos);

#### 5. Como foi Verificado e Testado:
- Testado no navegador em servidor local (`Live Server` e `npx serve`), confirmando a apresentação nativa das legendas WebVTT e a filtragem instantânea dos 6 artigos por categoria e texto de pesquisa.


---

### Registo #4 (Ruben) · Protótipo React: Listagem, Componentes Reutilizáveis e Formulários
- **Ferramenta Utilizada:** Antigravity (Google DeepMind)
- **Fase do Projeto:** P2 · Protótipo em React (R4, R5)

#### 1. Pedidos / Prompts Realizados:
1. *"Desenvolver a listagem de produtos (`ProductsList.jsx`) com pesquisa e filtro de stock crítico, os componentes reutilizáveis (`StatCard.jsx`, `StatusBadge.jsx`, `Modal.jsx`), o formulário de movimentos (`MovementForm.jsx`) e a ligação das vistas em `App.jsx`."*
2. *"Verificar a compilação do projeto em React com Vite e preparar a documentação inicial (`README.md`)."*

#### 2. Resposta / Conteúdo Gerado pela IA:
- Implementação de `ProductsList.jsx` com pesquisa controlada (usando `useEffect` com *debounce* de 300ms), filtro de artigos críticos, modal para registo de novos produtos e estados visuais de carregamento, lista vazia e erro;
- Componentes reutilizáveis `StatCard.jsx`, `StatusBadge.jsx` e `Modal.jsx` (com fecho acessível pela tecla `Escape`);
- Formulário controlado `MovementForm.jsx` com renderização condicional dos campos de localização consoante o tipo de movimento (Entrada, Saída ou Transferência), integrado em `App.jsx`.

#### 3. O que foi Aceite:
- A componentização modular em React (`StatCard`, `StatusBadge`, `Modal`) e a gestão explícita dos estados de loading, lista vazia e erro na interface.

#### 4. O que foi Rejeitado / Alterado Manualmente:
- Removeram-se elementos decorativos sem dados reais nem ação interativa em `ProductsList.jsx` para manter a interface limpa e direta.


#### 5. Como foi Verificado e Testado:
- Execução de `npm run build` com Vite (sem erros) e demonstração ao vivo no Checkpoint P2 validando pesquisa em tempo real, filtros, estados de erro e submissão de formulários.


---

### Registo #5 (Luís) · Validação no Cliente, Acessibilidade SPA e Build para Publicação
- **Ferramenta Utilizada:** Antigravity (Google DeepMind)
- **Fase do Projeto:** P3 · Acessibilidade Avançada e Publicação Front-End na Vercel 

#### 1. Pedidos / Prompts Realizados:
1. *"Adicionar validação no cliente em `MovementForm.jsx` para mostrar o stock disponível na localização de origem e impedir submissões com quantidade superior ao disponível."*
2. *"Implementar acessibilidade completa na mudança de vistas da SPA React: `document.title` dinâmico, foco no `<h1>` (`tabIndex={-1}`), ligação 'Saltar para o conteúdo' e `aria-current=\"page\"` no menu."*
3. *"Configurar um build unificado de Front-End para publicação na Vercel servindo `landing-page/` em `/` e a aplicação React em `/app/`."*

#### 2. Resposta / Conteúdo Gerado pela IA:
- Validação em tempo real do stock disponível na localização de origem em `MovementForm.jsx` com feedback visual imediato e bloqueio antes da submissão;
- Criação do hook `app/src/hooks/usePageFocus.js` e integração da ligação *"Saltar para o conteúdo principal"* em `App.jsx`/`index.css`, `tabIndex={-1}` nos `<h1>` de todas as páginas, `aria-current="page"` e exibição do utilizador autenticado em `Navbar.jsx`, e `<meta name="description">` em `app/index.html`;
- Script de build unificado (`scripts/build-deploy.mjs`), `package.json` raiz, `vercel.json`, `base` condicional em `app/vite.config.js` e suporte a `VITE_API_URL` em `services/api.js`.

#### 3. O que foi Aceite:
- O hook `usePageFocus` e a gestão manual de foco e título por vista na SPA, seguindo as boas práticas de acessibilidade para aplicações de página única;
- A arquitetura de build unificado na Vercel (`/` e `/app/` no mesmo domínio com navegação direta entre ambos).

#### 4. O que foi Rejeitado / Alterado Manualmente:
- Ajustou-se o estilo de foco em CSS para que o foco no título `<h1>` funcione na navegação por teclado e leitores de ecrã sem desenhar um contorno indesejado ao navegar com o rato.

#### 5. Como foi Verificado e Testado:
- Execução local de `npm run build` na raiz confirmando a estrutura de `dist/` (`/` e `/app/`);
- Auditoria no Chrome **Lighthouse** obtendo **100/100 em Acessibilidade** em ambas as páginas (`/` e `/app/`) e teste completo de navegação por teclado (`Tab`, `Enter`, `Escape`).


---

### Registo #6 (Ruben) · Refinamento Visual da Página de Apresentação e Documentação Final
- **Ferramenta Utilizada:** Antigravity (Google DeepMind)
- **Fase do Projeto:** Acabamentos Front-End

#### 1. Pedidos / Prompts Realizados:
1. *"Simplificar visualmente a página de apresentação, reforçar a acessibilidade dos campos no modal de criação de produto (`ProductsList.jsx`) e atualizar o `README.md` para a entrega final."*

#### 2. Resposta / Conteúdo Gerado pela IA:
- Simplificação visual de `landing-page/index.html` e `landing-page/css/style.css`, substituição de emojis por ícones SVG, melhorias na estilização do filtro e nos contrastes de acessibilidade, e reordenação das secções (Introdução → Vídeo → Funcionalidades → Catálogo);
- Associação de `htmlFor`/`id` nos campos do modal de `ProductsList.jsx`, adição de `aria-label` na caixa de pesquisa e atualização da estrutura e estado dos requisitos no `README.md`.

#### 3. O que foi Aceite:
- O visual mais limpo e corporativo da página de apresentação, a nova ordem das secções com o vídeo logo após a introdução e a atualização do `README.md`.

#### 4. O que foi Rejeitado / Alterado Manualmente:
- A frase de subtítulo do vídeo foi editada manualmente para *"Vídeo de apresentação e boas-vindas ao sistema de gestão de stock de armazém."* para refletir diretamente o conteúdo real do vídeo, removendo texto redundante.

#### 5. Como foi Verificado e Testado:
- Reconstrução do build unificado (`npm run build`) e inspeção visual da versão completa em `http://localhost:3000` via `npx serve dist`, validando a ordem das secções, links do menu, responsividade e filtro de artigos.
