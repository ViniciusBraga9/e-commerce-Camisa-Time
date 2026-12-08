const { z } = require('zod');
const { tamanho } = require('./common');

const criar = z.object({
  nome: z.string().trim().min(1, 'Nome é obrigatório'),
  time: z.string().trim().min(1, 'Time é obrigatório'),
  preco: z.number({ message: 'Preço deve ser um número' }).min(0, 'Preço não pode ser negativo'),
  tamanhos: z.array(tamanho).optional(),
  estoque: z.number().int('Estoque deve ser inteiro').min(0, 'Estoque não pode ser negativo').optional(),
  imagem: z.string().trim().optional(),
  descricao: z.string().trim().optional(),
});

const atualizar = criar
  .partial()
  .refine((dados) => Object.keys(dados).length > 0, 'Informe ao menos um campo para atualizar');

const listar = z.object({
  nome: z.string().optional(),
  time: z.string().optional(),
  page: z.coerce.number().int().min(1).max(Math.floor(Number.MAX_SAFE_INTEGER / 50)).optional(),
  limit: z.coerce.number().int().min(1).max(50).optional(),
});

module.exports = { criar, atualizar, listar };
