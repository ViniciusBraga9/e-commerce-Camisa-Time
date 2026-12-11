# ⚽ Camisa10 — E-commerce de Camisas de Time
 
Loja virtual de camisas de futebol, feita como projeto acadêmico de **API REST** no curso de Sistemas de Informação (UNIFACISA).
 
O projeto é **full stack**: o frontend em **React + Vite** consome uma API em **Node.js + Express** que guarda os dados no **MongoDB**. Clientes navegam pelo catálogo, montam o carrinho e fazem pedidos; administradores gerenciam produtos, pedidos e clientes num painel próprio.
 
---
 
## 📑 Sumário
 
- [Funcionalidades](#-funcionalidades)
- [Tecnologias](#-tecnologias)
- [Arquitetura](#-arquitetura)
- [Pré-requisitos](#-pré-requisitos)
- [Variáveis de ambiente](#-variáveis-de-ambiente)
- [Como rodar](#-como-rodar)
- [Criando um administrador](#-criando-um-administrador)
- [Endpoints da API](#-endpoints-da-api)
- [Estrutura de pastas](#-estrutura-de-pastas)
- [Autor](#-autor)
 
---
 
## ✨ Funcionalidades
 
**Cliente**
- Cadastro e login com token JWT
- Catálogo com busca por nome e time e filtro por liga
- Página do produto com escolha de tamanho (P, M, G, GG)
- Carrinho salvo no navegador
- Checkout com endereço de entrega
- Lista de pedidos, detalhe e cancelamento (o estoque volta)
- Edição do próprio perfil
 
**Administrador**
- Painel com visão geral da loja e listas paginadas
- Cadastro, edição e exclusão de produtos
- Gestão de pedidos e alteração de status (`pendente` → `confirmado` → `enviado` → `entregue`, ou `cancelado`)
- Consulta, edição e remoção de clientes
 
**API**
- Senhas guardadas com hash (bcryptjs)
- Rotas protegidas por perfil (`cliente` ou `admin`)
- Validação de body, params e query com Zod
- Erros padronizados no formato `{ "mensagem": "..." }`
 
---
 
## 🛠 Tecnologias
 
| Camada | Tecnologia |
|---|---|
| Frontend | React 19, React Router DOM 6, Vite 8 |
| Estilo | CSS puro (Flexbox, Grid e media queries) |
| Backend | Node.js, Express 5 |
| Banco de dados | MongoDB + Mongoose 9 |
| Autenticação | JSON Web Token + bcryptjs |
| Validação | Zod 4 |
| Ferramentas | nodemon, ESLint, dotenv |
 
---
 
## 🧱 Arquitetura
 
```
Navegador (React + Vite :5173)
        │  fetch('/api/...')  +  Authorization: Bearer <token>
        ▼
Proxy do Vite ──► API Express (:3000) ──► MongoDB
```
 
O backend segue a divisão em camadas:
 
```
rota → middleware (auth + validação) → controller → service → model (Mongoose)
```
 
1. O usuário faz login ou cadastro e a API devolve um **token JWT** com o perfil.
2. O frontend guarda o token no `localStorage` e envia em toda requisição.
3. A API confere o token e o perfil, valida os dados com Zod e só então acessa o banco.
4. Em desenvolvimento, o Vite redireciona tudo que começa com `/api` para `http://localhost:3000`.
 
---
 
## 📋 Pré-requisitos
 
- [Node.js](https://nodejs.org/) 18 ou superior (com npm)
- Um MongoDB rodando — local ou no [MongoDB Atlas](https://www.mongodb.com/atlas)
 
---
 
## 🔐 Variáveis de ambiente
 
A API lê as configurações do arquivo **`backend/src/.env`**. Esse arquivo **não vai para o GitHub** (está no `.gitignore`), então cada pessoa cria o seu a partir do exemplo:
 
```bash
cp backend/src/.env.example backend/src/.env
```
 
Conteúdo do `.env.example` (valores fictícios, troque pelos seus):
 
```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/camisa10
JWT_SECRET=troque_esta_chave_123
JWT_EXPIRES_IN=1d
```
 
| Variável | Obrigatória | Descrição |
|---|---|---|
| `PORT` | não | Porta da API (padrão `3000`) |
| `MONGODB_URI` | **sim** | String de conexão do MongoDB (local ou Atlas) |
| `JWT_SECRET` | **sim** | Chave secreta usada para assinar os tokens |
| `JWT_EXPIRES_IN` | não | Validade do token (padrão `1d`) |
 
> ⚠️ Nunca publique o seu `.env` real. Use uma chave `JWT_SECRET` longa e aleatória fora do ambiente de testes.
 
---
 
## 🚀 Como rodar
 
São dois terminais: um para a API e outro para o site.
 
**1. Clonar o repositório**
 
```bash
git clone https://github.com/ViniciusBraga9/e-commerce-Camisa-Time.git
cd e-commerce-Camisa-Time
```
 
**2. API (terminal 1)**
 
```bash
npm install
cp backend/src/.env.example backend/src/.env   # depois edite com seus dados
npm run dev                                    # em produção: npm start
```
 
Se tudo der certo, aparece:
 
```
MongoDB conectado!
Servidor rodando na porta 3000
```
 
**3. Frontend (terminal 2)**
 
```bash
cd frontend
npm install
npm run dev
```
 
Abra **http://localhost:3000** no navegador.
 
### Scripts disponíveis
 
| Onde | Comando | O que faz |
|---|---|---|
| raiz | `npm run dev` | Sobe a API com nodemon (reinicia ao salvar) |
| raiz | `npm start` | Sobe a API com Node |
| `frontend/` | `npm run dev` | Servidor de desenvolvimento do Vite |
| `frontend/` | `npm run build` | Gera a versão de produção em `frontend/dist` |
| `frontend/` | `npm run preview` | Serve o build localmente |
| `frontend/` | `npm run lint` | Roda o ESLint |
 
---
 
## 👤 Criando um administrador
 
O cadastro pelo site cria apenas contas de **cliente**. Para ter acesso ao painel, crie um admin com o script:
 
```bash
node backend/src/criarAdmin.js
```
 
O script usa a mesma `MONGODB_URI` do `.env`. Antes de rodar, edite o nome, e-mail e senha dentro de `backend/src/criarAdmin.js`.
 
---
 
## 📡 Endpoints da API
 
Base: `http://localhost:3000/api`
Rotas com 🔒 exigem o header `Authorization: Bearer <token>`.
 
### Autenticação
 
| Método | Rota | Acesso | Descrição |
|---|---|---|---|
| POST | `/auth/registro` | público | Cria conta de cliente e devolve o token |
| POST | `/auth/login` | público | Login de cliente ou admin |
 
### Produtos
 
| Método | Rota | Acesso | Descrição |
|---|---|---|---|
| GET | `/produtos` | público | Lista produtos (filtros `nome` e `time` na query) |
| GET | `/produtos/:id` | público | Detalhe de um produto |
| POST | `/produtos` | 🔒 admin | Cria produto |
| PUT | `/produtos/:id` | 🔒 admin | Edita produto |
| DELETE | `/produtos/:id` | 🔒 admin | Exclui produto |
 
### Pedidos
 
| Método | Rota | Acesso | Descrição |
|---|---|---|---|
| POST | `/pedidos` | 🔒 cliente | Cria pedido e baixa o estoque |
| GET | `/pedidos` | 🔒 cliente / admin | Cliente vê os seus; admin vê todos |
| GET | `/pedidos/:id` | 🔒 cliente / admin | Detalhe do pedido |
| PATCH | `/pedidos/:id/cancelar` | 🔒 cliente | Cancela o pedido e devolve o estoque |
| PUT | `/pedidos/:id` | 🔒 admin | Altera o status |
| DELETE | `/pedidos/:id` | 🔒 admin | Exclui pedido |
 
### Clientes
 
| Método | Rota | Acesso | Descrição |
|---|---|---|---|
| PUT | `/clientes/me` | 🔒 cliente | Atualiza o próprio perfil |
| GET | `/clientes` | 🔒 admin | Lista clientes |
| GET | `/clientes/:id` | 🔒 admin | Consulta um cliente |
| PUT | `/clientes/:id` | 🔒 admin | Edita um cliente |
| DELETE | `/clientes/:id` | 🔒 admin | Remove um cliente |
 
### Exemplo de requisição
 
```bash
# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "cliente@exemplo.com", "senha": "123456"}'
 
# Listar produtos de um time
curl "http://localhost:3000/api/produtos?time=Flamengo"
```
 
Erros voltam com o status HTTP adequado (400, 401, 403, 404…) e o corpo:
 
```json
{ "mensagem": "Token inválido ou expirado" }
```
 
---
 
## 📁 Estrutura de pastas
 
```
e-commerce-Camisa-Time/
├── package.json                # dependências e scripts da API
├── backend/src/
│   ├── server.js               # carrega o .env, conecta no Mongo e sobe a API
│   ├── app.js                  # Express, CORS, rotas e tratador de erros
│   ├── criarAdmin.js           # script para criar um administrador
│   ├── .env.example            # modelo das variáveis de ambiente
│   ├── config/database.js      # conexão com o MongoDB
│   ├── routes/                 # definição das rotas
│   ├── controllers/            # recebem a requisição e devolvem a resposta
│   ├── services/               # regras de negócio (estoque, login...)
│   ├── models/                 # schemas Mongoose: Admin, Cliente, Produto, Pedido
│   ├── validators/             # schemas Zod
│   ├── middleware/             # autenticação, validação e erros
│   └── utils/AppError.js       # erro com status HTTP
└── frontend/
    ├── vite.config.js          # proxy /api → localhost:3000
    ├── public/                 # imagens das camisas, ligas, marca e fontes
    └── src/
        ├── services/           # chamadas à API (api.js, contas, pedidos, admin...)
        ├── context/            # LojaProvider: usuário logado e carrinho
        ├── routes/             # RotaPrivada (protege por perfil)
        ├── pages/              # telas da loja
        ├── pages/admin/        # telas do painel administrativo
        ├── components/         # Layout, Vitrine, Paginacao, Endereco...
        └── estilos/            # CSS separado por área
```
 
---
 
## 👨‍💻 Autor
 
**Vinicius** — estudante de Sistemas de Informação na UNIFACISA
 
[![GitHub](https://img.shields.io/badge/GitHub-ViniciusBraga9-181717?logo=github)](https://github.com/ViniciusBraga9)
 
