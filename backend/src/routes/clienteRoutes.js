const express = require('express');
const router = express.Router();
const { listarClientes, buscarCliente, atualizarCliente, deletarCliente } = require('../controllers/clienteController');
const { autenticar, autorizar } = require('../middleware/authMiddleware');
const validar = require('../middleware/validate');
const { atualizar } = require('../validators/clienteValidator');
const { paramsId } = require('../validators/common');

router.use(autenticar);

router.put('/me', autorizar('cliente'), validar({ body: atualizar }), (req, res, next) => {
  req.params.id = req.usuario.id;
  atualizarCliente(req, res, next);
});

router.use(autorizar('admin'));

router.get('/', listarClientes);
router.get('/:id', validar({ params: paramsId }), buscarCliente);
router.put('/:id', validar({ params: paramsId, body: atualizar }), atualizarCliente);
router.delete('/:id', validar({ params: paramsId }), deletarCliente);

module.exports = router;
