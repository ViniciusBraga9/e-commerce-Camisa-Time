function errorHandler(err, req, res, next) {
  if (res.headersSent) return next(err);

  if (err.name === 'ValidationError') {
    return res.status(400).json({ mensagem: err.message });
  }

  if (err.code === 11000) {
    return res.status(409).json({ mensagem: 'Registro já existe' });
  }

  if (err.name === 'CastError') {
    return res.status(400).json({ mensagem: 'Valor inválido' });
  }

  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ mensagem: 'JSON inválido' });
  }

  if (err.type === 'entity.too.large') {
    return res.status(413).json({ mensagem: 'Corpo da requisição acima do limite' });
  }

  console.error(err.message);
  res.status(500).json({ mensagem: 'Erro interno no servidor' });
}

module.exports = errorHandler;
