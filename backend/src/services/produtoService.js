const Produto = require('../models/produtoModel');
const AppError = require('../utils/AppError');

const CAMPOS_PERMITIDOS = ['nome', 'time', 'preco', 'tamanhos', 'estoque', 'imagem', 'descricao'];

function escaparBusca(valor) {
  return valor.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function filtrarCampos(dados = {}) {
  const resultado = {};
  for (const campo of CAMPOS_PERMITIDOS) {
    if (Object.hasOwn(dados, campo)) resultado[campo] = dados[campo];
  }
  return resultado;
}

async function listarProdutos({ nome, time, page, limit } = {}) {
  if ([nome, time].some((valor) => valor !== undefined && typeof valor !== 'string')) {
    throw new AppError('Nome e time devem ser textos', 400);
  }

  const paginaAtual = Math.max(parseInt(page, 10) || 1, 1);
  const limite = Math.min(Math.max(parseInt(limit, 10) || 10, 1), 50);

  const filtro = {};
  if (nome) filtro.nome = new RegExp(escaparBusca(nome), 'i');
  if (time) filtro.time = new RegExp(escaparBusca(time), 'i');

  const [dados, total] = await Promise.all([
    Produto.find(filtro)
      .sort({ nome: 1, _id: 1 })
      .skip((paginaAtual - 1) * limite)
      .limit(limite),
    Produto.countDocuments(filtro),
  ]);

  return {
    dados,
    total,
    page: paginaAtual,
    limit: limite,
    totalPages: Math.ceil(total / limite),
  };
}

async function buscarProduto(id) {
  const produto = await Produto.findById(id);
  if (!produto) throw new AppError('Produto não encontrado', 404);
  return produto;
}

async function criarProduto(dados) {
  return Produto.create(filtrarCampos(dados));
}

async function atualizarProduto(id, dados) {
  const produto = await Produto.findByIdAndUpdate(id, filtrarCampos(dados), {
    new: true,
    runValidators: true,
  });
  if (!produto) throw new AppError('Produto não encontrado', 404);
  return produto;
}

async function deletarProduto(id) {
  const produto = await Produto.findByIdAndDelete(id);
  if (!produto) throw new AppError('Produto não encontrado', 404);
}

module.exports = {
  listarProdutos,
  buscarProduto,
  criarProduto,
  atualizarProduto,
  deletarProduto,
};