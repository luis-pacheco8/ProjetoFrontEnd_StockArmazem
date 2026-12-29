# Gestão de stock de armazém

Projeto prático desenvolvido no âmbito da unidade curricular de **Programação Web (Front-End)** · Ano Letivo 2026/2027.  
**Autores:** Luís Pacheco e Ruben Moreira

---

## 📌 Visão Geral do Projeto

A aplicação **Gestão de stock de armazém** é uma solução web para controlo logístico e gestão de inventário. A aplicação permite rastrear artigos em tempo real por prateleiras/localizações físicas, monitorizar alertas automáticos de stock mínimo regulamentar, registar movimentos com prevenção transacional contra stocks negativos e gerir ajustes de inventário.

O projeto é composto por duas vertentes principais:
1. **Página de Apresentação Institucional (`landing-page/`):** Construída com recurso exclusivo a **HTML5 semântico**, **CSS3 puro** (mobile-first, Flexbox e CSS Grid sem recurso a frameworks CSS) e **JavaScript vanilla** para eventos e manipulação direta do DOM, integrando leitor de vídeo com legendas acessíveis WebVTT.
2. **Aplicação Web de Página Única (`app/`):** SPA desenvolvida em **React (Vite)** modularizada em componentes reutilizáveis, gestão de estado global de sessão e navegação entre vistas por estado, que consome a API RESTful desenvolvida em **Laravel 12** com autenticação via **Laravel Sanctum**.

---

## 🎯 Cumprimento dos Requisitos (R1 a R8)

| Requisito | Descrição | Estado |
| :--- | :--- | :---: |
| **R1** | Página de apresentação em HTML semântico e CSS próprio (mobile-first, Flexbox e Grid) sem frameworks | ✅ Implementado |
| **R2** | Elemento multimédia (áudio/vídeo) com legendas WebVTT (`.vtt`) ou transcrição textual | ✅ Implementado |
| **R3** | Funcionalidade interativa em JavaScript sem framework (DOM e eventos) | ✅ Implementado |
| **R4** | SPA em React (Vite) com ≥ 3 componentes reutilizáveis, estado, listagem, detalhe e formulário | ✅ Implementado |
| **R5** | Integração com a API Laravel (leitura, ≥ 2 escritas, loading, vazio, erro e autenticação por token) | ✅ Implementado |
| **R6** | Acessibilidade: navegação completa por teclado e pontuação Lighthouse ≥ 90 | ✅ Validado (Lighthouse 100/100) |
| **R7** | Publicação online (Vercel) e repositório Git com commits regulares dos dois elementos | ✅ Configurado (P3) |
| **R8** | Documentação técnica (`README.md`) e diário reflexivo de utilização de IA (`REGISTO_IA.md`) | ✅ Atualizado |

---

## 🏗️ Estrutura do Repositório

```text
ProjetoFrontEnd_StockArmazem/
├── landing-page/               # Requisitos R1, R2, R3 (HTML semântico, CSS puro e JS vanilla)
│   ├── index.html              # Estrutura semântica principal
│   ├── css/                    # Estilos CSS próprios (mobile-first, grid, flexbox)
│   ├── js/                     # Filtro interativo sem framework (DOM e eventos)
│   ├── video/                  # Vídeo institucional (armazem.mp4)
│   └── captions/               # Legendas em formato WebVTT (legendas.vtt)
├── app/                        # Requisitos R4, R5, R6 (Aplicação React SPA via Vite)
│   ├── src/
│   │   ├── components/         # Componentes reutilizáveis (Navbar, StatusBadge, StatCard, Modal, AlertBanner)
│   │   ├── context/            # Gestão de autenticação (AuthContext / Sanctum)
│   │   ├── hooks/              # Hooks reutilizáveis (usePageFocus para acessibilidade SPA)
│   │   ├── pages/              # Páginas da SPA: Login, Listagem, Detalhe, Histórico e Movimentos
│   │   ├── services/           # Comunicação HTTP assíncrona com a API Laravel
│   │   └── App.jsx
│   └── package.json
├── scripts/
│   └── build-deploy.mjs        # Build unificado para publicação (/ -> landing-page, /app/ -> React)
├── package.json                # Script de build raiz para Vercel
├── vercel.json                 # Configuração de deploy e rewrites da Vercel
├── .gitignore
├── README.md                   # Documentação do projeto (este ficheiro)
└── REGISTO_IA.md               # Registo de utilização de Inteligência Artificial (Nível 3)
```

---

## 🔌 API Consumida (Laravel 12 + Sanctum)

A aplicação consome a API desenvolvida na UC de Programação Web (Back-End):
- **Base URL Local:** `http://127.0.0.1:8000/api`
- **Autenticação:** Bearer Token gerado via Laravel Sanctum no endpoint `POST /api/login`.

### Endpoints Utilizados pelo Front-End:
- `POST /login` & `POST /logout` — Controlo de sessão e gestão de token.
- `GET /products` — Catálogo de produtos com pesquisa (`?search=...`) e indicador de stock crítico (`is_low_stock`).
- `GET /locations` & `GET /locations/{id}/products` — Zonas físicas e artigos alocados em cada localização.
- `GET /movements` — Histórico cronológico de movimentos com filtro por tipo e paginação por cursor.
- `POST /products` — Registo de novo produto (*Escrita 1 · Administrador*).
- `POST /movements` — Registo de entradas, saídas e transferências (*Escrita 2*).
- `POST /products/{id}/adjust` — Ajuste manual de stock com justificação (*Escrita 3 · Administrador*).

---

## 🌐 Publicação Online (Checkpoint P3)

O projeto utiliza um build unificado (`npm run build` na raiz) publicado na **Vercel**, servindo ambas as vertentes no mesmo domínio:
- **Página de Apresentação (HTML/CSS/JS/Vídeo):** [https://gestao-stock-armazem.vercel.app/](https://gestao-stock-armazem.vercel.app/)
- **Aplicação React (SPA):** [https://gestao-stock-armazem.vercel.app/app/](https://gestao-stock-armazem.vercel.app/app/)
- **API Laravel (Render):** `https://laravel-warehouse-stock-api.onrender.com/api` (configurada via variável de ambiente `VITE_API_URL` na Vercel).

---

## 🚀 Como Executar Localmente

### 1. Iniciar a API Back-End (Laravel 12)
No terminal, na pasta do projeto da API Laravel (`api-GestaoStockArmazem`):
```bash
php artisan serve
```
A API ficará disponível em `http://127.0.0.1:8000/api`.

### 2. Iniciar a Aplicação React SPA (`app/`)
Num segundo terminal, dentro da pasta `app/` deste repositório:
```bash
cd app
npm install
npm run dev
```
A aplicação React abrirá automaticamente em `http://localhost:5173`.

### 3. Testar a Versão Completa Unificada (`/` + `/app/`, igual à Vercel)
Na raiz deste repositório:
```bash
npm run build
npx serve dist
```
Abre `http://localhost:3000/` (Página de Apresentação) e `http://localhost:3000/app/` (Aplicação React).

**Credenciais de Demonstração (Seeders Laravel):**
- **Administrador:** `admin@armazem.pt` / `password123`
- **Operador:** `operador@armazem.pt` / `password123`
*(O ecrã de login dispõe de botões de preenchimento rápido para ambas as contas).*


