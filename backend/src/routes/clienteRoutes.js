const express = require('express');
const {
  listarClientes,
  buscarCliente,
  atualizarCliente,
  deletarCliente,
} = require('../controllers/clienteController');
const { autenticar, autorizar } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(autenticar, autorizar('admin'));
router.get('/', listarClientes);
router.get('/:id', buscarCliente);
router.put('/:id', atualizarCliente);
router.delete('/:id', deletarCliente);

module.exports = router;
