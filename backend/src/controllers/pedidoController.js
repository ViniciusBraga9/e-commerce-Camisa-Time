const pedidoService = require('../services/pedidoService');

const listarPedidos = async (req, res, next) => {
  try {
    const pedidos = await pedidoService.listarPedidos(req.usuario);
    res.json(pedidos);
  } catch (err) {
    next(err);
  }
};

const buscarPedido = async (req, res, next) => {
  try {
    const pedido = await pedidoService.buscarPedido(req.params.id, req.usuario);
    res.json(pedido);
  } catch (err) {
    next(err);
  }
};

const criarPedido = async (req, res, next) => {
  try {
    const pedido = await pedidoService.criarPedido(req.usuario.id, req.body.produtos);
    res.status(201).json(pedido);
  } catch (err) {
    next(err);
  }
};

const atualizarStatus = async (req, res, next) => {
  try {
    const pedido = await pedidoService.atualizarStatus(req.params.id, req.body.status);
    res.json(pedido);
  } catch (err) {
    next(err);
  }
};

const deletarPedido = async (req, res, next) => {
  try {
    await pedidoService.deletarPedido(req.params.id);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
};

const cancelarPedido = async (req, res, next) => {
  try {
    const pedido = await pedidoService.buscarPedido(req.params.id, req.usuario);
    if (!pedido) return res.status(404).json({ erro: 'Pedido não encontrado' });
    const atualizado = await pedidoService.atualizarStatus(req.params.id, 'cancelado');
    res.json(atualizado);
  } catch (err) {
    next(err);
  }
};

module.exports = { listarPedidos, buscarPedido, criarPedido, atualizarStatus, deletarPedido, cancelarPedido };
