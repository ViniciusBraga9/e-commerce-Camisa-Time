const { z } = require('zod');
const { objectId, tamanho } = require('./common');

const criar = z.object({
  produtos: z
    .array(
      z.object({
        produtoId: objectId,
        quantidade: z.number().int('Quantidade deve ser inteira').min(1, 'Quantidade mínima é 1'),
        tamanho,
      })
    )
    .min(1, 'Informe pelo menos um produto'),
});

const atualizarStatus = z.object({
  status: z.enum(['pendente', 'confirmado', 'enviado', 'entregue', 'cancelado'], {
    message: 'Status inválido',
  }),
});

module.exports = { criar, atualizarStatus };