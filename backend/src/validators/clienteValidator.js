const { z } = require('zod');
const { registro } = require('./authValidator');

const atualizar = registro
  .partial()
  .refine((dados) => Object.keys(dados).length > 0, 'Informe ao menos um campo para atualizar');

module.exports = { atualizar };