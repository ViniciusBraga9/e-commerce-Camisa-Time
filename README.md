# Camisa10 — E-commerce de Camisas de Futebol (branch `projeto-refeito`)

Loja virtual de camisas de futebol feita como projeto acadêmico. Nesta branch o **frontend foi reescrito do zero**, com um painel administrativo mais completo. Ela tem **só o frontend**: não há backend nem banco de dados, e tudo fica salvo no `localStorage` do navegador.

> Esta versão do frontend serviu de base para a branch `main`, onde ela foi ligada à API.

---

## Sumário

- [Como funciona](#como-funciona)
- [Tecnologias](#tecnologias)
- [Funcionalidades](#funcionalidades)
- [O que mudou em relação à `master`](#o-que-mudou-em-relação-à-master)
- [Como rodar](#como-rodar)
- [Contas de demonstração](#contas-de-demonstração)
- [Rotas do site](#rotas-do-site)
- [Estrutura de pastas](#estrutura-de-pastas)
- [Arquitetura](#arquitetura)

---

## Como funciona

No primeiro acesso, o site carrega um catálogo e contas de exemplo e grava tudo no `localStorage`. A partir daí, cadastro, login, carrinho, pedidos, avaliações e as alterações feitas pelo admin ficam guardados no navegador. Compra, pagamento e entrega são **simulados**.

---

## Tecnologias

| Tecnologia | Uso no projeto |
|---|---|
| React 19 | Telas, formulários e estado com `useState`, `useEffect` e Context API |
| React DOM | Renderiza a aplicação na página |
| React Router DOM 6 | Navegação, parâmetros na URL e rotas protegidas por perfil |
| bcryptjs | Gera e compara o hash das senhas de demonstração |
| Vite 8 + plugin React | Ambiente de desenvolvimento e build |
| ESLint | Verificação do código e das regras dos hooks |

O visual é todo em **CSS próprio** (Flexbox, Grid e media queries), sem Bootstrap, Tailwind ou bibliotecas de componentes. Ícones em SVG e fontes Manrope e Barlow ficam na pasta `public`.

---

## Funcionalidades

### Loja
- Página inicial com banner e destaques.
- Catálogo com filtros por liga, modelo e preço, e busca por texto.
- Página do produto com tamanho (P, M, G, GG), quantidade e validação de estoque.
- Carrinho salvo entre sessões.
- Checkout com endereço e pagamento por Pix ou Cartão (simulado).
- Meus pedidos, com detalhe e acompanhamento de status.
- Cancelamento enquanto o pedido estiver "Recebido".
- Avaliações liberadas depois da entrega.
- Perfil com dados e endereço salvo.

### Área administrativa (`/admin`)
- **Painel** com resumo da loja e últimos pedidos.
- **Produtos**: lista com busca e paginação, e formulário próprio para criar/editar, com estoque por tamanho.
- **Categorias (ligas)**: criar, editar e excluir, com paginação e bloqueio de exclusão quando a liga tem produtos.
- **Pedidos**: lista com filtro por status e paginação, mais uma página de detalhe para cada pedido.
- Fluxo de status: **Recebido → Enviado → Entregue**, ou **Cancelado**.

---

## O que mudou em relação à `master`

- Painel admin reorganizado em páginas separadas, cada uma com sua própria rota (`/admin/produtos/novo`, `/admin/pedidos/:id`…).
- Novo componente de **paginação** nas listas do admin.
- Novo **Painel** com visão geral.
- Login com atalho para preencher tanto a conta de cliente quanto a de administrador.
- Dependências enxutas: o `package.json` do frontend tem só o necessário para o React.
- Removida a pasta `backend` (esta branch é só a interface).

---

## Como rodar

Pré-requisitos: Node.js 18+ e npm.

```bash
git clone https://github.com/ViniciusBraga9/e-commerce-Camisa-Time.git
cd e-commerce-Camisa-Time
git checkout projeto-refeito
cd frontend
npm install
npm run dev
```

Abra `http://localhost:5173`.

| Comando | O que faz |
|---|---|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Gera a versão de produção em `frontend/dist` |
| `npm run preview` | Serve o build localmente |
| `npm run lint` | Roda o ESLint |

---

## Contas de demonstração

Criadas automaticamente no primeiro acesso. A tela de login tem um botão que preenche os dados.

| Perfil | E-mail | Senha |
|---|---|---|
| Cliente | `cliente@camisa10.test` | `camisa10` |
| Admin | `admin@camisa10.test` | `admin123` |

Para restaurar os dados iniciais, limpe o `localStorage`: `F12 → Application → Local Storage → Clear`.

---

## Rotas do site

| Rota | Acesso | Tela |
|---|---|---|
| `/` | público | Início |
| `/produtos` | público | Catálogo |
| `/produtos/:id` | público | Produto |
| `/carrinho` | público | Carrinho |
| `/login`, `/cadastro` | público | Entrar / criar conta |
| `/checkout` | cliente | Finalizar compra |
| `/pedidos`, `/pedidos/:id` | cliente | Meus pedidos |
| `/perfil` | cliente | Perfil |
| `/admin` | admin | Painel |
| `/admin/produtos` | admin | Lista de produtos |
| `/admin/produtos/novo` | admin | Novo produto |
| `/admin/produtos/:id/editar` | admin | Editar produto |
| `/admin/categorias` | admin | Categorias |
| `/admin/pedidos`, `/admin/pedidos/:id` | admin | Pedidos |

---

## Estrutura de pastas

```
frontend/
├── public/
│   ├── camisas/        # fotos das camisas (.webp)
│   ├── ligas/          # logos das ligas
│   ├── marca/          # logotipo e banners
│   └── fontes/         # Manrope e Barlow (.woff2)
└── src/
    ├── components/     # Layout, Vitrine, Paginacao, Avaliacoes, Endereco, Icone...
    ├── context/        # LojaContext e LojaProvider
    ├── data/           # catálogo inicial e dados de demonstração
    ├── estilos/        # base, layout, catálogo, produto, cliente, administração, responsivo
    ├── pages/          # telas da loja
    ├── pages/admin/    # Administracao, Painel, ProdutosAdmin, ProdutoForm, CategoriasAdmin, PedidosAdmin, PedidoAdmin
    ├── routes/         # RotaPrivada
    └── services/       # banco, contas, pedidos, endereço, administração
```

---

## Arquitetura

- **Estado global**: o `LojaProvider` lê o "banco" do `localStorage` e expõe `banco` e a função `alterar`. Toda escrita passa por `alterar`, que salva os dados e atualiza a tela.
- **Autenticação**: as senhas ficam como hash bcrypt e são conferidas no navegador. A sessão tem data de expiração e é sincronizada entre abas pelo evento `storage`.
- **Rotas privadas**: `RotaPrivada` recebe o perfil exigido (`cliente` ou `admin`). Sem login, manda para `/login`; com o perfil errado, mostra uma tela de acesso restrito.
- **Regras de negócio** ficam em `services/` (validação de produto, estoque, transição de status), separadas das telas.

---

Projeto com fins educacionais. Nenhum dado é enviado para servidor e o pagamento é simulado.# Camisa10 — E-commerce de Camisas de Futebol (branch `projeto-refeito`)

Loja virtual de camisas de futebol feita como projeto acadêmico. Nesta branch o **frontend foi reescrito do zero**, com um painel administrativo mais completo. Ela tem **só o frontend**: não há backend nem banco de dados, e tudo fica salvo no `localStorage` do navegador.

> Esta versão do frontend serviu de base para a branch `main`, onde ela foi ligada à API.

---

## Sumário

- [Como funciona](#como-funciona)
- [Tecnologias](#tecnologias)
- [Funcionalidades](#funcionalidades)
- [O que mudou em relação à `master`](#o-que-mudou-em-relação-à-master)
- [Como rodar](#como-rodar)
- [Contas de demonstração](#contas-de-demonstração)
- [Rotas do site](#rotas-do-site)
- [Estrutura de pastas](#estrutura-de-pastas)
- [Arquitetura](#arquitetura)

---

## Como funciona

No primeiro acesso, o site carrega um catálogo e contas de exemplo e grava tudo no `localStorage`. A partir daí, cadastro, login, carrinho, pedidos, avaliações e as alterações feitas pelo admin ficam guardados no navegador. Compra, pagamento e entrega são **simulados**.

---

## Tecnologias

| Tecnologia | Uso no projeto |
|---|---|
| React 19 | Telas, formulários e estado com `useState`, `useEffect` e Context API |
| React DOM | Renderiza a aplicação na página |
| React Router DOM 6 | Navegação, parâmetros na URL e rotas protegidas por perfil |
| bcryptjs | Gera e compara o hash das senhas de demonstração |
| Vite 8 + plugin React | Ambiente de desenvolvimento e build |
| ESLint | Verificação do código e das regras dos hooks |

O visual é todo em **CSS próprio** (Flexbox, Grid e media queries), sem Bootstrap, Tailwind ou bibliotecas de componentes. Ícones em SVG e fontes Manrope e Barlow ficam na pasta `public`.

---

## Funcionalidades

### Loja
- Página inicial com banner e destaques.
- Catálogo com filtros por liga, modelo e preço, e busca por texto.
- Página do produto com tamanho (P, M, G, GG), quantidade e validação de estoque.
- Carrinho salvo entre sessões.
- Checkout com endereço e pagamento por Pix ou Cartão (simulado).
- Meus pedidos, com detalhe e acompanhamento de status.
- Cancelamento enquanto o pedido estiver "Recebido".
- Avaliações liberadas depois da entrega.
- Perfil com dados e endereço salvo.

### Área administrativa (`/admin`)
- **Painel** com resumo da loja e últimos pedidos.
- **Produtos**: lista com busca e paginação, e formulário próprio para criar/editar, com estoque por tamanho.
- **Categorias (ligas)**: criar, editar e excluir, com paginação e bloqueio de exclusão quando a liga tem produtos.
- **Pedidos**: lista com filtro por status e paginação, mais uma página de detalhe para cada pedido.
- Fluxo de status: **Recebido → Enviado → Entregue**, ou **Cancelado**.

---

## O que mudou em relação à `master`

- Painel admin reorganizado em páginas separadas, cada uma com sua própria rota (`/admin/produtos/novo`, `/admin/pedidos/:id`…).
- Novo componente de **paginação** nas listas do admin.
- Novo **Painel** com visão geral.
- Login com atalho para preencher tanto a conta de cliente quanto a de administrador.
- Dependências enxutas: o `package.json` do frontend tem só o necessário para o React.
- Removida a pasta `backend` (esta branch é só a interface).

---

## Como rodar

Pré-requisitos: Node.js 18+ e npm.

```bash
git clone https://github.com/ViniciusBraga9/e-commerce-Camisa-Time.git
cd e-commerce-Camisa-Time
git checkout projeto-refeito
cd frontend
npm install
npm run dev
```

Abra `http://localhost:5173`.

| Comando | O que faz |
|---|---|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Gera a versão de produção em `frontend/dist` |
| `npm run preview` | Serve o build localmente |
| `npm run lint` | Roda o ESLint |

---

## Contas de demonstração

Criadas automaticamente no primeiro acesso. A tela de login tem um botão que preenche os dados.

| Perfil | E-mail | Senha |
|---|---|---|
| Cliente | `cliente@camisa10.test` | `camisa10` |
| Admin | `admin@camisa10.test` | `admin123` |

Para restaurar os dados iniciais, limpe o `localStorage`: `F12 → Application → Local Storage → Clear`.

---

## Rotas do site

| Rota | Acesso | Tela |
|---|---|---|
| `/` | público | Início |
| `/produtos` | público | Catálogo |
| `/produtos/:id` | público | Produto |
| `/carrinho` | público | Carrinho |
| `/login`, `/cadastro` | público | Entrar / criar conta |
| `/checkout` | cliente | Finalizar compra |
| `/pedidos`, `/pedidos/:id` | cliente | Meus pedidos |
| `/perfil` | cliente | Perfil |
| `/admin` | admin | Painel |
| `/admin/produtos` | admin | Lista de produtos |
| `/admin/produtos/novo` | admin | Novo produto |
| `/admin/produtos/:id/editar` | admin | Editar produto |
| `/admin/categorias` | admin | Categorias |
| `/admin/pedidos`, `/admin/pedidos/:id` | admin | Pedidos |

---

## Estrutura de pastas

```
frontend/
├── public/
│   ├── camisas/        # fotos das camisas (.webp)
│   ├── ligas/          # logos das ligas
│   ├── marca/          # logotipo e banners
│   └── fontes/         # Manrope e Barlow (.woff2)
└── src/
    ├── components/     # Layout, Vitrine, Paginacao, Avaliacoes, Endereco, Icone...
    ├── context/        # LojaContext e LojaProvider
    ├── data/           # catálogo inicial e dados de demonstração
    ├── estilos/        # base, layout, catálogo, produto, cliente, administração, responsivo
    ├── pages/          # telas da loja
    ├── pages/admin/    # Administracao, Painel, ProdutosAdmin, ProdutoForm, CategoriasAdmin, PedidosAdmin, PedidoAdmin
    ├── routes/         # RotaPrivada
    └── services/       # banco, contas, pedidos, endereço, administração
```

---

## Arquitetura

- **Estado global**: o `LojaProvider` lê o "banco" do `localStorage` e expõe `banco` e a função `alterar`. Toda escrita passa por `alterar`, que salva os dados e atualiza a tela.
- **Autenticação**: as senhas ficam como hash bcrypt e são conferidas no navegador. A sessão tem data de expiração e é sincronizada entre abas pelo evento `storage`.
- **Rotas privadas**: `RotaPrivada` recebe o perfil exigido (`cliente` ou `admin`). Sem login, manda para `/login`; com o perfil errado, mostra uma tela de acesso restrito.
- **Regras de negócio** ficam em `services/` (validação de produto, estoque, transição de status), separadas das telas.

---

Projeto com fins educacionais. Nenhum dado é enviado para servidor e o pagamento é simulado.
