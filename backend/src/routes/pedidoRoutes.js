const express = require('express');
const {
  listarPedidos,
  buscarPedido,
  criarPedido,
  atualizarStatus,
  deletarPedido,
} = require('../controllers/pedidoController');
const { autenticar, autorizar } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(autenticar);
router.post('/', criarPedido);

router.get('/', autorizar('admin'), listarPedidos);
router.get('/:id', autorizar('admin'), buscarPedido);
router.put('/:id', autorizar('admin'), atualizarStatus);
router.delete('/:id', autorizar('admin'), deletarPedido);

module.exports = router;
