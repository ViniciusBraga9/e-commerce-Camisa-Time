const { z } = require('zod');

const email = z.string().trim().toLowerCase().email('Email inválido');

const endereco = z.object({
  rua: z.string().trim().optional(),
  cidade: z.string().trim().optional(),
  estado: z.string().trim().optional(),
  cep: z.string().trim().optional(),
});

const registro = z.object({
  nome: z.string().trim().min(2, 'Nome deve ter ao menos 2 caracteres'),
  email,
  senha: z.string().min(6, 'Senha deve ter ao menos 6 caracteres'),
  telefone: z.string().trim().optional(),
  endereco: endereco.optional(),
});

const login = z.object({
  email,
  senha: z.string().min(1, 'Informe a senha'),
});

module.exports = { registro, login };