const listarPedidos = (req, res) => {
  res.json({ mensagem: 'Listar pedidos' });
};

const buscarPedido = (req, res) => {
  res.json({ mensagem: `Buscar pedido ${req.params.id}` });
};

const criarPedido = (req, res) => {
  res.json({ mensagem: 'Criar pedido' });
};

const atualizarPedido = (req, res) => {
  res.json({ mensagem: `Atualizar pedido ${req.params.id}` });
};

const deletarPedido = (req, res) => {
  res.json({ mensagem: `Deletar pedido ${req.params.id}` });
};

module.exports = {
  listarPedidos,
  buscarPedido,
  criarPedido,
  atualizarPedido,
  deletarPedido
};