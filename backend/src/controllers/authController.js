const authService = require('../services/authService');

const registrarCliente = async (req, res, next) => {
  try {
    const resultado = await authService.registrarCliente(req.body);
    res.status(201).json(resultado);
  } catch (err) {
    next(err);
  }
};

const login = async (req, res, next) => {
  try {
    const resultado = await authService.login(req.body);
    res.json(resultado);
  } catch (err) {
    next(err);
  }
};

module.exports = { registrarCliente, login };