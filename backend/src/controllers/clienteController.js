const Cliente = require('../models/clienteModel');

const listarClientes = async (req, res, next) => {
  try {
    const clientes = await Cliente.find();
    res.json(clientes);
  } catch (err) {
    next(err);
  }
};

const buscarCliente = async (req, res, next) => {
  try {
    const cliente = await Cliente.findById(req.params.id);
    if (!cliente) return res.status(404).json({ mensagem: 'Cliente não encontrado' });
    res.json(cliente);
  } catch (err) {
    next(err);
  }
};

const atualizarCliente = async (req, res, next) => {
  try {
    const cliente = await Cliente.findById(req.params.id);
    if (!cliente) return res.status(404).json({ mensagem: 'Cliente não encontrado' });

    const campos = ['nome', 'email', 'senha', 'telefone', 'endereco'];
    const dados = req.body ?? {};
    for (const campo of campos) {
      if (Object.hasOwn(dados, campo)) cliente.set(campo, dados[campo]);
    }
    await cliente.save();

    const resposta = cliente.toObject();
    delete resposta.senha;
    res.json(resposta);
  } catch (err) {
    next(err);
  }
};

const deletarCliente = async (req, res, next) => {
  try {
    const cliente = await Cliente.findByIdAndDelete(req.params.id);
    if (!cliente) return res.status(404).json({ mensagem: 'Cliente não encontrado' });
    res.status(204).send();
  } catch (err) {
    next(err);
  }
};

module.exports = { listarClientes, buscarCliente, atualizarCliente, deletarCliente };
