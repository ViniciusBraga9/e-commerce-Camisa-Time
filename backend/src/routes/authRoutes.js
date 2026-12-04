const express = require('express');
const { registrarCliente, login } = require('../controllers/authController');

const router = express.Router();

router.post('/registro', registrarCliente);
router.post('/login', login);

module.exports = router;
