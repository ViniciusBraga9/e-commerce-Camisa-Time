const Pedido = require('../models/pedidoModel');
const Produto = require('../models/produtoModel');

const listarPedidos = async (req, res, next) => {
  try {
    const pedidos = await Pedido.find().populate('clienteId', 'nome email').populate('produtos.produtoId', 'nome preco');
    res.json(pedidos);
  } catch (err) {
    next(err);
  }
};

const buscarPedido = async (req, res, next) => {
  try {
    const pedido = await Pedido.findById(req.params.id).populate('clienteId', 'nome email').populate('produtos.produtoId', 'nome preco');
    if (!pedido) return res.status(404).json({ mensagem: 'Pedido não encontrado' });
    res.json(pedido);
  } catch (err) {
    next(err);
  }
};

const criarPedido = async (req, res, next) => {
  try {
    const { produtos } = req.body ?? {};
    if (!Array.isArray(produtos) || produtos.length === 0) {
      return res.status(400).json({ mensagem: 'Informe pelo menos um produto' });
    }

    const itens = [];

    // Calcula o total automaticamente
    let total = 0;
    for (const item of produtos) {
      if (!item?.produtoId || !Number.isSafeInteger(item.quantidade) || item.quantidade < 1) {
        return res.status(400).json({ mensagem: 'Produto e quantidade inteira positiva são obrigatórios' });
      }

      const produto = await Produto.findById(item.produtoId);
      if (!produto) return res.status(404).json({ mensagem: `Produto ${item.produtoId} não encontrado` });
      if (!produto.tamanhos.includes(item.tamanho)) {
        return res.status(400).json({ mensagem: 'Tamanho indisponível para o produto' });
      }

      itens.push({ produtoId: produto.id, quantidade: item.quantidade, tamanho: item.tamanho });
      total += produto.preco * item.quantidade;
    }

    const pedido = await Pedido.create({ produtos: itens, clienteId: req.usuario.id, total });
    res.status(201).json(pedido);
  } catch (err) {
    next(err);
  }
};

const atualizarStatus = async (req, res, next) => {
  try {
    const { status } = req.body ?? {};
    if (typeof status !== 'string' || !status) {
      return res.status(400).json({ mensagem: 'Informe o status' });
    }

    const pedido = await Pedido.findByIdAndUpdate(req.params.id, { status }, { new: true, runValidators: true });
    if (!pedido) return res.status(404).json({ mensagem: 'Pedido não encontrado' });
    res.json(pedido);
  } catch (err) {
    next(err);
  }
};

const deletarPedido = async (req, res, next) => {
  try {
    const pedido = await Pedido.findByIdAndDelete(req.params.id);
    if (!pedido) return res.status(404).json({ mensagem: 'Pedido não encontrado' });
    res.status(204).send();
  } catch (err) {
    next(err);
  }
};

module.exports = { listarPedidos, buscarPedido, criarPedido, atualizarStatus, deletarPedido };
