# Camisa10 — E-commerce de Camisas de Futebol (branch `master`)

Loja virtual de camisas de futebol feita como projeto acadêmico. Esta é a **primeira versão** do projeto e reúne duas partes que ainda funcionam **separadas**:

- um **backend em Node.js/Express + MongoDB**, ainda não conectado ao frontend.

> A integração entre os dois foi feita depois, na branch `main`. A interface foi reescrita na branch `projeto-refeito`.

---

## Visão geral

```
backend/   ──►  MongoDB                         (funciona sozinho, testável via Postman/Insomnia)
```

---

## Tecnologias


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

### 1. Suba a API

Na raiz do repositório:

```bash
npm install
npm run dev     # ou: npm start
```

### 2. Rotas disponíveis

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
