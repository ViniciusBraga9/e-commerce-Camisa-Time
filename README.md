# Camisa10 — E-commerce de Camisas de Futebol (branch `master`)

Loja virtual de camisas de futebol feita como projeto acadêmico. Esta é a **primeira versão** do projeto e reúne duas partes que ainda funcionam **separadas**:

- um **frontend em React** que roda sozinho, guardando tudo no `localStorage` do navegador;
- um **backend em Node.js/Express + MongoDB**, ainda não conectado ao frontend.

> A integração entre os dois foi feita depois, na branch `main`. A interface foi reescrita na branch `projeto-refeito`.

---

## Sumário

- [Visão geral](#visão-geral)
- [Tecnologias](#tecnologias)
- [Funcionalidades do frontend](#funcionalidades-do-frontend)
- [Como rodar o frontend](#como-rodar-o-frontend)
- [Contas de demonstração](#contas-de-demonstração)
- [Backend (API)](#backend-api)
- [Estrutura de pastas](#estrutura-de-pastas)
- [Limitações desta versão](#limitações-desta-versão)

---

## Visão geral

```
frontend/  ──►  localStorage do navegador      (funciona sozinho)

backend/   ──►  MongoDB                         (funciona sozinho, testável via Postman/Insomnia)
```

O site não faz nenhuma chamada para a API nesta branch. Ele carrega um catálogo inicial (`src/data/catalogo.js`) e dados de demonstração (`src/data/demonstracao.js`) e, a partir daí, salva contas, carrinho, pedidos e avaliações no próprio navegador.

---

## Tecnologias

**Frontend**

| Tecnologia | Uso |
|---|---|
| React 19 | Componentes e estado com Context API |
| React Router DOM 6 | Rotas e rotas protegidas por perfil |
| Vite 8 | Servidor de desenvolvimento e build |
| bcryptjs | Hash das senhas no próprio navegador |
| CSS puro | Layout responsivo, sem frameworks |
| ESLint | Padronização do código |

**Backend**

| Tecnologia | Uso |
|---|---|
| Express 5 | API REST |
| MongoDB + Mongoose 9 | Banco de dados e modelos |
| jsonwebtoken | Autenticação por token |
| bcryptjs | Hash de senhas |
| Zod 4 | Validação dos dados recebidos |
| dotenv, cors, nodemon | Configuração, CORS e reinício automático |

---

## Funcionalidades do frontend

### Loja
- Página inicial com banner e destaques.
- Catálogo com filtros por liga, modelo e faixa de preço, além de busca por texto.
- Página do produto com tamanho (P, M, G, GG), quantidade e checagem de estoque.
- Carrinho que continua salvo ao fechar o navegador.
- Checkout com endereço e escolha de pagamento (Pix ou Cartão — **simulado**).
- Histórico de pedidos com status e cancelamento enquanto o pedido estiver "Recebido".
- Avaliação do produto liberada depois que o pedido é entregue.
- Edição de perfil e endereço salvo.

### Área administrativa (`/admin`)
- Acesso só para o perfil `admin`.
- Painel inicial com atalhos.
- Produtos: criar, editar e excluir, com estoque por tamanho.
- Categorias (ligas): criar, editar e excluir — não deixa apagar uma liga que tenha produtos.
- Pedidos: listar, filtrar por status e avançar a etapa (Recebido → Enviado → Entregue, ou Cancelado).

---

## Como rodar o frontend

Pré-requisitos: Node.js 18+ e npm.

```bash
git clone https://github.com/ViniciusBraga9/e-commerce-Camisa-Time.git
cd e-commerce-Camisa-Time
git checkout master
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

São criadas automaticamente no primeiro acesso. Na tela de login há um botão que preenche a conta de teste.

| Perfil | E-mail | Senha |
|---|---|---|
| Cliente | `cliente@camisa10.test` | `camisa10` |
| Admin | `admin@camisa10.test` | `camisa10` |

Para voltar ao estado inicial, limpe o `localStorage`: `F12 → Application → Local Storage → Clear`.

---

## Backend (API)

A API pode ser executada e testada sozinha, por exemplo com Postman ou Insomnia.

### 1. Configure o `.env`

Crie `backend/src/.env`:

```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/camisa10
JWT_SECRET=uma-frase-longa-e-secreta
JWT_EXPIRES_IN=1d
```

`MONGODB_URI` e `JWT_SECRET` são obrigatórias; sem elas o servidor não inicia.

### 2. Suba a API

Na raiz do repositório:

```bash
npm install
npm run dev     # ou: npm start
```

### 3. Rotas disponíveis

Base: `http://localhost:3000/api`. 🔒 = precisa do header `Authorization: Bearer <token>`.

| Método | Rota | Acesso | Descrição |
|---|---|---|---|
| POST | `/auth/registro` | público | Cadastra cliente |
| POST | `/auth/login` | público | Login (cliente ou admin) |
| GET | `/produtos` | público | Lista produtos |
| GET | `/produtos/:id` | público | Detalhe do produto |
| POST / PUT / DELETE | `/produtos[/:id]` | 🔒 admin | Gerencia produtos |
| POST | `/pedidos` | 🔒 cliente | Cria pedido |
| GET | `/pedidos`, `/pedidos/:id` | 🔒 cliente/admin | Consulta pedidos |
| PUT / DELETE | `/pedidos/:id` | 🔒 admin | Altera status / exclui |
| GET / PUT / DELETE | `/clientes[/:id]` | 🔒 admin | Gerencia clientes |

Modelos no MongoDB: **Admin**, **Cliente**, **Produto** e **Pedido**.

---

## Estrutura de pastas

```
e-commerce-Camisa-Time/
├── package.json            # dependências e scripts da API
├── backend/src/
│   ├── server.js           # inicia a API
│   ├── app.js              # Express + rotas
│   ├── config/             # conexão com MongoDB
│   ├── routes/             # rotas
│   ├── controllers/        # entrada e saída das requisições
│   ├── services/           # regras de negócio
│   ├── models/             # schemas Mongoose
│   ├── validators/         # schemas Zod
│   ├── middleware/         # autenticação, validação, erros
│   └── utils/              # AppError
└── frontend/
    ├── public/             # camisas, ligas, marca e fontes
    └── src/
        ├── context/        # LojaContext / LojaProvider (estado global)
        ├── data/           # catálogo inicial e dados de demonstração
        ├── services/       # banco (localStorage), contas, pedidos, admin, endereço
        ├── routes/         # RotaPrivada
        ├── pages/          # telas da loja
        ├── pages/admin/    # Administracao, AdminProdutos, AdminCategorias, AdminPedidos
        ├── components/     # Layout, Vitrine, Avaliacoes, Icone...
        └── estilos/        # CSS por área
```

---

## Limitações desta versão

- Frontend e backend não se comunicam.
- Como os dados ficam no navegador, cada pessoa/navegador vê a sua própria loja.
- A senha é verificada no navegador — serve só para demonstração.
- O pagamento é simulado.

Projeto com fins educacionais.
