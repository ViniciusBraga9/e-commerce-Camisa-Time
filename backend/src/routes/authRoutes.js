const express = require('express');
const router = express.Router();
const { registrarCliente, login } = require('../controllers/authController');
const validar = require('../middleware/validate');
const { registro, login: loginSchema } = require('../validators/authValidator');

router.post('/registro', validar({ body: registro }), registrarCliente);
router.post('/login', validar({ body: loginSchema }), login);

module.exports = router;
