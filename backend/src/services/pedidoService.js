const mongoose = require('mongoose');
const Pedido = require('../models/pedidoModel');
const Produto = require('../models/produtoModel');
const AppError = require('../utils/AppError');

const STATUS_VALIDOS = Pedido.schema.path('status').enumValues;

function popular(query) {
  return query
    .populate('clienteId', 'nome email')
    .populate('produtos.produtoId', 'nome preco');
}

async function listarPedidos() {
  return popular(Pedido.find());
}

async function buscarPedido(id) {
  const pedido = await popular(Pedido.findById(id));
  if (!pedido) throw new AppError('Pedido não encontrado', 404);
  return pedido;
}

async function criarPedido(clienteId, produtos) {
  if (!Array.isArray(produtos) || produtos.length === 0) {
    throw new AppError('Informe pelo menos um produto', 400);
  }

  // Valida o formato de todos os itens antes de ir ao banco
  for (const item of produtos) {
    if (
      !item?.produtoId ||
      !mongoose.isValidObjectId(item.produtoId) ||
      !Number.isSafeInteger(item.quantidade) ||
      item.quantidade < 1
    ) {
      throw new AppError('Produto e quantidade inteira positiva são obrigatórios', 400);
    }
  }

  // Uma única consulta para todos os produtos
  const ids = [...new Set(produtos.map((item) => String(item.produtoId)))];
  const encontrados = await Produto.find({ _id: { $in: ids } });
  const mapa = new Map(encontrados.map((produto) => [produto.id, produto]));

  const itens = [];
  let total = 0;

  for (const item of produtos) {
    const produto = mapa.get(String(item.produtoId));
    if (!produto) {
      throw new AppError(`Produto ${item.produtoId} não encontrado`, 404);
    }
    if (!produto.tamanhos.includes(item.tamanho)) {
      throw new AppError('Tamanho indisponível para o produto', 400);
    }

    itens.push({ produtoId: produto.id, quantidade: item.quantidade, tamanho: item.tamanho });
    total += produto.preco * item.quantidade;
  }

  return Pedido.create({ produtos: itens, clienteId, total });
}

async function atualizarStatus(id, status) {
  if (typeof status !== 'string' || !status) {
    throw new AppError('Informe o status', 400);
  }
  if (!STATUS_VALIDOS.includes(status)) {
    throw new AppError(`Status inválido. Use: ${STATUS_VALIDOS.join(', ')}`, 400);
  }

  const pedido = await Pedido.findByIdAndUpdate(
    id,
    { status },
    { new: true, runValidators: true }
  );
  if (!pedido) throw new AppError('Pedido não encontrado', 404);
  return pedido;
}

async function deletarPedido(id) {
  const pedido = await Pedido.findByIdAndDelete(id);
  if (!pedido) throw new AppError('Pedido não encontrado', 404);
}

module.exports = {
  listarPedidos,
  buscarPedido,
  criarPedido,
  atualizarStatus,
  deletarPedido,
};