const express = require('express');
const router = express.Router();
const { listarPedidos, buscarPedido, criarPedido, atualizarStatus, deletarPedido, cancelarPedido } = require('../controllers/pedidoController');
const { autenticar, autorizar } = require('../middleware/authMiddleware');
const validar = require('../middleware/validate');
const { criar, atualizarStatus: atualizarStatusSchema } = require('../validators/pedidoValidator');
const { paramsId } = require('../validators/common');

router.use(autenticar);

router.post('/', autorizar('cliente'), validar({ body: criar }), criarPedido);
router.get('/', autorizar('cliente', 'admin'), listarPedidos);
router.get('/:id', autorizar('cliente', 'admin'), validar({ params: paramsId }), buscarPedido);
router.patch('/:id/cancelar', autorizar('cliente'), validar({ params: paramsId }), cancelarPedido);
router.put('/:id', autorizar('admin'), validar({ params: paramsId, body: atualizarStatusSchema }), atualizarStatus);
router.delete('/:id', autorizar('admin'), validar({ params: paramsId }), deletarPedido);

module.exports = router;
