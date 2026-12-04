const Produto = require('../models/produtoModel');

function escaparBusca(valor) {
  return valor.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

const listarProdutos = async (req,res,next) => {
  try{
    const { nome, time} = req.query;
    const page = Math.max(parseInt(req.query.page, 10) || 1,1);
    const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 10, 1), 50);

    const filtro = {};

    if ([nome, time].some((valor) => valor !== undefined && typeof valor !== 'string')) {
      return res.status(400).json({ mensagem: 'Nome e time devem ser textos' });
    }

    if (nome) filtro.nome = new RegExp(escaparBusca(nome), 'i');
    if (time) filtro.time = new RegExp(escaparBusca(time), 'i');

    const [dados,total] = await Promise.all([
      Produto.find(filtro).sort({ nome: 1, _id: 1 }).skip((page - 1) * limit).limit(limit),
      Produto.countDocuments(filtro),
    ])

    res.json({ dados,total, page, limit, totalPages: Math.ceil(total / limit)});
  } catch(err){
    next(err);
  }
};

const buscarProduto = async (req,res,next) => {
  try{
    const produto = await Produto.findById(req.params.id);
    if(!produto) return res.status(404).json({ mensagem: "Produto não encontrado"});
    res.json(produto);
  } catch(err){
    next(err)
  }
};

const criarProduto = async (req,res,next) => {
  try{
    const produto = await Produto.create(req.body);
    res.status(201).json(produto);
  } catch(err){
    next(err);
  }
};

const atualizarProduto = async (req,res,next) => {
  try{
    const produto = await Produto.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true});
    if (!produto) return res.status(404).json({ mensagem: "Produto não encontrado" });
    res.json(produto);

  } catch(err){
    next(err);
  }
};

const deletarProduto = async (req,res,next) => {
  try{
    const produto = await Produto.findByIdAndDelete(req.params.id);
    if(!produto) return res.status(404).json({ mensagem: "Produto não encontrado" });
    res.status(204).send();

  }catch (err){
    next(err);
  }
};

module.exports = { listarProdutos,buscarProduto, criarProduto,atualizarProduto, deletarProduto }
