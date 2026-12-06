const AppError = require('../utils/AppError');

function formatar(error) {
  return error.issues
    .map((i) => (i.path.length ? `${i.path.join('.')}: ` : '') + i.message)
    .join('; ');
}

function validar({ body, params, query }) {
  const partes = { body, params, query };

  return (req, res, next) => {
    for (const [chave, schema] of Object.entries(partes)) {
      if (!schema) continue;

      const resultado = schema.safeParse(req[chave] ?? {});
      if (!resultado.success) {
        return next(new AppError(formatar(resultado.error), 400));
      }

      if (chave === 'query') {
        res.locals.query = resultado.data;
      } else {
        req[chave] = resultado.data;
      }
    }
    next();
  };
}

module.exports = validar;
