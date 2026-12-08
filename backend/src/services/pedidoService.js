const mongoose = require('mongoose');
const Pedido = require('../models/pedidoModel');
const Produto = require('../models/produtoModel');
const AppError = require('../utils/AppError');

const STATUS_VALIDOS = Pedido.schema.path('status').enumValues;
const PROXIMOS_STATUS = {
  pendente: ['confirmado', 'cancelado'],
  confirmado: ['enviado', 'cancelado'],
  enviado: ['entregue'],
  entregue: [],
  cancelado: [],
};

function popular(query) {
  return query
    .populate('clienteId', 'nome email')
    .populate('produtos.produtoId', 'nome preco');
}

function filtroVisibilidade(usuario) {
  return usuario.perfil === 'admin' ? {} : { clienteId: usuario.id };
}

async function listarPedidos(usuario) {
  return popular(Pedido.find(filtroVisibilidade(usuario)));
}

async function buscarPedido(id, usuario) {
  const pedido = await popular(Pedido.findOne({ _id: id, ...filtroVisibilidade(usuario) }));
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

  return Pedido.db.transaction(async (session) => {
    const ids = [...new Set(produtos.map((item) => String(item.produtoId).toLowerCase()))];
    const encontrados = await Produto.find({ _id: { $in: ids } }).session(session);
    const porId = new Map(encontrados.map((produto) => [produto.id, produto]));
    const quantidades = new Map();
    const itens = [];
    let total = 0;

    for (const { produtoId, quantidade, tamanho } of produtos) {
      const produto = porId.get(String(produtoId).toLowerCase());
      if (!produto) throw new AppError(`Produto ${produtoId} não encontrado`, 404);
      if (!produto.tamanhos.includes(tamanho)) {
        throw new AppError('Tamanho indisponível para o produto', 400);
      }

      const acumulada = (quantidades.get(produto.id) ?? 0) + quantidade;
      if (!Number.isSafeInteger(acumulada) || acumulada > produto.estoque) {
        throw new AppError(`Estoque insuficiente para ${produto.nome}`, 409);
      }
      quantidades.set(produto.id, acumulada);
      itens.push({ produtoId: produto.id, quantidade, tamanho });
      total += produto.preco * quantidade;
    }

    await Produto.bulkWrite([...quantidades].map(([produtoId, quantidade]) => ({
      updateOne: { filter: { _id: produtoId }, update: { $inc: { estoque: -quantidade } } },
    })), { session });

    const pedido = new Pedido({ produtos: itens, clienteId, total, estoqueBaixado: true });
    return pedido.save({ session });
  });
}

async function devolverEstoque(pedido, session) {
  // Pedidos anteriores à baixa de estoque não têm unidades para devolver.
  if (!pedido.estoqueBaixado || pedido.produtos.length === 0) return;

  await Produto.bulkWrite(pedido.produtos.map(({ produtoId, quantidade }) => ({
    updateOne: { filter: { _id: produtoId }, update: { $inc: { estoque: quantidade } } },
  })), { session });
  pedido.estoqueBaixado = false;
}

async function atualizarStatus(id, status) {
  if (typeof status !== 'string' || !status) {
    throw new AppError('Informe o status', 400);
  }
  if (!STATUS_VALIDOS.includes(status)) {
    throw new AppError(`Status inválido. Use: ${STATUS_VALIDOS.join(', ')}`, 400);
  }

  return Pedido.db.transaction(async (session) => {
    const pedido = await Pedido.findById(id).select('+estoqueBaixado').session(session);
    if (!pedido) throw new AppError('Pedido não encontrado', 404);
    if (status === pedido.status) return pedido;
    if (!PROXIMOS_STATUS[pedido.status]?.includes(status)) {
      throw new AppError(`O pedido não pode passar de ${pedido.status} para ${status}`, 409);
    }

    if (status === 'cancelado') await devolverEstoque(pedido, session);
    pedido.status = status;
    return pedido.save({ session });
  });
}

async function deletarPedido(id) {
  return Pedido.db.transaction(async (session) => {
    const pedido = await Pedido.findByIdAndDelete(id, { session }).select('+estoqueBaixado');
    if (!pedido) throw new AppError('Pedido não encontrado', 404);
    if (pedido.status === 'pendente' || pedido.status === 'confirmado') {
      await devolverEstoque(pedido, session);
    }
  });
}

module.exports = {
  listarPedidos,
  buscarPedido,
  criarPedido,
  atualizarStatus,
  deletarPedido,
};
