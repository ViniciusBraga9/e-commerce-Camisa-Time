const AppError = require('../utils/AppError');

function errorHandler(err, req, res, next) {
  if (res.headersSent) return next(err);

  // erro esperado
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({ mensagem: err.message });
  }

  // Erro de validação do Mongoose
  if (err.name === 'ValidationError') {
    return res.status(400).json({ mensagem: err.message });
  }

  // Email duplicado
  if (err.code === 11000) {
    return res.status(409).json({ mensagem: 'Registro já existe' });
  }

  // ID inválido
  if (err.name === 'CastError') {
    return res.status(400).json({ mensagem: 'ID inválido' });
  }

  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ mensagem: 'JSON inválido' });
  }

  if (err.type === 'entity.too.large') {
    return res.status(413).json({ mensagem: 'Corpo da requisição acima do limite' });
  }

  console.error(err.message);
  res.status(500).json({ mensagem: 'Erro interno do servidor' });
}

module.exports = errorHandler;
