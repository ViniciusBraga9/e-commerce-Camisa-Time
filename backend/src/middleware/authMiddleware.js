const jwt = require('jsonwebtoken');

function autenticar(req, res, next) {
  const header = req.get('Authorization');
  const token = header?.match(/^Bearer\s+(\S+)$/i)?.[1];

  if (!token) {
    return res.status(401).json({ mensagem: 'Token não fornecido' });
  }

  try {
    req.usuario = jwt.verify(token, process.env.JWT_SECRET);
  } catch {
    return res.status(401).json({ mensagem: 'Token inválido ou expirado' });
  }

  next();
}

function autorizar(...perfis) {
  return (req, res, next) => {
    if (!perfis.includes(req.usuario?.perfil)) {
      return res.status(403).json({ mensagem: 'Acesso negado' });
    }
    next();
  };
}

module.exports = { autenticar, autorizar };
