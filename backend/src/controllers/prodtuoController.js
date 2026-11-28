const listarProdutos = (req,resp) => {
    resp.json({ mensagem: "Listar produtos"});
};

const buscarProduto = (req,res) => {
    res.json({ mensagem: `Buscar produto ${req.params.id}`});
}

const criarProduto = (req, res) => {
  res.json({ mensagem: 'Criar produto - em breve' });
};

const atualizarProduto = (req, res) => {
  res.json({ mensagem: `Atualizar produto ${req.params.id} - em breve` });
};

const deletarProduto = (req, res) => {
  res.json({ mensagem: `Deletar produto ${req.params.id} - em breve` });
};

module.exports = { listarProdutos,buscarProduto,criarProduto,atualizarProduto,deletarProduto};