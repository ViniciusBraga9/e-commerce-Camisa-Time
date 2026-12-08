# Camisa10 — E-commerce de Camisas de Futebol (branch `main`)

Loja virtual de camisas de futebol feita como projeto acadêmico. Nesta branch o projeto é **full stack**: o frontend em React conversa com uma API em Node.js/Express que guarda os dados no **MongoDB**.

> Esta é a branch mais recente. Ela junta o frontend reformulado da branch `projeto-refeito` com o backend da branch `master` e liga os dois.

---

## Sumário

- [Como o projeto funciona](#como-o-projeto-funciona)
- [Tecnologias](#tecnologias)
- [Funcionalidades](#funcionalidades)
- [Pré-requisitos](#pré-requisitos)
- [Configuração do `.env`](#configuração-do-env)
- [Como rodar](#como-rodar)
- [Criando o primeiro administrador](#criando-o-primeiro-administrador)
- [Endpoints da API](#endpoints-da-api)
- [Estrutura de pastas](#estrutura-de-pastas)
- [Status da integração](#status-da-integração)

---

## Como o projeto funciona

```
Navegador (React + Vite :5173)
        │  fetch('/api/...')  +  token JWT no header
        ▼
Proxy do Vite  ──►  API Express (:3000)  ──►  MongoDB
```

1. O usuário faz login ou cadastro; a API devolve um **token JWT** com o perfil (`cliente` ou `admin`).
2. O frontend guarda o token no `localStorage` e o envia em todas as requisições (`Authorization: Bearer <token>`).
3. A API valida o token, confere o perfil e valida os dados recebidos com **Zod** antes de mexer no banco.
4. Em desenvolvimento, o Vite redireciona tudo que começa com `/api` para `http://localhost:3000`, então não é preciso configurar CORS no navegador.

O **carrinho** continua salvo só no navegador; ele vira pedido na API quando o cliente finaliza a compra.

---

## Tecnologias

| Camada | Tecnologia | Para que serve |
|---|---|---|
| Interface | React 19 | Componentes e telas |
| Rotas | React Router DOM 6 | Navegação e rotas protegidas por perfil |
| Build | Vite 8 | Servidor de desenvolvimento, proxy e build |
| Estilo | CSS puro (Flexbox, Grid, media queries) | Layout responsivo sem frameworks |
| API | Express 5 | Rotas REST |
| Banco | MongoDB + Mongoose 9 | Persistência e modelos |
| Autenticação | JSON Web Token + bcryptjs | Login com token e senhas com hash |
| Validação | Zod 4 | Validação de body, params e query |
| Dev | nodemon, ESLint | Reinício automático da API e lint |

---

## Funcionalidades

### Loja (cliente)
- Página inicial com banner e destaques.
- Catálogo com filtro por liga, faixa de preço e busca por texto (produtos vindos da API).
- Página do produto com escolha de tamanho (P, M, G, GG) e quantidade.
- Carrinho salvo no navegador entre sessões.
- Checkout com endereço de entrega e escolha de pagamento (Pix ou Cartão — **simulado**).
- Lista de pedidos do cliente e detalhe de cada pedido.
- Cancelamento de pedido pelo próprio cliente.
- Edição de perfil (`PUT /api/clientes/me`).

### Regras de negócio no backend
- Ao criar um pedido, a API confere o estoque e já dá baixa nas unidades.
- Ao cancelar, as unidades voltam para o estoque.
- Status do pedido: `pendente` → `confirmado` → `enviado` → `entregue` (ou `cancelado`).
- Só administradores podem criar, editar ou excluir produtos e alterar status de pedidos.

### Área administrativa (`/admin`)
- Acesso restrito a usuários com perfil `admin`.
- Telas de painel, produtos, categorias e pedidos (veja [Status da integração](#status-da-integração)).

---

## Pré-requisitos

- Node.js 18 ou superior e npm
- Um MongoDB rodando (local ou no MongoDB Atlas)

---

## Configuração do `.env`

Crie o arquivo `backend/src/.env` (é desse caminho que o `server.js` lê as variáveis):

```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/camisa10
JWT_SECRET=troque-por-uma-frase-longa-e-secreta
JWT_EXPIRES_IN=1d
```

| Variável | Obrigatória | Descrição |
|---|---|---|
| `PORT` | não | Porta da API (padrão `3000`) |
| `MONGODB_URI` | **sim** | Endereço de conexão do MongoDB |
| `JWT_SECRET` | **sim** | Chave usada para assinar os tokens; a API não sobe sem ela |
| `JWT_EXPIRES_IN` | não | Validade do token (ex.: `1d`, `12h`) |

> ⚠️ O `.env` está no `.gitignore` e **não deve ir para o GitHub**.

---

## Como rodar

São dois terminais: um para a API e outro para o site.

**Terminal 1 — API**
```bash
git clone https://github.com/ViniciusBraga9/e-commerce-Camisa-Time.git
cd e-commerce-Camisa-Time
npm install
npm run dev        # usa nodemon; para produção: npm start
```
Se tudo der certo aparece `MongoDB conectado!` e `Servidor rodando na porta 3000`.

**Terminal 2 — Frontend**
```bash
cd e-commerce-Camisa-Time/frontend
npm install
npm run dev
```
Abra `http://localhost:5173`.

### Outros comandos do frontend
| Comando | O que faz |
|---|---|
| `npm run build` | Gera a versão de produção em `frontend/dist` |
| `npm run preview` | Serve o build localmente |
| `npm run lint` | Roda o ESLint |

---

## Criando o primeiro administrador

O cadastro pelo site cria sempre um **cliente**. Para ter um admin, rode o script incluído:

```bash
node backend/src/criarAdmin.js
```

Ele cria o usuário `admin@teste.com` com senha `123456` no banco configurado no `.env`. Depois é só entrar pelo `/login` normalmente — a API reconhece que é um admin e devolve o token com esse perfil.

> Troque essa senha em qualquer ambiente que não seja o seu computador.

---

## Endpoints da API

Base: `http://localhost:3000/api`. As rotas marcadas com 🔒 exigem o header `Authorization: Bearer <token>`.

### Autenticação
| Método | Rota | Quem | Descrição |
|---|---|---|---|
| POST | `/auth/registro` | público | Cria conta de cliente e devolve token |
| POST | `/auth/login` | público | Login de cliente ou admin |

### Produtos
| Método | Rota | Quem | Descrição |
|---|---|---|---|
| GET | `/produtos` | público | Lista produtos (aceita filtros por `nome` e `time` na query) |
| GET | `/produtos/:id` | público | Detalhe de um produto |
| POST | `/produtos` | 🔒 admin | Cria produto |
| PUT | `/produtos/:id` | 🔒 admin | Edita produto |
| DELETE | `/produtos/:id` | 🔒 admin | Exclui produto |

### Pedidos
| Método | Rota | Quem | Descrição |
|---|---|---|---|
| POST | `/pedidos` | 🔒 cliente | Cria pedido (baixa o estoque) |
| GET | `/pedidos` | 🔒 cliente/admin | Cliente vê os seus; admin vê todos |
| GET | `/pedidos/:id` | 🔒 cliente/admin | Detalhe do pedido |
| PATCH | `/pedidos/:id/cancelar` | 🔒 cliente | Cancela o pedido (devolve estoque) |
| PUT | `/pedidos/:id` | 🔒 admin | Altera o status |
| DELETE | `/pedidos/:id` | 🔒 admin | Exclui pedido |

### Clientes
| Método | Rota | Quem | Descrição |
|---|---|---|---|
| PUT | `/clientes/me` | 🔒 cliente | Atualiza o próprio perfil |
| GET | `/clientes` | 🔒 admin | Lista clientes |
| GET/PUT/DELETE | `/clientes/:id` | 🔒 admin | Consulta, edita ou remove cliente |

Erros voltam no formato `{ "mensagem": "..." }` com o status HTTP adequado (400, 401, 403, 404…).

---

## Estrutura de pastas

```
e-commerce-Camisa-Time/
├── package.json              # dependências e scripts da API
├── backend/src/
│   ├── server.js             # lê o .env, conecta no Mongo e sobe a API
│   ├── app.js                # Express, CORS, rotas e tratador de erros
│   ├── criarAdmin.js         # script para criar um admin
│   ├── config/database.js    # conexão com o MongoDB
│   ├── routes/               # definição das rotas
│   ├── controllers/          # recebem a requisição e devolvem a resposta
│   ├── services/             # regras de negócio (estoque, login, etc.)
│   ├── models/               # schemas Mongoose: Admin, Cliente, Produto, Pedido
│   ├── validators/           # schemas Zod
│   ├── middleware/           # autenticação, validação e erros
│   └── utils/AppError.js     # erro com status HTTP
└── frontend/
    ├── vite.config.js        # proxy /api → localhost:3000
    ├── public/               # imagens das camisas, ligas, marca e fontes
    └── src/
        ├── services/api.js   # fetch com token (get, post, put, patch, del)
        ├── services/         # contas, pedidos, admin, endereço...
        ├── context/          # LojaProvider: usuário logado e carrinho
        ├── routes/           # RotaPrivada (protege por perfil)
        ├── pages/            # telas da loja
        ├── pages/admin/      # telas do painel
        ├── components/       # Layout, Vitrine, Icone, Endereco...
        └── estilos/          # CSS separado por área
```

---

## Status da integração

A branch está em transição do modo "tudo no navegador" para o modo com API:

- ✅ Login, cadastro, perfil, catálogo, carrinho, checkout e pedidos do cliente já usam a API.
- 🚧 Algumas telas do painel admin (`Painel`, `ProdutosAdmin`, `ProdutoForm`, `CategoriasAdmin`, `PedidosAdmin`, `PedidoAdmin`) ainda usam as funções antigas baseadas em `localStorage` e precisam ser migradas para `services/admin.js`.
- 🚧 O backend ainda não tem modelo de **categoria/liga** nem guarda o endereço e a forma de pagamento no pedido.
- 🚧 Os status do backend (`pendente`, `confirmado`…) são diferentes dos usados nas telas antigas (`Recebido`, `Enviado`…).
- Os arquivos `AdminProdutos.jsx`, `AdminCategorias.jsx` e `AdminPedidos.jsx` já falam com a API, mas ainda não estão ligados às rotas.

---

## Observações

Projeto com fins educacionais. O pagamento é simulado e nenhum dado financeiro real é processado.
