const express = require('express');
const authRoutes = require('./authRoutes');
const clienteRoutes = require('./clienteRoutes');

const router = express.Router();

router.use(authRoutes);
router.use(clienteRoutes);

module.exports = router;
