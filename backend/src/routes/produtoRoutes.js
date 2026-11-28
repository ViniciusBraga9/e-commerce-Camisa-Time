const express = require("express")
const router = express.Router();
const produtoController = require = ("../controllers/produtoController");

router.get('/', produtoController.listarProdutos);
router.get("/:id", produtoController.buscarProduto);
router.post('id', produtoController.criarProduto);
router.put('/id', produtoController.atualizarPrduto);
router.put('/:id', produtoController.atualizarPrduto);
router.delete("/:id",produtoController.deletarProduto);

module.exports = router;
