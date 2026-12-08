const Cliente = require('../models/clienteModel');
const AppError = require('../utils/AppError');

const CAMPOS_PERMITIDOS = ['nome', 'email', 'senha', 'telefone', 'endereco'];

async function listarClientes() {
  return Cliente.find();
}

async function buscarCliente(id) {
  const cliente = await Cliente.findById(id);
  if (!cliente) throw new AppError('Cliente não encontrado', 404);
  return cliente;
}

async function atualizarCliente(id, dados = {}) {
  const cliente = await Cliente.findById(id);
  if (!cliente) throw new AppError('Cliente não encontrado', 404);

  for (const campo of CAMPOS_PERMITIDOS) {
    if (Object.hasOwn(dados, campo)) cliente.set(campo, dados[campo]);
  }
  await cliente.save();

  const resposta = cliente.toObject();
  delete resposta.senha;
  return resposta;
}

async function deletarCliente(id) {
  const cliente = await Cliente.findByIdAndDelete(id);
  if (!cliente) throw new AppError('Cliente não encontrado', 404);
}

module.exports = {
  listarClientes,
  buscarCliente,
  atualizarCliente,
  deletarCliente,
};