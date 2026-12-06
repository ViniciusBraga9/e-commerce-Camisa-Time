const { z } = require('zod');

const objectId = z.string().regex(/^[0-9a-fA-F]{24}$/, 'ID inválido').toLowerCase();
const tamanho = z.enum(['P', 'M', 'G', 'GG'], { message: 'Tamanho deve ser P, M, G ou GG' });

const paramsId = z.object({ id: objectId });

module.exports = { objectId, tamanho, paramsId };
