const express = require('express');
const {
  listarProdutos,
  buscarProduto,
  criarProduto,
  atualizarProduto,
  deletarProduto,
} = require('../controllers/produtoController');
const { autenticar, autorizar } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', listarProdutos);
router.get('/:id', buscarProduto);
router.post('/', autenticar, autorizar('admin'), criarProduto);
router.post('/:id', autenticar, autorizar('admin'), atualizarProduto);
router.put('/:id', autenticar, autorizar('admin'), atualizarProduto);
router.delete('/:id', autenticar, autorizar('admin'), deletarProduto);

module.exports = router;
