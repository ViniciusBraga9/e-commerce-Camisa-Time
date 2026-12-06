const produtoService = require('../services/produtoService');

const listarProdutos = async (req, res, next) => {
  try {
    const resultado = await produtoService.listarProdutos(res.locals.query);
    res.json(resultado);
  } catch (err) {
    next(err);
  }
};

const buscarProduto = async (req, res, next) => {
  try {
    const produto = await produtoService.buscarProduto(req.params.id);
    res.json(produto);
  } catch (err) {
    next(err);
  }
};

const criarProduto = async (req, res, next) => {
  try {
    const produto = await produtoService.criarProduto(req.body);
    res.status(201).json(produto);
  } catch (err) {
    next(err);
  }
};

const atualizarProduto = async (req, res, next) => {
  try {
    const produto = await produtoService.atualizarProduto(req.params.id, req.body);
    res.json(produto);
  } catch (err) {
    next(err);
  }
};

const deletarProduto = async (req, res, next) => {
  try {
    await produtoService.deletarProduto(req.params.id);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
};

module.exports = { listarProdutos, buscarProduto, criarProduto, atualizarProduto, deletarProduto };
