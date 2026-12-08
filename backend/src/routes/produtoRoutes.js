const express = require('express');
const router = express.Router();
const { listarProdutos, buscarProduto, criarProduto, atualizarProduto, deletarProduto } = require('../controllers/produtoController');
const { autenticar, autorizar } = require('../middleware/authMiddleware');
const validar = require('../middleware/validate');
const { criar, atualizar, listar } = require('../validators/produtoValidator');
const { paramsId } = require('../validators/common');

const validarAtualizacao = validar({ params: paramsId, body: atualizar });

router.get('/', validar({ query: listar }), listarProdutos);
router.get('/:id', validar({ params: paramsId }), buscarProduto);
router.post('/', autenticar, autorizar('admin'), validar({ body: criar }), criarProduto);
router.post('/:id', autenticar, autorizar('admin'), validarAtualizacao, atualizarProduto);
router.put('/:id', autenticar, autorizar('admin'), validarAtualizacao, atualizarProduto);
router.delete('/:id', autenticar, autorizar('admin'), validar({ params: paramsId }), deletarProduto);

module.exports = router;
