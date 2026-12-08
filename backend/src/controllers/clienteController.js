const clienteService = require('../services/clienteService');

const listarClientes = async (req, res, next) => {
  try {
    const clientes = await clienteService.listarClientes();
    res.json(clientes);
  } catch (err) {
    next(err);
  }
};

const buscarCliente = async (req, res, next) => {
  try {
    const cliente = await clienteService.buscarCliente(req.params.id);
    res.json(cliente);
  } catch (err) {
    next(err);
  }
};

const atualizarCliente = async (req, res, next) => {
  try {
    const cliente = await clienteService.atualizarCliente(req.params.id, req.body);
    res.json(cliente);
  } catch (err) {
    next(err);
  }
};

const deletarCliente = async (req, res, next) => {
  try {
    await clienteService.deletarCliente(req.params.id);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
};

module.exports = { listarClientes, buscarCliente, atualizarCliente, deletarCliente };