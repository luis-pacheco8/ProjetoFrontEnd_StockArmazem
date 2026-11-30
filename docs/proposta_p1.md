# Checkpoint P1 · Proposta de Projeto
**Unidade Curricular:** Programação Web (Front-End) · 2026/2027  
**Docente:** [Nome da Docente]  
**Elementos do Par:**
- **Elemento 1:** [Nome do Aluno 1] (Nº [Número])
- **Elemento 2:** [Nome do Aluno 2] (Nº [Número])
- **Repositório Git:** [https://github.com/luis-pacheco8/Projeto-IPMaia_StockArmazem](https://github.com/luis-pacheco8/Projeto-IPMaia_StockArmazem)

---

## 1. Identificação da API Escolhida e Endpoints a Utilizar

A aplicação consumirá a **API RESTful de Gestão de Armazém e Auditoria de Stocks**, desenvolvida no semestre transato no âmbito da UC de Programação Web (Back-End) utilizando a framework **Laravel 12** com persistência em base de dados relacional e autenticação via **Laravel Sanctum**.

### Endpoints Selecionados para a Aplicação Front-End

| Método | Endpoint | Protegido | Descrição e Finalidade |
| :--- | :--- | :---: | :--- |
| `POST` | `/api/login` | Não | Autenticação do utilizador com credenciais (email/password); devolve o token Sanctum e os dados do utilizador (incluindo o perfil: `admin` ou `operator`). |
| `POST` | `/api/logout` | Sim | Invalidação do token de autenticação no servidor ao encerrar a sessão. |
| `GET` | `/api/products` | Sim | Consulta paginada do catálogo de produtos, com suporte a pesquisa por nome (`?search=...`), indicando o stock total atual e alerta de stock baixo (`is_low_stock`). |
| `GET` | `/api/alerts/low-stock` | Sim | Consulta de produtos cujo stock atual é inferior ao stock mínimo regulamentar (alimenta alertas críticos no painel principal). |
| `GET` | `/api/locations` | Sim | Obtenção da lista de zonas/prateleiras físicas registadas no armazém. |
| `GET` | `/api/locations/{id}/products` | Sim | **Página de Detalhe:** Devolve os produtos e respetivas quantidades alocados a uma localização específica. |
| `POST` | `/api/products` | Sim (`admin`) | **Operação de Escrita 1:** Registo de novo artigo no catálogo (`name`, `sku`, `min_stock`), com validações de unicidade. |
| `POST` | `/api/movements` | Sim | **Operação de Escrita 2:** Registo transacional de movimentos de stock (`in`, `out`, `transfer`, `adjust`), garantindo que não ocorrem stocks negativos e disparando alertas automáticos. |
| `GET` | `/api/movements` | Sim | Consulta do histórico de movimentações com suporte a filtros por tipo, produto e intervalo temporal. |

---

## 2. Lista de Funcionalidades e Relação com os Requisitos (R1 a R8)

| Req. | Requisito do Enunciado | Funcionalidade Planeada no Projeto |
| :---: | :--- | :--- |
| **R1** | **Página de Apresentação:** HTML semântico, CSS próprio (mobile-first, Flexbox e Grid) sem frameworks. | Landing page de apresentação institucional do sistema de *"Gestão de stock de armazém"*, estruturada com tags semânticas (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`). Layout 100% responsivo com grelhas CSS Grid para catálogo de recursos/vantagens e Flexbox para navegação e cartões de informação. |
| **R2** | **Multimédia e Acessibilidade:** Áudio/vídeo com legendas WebVTT ou transcrição. | Incorporação de elemento `<video>` na landing page apresentando o funcionamento do armazém e leitura de códigos de barras, acompanhado de ficheiro de legendas sincronizadas (`.vtt`) em português e transcrição textual alternativa colapsável. |
| **R3** | **JavaScript sem Framework:** Funcionalidade interativa (DOM e eventos). | **Filtro de Artigos de Demonstração:** Permite ao visitante pesquisar em tempo real por designação/SKU e filtrar por botões de categoria (Ferragens, Embalagem, Eletricidade), manipulando o DOM e eventos de input/click sem qualquer framework. |
| **R4** | **Aplicação React (Vite):** $\ge 3$ componentes reutilizáveis, estado, listagem, detalhe e formulário. | SPA desenvolvida em React + Vite estruturada com: <br>• **Componentes reutilizáveis:** `StatusBadge` (indicador de stock crítico), `StatCard` (resumos numéricos), `DataTable` (grelha com paginação), `Modal` (diálogo acessível), `InputField` (com feedback de erro).<br>• **Listagem:** Tabela interativa de produtos com pesquisa em tempo real.<br>• **Detalhe:** Ecrã detalhado por localização ou produto com indicadores visuais.<br>• **Formulário:** Criação de novos produtos e registo de movimentações. |
| **R5** | **Integração com a API:** Leitura, $\ge 2$ escritas, estados de loading/vazio/erro, autenticação por token. | • **Autenticação:** Login com persistência de token Sanctum via `AuthContext`.<br>• **Leituras:** Consumo assíncrono de produtos e localizações via `fetch`/`axios`.<br>• **Escrita 1:** Formulário de criação de produto (`POST /api/products`).<br>• **Escrita 2:** Formulário de registo de movimento de stock (`POST /api/movements`).<br>• **Gestão de Estados:** Skeletons/spinners durante carregamento, ilustrações/mensagens amigáveis para estados vazios e tratamento rigoroso de erros HTTP (401, 422, 500) com mensagens acessíveis. |
| **R6** | **Acessibilidade:** Navegação completa por teclado e Lighthouse $\ge 90$. | • Foco visível estilizado (`:focus-visible`), ordem de tabulação lógica (`tabindex`).<br>• Suporte a teclado completo (Escape para fechar modais, Enter/Espaço para botões).<br>• Rotulagem de formulários com `<label for="...">`, regiões `aria-live` para notificações e contrastes de cor validados segundo normas WCAG 2.1 nível AA. |
| **R7** | **Publicação e Git:** Deploy público e commits regulares de ambos os elementos. | • Publicação contínua da aplicação na **Vercel** ou **Netlify**.<br>• Repositório Git com branches de trabalho organizadas (`feature/...`) e histórico de commits distribuído equilibradamente entre ambos os elementos do par. |
| **R8** | **Documentação:** `README.md` completo e `REGISTO_IA.md` reflexivo. | • `README.md` com arquitetura, instruções de execução (backend Laravel e frontend Vite) e decisões técnicas.<br>• `REGISTO_IA.md` mantido ao longo de todo o desenvolvimento, documentando prompts, código revisto, validações e alterações manuais. |

---

## 3. Wireframes das Páginas Principais

### 3.1. Página de Apresentação (HTML & CSS Próprios)
```
+--------------------------------------------------------------------------+
|  [Logo Gestão de Stock]    Sobre   Recursos   Demonstração   [Entrar na App]|
+--------------------------------------------------------------------------+
|                                                                          |
|       GESTÃO INTELIGENTE DE ARMAZÉNS E CONTROLO DE AUDITORIA             |
|       Otimize o inventário da sua empresa com rastreabilidade total.      |
|       [ Ver Demonstração ]            [ Aceder à Aplicação ]              |
|                                                                          |
+--------------------------------------------------------------------------+
|  VÍDEO DE DEMONSTRAÇÃO COM LEGENDAS (R2)                                 |
|  +--------------------------------------------------------------------+  |
|  |   [ > ]  Vídeo institucional: Fluxo de Entrada e Saída de Stock    |  |
|  |          Legendas CC (WebVTT) ativas | Transcrição de texto        |  |
|  +--------------------------------------------------------------------+  |
+--------------------------------------------------------------------------+
|  FUNCIONALIDADES DO SISTEMA (CSS Grid)                                   |
|  +--------------------+  +--------------------+  +--------------------+  |
|  |  Rastreio em Tempo |  |  Alertas de Stock  |  |  Auditoria e Logs  |  |
|  |  Real por Prateleir|  |  Mínimo Automáticos|  |  de Transferências |  |
|  +--------------------+  +--------------------+  +--------------------+  |
+--------------------------------------------------------------------------+
|  FILTRO INTERATIVO DE ARTIGOS EM JAVASCRIPT VANILLA (R3)                 |
|  +--------------------------------------------------------------------+  |
|  |  [ 🔍 Pesquisar por nome ou SKU...                                 ]  |  |
|  |  [ Todos (6) ]  [ 🔩 Ferragens ]  [ 📦 Embalagem ]  [ ⚡ Eletricidade] |  |
|  |                                                                    |  |
|  |  +-----------------------+ +-----------------------+               |  |
|  |  | SKU-001               | | SKU-004 (Crítico)     |               |  |
|  |  | Parafuso Sextavado M8 | | Porca Autofrenante M8 |               |  |
|  |  | Stock: 1.250 un.      | | Stock: 45 un.         |               |  |
|  |  | 📍 Corredor A · P02   | | 📍 Corredor A · P03   |               |  |
|  |  +-----------------------+ +-----------------------+               |  |
|  +--------------------------------------------------------------------+  |
+--------------------------------------------------------------------------+
|  Footer: © 2026 Gestão de stock de armazém · Links e Contactos           |
+--------------------------------------------------------------------------+
```

---

### 3.2. Aplicação React: Listagem de Produtos
```
+--------------------------------------------------------------------------+
| [Gestão de stock] Produtos  Movimentos  Localizações     Olá, Admin [Sair]|
+--------------------------------------------------------------------------+
|  Catálogo de Produtos                                [+ Novo Produto]    |
|                                                                          |
|  [ Pesquisar produto por nome ou SKU...             ] [Filtro: Todos v]  |
|                                                                          |
|  +--------------------------------------------------------------------+  |
|  | SKU       NOME               STOCK ATUAL   MÍNIMO   ESTADO  AÇÕES  |  |
|  +--------------------------------------------------------------------+  |
|  | SKU-001   Parafuso M8 Aço    1.250 un.     200 un.  [Normal] [Ver] |  |
|  | SKU-004   Porca Hexagonal       45 un.     100 un.  [CRÍTICO][Ver] |  |
|  | SKU-012   Fita Isoladora       310 un.     150 un.  [Normal] [Ver] |  |
|  +--------------------------------------------------------------------+  |
|  Mostrando 3 de 18 produtos                     [ < Anterior ] [ Próximo >]|
+--------------------------------------------------------------------------+
```

---

### 3.3. Aplicação React: Página de Detalhe (Localização / Produto)
```
+--------------------------------------------------------------------------+
| [Gestão de stock] Produtos  Movimentos  Localizações     Olá, Admin [Sair]|
+--------------------------------------------------------------------------+
|  < Voltar à Listagem                                                     |
|                                                                          |
|  Localização: Corredor B - Prateleira 03                                 |
|                                                                          |
|  +--------------------------------+ +---------------------------------+  |
|  | TOTAL DE UNIDADES NA ZONA      | | REFERÊNCIAS DISTINTAS           |  |
|  |           2.150 un.            | |           2 Produtos            |  |
|  +--------------------------------+ +---------------------------------+  |
|                                                                          |
|  Artigos Presentes nesta Localização (GET /api/locations/{id}/products): |
|  +--------------------------------------------------------------------+  |
|  | SKU       NOME DO ARTIGO               QTD NESTA ZONA     AÇÃO     |  |
|  +--------------------------------------------------------------------+  |
|  | SKU-001   Parafuso M8 Aço              1.250 un.          [Mover]  |  |
|  | SKU-009   Abraçadeira Nylon              900 un.          [Mover]  |  |
|  +--------------------------------------------------------------------+  |
|                                                                          |
|  [ Transferir Artigo para esta Zona ]                                    |
+--------------------------------------------------------------------------+
```

---

### 3.4. Aplicação React: Formulário de Registo de Movimento / Produto
```
+--------------------------------------------------------------------------+
| [Gestão de stock] Produtos  Movimentos  Localizações     Olá, Admin [Sair]|
+--------------------------------------------------------------------------+
|  Registar Movimento de Stock                                             |
|                                                                          |
|  +--------------------------------------------------------------------+  |
|  | Tipo de Movimento: (*)                                             |  |
|  | (o) Entrada (IN)    ( ) Saída (OUT)    ( ) Transferência           |  |
|  |                                                                    |  |
|  | Artigo / Produto: (*)                                              |  |
|  | [ Selecione o produto...                                       v ] |  |
|  |                                                                    |  |
|  | Localização de Origem:                 Localização de Destino:     |  |
|  | [ Cais de Receção 01          v ]      [ Corredor B - Prat. 03  v ]|  |
|  |                                                                    |  |
|  | Quantidade a Movimentar: (*)                                       |  |
|  | [ 250                                                           ]  |  |
|  |                                                                    |  |
|  | Justificação / Observações de Auditoria:                           |  |
|  | [ Entrada de mercadoria referente à Guia nº 4092                ]  |  |
|  |                                                                    |  |
|  | [ Cancelar ]                             [ Submeter Movimento (POST) ]    |
|  +--------------------------------------------------------------------+  |
+--------------------------------------------------------------------------+
```

---

## 4. Divisão Prevista do Trabalho Entre os Dois Elementos

Para assegurar uma preparação robusta para a **defesa oral individual (40% da nota)** com alteração de código ao vivo, ambos os elementos trabalharão em todas as camadas técnicas (HTML/CSS, React e integração com a API), com liderança distribuída nos seguintes módulos:

| Componente / Módulo | Elemento Responsável Principal | Co-responsável / Revisão |
| :--- | :---: | :---: |
| **Setup inicial:** Repositório Git, Vite, Tailwind/CSS Reset, estrutura base e CORS | Elemento 1 | Elemento 2 |
| **Página de Apresentação (R1):** Estrutura HTML5 semântica e CSS Grid/Flexbox | Elemento 2 | Elemento 1 |
| **Multimédia e Interatividade Vanilla (R2, R3):** Vídeo com legendas VTT e Simulador JS | Elemento 1 | Elemento 2 |
| **Autenticação e Sessão (R5):** `AuthContext`, ecrã de Login, persistência de token Sanctum | Elemento 1 | Elemento 2 |
| **Listagem e Pesquisa em React (R4, R5):** Tabela de produtos, filtro search, paginação | Elemento 2 | Elemento 1 |
| **Página de Detalhe (R4):** Ecrã de detalhe com dados associados da API | Elemento 1 | Elemento 2 |
| **Formulários e Operações de Escrita (R4, R5):** Criação de produto e registo de movimentos | Elemento 2 | Elemento 1 |
| **Acessibilidade e Auditoria Lighthouse (R6):** Navegação por teclado, ARIA e contraste | Elemento 1 | Elemento 2 |
| **Publicação e Documentação (R7, R8):** Deploy Vercel/Netlify, `README.md` e `REGISTO_IA.md` | Elemento 2 | Elemento 1 |
