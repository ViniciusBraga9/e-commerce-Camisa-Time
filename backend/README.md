# Backend — Camisa Time

API REST do e-commerce de camisas de futebol. Cuida do cadastro e login de usuários, do catálogo de produtos, dos pedidos (com controle de estoque) e do gerenciamento de clientes.

**Tecnologias:** Node.js, Express 5, MongoDB com Mongoose, Zod (validação), JSON Web Token (autenticação) e bcryptjs (hash de senha).

## Estrutura de pastas

```
backend/src/
  server.js        Conecta ao banco e inicia o servidor
  app.js           Configura o Express e registra as rotas
  criaradmin.js    Script que cria um usuário admin de teste
  config/          Conexão com o MongoDB
  routes/          Define as URLs, quem pode acessar e qual validação usar
  controllers/     Recebe a requisição e devolve a resposta
  services/        Regras de negócio (estoque, total, status do pedido)
  models/          Formato dos dados no banco (Admin, Cliente, Produto, Pedido)
  validators/      Regras de validação dos dados enviados
  middleware/      Autenticação, validação e tratamento de erros
  utils/           Classe de erro da aplicação (AppError)
```

### Caminho de uma requisição

```
rota → autenticação → validação → controller → service → model → MongoDB
```

Se algo falhar em qualquer etapa, o middleware de erros responde no formato `{"mensagem": "..."}`.

## Como executar

Os comandos são executados na pasta que contém o `package.json` (um nível acima de `backend`).

```bash
npm install
npm run dev          # inicia com reinício automático
npm start            # inicia sem reinício automático
npm run criar-admin  # cria o admin de teste (admin2@teste.com / 123456)
```

O servidor precisa das variáveis de ambiente `MONGODB_URI` e `JWT_SECRET`. Quando inicia, fica disponível em `http://localhost:3000/api`.

A API não tem rota para criar administradores: isso é feito pelo script `criar-admin`.

## Autenticação

O login e o registro devolvem um `token`. Nas rotas protegidas, envie o cabeçalho:

```
Authorization: Bearer <token>
```

Há dois perfis: **cliente** e **admin**.

## Rotas

Todas começam com `http://localhost:3000/api`. As requisições com corpo usam JSON.

### Autenticação

| Método | Rota | Acesso | Descrição |
|---|---|---|---|
| POST | `/auth/registro` | público | Cadastra um cliente |
| POST | `/auth/login` | público | Login de cliente ou admin |

Registro (`telefone` e `endereco` são opcionais; a senha tem no mínimo 6 caracteres):

```json
{ "nome": "Cliente Teste", "email": "cliente@teste.com", "senha": "123456" }
```

Login:

```json
{ "email": "cliente@teste.com", "senha": "123456" }
```

### Produtos

| Método | Rota | Acesso | Descrição |
|---|---|---|---|
| GET | `/produtos` | público | Lista os produtos |
| GET | `/produtos/:id` | público | Busca um produto |
| POST | `/produtos` | admin | Cria um produto |
| PUT ou POST | `/produtos/:id` | admin | Atualiza um produto |
| DELETE | `/produtos/:id` | admin | Apaga um produto |

A listagem aceita os filtros `nome`, `time`, `page` e `limit` (padrão 10, máximo 50):

```
GET /produtos?time=Flamengo&page=1&limit=10
```

Criação (`nome`, `time` e `preco` são obrigatórios; os tamanhos são `P`, `M`, `G` e `GG`):

```json
{
  "nome": "Camisa Flamengo 2026",
  "time": "Flamengo",
  "preco": 299.9,
  "tamanhos": ["P", "M", "G", "GG"],
  "estoque": 20
}
```

### Pedidos

| Método | Rota | Acesso | Descrição |
|---|---|---|---|
| POST | `/pedidos` | cliente | Cria um pedido |
| GET | `/pedidos` | cliente ou admin | Cliente vê os seus; admin vê todos |
| GET | `/pedidos/:id` | cliente ou admin | Busca um pedido |
| PUT | `/pedidos/:id` | admin | Muda o status |
| DELETE | `/pedidos/:id` | admin | Apaga um pedido |

Criação:

```json
{
  "produtos": [
    { "produtoId": "ID_DO_PRODUTO", "quantidade": 1, "tamanho": "G" }
  ]
}
```

O total é calculado pelo servidor e o estoque é baixado na criação do pedido.

Mudança de status:

```json
{ "status": "confirmado" }
```

Ordem permitida:

```
pendente → confirmado → enviado → entregue
    ↓           ↓
        cancelado
```

- Não é possível pular etapas.
- Um pedido só pode ser cancelado enquanto está `pendente` ou `confirmado`, e o estoque é devolvido.
- Apagar um pedido `pendente` ou `confirmado` também devolve o estoque.

### Clientes (somente admin)

| Método | Rota | Descrição |
|---|---|---|
| GET | `/clientes` | Lista os clientes |
| GET | `/clientes/:id` | Busca um cliente |
| PUT | `/clientes/:id` | Atualiza `nome`, `email`, `senha`, `telefone` ou `endereco` |
| DELETE | `/clientes/:id` | Apaga um cliente |

As rotas de autenticação e de clientes também respondem pelo prefixo `/usuarios`.

## Fluxo de teste

Sequência testada manualmente, do login até a entrega do pedido:

| Passo | Requisição | Token |
|---|---|---|
| 1 | `POST /auth/login` (admin) | — |
| 2 | `POST /produtos` | admin |
| 3 | `POST /auth/registro` | — |
| 4 | `POST /pedidos` | cliente |
| 5 | `PUT /pedidos/:id` com `confirmado`, `enviado` e `entregue` | admin |
| 6 | `GET /pedidos` e `GET /produtos/:id` (conferir o estoque) | cliente / — |

Ainda não foram testadas manualmente as rotas de atualizar e apagar produto, as de clientes e a de apagar pedido.

## Respostas de erro

| Código | Significado |
|---|---|
| 400 | Dados inválidos ou JSON malformado |
| 401 | Token ausente, inválido ou expirado, ou e-mail/senha incorretos |
| 403 | O perfil não tem permissão |
| 404 | Registro ou rota não encontrada |
| 409 | E-mail já cadastrado, estoque insuficiente ou mudança de status não permitida |
| 500 | Erro interno do servidor |
